const mongoose = require("mongoose");
const Document = require("../models/Document");
const Message = require("../models/Message");
const { answerQuestion } = require("../services/chatService");

const MAX_QUESTION_LENGTH = 1000;
const HISTORY_LIMIT = 10;

function formatMessage(m) {
  return { id: m._id, role: m.role, content: m.content, createdAt: m.createdAt };
}

// GET /api/documents/:id/messages
async function getMessages(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const doc = await Document.findOne({ _id: id, user: req.user._id }).select("_id");
    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    const messages = await Message.find({ document: doc._id }).sort({ createdAt: 1 });
    res.json({ messages: messages.map(formatMessage) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

// POST /api/documents/:id/messages
async function sendMessage(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Identifiant invalide." });
    }

    const question = typeof req.body.question === "string" ? req.body.question.trim() : "";
    if (!question) {
      return res.status(400).json({ message: "La question est obligatoire." });
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      return res
        .status(400)
        .json({ message: `La question dépasse ${MAX_QUESTION_LENGTH} caractères.` });
    }

    const doc = await Document.findOne({ _id: id, user: req.user._id });
    if (!doc) {
      return res.status(404).json({ message: "Document introuvable." });
    }

    // Akhir 10 messages (men l-9dim l l-jdid)
    const recent = await Message.find({ document: doc._id })
      .sort({ createdAt: -1 })
      .limit(HISTORY_LIMIT);
    const history = recent.reverse();

    const answerText = await answerQuestion(doc, history, question);

    // Nsjjlo l-su2al w l-jawab merra wa7da ghir mnin l-IA tjawb
    await Message.create({ document: doc._id, user: req.user._id, role: "user", content: question });
    const answer = await Message.create({
      document: doc._id,
      user: req.user._id,
      role: "assistant",
      content: answerText,
    });

    res.status(201).json({ answer: formatMessage(answer) });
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

module.exports = { getMessages, sendMessage };