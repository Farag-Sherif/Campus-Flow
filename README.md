# Branch 5: Tasks Management, Filters & Kanban Board (`feature/tasks-and-kanban`)

**Role:** React Tasks & Kanban Module (Student 5)

## Files in This Branch

| File | Description |
|---|---|
| `src/context/TasksContext.jsx` | Tasks Context (`useTasks`) managing tasks state, CRUD operations, `PATCH` status updates, and toast notifications. |
| `src/components/tasks/TaskCard.jsx` | Status-tinted task card (`--todo`, `--inprogress`, `--completed`) with distinct background, border, and top accent per status, completion check icon, priority badge, due date, custom `Select` status switcher, Edit, and Delete actions. |
| `src/components/tasks/TaskFilters.jsx` | Combined search, custom `Select` filter dropdowns (status, priority, course), and sort (due date, priority) toolbar with `useRef` search focus. |
| `src/components/tasks/TaskForm.jsx` | Modal form for adding and editing tasks with custom `Select` dropdowns, strict `YYYY-MM-DD` due-date validation, and `useRef` auto-focus. |
| `src/pages/Tasks.jsx` | Tasks page featuring **List View** and **Board (Kanban) View** toggle (`To Do`, `In Progress`, `Completed` columns), filtering, and sorting. |
| `src/pages/TaskDetails.jsx` | Dynamic route (`/tasks/:id`) displaying full task details, custom `Select` inline status update, edit modal, and delete confirmation. |
