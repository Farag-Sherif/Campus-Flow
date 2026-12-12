import { useState, useEffect, useRef } from "react";
import Modal from "../common/Modal";

const empty = {
  title: "",
  description: "",
  courseId: "",
  dueDate: "",
  priority: "Medium",
  status: "To Do",
};

function isValidDueDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [yearStr, monthStr, dayStr] = value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (year < 2020 || year > 2035) return false;
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

/* Add/Edit task form. Auto-focuses the Task Title field (useRef bonus). */
export default function TaskForm({ open, initial, courses, onSubmit, onClose }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...empty, ...initial } : empty);
      setValidationError("");
      // automatic focus on first input
      setTimeout(() => titleRef.current?.focus(), 0);
    }
  }, [open, initial]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setValidationError("Title is required.");
      return;
    }
    if (!form.courseId) {
      setValidationError("Please choose a course.");
      return;
    }
    if (!form.dueDate) {
      setValidationError("Due date is required.");
      return;
    }
    if (!isValidDueDate(form.dueDate)) {
      setValidationError("Due date must be a valid date between 2020 and 2035 (YYYY-MM-DD).");
      return;
    }
    setSaving(true);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setValidationError("Failed to save the task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit Task" : "Add Task"}>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Title</label>
          <input
            ref={titleRef}
            className="input"
            value={form.title}
            onChange={set("title")}
            placeholder="Task title"
          />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={set("description")}
            placeholder="Task details..."
          />
        </div>
        <div className="field">
          <label>Course</label>
          <select value={form.courseId} onChange={set("courseId")}>
            <option value="">Select a course...</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Due Date</label>
          <input
            type="date"
            min="2020-01-01"
            max="2035-12-31"
            value={form.dueDate}
            onChange={set("dueDate")}
          />
        </div>
        <div className="field">
          <label>Priority</label>
          <select value={form.priority} onChange={set("priority")}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={set("status")}>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        {validationError && <div className="error-banner">{validationError}</div>}

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
