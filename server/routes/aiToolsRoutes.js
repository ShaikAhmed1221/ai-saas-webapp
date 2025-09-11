const express = require("express");
const router = express.Router();
// Controllers
const articleController = require("../controllers/articleController");
const blogTitleController = require("../controllers/blogTitleController");
const imageGeneratorController = require("../controllers/imageGeneratorController");
const backgroundRemoverController = require("../controllers/backgroundRemoverController");
const faceEnhancerController = require("../controllers/faceEnhancerController");
const faceSwapController = require("../controllers/faceSwapController");
// Routes
router.post("/article-generator", articleController.generateArticle);
router.post("/blog-title-generator", blogTitleController.generateBlogTitle);
router.post("/image-generator", imageGeneratorController.generateImage);
router.post("/face-enhancer", faceEnhancerController.enhanceFace);
router.post(
  "/background-remover",
  backgroundRemoverController.removeBackground
);

router.post("/face-swap", faceSwapController.faceSwap);
module.exports = router;
