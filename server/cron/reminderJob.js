const cron = require('node-cron');
const Task = require('../models/Task');
const { sendEmail } = require('../services/emailService');

// ─── 24-Hour Reminder ─────────────────────────────────────────────────────────

async function send24hrReminders() {
  try {
    const now = new Date();
    const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const tasks = await Task.find({
      reminderEnabled: true,
      reminderSent: false,
      dueDate: { $gte: now, $lte: in24h },
      status: { $nin: ['Completed', 'Archived'] },
    });

    console.log(`⏰ [CRON] 24hr reminders: ${tasks.length} tasks`);

    for (const task of tasks) {
      if (!task.userEmail) continue;
      await sendEmail({
        to: task.userEmail,
        subject: '⏰ Reminder: Your Task is Due Tomorrow',
        template: 'reminder24hr',
        data: task,
      });
      await Task.findByIdAndUpdate(task._id, { reminderSent: true });
    }
  } catch (err) {
    console.error('❌ [CRON] 24hr reminder error:', err.message);
  }
}

// ─── Overdue Notifications ───────────────────────────────────────────────────

async function sendOverdueNotifications() {
  try {
    const now = new Date();
    const tasks = await Task.find({
      reminderEnabled: true,
      overdueSent: false,
      dueDate: { $lt: now },
      status: { $nin: ['Completed', 'Archived'] },
    });

    console.log(`🔴 [CRON] Overdue notifications: ${tasks.length} tasks`);

    for (const task of tasks) {
      if (!task.userEmail) continue;
      await sendEmail({
        to: task.userEmail,
        subject: '🔴 Overdue Alert: Task Past Due Date',
        template: 'overdue',
        data: task,
      });
      await Task.findByIdAndUpdate(task._id, { overdueSent: true });
    }
  } catch (err) {
    console.error('❌ [CRON] Overdue notification error:', err.message);
  }
}

// ─── Daily Summary (9AM) ─────────────────────────────────────────────────────

async function sendDailySummary() {
  try {
    // Group tasks by userEmail to send each user their own digest
    const emailGroups = await Task.aggregate([
      { $match: { userEmail: { $exists: true, $ne: '' }, status: { $nin: ['Archived'] } } },
      { $group: { _id: '$userEmail', userName: { $first: '$userName' }, tasks: { $push: '$$ROOT' } } },
    ]);

    console.log(`📋 [CRON] Daily summary: ${emailGroups.length} users`);

    for (const group of emailGroups) {
      const pending = group.tasks.filter((t) => t.status === 'Pending').length;
      const inProgress = group.tasks.filter((t) => t.status === 'In Progress').length;
      const overdue = group.tasks.filter(
        (t) => new Date(t.dueDate) < new Date() && !['Completed', 'Archived'].includes(t.status)
      ).length;

      await sendEmail({
        to: group._id,
        subject: '📋 Your Daily TaskForge Summary',
        template: 'dailySummary',
        data: {
          userName: group.userName || 'Taskmaster',
          total: group.tasks.length,
          pending,
          inProgress,
          overdue,
          date: new Date().toLocaleDateString(),
        },
      });
    }
  } catch (err) {
    console.error('❌ [CRON] Daily summary error:', err.message);
  }
}

// ─── Weekly Report (8AM Sunday) ─────────────────────────────────────────────

async function sendWeeklyReport() {
  try {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const emailGroups = await Task.aggregate([
      { $match: { userEmail: { $exists: true, $ne: '' } } },
      { $group: { _id: '$userEmail', userName: { $first: '$userName' }, tasks: { $push: '$$ROOT' } } },
    ]);

    console.log(`📊 [CRON] Weekly report: ${emailGroups.length} users`);

    for (const group of emailGroups) {
      const completedThisWeek = group.tasks.filter(
        (t) => t.status === 'Completed' && new Date(t.completedAt) >= weekAgo
      ).length;
      const totalActive = group.tasks.filter((t) => !['Archived'].includes(t.status)).length;
      const overdue = group.tasks.filter(
        (t) => new Date(t.dueDate) < new Date() && !['Completed', 'Archived'].includes(t.status)
      ).length;

      await sendEmail({
        to: group._id,
        subject: '📊 Your Weekly TaskForge Report',
        template: 'weeklyReport',
        data: {
          userName: group.userName || 'Taskmaster',
          completedThisWeek,
          totalActive,
          overdue,
          weekStart: weekAgo.toLocaleDateString(),
          weekEnd: new Date().toLocaleDateString(),
        },
      });
    }
  } catch (err) {
    console.error('❌ [CRON] Weekly report error:', err.message);
  }
}

// ─── Schedule ─────────────────────────────────────────────────────────────────

function startCronJobs() {
  cron.schedule('0 * * * *', send24hrReminders);       // Every hour
  cron.schedule('0 * * * *', sendOverdueNotifications); // Every hour
  cron.schedule('0 9 * * *', sendDailySummary);         // 9AM daily
  cron.schedule('0 8 * * 0', sendWeeklyReport);         // 8AM Sunday
  console.log('⏱️  Cron jobs started');
}

module.exports = { startCronJobs };
