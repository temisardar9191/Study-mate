const express = require("express");
const router = express.Router();

const {
    createSubject,
    getSubjects
} = require("../controllers/subjectController");

const protect = require("../middleware/authMiddleware");

// Create subject
router.post("/", protect, createSubject);

// Get all subjects
router.get("/", protect, getSubjects);

module.exports = router;