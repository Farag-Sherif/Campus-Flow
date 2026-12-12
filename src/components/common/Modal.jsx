import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "@phosphor-icons/react";

/* Generic modal rendered in #modal-root using createPortal. */
export default function Modal({ open, title, children, onClose, width }) {
  const backdropRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const modalRoot = document.getElementById("modal-root");
  if (!open || !modalRoot) return null;

  return createPortal(
    <div
      ref={backdropRef}
      className="modal-backdrop"
      onMouseDown={(e) => e.target === backdropRef.current && onClose?.()}
    >
      <div
        className="modal"
        style={width ? { width } : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : "Dialog"}
      >
        {(title || onClose) && (
          <div className="modal-header">
            {title ? <div className="modal-title">{title}</div> : <span />}
            {onClose && (
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>,
    modalRoot
  );
}
