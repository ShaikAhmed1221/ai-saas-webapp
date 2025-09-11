const express = require("express");
const {
  login,
  signup,
  logout,
  dashboard,
  deleteHistoryItem,
  deleteAllHistory,
} = require("../controllers/authController");
const { profile } = require("../controllers/authController");

const router = express.Router();

router.get("/profile", profile);
router.post("/login", login);
router.post("/signup", signup);
router.post("/logout", logout);
router.get("/dashboard", dashboard);
router.delete("/history/:id", deleteHistoryItem);
router.delete("/history", deleteAllHistory);

module.exports = router;
