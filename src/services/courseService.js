import * as api from "./api";

/* Courses service — a thin layer over the axios instance
   so components never call axios directly. */
export const fetchCourses = () => api.getCourses();
export const fetchCourse = (id) => api.getCourse(id);
export const createCourse = (data) => api.addCourse(data);
export const editCourse = (id, data) => api.updateCourse(id, data);
export const removeCourse = (id) => api.deleteCourse(id);
