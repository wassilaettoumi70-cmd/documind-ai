const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 60 },
    color: {
      type: String,
      enum: ["primary", "emerald", "orange", "rose", "sky"],
      default: "primary",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);