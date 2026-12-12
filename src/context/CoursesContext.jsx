import { createContext, useContext, useEffect, useState } from "react";
import * as courseService from "../services/courseService";
import * as taskService from "../services/taskService";
import { useToast } from "./ToastContext";

const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState([]);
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
      const { data } = await courseService.fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(
        "Failed to load courses. Make sure json-server is running on port 3001."
      );
      notify("Failed to load courses", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  /* POST — then sync state from the API response (no manual refresh) */
  const addCourse = async (courseData) => {
    try {
      const { data } = await courseService.createCourse(courseData);
      setCourses((prev) => [...prev, data]);
      notify("Course added successfully", "success");
      return data;
    } catch (err) {
      notify("Failed to add course", "error");
      throw err;
    }
  };

  /* PUT — then sync state from the API response */
  const editCourse = async (id, courseData) => {
    try {
      const { data } = await courseService.editCourse(id, courseData);
      setCourses((prev) => prev.map((c) => (c.id === id ? data : c)));
      notify("Course updated", "success");
      return data;
    } catch (err) {
      notify("Failed to update course", "error");
      throw err;
    }
  };

  /* DELETE — also remove orphaned tasks for this course and sync state */
  const removeCourse = async (id) => {
    try {
      await courseService.removeCourse(id);
      const { data: allTasks } = await taskService.fetchTasks();
      const orphaned = (allTasks || []).filter(
        (t) => String(t.courseId) === String(id)
      );
      if (orphaned.length > 0) {
        await Promise.all(orphaned.map((t) => taskService.removeTask(t.id)));
      }
      setCourses((prev) => prev.filter((c) => c.id !== id));
      window.dispatchEvent(
        new CustomEvent("campusflow:course-deleted", { detail: { courseId: id } })
      );
      notify("Course deleted", "success");
    } catch (err) {
      notify("Failed to delete course", "error");
      throw err;
    }
  };

  return (
    <CoursesContext.Provider
      value={{ courses, loading, error, addCourse, editCourse, removeCourse, reload: load }}
    >
      {children}
    </CoursesContext.Provider>
  );
}

export function useCourses() {
  const ctx = useContext(CoursesContext);
  if (!ctx) throw new Error("useCourses must be used inside CoursesProvider");
  return ctx;
}
