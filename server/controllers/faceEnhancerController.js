const axios = require("axios");
const FormData = require("form-data");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.enhanceFace = async (req, res) => {
  try {
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ message: "No imageBase64 provided" });
    }

    // Convert base64 string to buffer
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    // Prepare FormData for RapidAPI
    const form = new FormData();
    form.append("file", buffer, {
      filename: "image.webp",
      contentType: "image/webp",
    });

    // Call RapidAPI Face Enhancer
    const response = await axios.post(
      "https://face-enhancer-ai.p.rapidapi.com/public/file-to-link/",
      form,
      {
        headers: {
          ...form.getHeaders(),
          "X-RapidAPI-Key": process.env.RAPID_API_KEY,
          "X-RapidAPI-Host": "face-enhancer-ai.p.rapidapi.com",
        },
      }
    );

    // Extract the correct URL from API response
    const enhancedImageUrl = response.data.output_link;

    // Save to user history if authenticated
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecret");
      const userId = decoded.id;

      const user = await User.findById(userId);
      if (user) {
        user.history.push({
          type: "Face Enhancer",
          input: "Base64 Image",
          output: enhancedImageUrl,
          createdAt: new Date(),
        });
        await user.save();
      }
    }

    // Send enhanced image URL to frontend
    res.json({ enhancedImageUrl });
  } catch (err) {
    console.error(
      "Error in enhanceFace:",
      err.response?.data || err.message || err
    );
    res.status(500).json({
      message: err.response?.data || err.message || "Unknown error",
    });
  }
};
