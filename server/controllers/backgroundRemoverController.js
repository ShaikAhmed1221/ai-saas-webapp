const cloudinary = require("cloudinary").v2;
const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.removeBackground = async (req, res) => {
  try {
    console.log("Received body:", req.body);

    const { imageBase64 } = req.body;

    if (!imageBase64) {
      return res
        .status(400)
        .json({ success: false, message: "No imageBase64 provided" });
    }

    console.log("Uploading image to Cloudinary...");

    const uploadResponse = await cloudinary.uploader.upload(imageBase64, {
      transformation: [{ effect: "background_removal" }],
    });

    console.log("Cloudinary upload response:", uploadResponse);

    if (!uploadResponse.secure_url) {
      return res
        .status(500)
        .json({ success: false, message: "Cloudinary upload failed" });
    }

    const authHeader = req.headers.authorization;
    let userId = null;

    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecret");
      userId = decoded.id;

      const user = await User.findById(decoded.id);
      if (user) {
        user.history.push({
          type: "Background Remover",
          input: "Base64 Image",
          output: uploadResponse.secure_url,
          createdAt: new Date(),
        });
        await user.save();
      }
    }

    console.log("Process finished for user:", userId);

    res.json({ success: true, content: uploadResponse.secure_url });
  } catch (err) {
    console.error("Error in removeBackground:", err);
    res
      .status(500)
      .json({ success: false, message: err.message || "Unknown error" });
  }
};
