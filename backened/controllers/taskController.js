const Task = require("../models/task");

// Create a new study task
const createTask = async (req, res) => {
    try {
        const { title, description, subject, dueDate, priority } = req.body;

        if (!title || !subject || !dueDate) {
            return res.status(400).json({
                message: "Title, subject and due date are required"
            });
        }

        const task = await Task.create({
            user: req.user.id,
            title,
            description,
            subject,
            dueDate,
            priority
        });

        res.status(201).json({
            message: "Study task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create task",
            error: error.message
        });
    }
};

// Get logged-in user's tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks",
            error: error.message
        });
    }
};
// Update an existing study task
const updateTask = async (req, res) => {
    try {
        const { title, description, subject, dueDate, priority, status } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title,
                description,
                subject,
                dueDate,
                priority,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
};

// Delete a study task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete task",
            error: error.message
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};