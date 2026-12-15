const predictReadiness = require("../smart-features/algorithms/readinessPredictor");
const generateStudyPlan = require("../smart-features/algorithms/studyPlanner");
const detectWeakness = require("../smart-features/algorithms/WeaknessDetector");

const getWeaknessReport = (req, res) => {
    try {
        const { topics } = req.body;

        if (!Array.isArray(topics)) {
            return res.status(400).json({
                message: "Topics must be provided as an array."
            });
        }

        const report = detectWeakness(topics);

        res.status(200).json({
            message: "Weakness report generated successfully!",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to generate weakness report.",
            error: error.message
        });
    }
};
const getStudyPlan = (req, res) => {
    try {
        const { topics, dailyHours, examDate } = req.body;

        if (!Array.isArray(topics) || !dailyHours || !examDate) {
            return res.status(400).json({
                message: "Please provide topics, daily hours and exam date."
            });
        }

        const plan = generateStudyPlan(
            topics,
            dailyHours,
            examDate
        );

        if (typeof plan === "string") {
            return res.status(400).json({
                message: plan
            });
        }

        res.status(200).json({
            message: "Study plan generated successfully!",
            plan
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to generate study plan.",
            error: error.message
        });
    }
};
const getReadinessReport = (req, res) => {
    try {
        const { score, syllabusCompletion, confidence } = req.body;

        if (
            score === undefined ||
            syllabusCompletion === undefined ||
            confidence === undefined
        ) {
            return res.status(400).json({
                message: "Please provide score, syllabus completion and confidence."
            });
        }

        const values = [score, syllabusCompletion, confidence];

        if (values.some(value =>
            typeof value !== "number" ||
            !Number.isFinite(value) ||
            value < 0 ||
            value > 100
        )) {
            return res.status(400).json({
                message: "All values must be numbers between 0 and 100."
            });
        }

        const report = predictReadiness(
            score,
            syllabusCompletion,
            confidence
        );

        res.status(200).json({
            message: "Readiness report generated successfully!",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to generate readiness report.",
            error: error.message
        });
    }
};

module.exports = {
    getWeaknessReport,
    getStudyPlan,
    getReadinessReport
};