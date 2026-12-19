# Branch 6: Backend Mock Database & Axios API Services (`feature/backend-api-services`)

**Role:** Backend / API Integration Layer (Branch 6)

> `authService.js` has been removed as part of removing the login/authentication flow.

## Files in This Branch

| File | Description |
|---|---|
| `db.json` | JSON Server database containing `courses` and `tasks` collections. |
| `src/services/api.js` | Base Axios instance configured with `http://localhost:3001` and JSON headers. |
| `src/services/courseService.js` | Courses REST API calls (`GET`, `POST`, `PUT`, `DELETE`) against `/courses`. |
| `src/services/taskService.js` | Tasks REST API calls (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) against `/tasks`. |
