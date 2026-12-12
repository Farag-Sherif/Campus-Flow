import { Link } from "react-router-dom";
import {
  BookOpen,
  ChalkboardTeacher,
  PencilSimple,
  Trash,
  ArrowRight,
  CheckCircle,
} from "@phosphor-icons/react";

/* Pure presentational card — receives course + task counts via props */
export default function CourseCard({
  course,
  taskCount,
  tasksCount,
  completedCount = 0,
  onEdit,
  onDelete,
}) {
  const totalTasks = tasksCount ?? taskCount ?? 0;
  const doneTasks = Math.min(completedCount ?? 0, totalTasks);
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <div className="course-card">
      <div className="card-top">
        <div>
          <div className="card-title">{course.name}</div>
          <div
            className="card-sub"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4 }}
          >
            <ChalkboardTeacher size={15} weight="duotone" />
            <span>{course.instructor}</span>
          </div>
        </div>
        <span className="course-code mono">{course.code}</span>
      </div>

      <p className="card-sub" style={{ minHeight: 38 }}>
        {course.description?.length > 110
          ? course.description.slice(0, 110) + "…"
          : course.description}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          className="card-sub"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <BookOpen size={15} weight="duotone" />
            {totalTasks} task{totalTasks !== 1 ? "s" : ""}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <CheckCircle size={14} weight="duotone" />
            {doneTasks}/{totalTasks} ({progress}%)
          </span>
        </div>
        <div className="progress-track" style={{ height: 6 }}>
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              background: progress === 100 ? "var(--success)" : "var(--primary)",
            }}
          />
        </div>
      </div>

      <div className="card-actions">
        <Link to={`/courses/${course.id}`}>
          <button type="button" className="btn btn-outline btn-sm">
            View
            <ArrowRight size={14} weight="bold" />
          </button>
        </Link>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => onEdit(course)}
        >
          <PencilSimple size={14} weight="bold" />
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(course)}
        >
          <Trash size={14} weight="bold" />
          Delete
        </button>
      </div>
    </div>
  );
}
