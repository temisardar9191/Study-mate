function detectWeakness(topics) {

    const result = topics.map((topic) => {

        let priority;

        if (topic.score < 50 || topic.confidence === "Low") {
            priority = "High";
        }
        else if (topic.score < 75 || topic.confidence === "Medium") {
            priority = "Medium";
        }
        else {
            priority = "Low";
        }

        return {
            subject: topic.subject,
            chapter: topic.chapter,
            score: topic.score,
            priority: priority
        };
    });

    const priorityOrder = {
        High: 1,
        Medium: 2,
        Low: 3
    };

    result.sort((a, b) => {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    return result;
}

module.exports = detectWeakness;