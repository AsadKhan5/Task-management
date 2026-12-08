import { addDaysToDate, createTaskId, getTodayDate } from './taskUtils.js'

function isoDaysAgo(days) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

function seedTask({ title, description, priority, category, status, dueDateOffset, createdDaysAgo, updatedDaysAgo, completedDaysAgo }) {
  const createdAt = isoDaysAgo(createdDaysAgo)
  const completedAt = completedDaysAgo != null ? isoDaysAgo(completedDaysAgo) : null
  const updatedAt = updatedDaysAgo != null ? isoDaysAgo(updatedDaysAgo) : (completedAt ?? createdAt)

  return {
    id: createTaskId(),
    title,
    description,
    priority,
    category,
    status,
    dueDate: dueDateOffset != null ? addDaysToDate(getTodayDate(), dueDateOffset) : '',
    isArchived: false,
    archivedAt: null,
    createdAt,
    updatedAt,
    completedAt,
  }
}

// First-run sample data so the dashboard, charts, and filters have something
// meaningful to show. Only used when no tasks have been saved yet.
export function createSeedTasks() {
  return [
    seedTask({ title: 'Plan Q1 product roadmap', description: 'Draft goals and milestones for next quarter.', priority: 'high', category: 'Work', status: 'pending', dueDateOffset: 5, createdDaysAgo: 6 }),
    seedTask({ title: 'Submit tax documents', description: 'Gather receipts and file with the accountant.', priority: 'high', category: 'Work', status: 'pending', dueDateOffset: -3, createdDaysAgo: 8 }),
    seedTask({ title: 'Renew car insurance', description: 'Compare quotes before the policy expires.', priority: 'medium', category: 'Personal', status: 'pending', dueDateOffset: 2, createdDaysAgo: 4 }),
    seedTask({ title: 'Read "Atomic Habits"', description: 'Finish the last three chapters.', priority: 'low', category: 'Personal', status: 'pending', createdDaysAgo: 10 }),
    seedTask({ title: 'Organize garage', description: 'Sort tools and donate what is unused.', priority: 'low', category: 'Personal', status: 'pending', dueDateOffset: 12, createdDaysAgo: 9 }),

    seedTask({ title: 'Redesign landing page', description: 'Apply the new brand guidelines to the hero section.', priority: 'high', category: 'Work', status: 'in-progress', dueDateOffset: 4, createdDaysAgo: 5, updatedDaysAgo: 1 }),
    seedTask({ title: 'Refactor authentication module', description: 'Simplify the token refresh flow.', priority: 'medium', category: 'Work', status: 'in-progress', dueDateOffset: -1, createdDaysAgo: 7, updatedDaysAgo: 2 }),
    seedTask({ title: 'Prepare client presentation', description: 'Build slides for the Friday review call.', priority: 'high', category: 'Work', status: 'in-progress', dueDateOffset: 1, createdDaysAgo: 3, updatedDaysAgo: 1 }),
    seedTask({ title: 'Learn TypeScript fundamentals', description: 'Work through the official handbook.', priority: 'medium', category: 'Study', status: 'in-progress', dueDateOffset: 14, createdDaysAgo: 2 }),

    seedTask({ title: 'Fix critical login bug', description: 'Resolve the session timeout issue on Safari.', priority: 'high', category: 'Work', status: 'completed', createdDaysAgo: 6, completedDaysAgo: 1 }),
    seedTask({ title: 'Write unit tests for API', description: 'Cover the new task endpoints.', priority: 'medium', category: 'Work', status: 'completed', createdDaysAgo: 7, completedDaysAgo: 2 }),
    seedTask({ title: 'Weekly grocery shopping', description: 'Pick up essentials for the week.', priority: 'low', category: 'Personal', status: 'completed', createdDaysAgo: 4, completedDaysAgo: 3 }),
    seedTask({ title: 'Submit monthly expense report', description: 'Attach receipts and send to finance.', priority: 'medium', category: 'Work', status: 'completed', createdDaysAgo: 9, completedDaysAgo: 5 }),
    seedTask({ title: 'Morning 5k run', description: 'Keep up the training streak.', priority: 'low', category: 'Personal', status: 'completed', createdDaysAgo: 8, completedDaysAgo: 6 }),
  ]
}
