# Branch 2: Authentication, Routing & Navigation Shell (eature/auth-and-layout)

**Role:** React Auth & App Shell (Student 2)

## Files in This Branch

| File | Description |
|---|---|
| src/context/AuthContext.jsx | Authentication Context (useAuth) handling login, egister, logout, updateProfile, and localStorage session persistence. |
| src/pages/Login.jsx | Student sign-in page with client-side validation, password visibility toggle, useRef auto-focus, and a **Fill Demo Student** button. |
| src/pages/Register.jsx | Student registration page creating a new account via the API and signing the user in. |
| src/pages/NotFound.jsx | Branded 404 page with navigation back to the Dashboard. |
| src/components/layout/MainLayout.jsx | Main application shell combining Sidebar, Navbar, mobile drawer backdrop, and useScrollToTop. |
| src/components/layout/Sidebar.jsx | Sticky navigation sidebar with active route links, user mini-card, and Sign Out button. |
| src/components/layout/Navbar.jsx | Sticky top bar showing dynamic page title, Light/Dark theme toggle, and user profile pill. |
| src/routes/AppRoutes.jsx | React Router v6 route configuration with ProtectedRoute guard and dynamic routes (/courses/:id, /tasks/:id). |
| src/hooks/index.js | Custom hooks (usePageTitle, useScrollToTop). |
| src/App.jsx & src/main.jsx | Application root wrapping ThemeProvider, ToastProvider, AuthProvider, CoursesProvider, TasksProvider, and BrowserRouter. |
