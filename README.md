# Branch 5: Tasks Management, Filters & Kanban Board (eature/tasks-and-kanban)

**Role:** React Tasks & Kanban Module (Student 5)

## Files in This Branch

| File | Description |
|---|---|
| src/context/TasksContext.jsx | Tasks Context (useTasks) managing tasks state, CRUD operations, PATCH status updates, and toast notifications. |
| src/components/tasks/TaskCard.jsx | Task card supporting both full List mode and compact Kanban mode, with priority badge, due date, inline status selector, Edit, and Delete actions. |
| src/components/tasks/TaskFilters.jsx | Combined search, filter (status, priority, course), and sort (due date, priority) toolbar with useRef search focus. |
| src/components/tasks/TaskForm.jsx | Modal form for adding and editing tasks with strict YYYY-MM-DD due-date validation and useRef auto-focus. |
| src/pages/Tasks.jsx | Tasks page featuring **List View** and **Board (Kanban) View** toggle (To Do, In Progress, Completed columns), filtering, and sorting. |
| src/pages/TaskDetails.jsx | Dynamic route (/tasks/:id) displaying full task details, inline status updates, edit modal, and delete confirmation. |
