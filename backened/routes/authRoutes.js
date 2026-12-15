const express = require("express");
const router = express.Router();

const {
    signup,
    login,
    profile
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Protected Profile
router.get("/profile", protect, profile);

module.exports = router;