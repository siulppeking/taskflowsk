const Task = require("../models/task.model");

const findAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        const tasksResponse = tasks.map((task) => ({
            id: task._id,
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate,
            status: task.status,
        }));
        res.status(200).json(tasksResponse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate, status } = req.body;

        if(priority && !['low', 'medium', 'high'].includes(priority)) {
            return res.status(400).json({ message: "Priority must be one of the following: low, medium, high" });
        }

        if(dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({ message: "Due date must be a valid date" });
        }

        if (dueDate && new Date(dueDate) < new Date()) {
            return res.status(400).json({ message: "Due date cannot be in the past" });
        }

        if(status && !['pending', 'in-progress', 'completed'].includes(status)) {
            return res.status(400).json({ message: "Status must be one of the following: pending, in-progress, completed" });
        }

        const newTask = new Task({
            title,
            description: description || null,
            priority: priority || undefined,
            dueDate: dueDate || null,
            status: status || undefined,
        });

        console.log(newTask);
        


        const savedTask = await newTask.save();

        res.status(201).json({
            id: savedTask._id,
            title: savedTask.title,
            description: savedTask.description,
            priority: savedTask.priority,
            dueDate: savedTask.dueDate,
            status: savedTask.status,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            id: task._id,
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate,
            status: task.status,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority, dueDate, status } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { title, description, priority, dueDate, status },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            id: updatedTask._id,
            title: updatedTask.title,
            description: updatedTask.description,
            priority: updatedTask.priority,
            dueDate: updatedTask.dueDate,
            status: updatedTask.status,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const inProgressTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (task.status === "in-progress") {
            return res.status(409).json({ message: "Task is already in progress" });
        }

        task.status = "in-progress";
        const updatedTask = await task.save();

        res.status(200).json({
            id: updatedTask._id,
            title: updatedTask.title,
            description: updatedTask.description,
            priority: updatedTask.priority,
            dueDate: updatedTask.dueDate,
            status: updatedTask.status,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const completedTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (task.status === "completed") {
            return res.status(409).json({ message: "Task is already completed" });
        }

        task.status = "completed";
        const updatedTask = await task.save();

        res.status(200).json({
            id: updatedTask._id,
            title: updatedTask.title,
            description: updatedTask.description,
            priority: updatedTask.priority,
            dueDate: updatedTask.dueDate,
            status: updatedTask.status,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findAllTasksByTitle = async (req, res) => {
    try {
        const { title } = req.query;

        const tasks = await Task.find({ title: { $regex: title, $options: 'i' } }).sort({ createdAt: -1 });

        const tasksResponse = tasks.map((task) => ({
            id: task._id,
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate,
            status: task.status,
        }));

        res.status(200).json(tasksResponse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const findAllTasksByStatusAndPriority = async (req, res) => {
    try {
        const { status, priority } = req.query;

        const tasks = await Task.find({ status, priority }).sort({ createdAt: -1 });

        const tasksResponse = tasks.map((task) => ({
            id: task._id,
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate,
            status: task.status,
        }));

        res.status(200).json(tasksResponse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const dashboard = async (req, res) => {
    try {
        const [
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks
        ] = await Promise.all([
            Task.countDocuments({}),
            Task.countDocuments({ status: 'pending' }),
            Task.countDocuments({ status: 'in-progress' }),
            Task.countDocuments({ status: 'completed' })
        ]);

        res.status(200).json({
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    findAllTasks,
    createTask,
    findTaskById,
    updateTask,
    deleteTask,

    inProgressTask,
    completedTask,
    findAllTasksByTitle,
    findAllTasksByStatusAndPriority,

    dashboard
};