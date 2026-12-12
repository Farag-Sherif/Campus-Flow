# Campus Flow — Student Productivity Platform

A modern, full-featured React.js web application that helps university students organize courses, manage academic tasks, track upcoming deadlines, and monitor study progress. Inspired by **Notion**, **Todoist**, **Trello**, and **MyStudyLife**.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Branch & Team Structure](#branch--team-structure)
- [API Endpoints (JSON Server)](#api-endpoints-json-server)
- [Getting Started](#getting-started)
- [Demo Credentials](#demo-credentials)

---

## Features

### 1. Authentication & Protected Routes
- **Login & Registration** (`/login`, `/register`) backed by `json-server` (`/users`) and `localStorage` session persistence.
- Client-side validation, password visibility toggle, `useRef` auto-focus, and a **Fill Demo Student** quick-login button.
- Route protection via `ProtectedRoute` redirecting unauthenticated users to `/login`.

### 2. Dashboard
- Personalized welcome header with quick actions (`View Courses`, `New Task`).
- KPI stat cards for **Total Courses**, **Total Tasks**, **In Progress**, and **Completed**.
- Visual task status breakdown progress bars (`To Do`, `In Progress`, `Completed`).
- **Upcoming Deadlines** (next 5 non-completed tasks sorted by due date) and **Recently Updated Tasks**.

### 3. Courses Management
- View all courses with course code badges, instructor info, descriptions, and real-time task completion progress bars.
- Add, edit, and delete courses (with automatic cleanup of associated tasks).
- **Course Details** (`/courses/:id`) displaying course metadata and all associated tasks, with inline task creation and deletion.

### 4. Tasks Management & Kanban Board
- Switch seamlessly between **List View** (Todoist-style) and **Board / Kanban View** (Trello-style columns: `To Do`, `In Progress`, `Completed`).
- Add, edit, and delete tasks with strict due-date validation (`YYYY-MM-DD`).
- Inline status updates using HTTP `PATCH`, plus a dedicated **Task Details** (`/tasks/:id`) page.
- Multi-criteria **Search, Filtering & Sorting**: search by title, filter by status, priority (`Low`, `Medium`, `High`), and course, and sort by due date or priority.

### 5. User Profile, Settings & Theme
- **Profile** (`/profile`): Edit student name, email, university, major, academic year, and avatar URL (with initials fallback).
- **Settings** (`/settings`): Instant **Light Mode** & **Dark Mode** switching persisted in `localStorage`.
- **Toast Notifications** (`ToastContext`) for non-blocking success, error, and info feedback.
- **Bonus React Features**: Reusable `Modal` and `ConfirmDialog` rendered via `ReactDOM.createPortal` into `#modal-root`, plus `useRef` automatic input focusing across forms and dialogs.

---

## Tech Stack

- **Frontend:** React 18, React Router v6, Context API + Custom Hooks
- **HTTP Client:** Axios (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- **Icons:** `@phosphor-icons/react`
- **Typography:** Geist & Geist Mono
- **Mock Backend:** `json-server` (`db.json` on port `3001`)
- **Build Tool:** Vite 5

---

## Project Structure

```text
campus-flow/
├── db.json                          # Mock database (courses, tasks, users)
├── index.html                       # Entry HTML with Google Fonts & #modal-root
├── package.json                     # Dependencies & npm scripts
├── vite.config.js                   # Vite configuration
└── src/
    ├── App.jsx                      # Root providers (Theme, Toast, Auth, Courses, Tasks)
    ├── main.jsx                     # ReactDOM entry & BrowserRouter
    ├── index.css                    # Complete Light/Dark design system & responsive styles
    ├── hooks/
    │   └── index.js                 # usePageTitle, useScrollToTop
    ├── routes/
    │   └── AppRoutes.jsx            # Public & Protected route definitions
    ├── services/
    │   ├── api.js                   # Configured Axios instance
    │   ├── authService.js           # User login, registration & profile API calls
    │   ├── courseService.js         # Courses CRUD API calls
    │   └── taskService.js           # Tasks CRUD & PATCH status API calls
    ├── context/
    │   ├── AuthContext.jsx          # Authentication state & session persistence
    │   ├── CoursesContext.jsx       # Courses state & cascade task cleanup
    │   ├── TasksContext.jsx         # Tasks state & status updates
    │   ├── ThemeContext.jsx         # Light/Dark theme state
    │   └── ToastContext.jsx         # Global toast notification system
    ├── components/
    │   ├── common/
    │   │   ├── Button.jsx           # Reusable button variants
    │   │   ├── ConfirmDialog.jsx    # Portal-based confirmation dialog with useRef
    │   │   ├── EmptyState.jsx       # Composed empty state component
    │   │   ├── Input.jsx            # Reusable form input with useRef & error state
    │   │   ├── Loader.jsx           # Spinner & skeleton loaders
    │   │   └── Modal.jsx            # Portal-based accessible modal
    │   ├── layout/
    │   │   ├── MainLayout.jsx       # App shell with responsive drawer & scroll-to-top
    │   │   ├── Navbar.jsx           # Top bar with theme toggle & user pill
    │   │   └── Sidebar.jsx          # Sticky navigation sidebar & sign-out
    │   ├── courses/
    │   │   ├── CourseCard.jsx       # Course card with progress bar & actions
    │   │   └── CourseForm.jsx       # Add/Edit course modal form
    │   └── tasks/
    │       ├── TaskCard.jsx         # Task card (List & Kanban compact modes)
    │       ├── TaskFilters.jsx      # Search, filter & sort toolbar
    │       └── TaskForm.jsx         # Add/Edit task modal form with date validation
    └── pages/
        ├── Dashboard.jsx            # Overview KPIs, deadlines & recent activity
        ├── Courses.jsx              # Courses grid & management
        ├── CourseDetails.jsx        # Single course view & associated tasks
        ├── Tasks.jsx                # Tasks List & Kanban Board views
        ├── TaskDetails.jsx          # Single task view, status update & delete
        ├── Profile.jsx              # Student profile editor
        ├── Settings.jsx             # Appearance & session settings
        ├── Login.jsx                # Student sign-in page
        ├── Register.jsx             # Student registration page
        └── NotFound.jsx             # Branded 404 page
```

---

## Branch & Team Structure

The repository is organized into **5 React feature branches** (for the 5-student React team) plus **1 dedicated backend/API branch**, all integrated into `main`:

| Branch | Scope | Description |
|---|---|---|
| `main` | Full Project | Complete integrated application |
| `feature/design-system-ui` | React — UI & Design System | Design tokens (Light/Dark), `ThemeContext`, `ToastContext`, and common Portal/Ref components |
| `feature/auth-and-layout` | React — Auth & Navigation | `AuthContext`, `Login`, `Register`, `NotFound`, `AppRoutes`, `MainLayout`, `Sidebar`, `Navbar`, custom hooks |
| `feature/dashboard-and-profile` | React — Dashboard & User | `Dashboard`, `Profile`, and `Settings` pages |
| `feature/courses-management` | React — Courses Module | `CoursesContext`, `CourseCard`, `CourseForm`, `Courses`, and `CourseDetails` |
| `feature/tasks-and-kanban` | React — Tasks & Kanban | `TasksContext`, `TaskCard`, `TaskFilters`, `TaskForm`, `Tasks` (List + Kanban), and `TaskDetails` |
| `feature/backend-api-services` | Backend / Mock API | `db.json` database schema and Axios services (`api.js`, `authService.js`, `courseService.js`, `taskService.js`) |

Each branch contains its own `README.md` documenting every file in that branch and its responsibilities.

---

## API Endpoints (JSON Server)

Base URL: `http://localhost:3001`

- **Courses:** `GET /courses`, `GET /courses/:id`, `POST /courses`, `PUT /courses/:id`, `DELETE /courses/:id`
- **Tasks:** `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `PATCH /tasks/:id`, `DELETE /tasks/:id`
- **Users:** `GET /users`, `POST /users`, `PATCH /users/:id`

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start both the mock API server (`3001`) and Vite dev server (`5173`):**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## Demo Credentials

- **Email:** `student@campusflow.edu`
- **Password:** `password123`
