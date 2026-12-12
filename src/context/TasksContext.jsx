import { createContext, useContext, useEffect, useState } from "react";
import * as taskService from "../services/taskService";
import { useToast } from "./ToastContext";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toastCtx = useToast();

  const notify = (message, type = "success") => {
    if (typeof toastCtx === "function") toastCtx(message, type);
    else if (toastCtx?.showToast) toastCtx.showToast(message, type);
    else if (toastCtx?.addToast) toastCtx.addToast(message, type);
    else if (toastCtx?.toast) toastCtx.toast(message, type);
  };

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await taskService.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(
        "Failed to load tasks. Make sure json-server is running on port 3001."
      );
      notify("Failed to load tasks", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const handleCourseDeleted = (e) => {
      const courseId = e.detail?.courseId;
      if (courseId !== undefined) {
        setTasks((prev) =>
          prev.filter((t) => String(t.courseId) !== String(courseId))
        );
      }
    };
    window.addEventListener("campusflow:course-deleted", handleCourseDeleted);
    return () =>
      window.removeEventListener("campusflow:course-deleted", handleCourseDeleted);
  }, []);

  /* POST — then sync state from the API response (no manual refresh) */
  const addTask = async (taskData) => {
    try {
      const payload = {
        ...taskData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const { data } = await taskService.createTask(payload);
      setTasks((prev) => [...prev, data]);
      notify("Task added successfully", "success");
      return data;
    } catch (err) {
      notify("Failed to add task", "error");
      throw err;
    }
  };

  /* PUT — then sync state from the API response */
  const editTask = async (id, taskData) => {
    try {
      const { data } = await taskService.editTask(id, {
        ...taskData,
        updatedAt: new Date().toISOString(),
      });
      setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
      notify("Task updated", "success");
      return data;
    } catch (err) {
      notify("Failed to update task", "error");
      throw err;
    }
  };

  /* PATCH — change only the status (keeps updatedAt fresh) */
  const updateStatus = async (id, status) => {
    try {
      const { data } = await taskService.updateTaskStatus(id, status);
      setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
      notify(`Status updated to ${status}`, "success");
      return data;
    } catch (err) {
      notify("Failed to update task status", "error");
      throw err;
    }
  };

  /* DELETE — then remove it from state */
  const removeTask = async (id) => {
    try {
      await taskService.removeTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      notify("Task deleted", "success");
    } catch (err) {
      notify("Failed to delete task", "error");
      throw err;
    }
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        editTask,
        updateStatus,
        removeTask,
        reload: load,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside TasksProvider");
  return ctx;
}
