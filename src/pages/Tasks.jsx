import { useMemo, useState } from "react";
import { Plus, ListBullets, Kanban, MagnifyingGlass } from "@phosphor-icons/react";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import { useToast } from "../context/ToastContext";
import TaskCard from "../components/tasks/TaskCard";
import TaskForm from "../components/tasks/TaskForm";
import TaskFilters from "../components/tasks/TaskFilters";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { usePageTitle } from "../hooks";

const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };
const BOARD_COLUMNS = ["To Do", "In Progress", "Completed"];

const INITIAL_FILTERS = {
  search: "",
  status: "All",
  priority: "All",
  courseId: "All",
  sortBy: "dueDate-asc",
};

export default function Tasks() {
  usePageTitle("Tasks");
  const { tasks, loading, error, addTask, editTask, updateStatus, removeTask } = useTasks();
  const { courses } = useCourses();
  const { showToast } = useToast();

  const [viewMode, setViewMode] = useState("list");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const visibleTasks = useMemo(() => {
    const result = tasks.filter((t) => {
      const matchSearch = t.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchStatus = filters.status === "All" || t.status === filters.status;
      const matchPriority = filters.priority === "All" || t.priority === filters.priority;
      const matchCourse = filters.courseId === "All" || t.courseId === filters.courseId;
      return matchSearch && matchStatus && matchPriority && matchCourse;
    });

    result.sort((a, b) => {
      const [key, dir] = filters.sortBy.split("-");
      const sign = dir === "asc" ? 1 : -1;
      if (key === "dueDate") {
        return (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31") * sign;
      }
      if (key === "priority") {
        return ((PRIORITY_RANK[a.priority] || 0) - (PRIORITY_RANK[b.priority] || 0)) * sign;
      }
      return 0;
    });

    return result;
  }, [tasks, filters]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus(id, status);
      showToast(`Moved to ${status}`, "success");
    } catch {
      showToast("Failed to update task status", "error");
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    setDeleteError("");
    try {
      await removeTask(toDelete.id);
      showToast("Task deleted", "success");
      setToDelete(null);
    } catch {
      setDeleteError("Failed to delete the task. Please try again.");
      showToast("Failed to delete task", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const openEdit = (task) => {
    setEditing(task);
    setFormOpen(true);
  };

  if (loading) return <Loader variant="skeleton" text="Loading tasks..." />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Tasks</h2>
          <p>
            {visibleTasks.length} of {tasks.length} tasks shown
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div className="view-toggle" role="group" aria-label="Task view mode" style={{ display: "inline-flex", gap: 4 }}>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "list" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setViewMode("list")}
            >
              <ListBullets size={16} weight="bold" />
              List
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "board" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setViewMode("board")}
            >
              <Kanban size={16} weight="bold" />
              Board
            </button>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus size={16} weight="bold" />
            Add Task
          </button>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}
      {deleteError && <div className="error-banner">{deleteError}</div>}

      <TaskFilters filters={filters} onChange={setFilters} courses={courses} />

      {visibleTasks.length === 0 ? (
        <EmptyState
          icon={<MagnifyingGlass size={40} weight="duotone" />}
          title="No tasks match your filters"
          hint="Try changing the search text or clearing the filters."
        />
      ) : viewMode === "board" ? (
        <div className="kanban-board">
          {BOARD_COLUMNS.map((status) => {
            const colTasks = visibleTasks.filter((t) => t.status === status);
            return (
              <div className="kanban-column" key={status}>
                <div className="kanban-column-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: "0.95rem" }}>{status}</h3>
                  <span className={`badge ${status === "Completed" ? "completed" : status === "In Progress" ? "inprogress" : "todo"}`}>
                    {colTasks.length}
                  </span>
                </div>
                <div className="kanban-column-body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {colTasks.length === 0 ? (
                    <p className="card-sub" style={{ fontSize: "0.85rem" }}>No tasks in {status}.</p>
                  ) : (
                    colTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        course={courses.find((c) => c.id === task.courseId)}
                        onStatusChange={handleStatusChange}
                        onEdit={openEdit}
                        onDelete={(t) => {
                          setDeleteError("");
                          setToDelete(t);
                        }}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid-cards">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              course={courses.find((c) => c.id === task.courseId)}
              onStatusChange={handleStatusChange}
              onEdit={openEdit}
              onDelete={(t) => {
                setDeleteError("");
                setToDelete(t);
              }}
            />
          ))}
        </div>
      )}

      <TaskForm
        open={formOpen}
        initial={editing}
        courses={courses}
        onClose={() => setFormOpen(false)}
        onSubmit={async (data) => {
          if (editing) {
            await editTask(editing.id, data);
            showToast("Task updated", "success");
          } else {
            await addTask(data);
            showToast("Task added", "success");
          }
        }}
      />

      <ConfirmDialog
        open={!!toDelete}
        title="Delete Task?"
        message={`Are you sure you want to delete “${toDelete?.title}”? This action cannot be undone.`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        deleteLoading={deleteLoading}
      />
    </div>
  );
}
