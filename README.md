# Branch 6: Backend Mock Database & Axios API Services (eature/backend-api-services)

**Role:** Backend / API Integration Layer (Branch 6)

## Files in This Branch

| File | Description |
|---|---|
| db.json | JSON Server database containing courses, 	asks, and users collections (including demo student account student@campusflow.edu). |
| src/services/api.js | Base Axios instance configured with http://localhost:3001 and JSON headers. |
| src/services/authService.js | Authentication API calls (loginUser, egisterUser, updateUserProfile) against /users. |
| src/services/courseService.js | Courses REST API calls (GET, POST, PUT, DELETE) against /courses. |
| src/services/taskService.js | Tasks REST API calls (GET, POST, PUT, PATCH, DELETE) against /tasks. |
