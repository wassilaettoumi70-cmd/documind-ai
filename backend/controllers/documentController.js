const mongoose = require("mongoose");
const pdfParse = require("pdf-parse");
const Document = require("../models/Document");
const chunkText = require("../utils/chunkText");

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

    // Les accents dans le nom du fichier arrivent mal encodés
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

    res.json({ message: "Document supprimé." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

module.exports = { uploadDocument, getDocuments, getDocument, deleteDocument };