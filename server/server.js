const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("../server/config/db");
const connectCloudinary = require("./config/cloudinary.js");

const authRoutes = require("./routes/authRoutes");
const aitoolsRoutes = require("./routes/aiToolsRoutes");
const communityRoutes = require("./routes/communityRoutes.js");
const fileUpload = require("express-fileupload");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(
  fileUpload({
    useTempFiles: true, // ✅ This enables tempFilePath
    tempFileDir: "/tmp/", // Optional: sets where temp files are stored
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/aitools", aitoolsRoutes);
app.use("/api/community", communityRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to CreatixAI API");
});

async function startServer() {
  try {
    await connectCloudinary();
    console.log("Cloudinary connected successfully");

    await connectDB();
    console.log("MongoDB connected successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
