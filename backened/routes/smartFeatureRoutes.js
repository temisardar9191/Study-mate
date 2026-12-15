const express = require("express");
const router = express.Router();

const {
    getWeaknessReport,
    getStudyPlan,
    getReadinessReport
} = require("../controllers/smartFeatureController");

const protect = require("../middleware/authMiddleware");

router.post("/weakness", protect, getWeaknessReport);

router.post("/study-plan", protect, getStudyPlan);

router.post("/readiness", protect, getReadinessReport);

module.exports = router;