import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Books,
  ListChecks,
  Clock,
  CheckCircle,
  Plus,
  ArrowRight,
  CalendarBlank,
  ClockCounterClockwise,
} from "@phosphor-icons/react";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import Loader from "../components/common/Loader";
import { usePageTitle, useProfile } from "../hooks";

const fmtDate = (d) => {
  if (!d) return "No due date";
  const parsed = new Date(d.includes("T") ? d : `${d}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "No due date";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function Dashboard() {
  usePageTitle("Dashboard");
  const { profile } = useProfile();
  const { courses, loading: coursesLoading, error: coursesError } = useCourses();
  const { tasks, loading: tasksLoading, error: tasksError } = useTasks();

  const stats = useMemo(() => {
    const byStatus = { "To Do": 0, "In Progress": 0, Completed: 0 };
    tasks.forEach((t) => {
      if (byStatus[t.status] !== undefined) byStatus[t.status] += 1;
    });
    return {
      totalCourses: courses.length,
      totalTasks: tasks.length,
      ...byStatus,
    };
  }, [courses, tasks]);

  const upcoming = useMemo(
    () =>
      tasks
        .filter((t) => t.status !== "Completed")
        .sort((a, b) => (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31"))
        .slice(0, 5),
    [tasks]
  );

  const recent = useMemo(
    () =>
      [...tasks]
        .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
        .slice(0, 5),
    [tasks]
  );

  if (coursesLoading || tasksLoading) {
    return <Loader variant="skeleton" text="Loading dashboard..." />;
  }

  if (coursesError || tasksError) {
    return (
      <div>
        <div className="error-banner">{coursesError || tasksError}</div>
        <p className="card-sub">
          Run <code>npm run server</code> to start the mock API, then reload.
        </p>
      </div>
    );
  }

  const statusRows = [
    { label: "To Do", value: stats["To Do"], fillClass: "progress-fill--todo" },
    { label: "In Progress", value: stats["In Progress"], fillClass: "progress-fill--progress" },
    { label: "Completed", value: stats["Completed"], fillClass: "progress-fill--completed" },
  ];

  const completionPct = stats.totalTasks
    ? Math.round((stats.Completed / stats.totalTasks) * 100)
    : 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Welcome back, {profile?.name || "Student"}</h2>
          <p>Here is an overview of your courses, deadlines, and study progress.</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link to="/courses" className="btn btn-outline">
            View Courses
            <ArrowRight size={16} weight="bold" />
          </Link>
          <Link to="/tasks" className="btn btn-primary">
            <Plus size={16} weight="bold" />
            New Task
          </Link>
        </div>
      </div>

      {/* 1. KPI Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon--purple">
            <Books size={22} weight="duotone" />
          </div>
          <div className="stat-value">{stats.totalCourses}</div>
          <div className="stat-label">Total Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon--cyan">
            <ListChecks size={22} weight="duotone" />
          </div>
          <div className="stat-value">{stats.totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon--amber">
            <Clock size={22} weight="duotone" />
          </div>
          <div className="stat-value">{stats["In Progress"]}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon--lavender">
            <CheckCircle size={22} weight="duotone" />
          </div>
          <div className="stat-value">{stats.Completed}</div>
          <div className="stat-label">Completed ({completionPct}%)</div>
        </div>
      </div>

      {/* 2. Task Status Breakdown + Upcoming Deadlines */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ListChecks size={20} weight="duotone" />
            Task Breakdown
          </h3>
          {statusRows.map((row) => (
            <div className="progress-row" key={row.label}>
              <span className="p-label">{row.label}</span>
              <div className="progress-track">
                <div
                  className={`progress-fill ${row.fillClass}`}
                  style={{
                    width: `${stats.totalTasks ? (row.value / stats.totalTasks) * 100 : 0}%`,
                  }}
                />
              </div>
              <span className="p-count">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <CalendarBlank size={20} weight="duotone" />
            Upcoming Deadlines
          </h3>
          {upcoming.length === 0 ? (
            <p className="card-sub">No upcoming deadlines. You are all caught up.</p>
          ) : (
            upcoming.map((t) => {
              const course = courses.find((c) => c.id === t.courseId);
              return (
                <div className="deadline-item" key={t.id}>
                  <div>
                    <Link to={`/tasks/${t.id}`} className="d-title">
                      {t.title}
                    </Link>
                    <div className="d-course">{course ? course.name : "No course"}</div>
                  </div>
                  <span className="d-date">{fmtDate(t.dueDate)}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 3. Recently Updated Tasks */}
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ClockCounterClockwise size={20} weight="duotone" />
          Recently Updated Tasks
        </h3>
        {recent.length === 0 ? (
          <p className="card-sub">No tasks yet.</p>
        ) : (
          recent.map((t) => {
            const course = courses.find((c) => c.id === t.courseId);
            return (
              <div className="deadline-item" key={t.id}>
                <div>
                  <Link to={`/tasks/${t.id}`} className="d-title">
                    {t.title}
                  </Link>
                  <div className="d-course">{course ? course.name : "No course"}</div>
                </div>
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
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
