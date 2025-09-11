const { GoogleGenAI } = require("@google/genai");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.generateArticle = async (req, res) => {
  const { topic } = req.body;
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ result: "❌ No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify user
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecret");
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ result: "❌ User not found" });

    // Call Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: `Write a detailed article about: ${topic}` }],
        },
      ],
    });

    const generatedArticle =
      response?.candidates?.[0]?.content?.parts?.[0]?.text || null;

    if (!generatedArticle) {
      return res.status(500).json({ result: "❌ Failed to generate article." });
    }

    // Save to user's history
    user.history.push({
      type: "Article Generator",
      input: topic,
      output: generatedArticle,
    });
    await user.save();

    res.json({ result: generatedArticle });
  } catch (err) {
    console.error("Article Generator Error:", err.message || err);
    res.status(500).json({ result: "❌ Failed to generate article." });
  }
};
