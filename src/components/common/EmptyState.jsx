import { Tray } from "@phosphor-icons/react";

export default function EmptyState({ icon, title, hint, action }) {
  return (
    <div className="empty-state">
      <div className="muted" style={{ marginBottom: 4 }}>
        {icon ?? <Tray size={32} weight="duotone" aria-hidden="true" />}
      </div>
      <div style={{ fontWeight: 600, color: "var(--text)", fontSize: "0.96rem" }}>
        {title}
      </div>
      {hint && <div className="text-sm">{hint}</div>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}
