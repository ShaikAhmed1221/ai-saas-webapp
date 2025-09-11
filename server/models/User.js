const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  type: { type: String, required: true }, // e.g., "Article Generator"
  input: { type: String, required: true }, // the prompt/topic
  output: { type: String, required: true }, // generated article
  createdAt: { type: Date, default: Date.now },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    history: [historySchema], // Embedded history documents
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
