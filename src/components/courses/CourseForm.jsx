import { useState, useEffect, useRef } from "react";
import Modal from "../common/Modal";

const empty = { name: "", code: "", instructor: "", description: "" };

/* Add/Edit course form. Auto-focuses the Course Name field (useRef bonus). */
export default function CourseForm({ open, initial, onSubmit, onClose }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState("");
  const nameRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm(initial || empty);
      setValidationError("");
      // autofocus first field
      setTimeout(() => nameRef.current?.focus(), 0);
    }
  }, [open, initial]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim() || !form.instructor.trim()) {
      setValidationError("Name, Code and Instructor are required.");
      return;
    }
    setSaving(true);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setValidationError("Failed to save the course. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit Course" : "Add Course"}>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Course Name</label>
          <input
            ref={nameRef}
            className="input"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. React.js"
          />
        </div>
        <div className="field">
          <label>Course Code</label>
          <input
            className="input"
            value={form.code}
            onChange={set("code")}
            placeholder="e.g. CS301"
          />
        </div>
        <div className="field">
          <label>Instructor</label>
          <input
            className="input"
            value={form.instructor}
            onChange={set("instructor")}
            placeholder="e.g. Dr. Ahmed"
          />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={set("description")}
            placeholder="Short description of the course..."
          />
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
