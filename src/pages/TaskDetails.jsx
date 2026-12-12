import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, PencilSimple, Trash, WarningCircle } from "@phosphor-icons/react";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import { useToast } from "../context/ToastContext";
import TaskForm from "../components/tasks/TaskForm";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { usePageTitle } from "../hooks";

const fmtDate = (d) => {
  if (!d) return "—";
  const parsed = new Date(d.includes("T") ? d : `${d}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export default function TaskDetails() {
  usePageTitle("Task Details");
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, loading, updateStatus, editTask, removeTask } = useTasks();
  const { courses } = useCourses();
  const { showToast } = useToast();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  if (loading) {
    return <Loader variant="skeleton" text="Loading task..." />;
  }

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div>
        <EmptyState
          icon={<WarningCircle size={40} weight="duotone" />}
          title="Task not found"
          hint="It may have been deleted or the link is invalid."
        />
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <Link to="/tasks" className="btn btn-outline">
            <ArrowLeft size={16} weight="bold" />
            Back to Tasks
          </Link>
        </div>
      </div>
    );
  }

  const course = courses.find((c) => c.id === task.courseId);

  const handleStatusChange = async (e) => {
    const nextStatus = e.target.value;
    setActionError("");
    try {
      await updateStatus(task.id, nextStatus);
      showToast(`Status updated to ${nextStatus}`, "success");
    } catch {
      setActionError("Failed to update task status. Please try again.");
      showToast("Failed to update status", "error");
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    setActionError("");
    try {
      await removeTask(task.id);
      showToast("Task deleted", "success");
      navigate("/tasks");
    } catch {
      setActionError("Failed to delete the task. Please try again.");
      showToast("Failed to delete task", "error");
      setDeleteLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>{task.title}</h2>
          <p>
            <Link to="/tasks" style={{ color: "var(--primary)", display: "inline-flex", alignItems: "center", gap: 6 }}>
              <ArrowLeft size={15} weight="bold" />
              Back to Tasks
            </Link>
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-outline" onClick={() => setEditOpen(true)}>
            <PencilSimple size={16} weight="bold" />
            Edit Task
          </button>
          <button className="btn btn-danger" onClick={() => setDeleteOpen(true)}>
            <Trash size={16} weight="bold" />
            Delete Task
          </button>
        </div>
      </div>

      {actionError && <div className="error-banner">{actionError}</div>}

      <div className="card" style={{ maxWidth: 720 }}>
        <table className="detail-table">
          <tbody>
            <tr>
              <td>Description</td>
              <td>{task.description || "—"}</td>
            </tr>
            <tr>
              <td>Course</td>
              <td>
                {course ? (
                  <Link to={`/courses/${course.id}`} style={{ color: "var(--primary)", fontWeight: 600 }}>
                    {course.name} ({course.code})
                  </Link>
                ) : (
                  "No course"
                )}
              </td>
            </tr>
            <tr>
              <td>Due Date</td>
              <td>{fmtDate(task.dueDate)}</td>
            </tr>
            <tr>
              <td>Priority</td>
              <td>
                <span className={`badge ${task.priority === "High" ? "high" : task.priority === "Medium" ? "medium" : "low"}`}>
                  {task.priority}
                </span>
              </td>
            </tr>
            <tr>
              <td>Status</td>
              <td>
                <select
                  value={task.status}
                  onChange={handleStatusChange}
                  className="input"
                  style={{ width: 170 }}
                >
                  <option>To Do</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Last Updated</td>
              <td>{task.updatedAt ? new Date(task.updatedAt).toLocaleString("en-US") : "—"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <TaskForm
        open={editOpen}
        initial={task}
        courses={courses}
        onClose={() => setEditOpen(false)}
        onSubmit={async (data) => {
          await editTask(task.id, data);
          showToast("Task updated", "success");
        }}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Task?"
        message={`Are you sure you want to delete “${task.title}”? This action cannot be undone.`}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        deleteLoading={deleteLoading}
      />
    </div>
  );
}
