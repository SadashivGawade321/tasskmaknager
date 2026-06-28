const asyncHandler = require('../utils/asyncHandler');
const taskService = require('../services/taskService');
const { sendEmail } = require('../services/emailService');

// ─── GET /api/tasks ──────────────────────────────────────────────────────────
exports.getTasks = asyncHandler(async (req, res) => {
  const { status, priority, category, search, sort, page, limit } = req.query;
  const result = await taskService.getTasks({ status, priority, category, search, sort, page, limit });
  res.json({ success: true, ...result, message: 'Tasks retrieved' });
});

// ─── GET /api/tasks/analytics/summary ───────────────────────────────────────
exports.getAnalytics = asyncHandler(async (req, res) => {
  const data = await taskService.getAnalytics();
  res.json({ success: true, data, message: 'Analytics retrieved' });
});

// ─── GET /api/tasks/:id ──────────────────────────────────────────────────────
exports.getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id);
  res.json({ success: true, data: task, message: 'Task retrieved' });
});

// ─── POST /api/tasks ─────────────────────────────────────────────────────────
exports.createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.status(201).json({ success: true, data: task, message: 'Task created' });
});

// ─── PUT /api/tasks/:id ──────────────────────────────────────────────────────
exports.updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  res.json({ success: true, data: task, message: 'Task updated' });
});

// ─── DELETE /api/tasks/:id ───────────────────────────────────────────────────
exports.deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id);
  res.json({ success: true, data: null, message: 'Task deleted' });
});

// ─── PATCH /api/tasks/:id/archive ────────────────────────────────────────────
exports.archiveTask = asyncHandler(async (req, res) => {
  const task = await taskService.archiveTask(req.params.id);
  res.json({ success: true, data: task, message: 'Task archived' });
});

// ─── PATCH /api/tasks/:id/restore ────────────────────────────────────────────
exports.restoreTask = asyncHandler(async (req, res) => {
  const task = await taskService.restoreTask(req.params.id);
  res.json({ success: true, data: task, message: 'Task restored' });
});

// ─── PATCH /api/tasks/:id/complete ───────────────────────────────────────────
exports.completeTask = asyncHandler(async (req, res) => {
  const task = await taskService.completeTask(req.params.id);

  // Trigger completion email if user has email
  if (task.userEmail) {
    sendEmail({
      to: task.userEmail,
      subject: '✅ Task Completed — Great Work!',
      template: 'completed',
      data: task,
    }).catch((err) => console.error('Email error:', err.message));
  }

  res.json({ success: true, data: task, message: 'Task marked complete' });
});

// ─── PATCH /api/tasks/reorder ────────────────────────────────────────────────
exports.reorderTasks = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  await taskService.reorderTasks(orderedIds);
  res.json({ success: true, data: null, message: 'Tasks reordered' });
});
