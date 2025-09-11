const https = require("https");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const cloudinary = require("cloudinary").v2;
const axios = require("axios");

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.generateImage = async (req, res) => {
  const { prompt } = req.body;
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ message: "Prompt is required." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecret");
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const options = {
      method: "POST",
      hostname: "ai-text-to-image-generator-flux-free-api.p.rapidapi.com",
      path: "/aaaaaaaaaaaaaaaaaiimagegenerator/quick.php",
      headers: {
        "x-rapidapi-key": process.env.RAPID_API_KEY,
        "x-rapidapi-host":
          "ai-text-to-image-generator-flux-free-api.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    const requestBody = JSON.stringify({
      prompt: prompt,
      style_id: 4,
      size: "1-1",
    });

    const imageResponse = await new Promise((resolve, reject) => {
      const apiReq = https.request(options, (resAPI) => {
        const chunks = [];
        resAPI.on("data", (chunk) => chunks.push(chunk));
        resAPI.on("end", () => {
          const body = Buffer.concat(chunks).toString();
          resolve(JSON.parse(body));
        });
      });

      apiReq.on("error", (err) => reject(err));
      apiReq.write(requestBody);
      apiReq.end();
    });

    console.log("Image Generator API Response:", imageResponse);

    if (
      imageResponse.code === 200 &&
      imageResponse.result?.data?.results?.length > 0
    ) {
      const imageUrl = imageResponse.result.data.results[0].origin;

      // Upload generated image to Cloudinary
      const cloudinaryUpload = await cloudinary.uploader.upload(imageUrl, {
        folder: "ai-generated-images",
      });

      const cloudinaryUrl = cloudinaryUpload.secure_url;

      // Save to user history
      user.history.push({
        type: "Image Generator",
        input: prompt,
        output: cloudinaryUrl,
        createdAt: new Date(),
      });
      await user.save();

      res.json({ image: cloudinaryUrl });
    } else {
      res.status(500).json({ message: "Failed to generate image from API." });
    }
  } catch (err) {
    console.error("Image Generator Error:", err.message || err);
    res.status(500).json({ message: "Internal server error." });
  }
};
