import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { CoursesProvider } from "./context/CoursesContext";
import { TasksProvider } from "./context/TasksContext";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <CoursesProvider>
          <TasksProvider>
            <AppRoutes />
          </TasksProvider>
        </CoursesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
