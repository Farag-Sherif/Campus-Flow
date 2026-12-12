import { useMemo, useState } from "react";
import { Books, Plus } from "@phosphor-icons/react";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import { useToast } from "../context/ToastContext";
import CourseCard from "../components/courses/CourseCard";
import CourseForm from "../components/courses/CourseForm";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { usePageTitle } from "../hooks";

export default function Courses() {
  usePageTitle("Courses");
  const { courses, loading, error, addCourse, editCourse, removeCourse } = useCourses();
  const { tasks } = useTasks();
  const { showToast } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const taskStatsByCourse = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!map[t.courseId]) {
        map[t.courseId] = { total: 0, completed: 0 };
      }
      map[t.courseId].total += 1;
      if (t.status === "Completed") {
        map[t.courseId].completed += 1;
      }
    });
    return map;
  }, [tasks]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    setDeleteError("");
    try {
      await removeCourse(toDelete.id);
      showToast("Course deleted", "success");
      setToDelete(null);
    } catch {
      setDeleteError("Failed to delete the course. Please try again.");
      showToast("Failed to delete course", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) return <Loader variant="skeleton" text="Loading courses..." />;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Courses</h2>
          <p>Manage the courses you are enrolled in.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus size={16} weight="bold" />
          Add Course
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}
      {deleteError && <div className="error-banner">{deleteError}</div>}

      {courses.length === 0 ? (
        <EmptyState
          icon={<Books size={40} weight="duotone" />}
          title="No courses yet"
          hint="Click “Add Course” to create your first course."
        />
      ) : (
        <div className="grid-cards">
          {courses.map((course) => {
            const stats = taskStatsByCourse[course.id] || { total: 0, completed: 0 };
            return (
              <CourseCard
                key={course.id}
                course={course}
                tasksCount={stats.total}
                completedCount={stats.completed}
                onEdit={(c) => {
                  setEditing(c);
                  setFormOpen(true);
                }}
                onDelete={(c) => {
                  setDeleteError("");
                  setToDelete(c);
                }}
              />
            );
          })}
        </div>
      )}

      <CourseForm
        open={formOpen}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={async (data) => {
          if (editing) {
            await editCourse(editing.id, data);
            showToast("Course updated", "success");
          } else {
            await addCourse(data);
            showToast("Course added", "success");
          }
        }}
      />

      <ConfirmDialog
        open={!!toDelete}
        title="Delete Course?"
        message={`Are you sure you want to delete “${toDelete?.name}”? This action cannot be undone.`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        deleteLoading={deleteLoading}
      />
    </div>
  );
}
