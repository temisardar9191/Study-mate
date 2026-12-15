const questions = require("../data/quizData");

function evaluateQuiz(studentAnswers) {

    let correct = 0;
    let wrong = 0;

    const results = questions.map((question, index) => {

        const studentAnswer = studentAnswers[index];

        const isCorrect =
            studentAnswer === question.correctAnswer;

        if (isCorrect) {
            correct++;
        } else {
            wrong++;
        }

        return {
            question: question.question,
            studentAnswer: studentAnswer || "Not Answered",
            correctAnswer: question.correctAnswer,
            result: isCorrect ? "Correct" : "Wrong",
            topic: question.topic
        };
    });

    const score = Math.round(
        (correct / questions.length) * 100
    );

    return {
        totalQuestions: questions.length,
        correctAnswers: correct,
        wrongAnswers: wrong,
        score,
        results
    };
}

module.exports = evaluateQuiz;