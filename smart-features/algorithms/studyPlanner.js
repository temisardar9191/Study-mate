function generateStudyPlan(topics, dailyHours, examDate) {

    const today = new Date();
    const exam = new Date(examDate);

    today.setHours(0, 0, 0, 0);
    exam.setHours(0, 0, 0, 0);

    const remainingDays = Math.ceil(
        (exam - today) / (1000 * 60 * 60 * 24)
    );

    if (remainingDays <= 0 || dailyHours <= 0 || topics.length === 0) {
        return "Please enter valid study details.";
    }

    const weights = {
        High: 50,
        Medium: 30,
        Low: 20
    };

    const totalWeight = topics.reduce(
        (sum, topic) => sum + (weights[topic.priority] || 0),
        0
    );

    if (totalWeight === 0) {
        return "Invalid topic priorities.";
    }

    const dailyMinutes = dailyHours * 60;

    const topicTimes = topics.map(topic => ({
        ...topic,
        remainingMinutes: Math.round(
            dailyMinutes * weights[topic.priority] / totalWeight
        )
    }));

    const plan = [];

    for (let day = 1; day <= remainingDays; day++) {

        const dailyTasks = topicTimes
            .filter(topic => topic.remainingMinutes > 0)
            .map(topic => {
                const allocated = Math.min(
                    topic.remainingMinutes,
                    dailyMinutes
                );

                topic.remainingMinutes -= allocated;

                return {
                    subject: topic.subject,
                    chapter: topic.chapter,
                    priority: topic.priority,
                    studyMinutes: allocated
                };
            });

        if (dailyTasks.length === 0) break;

        plan.push({
            day: day,
            tasks: dailyTasks
        });
    }

    return plan;
}

const topics = [
    {
        subject: "Computer Networks",
        chapter: "IP Addressing",
        priority: "High"
    },
    {
        subject: "Programming",
        chapter: "Loops",
        priority: "Medium"
    },
    {
        subject: "Database",
        chapter: "SQL",
        priority: "Low"
    }
];

const plan = generateStudyPlan(
    topics,
    2,
    "2027-01-10"
);

console.log("COMPLETE STUDY TIMETABLE");
console.log(JSON.stringify(plan, null, 2));