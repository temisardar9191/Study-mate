function generateProgressReport(attempts) {

    if (attempts.length === 0) {
        return "No quiz attempts available.";
    }

    const totalScore = attempts.reduce(
        (sum, attempt) => sum + attempt.score,
        0
    );

    const averageScore = totalScore / attempts.length;

    const firstScore = attempts[0].score;
    const latestScore = attempts[attempts.length - 1].score;

    const improvement = latestScore - firstScore;

    let performance;

    if (averageScore >= 80) {
        performance = "Excellent";
    }
    else if (averageScore >= 60) {
        performance = "Good";
    }
    else {
        performance = "Needs Improvement";
    }

    return {
        totalQuizzes: attempts.length,
        averageScore: Math.round(averageScore),
        firstScore: firstScore,
        latestScore: latestScore,
        improvement: improvement,
        performance: performance
    };
}

const quizAttempts = [
    { score: 40 },
    { score: 55 },
    { score: 70 },
    { score: 85 }
];

const report = generateProgressReport(quizAttempts);

console.log("STUDENT PROGRESS REPORT");
console.table(report);
