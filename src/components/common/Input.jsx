import { useEffect, useId, useRef } from "react";

/* Input with optional automatic focus via useRef.
   `autoFocusOnMount` implements the useRef focus behavior. */
export default function Input({
  label,
  error,
  autoFocusOnMount = false,
  id,
  className = "",
  ...props
}) {
  const inputRef = useRef(null);
  const generatedId = useId();
  const inputId = id || generatedId;

  useEffect(() => {
    if (autoFocusOnMount) {
      inputRef.current?.focus();
    }
  }, [autoFocusOnMount]);

  const inputClass = ["input", className].filter(Boolean).join(" ");
  const field = (
    <input
      ref={inputRef}
      id={inputId}
      className={inputClass}
      aria-invalid={error ? "true" : undefined}
      {...props}
    />
  );

  if (!label && !error) return field;

  return (
    <div className="field">
      {label && <label htmlFor={inputId}>{label}</label>}
      {field}
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
}
