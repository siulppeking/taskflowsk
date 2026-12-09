const { body, param } = require('express-validator');
const { validateFields } = require('../utils/validator.util');

const createTaskValidator = [
    body('title')
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters'),

    body('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description must be at most 500 characters'),

    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Priority must be one of the following: low, medium, high'),

    body('dueDate')
        .optional()
        .isISO8601()
        .toDate()
        .withMessage('Due date must be a valid date'),

    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Status must be one of the following: pending, in-progress, completed'),

    validateFields
];

const updateTaskValidator = [
    body('title')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Title must be at most 100 characters'),

    body('description')
        .optional()
        .isLength({ min: 5, max: 500 })
        .withMessage('Description must be between 5 and 500 characters'),

    validateFields
];

const taskIdValidator = [
    param('id')
        .notEmpty()
        .withMessage('Task ID is required')
        .isMongoId()
        .withMessage('Task ID must be a valid Mongo ID'),

    validateFields
];

module.exports = {
    createTaskValidator,
    updateTaskValidator,
    taskIdValidator
};