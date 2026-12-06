const mongoose = require("mongoose");
const pdfParse = require("pdf-parse");
const Document = require("../models/Document");
const Project = require("../models/Project");
const Message = require("../models/Message");
const chunkText = require("../utils/chunkText");
const { summarizeText } = require("../services/aiService");

function formatDocument(doc) {
  return {
    id: doc._id,
    title: doc.title,
    size: doc.size,
    pages: doc.pages,
    summary: doc.summary,
    project: doc.project ? String(doc.project) : null,
    createdAt: doc.createdAt,
  };
}

// Les accents dans le nom du fichier arrivent parfois mal encodés
function fixFilename(name) {
  const base = name || "";
  const isLatin1 = [...base].every((c) => c.charCodeAt(0) <= 255);
  let result = base;

  if (isLatin1) {
    const converted = Buffer.from(base, "latin1").toString("utf8");
    if (!converted.includes("\uFFFD")) result = converted;
  }

  result = result.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
  if (!result || /^\.pdf$/i.test(result)) return "Document.pdf";
  return result;
}

// Kay-t2kd bli l-projet kayn w dyal nafs l-user
async function resolveProject(userId, value) {
  if (value === undefined) return { projectId: null };
  if (value === null || value === "" || value === "null") return { projectId: null };
  if (!mongoose.isValidObjectId(value)) {
    return { status: 400, message: "Identifiant de projet invalide." };
  }
  const project = await Project.findOne({ _id: value, user: userId }).select("_id");
  if (!project) return { status: 404, message: "Projet introuvable." };
  return { projectId: project._id };
}

// POST /api/documents
async function uploadDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Aucun fichier envoyé." });
    }

    const resolved = await resolveProject(req.user._id, req.body.projectId);
    if (resolved.status) {
      return res.status(resolved.status).json({ message: resolved.message });
    }

    let parsed;
    try {
      parsed = await pdfParse(req.file.buffer);
    } catch {
      return res.status(400).json({ message: "Fichier PDF illisible ou corrompu." });
    }

    const text = parsed.text.trim();
    if (!text) {
      return res.status(422).json({
        message: "Impossible d'extraire du texte (PDF scanné ou composé d'images ?).",
      });
    }

    const doc = await Document.create({
      user: req.user._id,
      project: resolved.projectId,
      title: fixFilename(req.file.originalname),
      size: req.file.size,
      pages: parsed.numpages,
      text,
      chunks: chunkText(text),
    });

    res.status(201).json({ document: formatDocument(doc) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// GET /api/documents  (?project=ID  wla  ?project=none)
async function getDocuments(req, res) {
  try {
    const filter = { user: req.user._id };
    const { project } = req.query;

    if (project === "none") {
      filter.project = null;
    } else if (project) {
      if (!mongoose.isValidObjectId(project)) {
        return res.status(400).json({ message: "Identifiant de projet invalide." });
      }
      filter.project = project;
    }

    const docs = await Document.find(filter)
      .select("-text -chunks")
      .sort({ createdAt: -1 });

    res.json({ documents: docs.map(formatDocument) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// GET /api/documents/:id
async function getDocument(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const doc = await Document.findOne({ _id: id, user: req.user._id }).select("-chunks");
    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    res.json({ document: { ...formatDocument(doc), text: doc.text } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// PATCH /api/documents/:id  (projectId et/ou title)
async function updateDocument(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const update = {};

    if (req.body.projectId !== undefined) {
      const resolved = await resolveProject(req.user._id, req.body.projectId);
      if (resolved.status) {
        return res.status(resolved.status).json({ message: resolved.message });
      }
      update.project = resolved.projectId;
    }

    if (req.body.title !== undefined) {
      const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
      if (!title) {
        return res.status(400).json({ message: "Le titre est obligatoire." });
      }
      update.title = title;
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: "Rien à modifier." });
    }

    const doc = await Document.findOneAndUpdate(
      { _id: id, user: req.user._id },
      update,
      { new: true }
    ).select("-text -chunks");

    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    res.json({ document: formatDocument(doc) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// DELETE /api/documents/:id
async function deleteDocument(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const doc = await Document.findOneAndDelete({ _id: id, user: req.user._id });
    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    await Message.deleteMany({ document: doc._id });

    res.json({ message: "Document supprimé." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// POST /api/documents/:id/summarize
async function summarizeDocument(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const doc = await Document.findOne({ _id: id, user: req.user._id });
    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    // Résumé déjà généré : on le renvoie (?force=true pour le refaire)
    if (doc.summary && doc.summary.short && req.query.force !== "true") {
      return res.json({ summary: doc.summary });
    }

    const summary = await summarizeText(doc.text);
    doc.summary = summary;
    await doc.save();

    res.json({ summary });
  } catch (error) {
    console.error(error);

    if (error.code === "NO_API_KEY") {
      return res.status(500).json({ message: "Clé API IA non configurée sur le serveur." });
    }
    if (error.status === 429) {
      return res
        .status(429)
        .json({ message: "Limite gratuite atteinte. Réessayez plus tard." });
    }
    if (error.status === 503) {
      return res
        .status(503)
        .json({ message: "Le service IA est surchargé. Réessayez dans quelques secondes." });
    }
    if (error.code === "BAD_AI_RESPONSE" || error.status) {
      return res.status(502).json({ message: "Le service IA a échoué. Réessayez." });
    }
    res.status(500).json({ message: "Erreur serveur." });
  }
}

module.exports = {
  uploadDocument,
  getDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  summarizeDocument,
};