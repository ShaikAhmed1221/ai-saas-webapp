const mongoose = require("mongoose");

const HistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
  tool: String,
  input: String,
  result: String,
});

module.exports = mongoose.model("History", HistorySchema);
