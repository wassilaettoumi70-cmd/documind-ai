const mongoose = require("mongoose");
const Message = require("../models/Message");
const pdfParse = require("pdf-parse");
const Document = require("../models/Document");
const chunkText = require("../utils/chunkText");
const { summarizeText } = require("../services/aiService");

function formatDocument(doc) {
  return {
    id: doc._id,
    title: doc.title,
    size: doc.size,
    pages: doc.pages,
    summary: doc.summary,
    createdAt: doc.createdAt,
  };
}

// POST /api/documents
async function uploadDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Aucun fichier envoyé." });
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

    const title = Buffer.from(req.file.originalname, "latin1").toString("utf8");

    const doc = await Document.create({
      user: req.user._id,
      title,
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

// GET /api/documents
async function getDocuments(req, res) {
  try {
    const docs = await Document.find({ user: req.user._id })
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
        .json({ message: "Limite gratuite atteinte. Réessayez dans une minute." });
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
  deleteDocument,
  summarizeDocument,
};