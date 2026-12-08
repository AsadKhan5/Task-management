# TaskFlow

A premium-styled task management dashboard built with React, Vite, JavaScript, Context, and `useReducer`.

## Setup

To create a fresh copy from Windows PowerShell:

```powershell
npm create vite@latest task-management-app -- --template react
Set-Location .\task-management-app
npm install
npm install react-router-dom lucide-react @fontsource-variable/geist
npm run dev
```

For this checkout, install the locked dependencies and start Vite:

```powershell
npm install
npm run dev
```

Run the production build and lint checks with:

```powershell
npm run build
npm run lint
```

## Features

- Dedicated Dashboard with total/completed/pending/in-progress/overdue stats, completion rate,
  a 7-day completion chart, priority distribution, recent activity, and upcoming deadlines.
- All Tasks page with compact list and card views, search, status/priority/due-date filters, and
  sorting by created date, due date, or priority.
- Inline status and priority quick-edit, a read-only task detail view, and a full edit form.
- Archive any task from its actions menu; archived tasks leave active lists and dashboard stats,
  and can be restored or permanently deleted from the dedicated Archived Tasks page.
- Settings page for theme, default task layout, exporting tasks as JSON, and clearing archived or
  all tasks (with confirmation).
- Toast notifications for success/error feedback and confirmation dialogs before destructive actions.
- Collapsible, fixed sidebar with active-route highlighting; fully responsive down to mobile.
- Persists tasks, theme, sidebar collapse state, and view preference in browser localStorage.
- Safely ignores malformed localStorage data and normalizes old saved tasks (including migrating
  the legacy `completed` boolean to the `status` field).

## Project Structure

- `src/App.jsx` sets up the theme, toast/task providers, and nested routes under `AppLayout`.
- `src/components/layout/AppLayout.jsx` renders the sidebar, header, and the shared add/edit task
  modal, and exposes `onEditTask`/`onAddTask` to pages via router outlet context.
- `src/context/TaskContext.jsx` loads and saves tasks and contains the reducer (add/update/status/
  archive/restore/delete/clear actions).
- `src/context/ToastContext.jsx` + `src/hooks/useToast.js` provide app-wide toast notifications.
- `src/hooks/useTasks.js` gives components a clear way to read task state and dispatch updates.
- `src/utils/taskUtils.js` contains task validation, date formatting, filtering, sorting, stats,
  and dashboard data helpers (weekly completions, priority distribution, recent activity, upcoming
  deadlines).
- `src/components/layout` contains the sidebar, header, and app shell.
- `src/components/tasks` contains the task form, detail modal, compact list/card item, toolbar
  (search/filter/sort/view toggle), actions menu, and status/priority quick-edit selects.
- `src/components/dashboard` contains the stat card, weekly chart, priority distribution, recent
  activity, and upcoming deadlines widgets used only on the Dashboard page.
- `src/components/common` contains the reusable confirm dialog and empty state.
- `src/pages` contains Dashboard, Tasks, Archived, Settings, and the not-found screen.
- `src/index.css` contains all application styling; there are no Tailwind classes or utilities.

The form uses native HTML controls with custom CSS instead of generated shadcn components. This keeps styling dependency-free and avoids adding Tailwind, which is intentionally excluded from this project.

## State Model

Tasks are stored as an array. Each task has `status` (`pending` / `in-progress` / `completed`),
`isArchived` + `archivedAt`, and `createdAt`/`updatedAt`/`completedAt` timestamps. The reducer
handles `ADD_TASK`, `UPDATE_TASK`, `SET_STATUS`, `ARCHIVE_TASK`, `RESTORE_TASK`, `DELETE_TASK`,
`CLEAR_ARCHIVED`, and `CLEAR_ALL`; each case returns a new array instead of mutating state. The
provider writes the updated task array to localStorage after every change.

## Interview Walkthrough

The app keeps task data and mutations in one Context provider. UI components call `useTasks()` and
do not write to localStorage directly. The reducer has one case per task operation, and each case
returns a new array. Pages own only their own view state (filters, search text, sort order, selected
task, pending confirmation); shared "add/edit task" modal state lives in `AppLayout` since the header's
Add Task button is available from multiple pages. Date, filtering, sorting, and statistics helpers
live in `taskUtils.js`, so task rows and dashboard widgets stay focused on rendering.
