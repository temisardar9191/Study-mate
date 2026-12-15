const Subject = require("../models/Subject");

// Create Subject
const createSubject = async (req, res) => {
    try {
        const { name, description, targetHours } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Subject name is required"
            });
        }

        const subject = await Subject.create({
            user: req.user.id,
            name,
            description,
            targetHours
        });

        res.status(201).json({
            message: "Subject created successfully",
            subject
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create subject",
            error: error.message
        });
    }
};

// Get logged-in user's subjects
const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Subjects fetched successfully",
            subjects
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch subjects",
            error: error.message
        });
    }
};

module.exports = { createSubject, getSubjects };