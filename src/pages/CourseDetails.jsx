import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, PencilSimple, Trash, Plus, WarningCircle } from "@phosphor-icons/react";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import { useToast } from "../context/ToastContext";
import CourseForm from "../components/courses/CourseForm";
import TaskForm from "../components/tasks/TaskForm";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { usePageTitle } from "../hooks";

export default function CourseDetails() {
  usePageTitle("Course Details");
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading, editCourse, removeCourse } = useCourses();
  const { tasks, addTask, removeTask } = useTasks();
  const { showToast } = useToast();

  const [editOpen, setEditOpen] = useState(false);
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [toDeleteTask, setToDeleteTask] = useState(null);
  const [deleteTaskLoading, setDeleteTaskLoading] = useState(false);
  const [deleteCourseOpen, setDeleteCourseOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  if (loading) {
    return <Loader variant="skeleton" text="Loading course..." />;
  }

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div>
        <EmptyState
          icon={<WarningCircle size={40} weight="duotone" />}
          title="Course not found"
          hint="It may have been deleted or the link is invalid."
        />
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <Link to="/courses" className="btn btn-outline">
            <ArrowLeft size={16} weight="bold" />
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const relatedTasks = tasks.filter((t) => t.courseId === id);

  const handleDeleteCourse = async () => {
    setDeleteLoading(true);
    setActionError("");
    try {
      await removeCourse(course.id);
      showToast("Course deleted", "success");
      navigate("/courses");
    } catch {
      setActionError("Failed to delete the course. Please try again.");
      showToast("Failed to delete course", "error");
      setDeleteLoading(false);
    }
  };

  const handleDeleteTask = async () => {
    setDeleteTaskLoading(true);
    setActionError("");
    try {
      await removeTask(toDeleteTask.id);
      showToast("Task deleted", "success");
      setToDeleteTask(null);
    } catch {
      setActionError("Failed to delete the task. Please try again.");
      showToast("Failed to delete task", "error");
    } finally {
      setDeleteTaskLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>{course.name}</h2>
          <p>
            {course.code} — {course.instructor}
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/courses" className="btn btn-outline">
            <ArrowLeft size={16} weight="bold" />
            Courses
          </Link>
          <button className="btn btn-outline" onClick={() => setEditOpen(true)}>
            <PencilSimple size={16} weight="bold" />
            Edit Course
          </button>
          <button className="btn btn-danger" onClick={() => setDeleteCourseOpen(true)}>
            <Trash size={16} weight="bold" />
            Delete Course
          </button>
        </div>
      </div>

      {actionError && <div className="error-banner">{actionError}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Course Information</h3>
          <table className="detail-table">
            <tbody>
              <tr>
                <td>Name</td>
                <td>{course.name}</td>
              </tr>
              <tr>
                <td>Code</td>
                <td>{course.code}</td>
              </tr>
              <tr>
                <td>Instructor</td>
                <td>{course.instructor}</td>
              </tr>
              <tr>
                <td>Description</td>
                <td>{course.description || "—"}</td>
              </tr>
              <tr>
                <td>Related Tasks</td>
                <td>{relatedTasks.length}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Related Tasks</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setTaskFormOpen(true)}>
              <Plus size={14} weight="bold" />
              Add Task
            </button>
          </div>

          {relatedTasks.length === 0 && <p className="card-sub">No tasks for this course yet.</p>}
          {relatedTasks.map((t) => (
            <div className="deadline-item" key={t.id}>
              <div>
                <Link to={`/tasks/${t.id}`} className="d-title">
                  {t.title}
                </Link>
                <div className="d-course">
                  Due {t.dueDate || "No due date"} • {t.priority}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span
                  className={`badge ${
                    t.status === "Completed"
                      ? "completed"
                      : t.status === "In Progress"
                      ? "inprogress"
                      : "todo"
                  }`}
                >
                  {t.status}
                </span>
                <button
                  className="btn btn-danger btn-sm"
                  aria-label={`Delete ${t.title}`}
                  onClick={() => {
                    setActionError("");
                    setToDeleteTask(t);
                  }}
                >
                  <Trash size={14} weight="bold" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CourseForm
        open={editOpen}
        initial={course}
        onClose={() => setEditOpen(false)}
        onSubmit={async (data) => {
          await editCourse(course.id, data);
          showToast("Course updated", "success");
        }}
      />

      <TaskForm
        open={taskFormOpen}
        courses={[course]}
        onClose={() => setTaskFormOpen(false)}
        onSubmit={async (data) => {
          await addTask({ ...data, courseId: course.id });
          showToast("Task added", "success");
        }}
      />

      <ConfirmDialog
        open={!!toDeleteTask}
        title="Delete Task?"
        message={`Are you sure you want to delete “${toDeleteTask?.title}”?`}
        onCancel={() => setToDeleteTask(null)}
        onConfirm={handleDeleteTask}
        deleteLoading={deleteTaskLoading}
      />

      <ConfirmDialog
        open={deleteCourseOpen}
        title="Delete Course?"
        message={`Are you sure you want to delete “${course.name}”? This action cannot be undone.`}
        onCancel={() => setDeleteCourseOpen(false)}
        onConfirm={handleDeleteCourse}
        deleteLoading={deleteLoading}
      />
    </div>
  );
}
