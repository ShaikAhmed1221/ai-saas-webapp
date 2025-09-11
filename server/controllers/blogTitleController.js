const { GoogleGenAI } = require("@google/genai");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.generateBlogTitle = async (req, res) => {
  const { description } = req.body;
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ result: "❌ No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify and fetch user
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecret");
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ result: "❌ User not found" });
    }

    // Call Gemini API to generate blog title
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: `Write a catchy blog title for: ${description}` }],
        },
      ],
    });

    const generatedTitle =
      response?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;

    if (!generatedTitle) {
      return res
        .status(500)
        .json({ result: "❌ Failed to generate blog title." });
    }

    // Save to user's history
    user.history.push({
      type: "Blog Title Generator",
      input: description,
      output: generatedTitle,
      createdAt: new Date(),
    });
    await user.save();

    res.json({ titles: [generatedTitle] });
  } catch (err) {
    console.error("Blog Title Generator Error:", err.message || err);
    res.status(500).json({
      result: "❌ Failed to generate blog title due to server error.",
    });
  }
};
