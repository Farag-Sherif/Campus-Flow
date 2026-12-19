# Branch 2: Routing, Local Profile & Navigation Shell (`feature/auth-and-layout`)

**Role:** React Layout & Routing (Student 2)

> Authentication (`AuthContext`, `Login`, `Register`) has been removed so the app opens directly on the Dashboard. Student profile details are stored locally via `useProfile`.

## Files in This Branch

| File | Description |
|---|---|
| `src/pages/NotFound.jsx` | Branded 404 page with navigation back to the Dashboard. |
| `src/components/layout/MainLayout.jsx` | Main application shell combining Sidebar, Navbar, mobile drawer backdrop, and `useScrollToTop`. |
| `src/components/layout/Sidebar.jsx` | Sticky navigation sidebar with active purple-gradient route indicator and local student mini-card (no sign-out). |
| `src/components/layout/Navbar.jsx` | Translucent frosted-glass top bar showing dynamic page title, Light/Dark theme toggle, and profile pill. |
| `src/routes/AppRoutes.jsx` | React Router v6 route configuration routing `/` directly to `MainLayout` with dynamic routes (`/courses/:id`, `/tasks/:id`). |
| `src/hooks/index.js` | Custom hooks (`useProfile` synced with `localStorage`, `usePageTitle`, `useScrollToTop`). |
| `src/App.jsx` & `src/main.jsx` | Application root wrapping `ThemeProvider`, `ToastProvider`, `CoursesProvider`, `TasksProvider`, and `BrowserRouter`. |
