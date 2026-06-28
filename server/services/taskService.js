const Task = require('../models/Task');

// ─── READ ────────────────────────────────────────────────────────────────────

/**
 * Get tasks with filtering, sorting, text search, and pagination.
 */
async function getTasks({ status, priority, category, search, sort, page, limit }) {
  const query = {};

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (category) query.category = category;

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  // Overdue shortcut: tasks past dueDate that aren't completed/archived
  if (status === 'Overdue') {
    delete query.status;
    query.dueDate = { $lt: new Date() };
    query.status = { $nin: ['Completed', 'Archived'] };
  }

  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    dueDate: { dueDate: 1 },
    priority: { priority: -1 },
    order: { order: 1 },
  };
  const sortObj = sortMap[sort] || { order: 1, createdAt: -1 };

  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, parseInt(limit) || 20);
  const skip = (pageNum - 1) * limitNum;

  const [tasks, total] = await Promise.all([
    Task.find(query).sort(sortObj).skip(skip).limit(limitNum).lean(),
    Task.countDocuments(query),
  ]);

  return {
    tasks,
    pagination: {
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum,
    },
  };
}

async function getTaskById(id) {
  const task = await Task.findById(id);
  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }
  return task;
}

// ─── CREATE ──────────────────────────────────────────────────────────────────

async function createTask(data) {
  const count = await Task.countDocuments();
  return Task.create({ ...data, order: count });
}

// ─── UPDATE ──────────────────────────────────────────────────────────────────

async function updateTask(id, data) {
  const task = await Task.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }
  return task;
}

// ─── DELETE ──────────────────────────────────────────────────────────────────

async function deleteTask(id) {
  const task = await Task.findByIdAndDelete(id);
  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }
  return task;
}

// ─── STATUS TRANSITIONS ──────────────────────────────────────────────────────

async function archiveTask(id) {
  return updateTask(id, { status: 'Archived' });
}

async function restoreTask(id) {
  return updateTask(id, { status: 'Pending' });
}

async function completeTask(id) {
  return updateTask(id, { status: 'Completed', completedAt: new Date() });
}

// ─── ANALYTICS ───────────────────────────────────────────────────────────────

async function getAnalytics() {
  const now = new Date();

  const [statusCounts, priorityCounts, categoryCounts, recentCompletions] = await Promise.all([
    Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Task.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]),
    Task.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    // Completions per day for last 7 days
    Task.aggregate([
      {
        $match: {
          status: 'Completed',
          completedAt: { $gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  const overdue = await Task.countDocuments({
    dueDate: { $lt: now },
    status: { $nin: ['Completed', 'Archived'] },
  });

  const total = await Task.countDocuments();

  const toMap = (arr) =>
    arr.reduce((acc, { _id, count }) => {
      acc[_id] = count;
      return acc;
    }, {});

  return {
    total,
    overdue,
    byStatus: toMap(statusCounts),
    byPriority: toMap(priorityCounts),
    byCategory: toMap(categoryCounts),
    completionTrend: recentCompletions,
  };
}

// ─── REORDER ─────────────────────────────────────────────────────────────────

async function reorderTasks(orderedIds) {
  const ops = orderedIds.map((id, index) => ({
    updateOne: { filter: { _id: id }, update: { order: index } },
  }));
  await Task.bulkWrite(ops);
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  archiveTask,
  restoreTask,
  completeTask,
  getAnalytics,
  reorderTasks,
};
