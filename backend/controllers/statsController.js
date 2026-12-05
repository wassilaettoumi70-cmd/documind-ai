const Document = require("../models/Document");

// GET /api/documents/stats
async function getStats(req, res) {
  try {
    const result = await Document.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, count: { $sum: 1 }, totalSize: { $sum: "$size" } } },
    ]);

    const { count = 0, totalSize = 0 } = result[0] || {};
    res.json({ count, totalSize });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur." });
  }
}

module.exports = { getStats };