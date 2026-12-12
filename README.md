# Branch 4: Courses Management (eature/courses-management)

**Role:** React Courses Module (Student 4)

## Files in This Branch

| File | Description |
|---|---|
| src/context/CoursesContext.jsx | Courses Context (useCourses) managing courses state, CRUD operations, toast feedback, and cascading cleanup of tasks when a course is deleted. |
| src/components/courses/CourseCard.jsx | Course card displaying course code, title, instructor, description, task count, completion progress bar, and View/Edit/Delete actions. |
| src/components/courses/CourseForm.jsx | Modal form for adding and editing courses with useRef auto-focus and inline validation. |
| src/pages/Courses.jsx | Courses directory page listing all courses with add, edit, and portal-based delete confirmation. |
| src/pages/CourseDetails.jsx | Dynamic route (/courses/:id) showing course details, associated tasks, inline task creation, and delete actions. |
