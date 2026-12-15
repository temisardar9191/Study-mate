const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        correctAnswers: {
            type: Number,
            required: true
        },

        wrongAnswers: {
            type: Number,
            required: true
        },

        score: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        results: [
            {
                question: String,
                studentAnswer: String,
                correctAnswer: String,
                result: {
                    type: String,
                    enum: ["Correct", "Wrong"]
                },
                topic: String
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "QuizAttempt",
    quizAttemptSchema
);