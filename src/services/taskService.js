import API, * as api from "./api";

/* Tasks service — a thin layer over the axios instance
   so components never call axios directly. */
export const fetchTasks = () => api.getTasks();
export const fetchTask = (id) => api.getTask(id);
export const createTask = (data) => api.addTask(data);
export const editTask = (id, data) => api.updateTask(id, data);
export const updateTaskStatus = (id, status) =>
  API.patch(`/tasks/${id}`, { status, updatedAt: new Date().toISOString() });
export const removeTask = (id) => api.deleteTask(id);
