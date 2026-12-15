const QuizAttempt = require("../models/QuizAttempt");
const evaluateQuiz = require("../services/quizEngine");

const submitQuiz = async (req, res) => {
    try {
        const { studentAnswers } = req.body;

        if (!Array.isArray(studentAnswers)) {
            return res.status(400).json({
                message: "Student answers must be an array."
            });
        }

        const report = evaluateQuiz(studentAnswers);

        const attempt = await QuizAttempt.create({
            user: req.user.id,
            totalQuestions: report.totalQuestions,
            correctAnswers: report.correctAnswers,
            wrongAnswers: report.wrongAnswers,
            score: report.score,
            results: report.results
        });

        res.status(201).json({
            message: "Quiz submitted successfully!",
            report,
            attemptId: attempt._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Quiz submission failed.",
            error: error.message
        });
    }
};

const getQuizHistory = async (req, res) => {
    try {
        const attempts = await QuizAttempt.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Quiz history fetched successfully!",
            attempts
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch quiz history.",
            error: error.message
        });
    }
};

module.exports = {
    submitQuiz,
    getQuizHistory
};