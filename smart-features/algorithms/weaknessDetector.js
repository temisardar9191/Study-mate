function detectWeakness(topics) {

    return topics.map((topic) => {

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
}

const studentTopics = [
    {
        subject: "Computer Networks",
        chapter: "IP Addressing",
        score: 40,
        confidence: "Low"
    },
    {
        subject: "Programming",
        chapter: "Loops",
        score: 65,
        confidence: "Medium"
    },
    {
        subject: "Database",
        chapter: "SQL",
        score: 90,
        confidence: "High"
    }
];

const result = detectWeakness(studentTopics);

console.log("STUDENT WEAKNESS REPORT");
console.log(result);
const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3
};

result.sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
});

console.log("SORTED WEAKNESS REPORT");
console.table(result);