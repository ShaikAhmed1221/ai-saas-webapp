const express = require("express");
const router = express.Router();
const communityController = require("../controllers/communityController");

router.post("/posts", communityController.createPost);

router.get("/posts", communityController.getAllPosts);

router.delete("/posts/:id", communityController.deletePost);

module.exports = router;
