const express = require("express");
const router = express.Router();

const {
    submitQuiz,
    getQuizHistory
} = require("../controllers/quizController");

const protect = require("../middleware/authMiddleware");

// Submit quiz and save result
router.post("/submit", protect, submitQuiz);

// Get previous quiz attempts
router.get("/history", protect, getQuizHistory);

module.exports = router;