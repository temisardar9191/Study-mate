const questions = require("./quizData");

function evaluateQuiz(questions, studentAnswers) {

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
        score: score,
        results: results
    };
}

const studentAnswers = [
    "Central Processing Unit",
    "HTML",
    "SQL"
];

const report = evaluateQuiz(questions, studentAnswers);

console.log("SMART QUIZ RESULT");
console.log(JSON.stringify(report, null, 2));