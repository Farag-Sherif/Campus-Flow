import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { WarningCircle } from "@phosphor-icons/react";

/* Confirmation dialog built on createPortal.
   Auto-focuses Cancel button via useRef and supports deleteLoading state. */
export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  deleteLoading = false,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && !deleteLoading) onCancel?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, deleteLoading, onCancel]);

  const modalRoot = document.getElementById("modal-root");
  if (!open || !modalRoot) return null;

  return createPortal(
    <div className="modal-backdrop">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{ width: "min(420px, 100%)" }}
      >
        <div className="modal-header" style={{ marginBottom: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <WarningCircle size={20} weight="fill" style={{ color: "var(--danger)" }} aria-hidden="true" />
            <div className="modal-title">{title}</div>
          </div>
        </div>
        {message && <p className="modal-text">{message}</p>}
        <div className="modal-actions">
          <button
            ref={cancelRef}
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={deleteLoading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={deleteLoading}
          >
            {deleteLoading ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}
