const Post = require("../models/Post");

// Create a new community post
exports.createPost = async (req, res) => {
  try {
    const { author, title, content } = req.body;

    if (!author || !title || !content) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newPost = new Post({ author, title, content });
    await newPost.save();

    res
      .status(201)
      .json({ message: "Post created successfully", post: newPost });
  } catch (err) {
    console.error("Create Post Error:", err);
    res.status(500).json({ message: "Server error creating post." });
  }
};

// Get all community posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }); // Latest first
    res.json(posts);
  } catch (err) {
    console.error("Get Posts Error:", err);
    res.status(500).json({ message: "Server error fetching posts." });
  }
};

// Delete a post by ID
exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const deletedPost = await Post.findByIdAndDelete(postId);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found." });
    }

    res.json({ message: "Post deleted successfully." });
  } catch (err) {
    console.error("Delete Post Error:", err);
    res.status(500).json({ message: "Server error deleting post." });
  }
};
