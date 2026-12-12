import { SpinnerGap } from "@phosphor-icons/react";

export default function Loader({
  text = "Loading...",
  variant = "spinner",
  rows = 3,
}) {
  if (variant === "skeleton") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "12px 0" }} aria-busy="true">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="skeleton"
            style={{
              height: i === 0 ? 22 : 16,
              width: i === rows - 1 ? "72%" : "100%",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="state-wrap" role="status" aria-live="polite">
      <SpinnerGap size={28} className="spinner-icon" aria-hidden="true" />
      {text && <div className="text-sm">{text}</div>}
    </div>
  );
}
