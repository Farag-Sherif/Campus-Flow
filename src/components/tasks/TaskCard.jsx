import { Link } from "react-router-dom";
import {
  CalendarBlank,
  Flag,
  PencilSimple,
  Trash,
  BookOpen,
  CheckCircle,
} from "@phosphor-icons/react";
import Select from "../common/Select";

const statusOptions = ["To Do", "In Progress", "Completed"];

const statusBadge = {
  "To Do": "todo",
  "In Progress": "inprogress",
  Completed: "completed",
};

const priorityBadge = { Low: "low", Medium: "medium", High: "high" };

function formatDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return "—";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* Pure presentational card — receives task + course via props */
export default function TaskCard({
  task,
  course,
  onStatusChange,
  onEdit,
  onDelete,
  compact = false,
}) {
  const formattedDate = formatDate(task.dueDate);
  const statusKey = statusBadge[task.status] || "todo";
  const isCompleted = task.status === "Completed";

  return (
    <div
      className={`task-card task-card--${statusKey}${compact ? " task-card-compact" : ""}`}
      style={compact ? { padding: 14, gap: 8 } : undefined}
    >
      <div className="card-top">
        <Link to={`/tasks/${task.id}`} className="card-title">
          {task.title}
        </Link>
        <span
          className={`badge ${priorityBadge[task.priority] || "low"}`}
          style={{ display: "inline-flex", alignItems: "center", gap: 4, flexShrink: 0 }}
        >
          <Flag size={12} weight="fill" />
          {task.priority}
        </span>
      </div>

      <div
        className="card-sub"
        style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
      >
        <BookOpen size={14} weight="duotone" />
        <span>
          {course ? `${course.name}${compact ? "" : ` (${course.code})`}` : "No course"}
        </span>
      </div>

      <div
        className="card-sub"
        style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
      >
        <CalendarBlank size={14} weight="duotone" />
        <span>Due: {formattedDate}</span>
      </div>

      {!compact && (
        <div className="card-top">
          <span className={`badge ${statusBadge[task.status] || "todo"}`}>
            {isCompleted && <CheckCircle size={13} weight="fill" />}
            {task.status}
          </span>
        </div>
      )}

      <div className="card-actions" style={{ alignItems: "center" }}>
        {!compact && (
          <Link to={`/tasks/${task.id}`}>
            <button type="button" className="btn btn-outline btn-sm">
              Details
            </button>
          </Link>
        )}
        <Select
          value={task.status}
          onChange={(nextStatus) => onStatusChange(task.id, nextStatus)}
          options={statusOptions}
          ariaLabel="Task status"
          size="sm"
          style={{ minWidth: 122 }}
        />
        {onEdit && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            <PencilSimple size={14} weight="bold" />
            {!compact && "Edit"}
          </button>
        )}
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(task)}
          aria-label="Delete task"
        >
          <Trash size={14} weight="bold" />
          {!compact && "Delete"}
        </button>
      </div>
    </div>
  );
}
