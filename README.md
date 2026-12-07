# TaskFlow

A small, responsive task dashboard built with React, Vite, JavaScript, Context, and `useReducer`.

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

- Add, edit, complete, and confirm deletion of tasks.
- Store a title, optional description, priority, category, and optional due date.
- Filter by all, active, or completed tasks and search by title.
- Show overdue dates for incomplete tasks.
- Persist tasks and the light/dark theme in browser localStorage.
- Keep dashboard navigation on `/` and show a not-found page for other paths.
- Responsive sidebar, task list, and task form.
- Safely ignore malformed localStorage data and normalize old saved tasks.

## Project Structure

- `src/App.jsx` sets up the theme, task provider, and two routes.
- `src/context/TaskContext.jsx` loads and saves tasks and contains the four-action reducer.
- `src/hooks/useTasks.js` gives components a clear way to read task state and dispatch updates.
- `src/utils/taskUtils.js` contains task validation, date formatting, filtering, and statistics.
- `src/components/layout` contains the sidebar and page header.
- `src/components/tasks` contains the task form, rows, filters, list, and statistics.
- `src/pages` contains the dashboard and not-found screen.
- `src/index.css` contains all application styling; there are no Tailwind classes or utilities.

The form uses native HTML controls with custom CSS instead of generated shadcn components. This keeps styling dependency-free and avoids adding Tailwind, which is intentionally excluded from this project.

## State Model

Tasks are stored as an array. The reducer handles `ADD_TASK`, `UPDATE_TASK`, `DELETE_TASK`, and `TOGGLE_TASK`; each action returns a new state instead of mutating the existing array. The provider writes the updated task array to localStorage after changes.

## Interview Walkthrough

The app keeps task data and mutations in one Context provider. UI components call `useTasks()` and do not write to localStorage directly. The reducer has one case for each task operation, and each case returns a new array. The dashboard owns only temporary view state such as the active filter, search text, and whether the edit form is open. Date and filtering helpers live in `taskUtils.js`, so task rows stay focused on rendering.
