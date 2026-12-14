function predictReadiness(score, syllabusCompletion, confidence) {

    const readiness = Math.round(
        (score * 0.4) +
        (syllabusCompletion * 0.4) +
        (confidence * 0.2)
    );

    let status;

    if (readiness >= 80) {
        status = "Ready for Exam";
    }
    else if (readiness >= 60) {
        status = "Almost Ready";
    }
    else {
        status = "Needs More Preparation";
    }

    return {
        readinessPercentage: readiness,
        examStatus: status
    };
}

const result = predictReadiness(
    80,
    70,
    75
);

console.log("EXAM READINESS REPORT");
console.table(result);
