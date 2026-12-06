const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", default: null, index: true },
    title: { type: String, required: true },
    size: { type: Number, default: 0 },
    pages: { type: Number, default: 0 },
    text: { type: String, required: true },
    chunks: [String],
    summary: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);