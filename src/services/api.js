import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001",
});

/* ---------- Courses ---------- */
export const getCourses = () => API.get("/courses");
export const getCourse = (id) => API.get(`/courses/${id}`);
export const addCourse = (data) => API.post("/courses", data);
export const updateCourse = (id, data) => API.put(`/courses/${id}`, data);
export const deleteCourse = (id) => API.delete(`/courses/${id}`);

/* ---------- Tasks ---------- */
export const getTasks = () => API.get("/tasks");
export const getTask = (id) => API.get(`/tasks/${id}`);
export const addTask = (data) => API.post("/tasks", data);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

export default API;
