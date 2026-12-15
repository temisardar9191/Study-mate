const Task = require("../models/task");
const Subject = require("../models/Subject");
const QuizAttempt = require("../models/QuizAttempt");

const getDashboard = async (req, res) => {
    try {
        const userId = req.user.id;

        const totalTasks = await Task.countDocuments({ user: userId });

        const pendingTasks = await Task.countDocuments({
            user: userId,
            status: "Pending"
        });

        const completedTasks = await Task.countDocuments({
            user: userId,
            status: "Completed"
        });

        const totalSubjects = await Subject.countDocuments({
            user: userId
        });

        const quizAttempts = await QuizAttempt.find({
            user: userId
        });

        const totalQuizAttempts = quizAttempts.length;

        const averageQuizScore = totalQuizAttempts > 0
            ? Math.round(
                quizAttempts.reduce((sum, quiz) => sum + quiz.score, 0)
                / totalQuizAttempts
            )
            : 0;

        res.status(200).json({
            message: "Dashboard data fetched successfully!",
            dashboard: {
                totalTasks,
                pendingTasks,
                completedTasks,
                totalSubjects,
                totalQuizAttempts,
                averageQuizScore
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Dashboard data failed.",
            error: error.message
        });
    }
};

module.exports = { getDashboard };