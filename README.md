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

---

## Features

### 1. Dashboard
- Personalized welcome header using the student's locally stored profile with quick actions (`View Courses`, `New Task`).
- KPI stat cards for **Total Courses**, **Total Tasks**, **In Progress**, and **Completed** with distinct accent icon tiles.
- Visual task status breakdown progress bars (`To Do`, `In Progress`, `Completed`) with theme-aware gradients.
- **Upcoming Deadlines** (next 5 non-completed tasks sorted by due date) and **Recently Updated Tasks**.

### 2. Courses Management
- View all courses with course code badges, instructor info, descriptions, and real-time task completion progress bars.
- Add, edit, and delete courses (with automatic cleanup of associated tasks).
- **Course Details** (`/courses/:id`) displaying course metadata and all associated tasks, with inline task creation and deletion.

### 3. Tasks Management & Kanban Board
- Switch seamlessly between **List View** (Todoist-style) and **Board / Kanban View** (Trello-style columns: `To Do`, `In Progress`, `Completed`).
- **Status-tinted Task Cards**: Each status (`To Do`, `In Progress`, `Completed`) has its own matching background tint, border, and top accent color across both Light Mode and Dark Mode.
- Custom accessible **`Select`** dropdown component replacing all native browser `<select>` menus with smooth animations, checkmarks, and keyboard navigation.
- Add, edit, and delete tasks with strict due-date validation (`YYYY-MM-DD`).
- Inline status updates using HTTP `PATCH`, plus a dedicated **Task Details** (`/tasks/:id`) page.
- Multi-criteria **Search, Filtering & Sorting**: search by title, filter by status, priority (`Low`, `Medium`, `High`), and course, and sort by due date or priority.

### 4. Profile, Settings & Theme System
- **Modern Purple Gradient Design System**:
  - **Dark Mode**: Deep obsidian canvas (`#0B0B0F`), royal violet surfaces (`#1A102D` / `#2D1B5E`), vibrant purple gradients (`#6A0DAD` → `#A855F7` → `#C084FC`), warm amber (`#FBBF24`), and vivid cyan (`#22D3EE`).
  - **Light Mode**: Soft airy lavender canvas (`#F6F4FB`), crisp white cards (`#FFFFFF`), royal violet accents (`#7C3AED`), and matching teal/cyan & amber status tones.
- **Profile** (`/profile`): Redesigned 2-column layout featuring a gradient cover banner, overlapping avatar with status indicator, live course/task stats with completion progress bar, and a structured form synced locally via `localStorage` (`useProfile`).
- **Settings** (`/settings`): Visual **Light Mode** & **Dark Mode** mockup preview cards for instant theme switching (persisted in `localStorage`) plus a clean **Workspace Preferences** summary.
- **Toast Notifications** (`ToastContext`) for non-blocking success, error, and info feedback.
- **Reusable Portal Components**: `Modal` and `ConfirmDialog` rendered via `ReactDOM.createPortal` into `#modal-root`, plus `useRef` automatic input focusing.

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
├── db.json                          # Mock database (courses, tasks)
├── index.html                       # Entry HTML with Google Fonts & #modal-root
├── package.json                     # Dependencies & npm scripts
├── vite.config.js                   # Vite configuration
└── src/
    ├── App.jsx                      # Root providers (Theme, Toast, Courses, Tasks)
    ├── main.jsx                     # ReactDOM entry & BrowserRouter
    ├── index.css                    # Complete Modern Purple Light/Dark design system & responsive styles
    ├── hooks/
    │   └── index.js                 # useProfile, usePageTitle, useScrollToTop
    ├── routes/
    │   └── AppRoutes.jsx            # Application route definitions (opens directly on Dashboard)
    ├── services/
    │   ├── api.js                   # Configured Axios instance
    │   ├── courseService.js         # Courses CRUD API calls
    │   └── taskService.js           # Tasks CRUD & PATCH status API calls
    ├── context/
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
    │   │   ├── Modal.jsx            # Portal-based accessible modal
    │   │   └── Select.jsx           # Custom themed dropdown select component
    │   ├── layout/
    │   │   ├── MainLayout.jsx       # App shell with responsive drawer & scroll-to-top
    │   │   ├── Navbar.jsx           # Translucent top bar with theme toggle & profile pill
    │   │   └── Sidebar.jsx          # Sticky navigation sidebar with active gradient pill
    │   ├── courses/
    │   │   ├── CourseCard.jsx       # Course card with progress bar & actions
    │   │   └── CourseForm.jsx       # Add/Edit course modal form
    │   └── tasks/
    │       ├── TaskCard.jsx         # Status-tinted task card (List & Kanban compact modes)
    │       ├── TaskFilters.jsx      # Search, custom Select filters & sorting toolbar
    │       └── TaskForm.jsx         # Add/Edit task modal form with date validation & custom Select
    └── pages/
        ├── Dashboard.jsx            # Overview KPIs, deadlines & recent activity
        ├── Courses.jsx              # Courses grid & management
        ├── CourseDetails.jsx        # Single course view & associated tasks
        ├── Tasks.jsx                # Tasks List & Kanban Board views
        ├── TaskDetails.jsx          # Single task view, status update & delete
        ├── Profile.jsx              # Redesigned 2-column student profile & live stats
        ├── Settings.jsx             # Visual theme picker & workspace preferences
        └── NotFound.jsx             # Branded 404 page
```

---

## Branch & Team Structure

The repository is organized into **5 React feature branches** plus **1 dedicated backend/API branch**, all integrated into `main`:

| Branch | Scope | Description |
|---|---|---|
| `main` | Full Project | Complete integrated application (no login wall — opens directly to Dashboard) |
| `feature/design-system-ui` | React — UI & Design System | Modern Purple Gradient Light/Dark tokens, `ThemeContext`, `ToastContext`, custom `Select` dropdown, and Portal/Ref components |
| `feature/auth-and-layout` | React — Layout & Routing | `App.jsx`, `AppRoutes`, `MainLayout`, `Sidebar`, `Navbar`, `NotFound`, and `useProfile` / `usePageTitle` / `useScrollToTop` hooks (login/register removed) |
| `feature/dashboard-and-profile` | React — Dashboard & User | `Dashboard`, redesigned `Profile` (2-column + live stats), and redesigned `Settings` (visual theme mockups) |
| `feature/courses-management` | React — Courses Module | `CoursesContext`, `CourseCard`, `CourseForm`, `Courses`, and `CourseDetails` |
| `feature/tasks-and-kanban` | React — Tasks & Kanban | `TasksContext`, status-tinted `TaskCard`, `TaskFilters`, `TaskForm` (with custom `Select`), `Tasks`, and `TaskDetails` |
| `feature/backend-api-services` | Backend / Mock API | `db.json` database schema and Axios services (`api.js`, `courseService.js`, `taskService.js`) |

Each branch contains its own `README.md` documenting every file in that branch and its responsibilities.

---

## API Endpoints (JSON Server)

Base URL: `http://localhost:3001`

- **Courses:** `GET /courses`, `GET /courses/:id`, `POST /courses`, `PUT /courses/:id`, `DELETE /courses/:id`
- **Tasks:** `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `PATCH /tasks/:id`, `DELETE /tasks/:id`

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
