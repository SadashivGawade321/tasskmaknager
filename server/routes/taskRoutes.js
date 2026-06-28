const express = require('express');
const { body, param, query } = require('express-validator');
const router = express.Router();
const ctrl = require('../controllers/taskController');
const validate = require('../middlewares/validate');

// ─── Validation Rules ─────────────────────────────────────────────────────────

const taskCreateRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }),
  body('description').optional().isLength({ max: 2000 }),
  body('category')
    .optional()
    .isIn(['Work', 'Personal', 'Design', 'Development', 'Marketing', 'Research', 'Other']),
  body('priority').optional().isIn(['Low', 'Medium', 'High', 'Critical']),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed', 'Archived']),
  body('dueDate').notEmpty().withMessage('Due date is required').isISO8601().toDate(),
  body('userEmail').optional().isEmail().withMessage('Invalid email'),
];

const taskUpdateRules = [
  body('title').optional().trim().notEmpty().isLength({ max: 150 }),
  body('description').optional().isLength({ max: 2000 }),
  body('category')
    .optional()
    .isIn(['Work', 'Personal', 'Design', 'Development', 'Marketing', 'Research', 'Other']),
  body('priority').optional().isIn(['Low', 'Medium', 'High', 'Critical']),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed', 'Archived']),
  body('dueDate').optional().isISO8601().toDate(),
  body('userEmail').optional().isEmail(),
];

// ─── Routes ───────────────────────────────────────────────────────────────────

// Analytics (must be before /:id to avoid param collision)
router.get('/analytics/summary', ctrl.getAnalytics);

// Reorder (must be before /:id)
router.patch('/reorder', ctrl.reorderTasks);

// CRUD
router.get('/', ctrl.getTasks);
router.get('/:id', ctrl.getTask);
router.post('/', taskCreateRules, validate, ctrl.createTask);
router.put('/:id', taskUpdateRules, validate, ctrl.updateTask);
router.delete('/:id', ctrl.deleteTask);

// Status transitions
router.patch('/:id/archive', ctrl.archiveTask);
router.patch('/:id/restore', ctrl.restoreTask);
router.patch('/:id/complete', ctrl.completeTask);

module.exports = router;
