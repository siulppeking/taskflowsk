const express = require('express');
const {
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
} = require('../controllers/task.controller');
const {
    createTaskValidator,
    taskIdValidator,
    updateTaskValidator
} = require('../validators/task.validator');

const taskRouter = express.Router();

taskRouter.get('/', findAllTasks);
taskRouter.get('/search', findAllTasksByTitle);
taskRouter.get('/filter', findAllTasksByStatusAndPriority);
taskRouter.get('/dashboard', dashboard);
taskRouter.post('/', createTaskValidator, createTask);
taskRouter.get('/:id', taskIdValidator, findTaskById);
taskRouter.put('/:id', taskIdValidator, updateTaskValidator, updateTask);
taskRouter.delete('/:id', taskIdValidator, deleteTask);
taskRouter.put('/:id/in-progress', taskIdValidator, inProgressTask);
taskRouter.put('/:id/completed', taskIdValidator, completedTask);

module.exports = taskRouter;