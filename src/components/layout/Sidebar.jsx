import { NavLink } from "react-router-dom";
import {
  Books,
  CheckSquare,
  Gear,
  GraduationCap,
  SquaresFour,
  UserCircle,
  X,
} from "@phosphor-icons/react";
import { useProfile } from "../../hooks";

const links = [
  { to: "/", label: "Dashboard", Icon: SquaresFour, end: true },
  { to: "/courses", label: "Courses", Icon: Books },
  { to: "/tasks", label: "Tasks", Icon: CheckSquare },
  { to: "/profile", label: "Profile", Icon: UserCircle },
  { to: "/settings", label: "Settings", Icon: Gear },
];

function getInitials(name) {
  if (!name) return "ST";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function Sidebar({ isOpen = false, onClose }) {
  const { profile } = useProfile();

  return (
    <aside className={`sidebar${isOpen ? " open" : ""}`}>
      <div className="sidebar-header">
        <div className="brand">
          <GraduationCap size={22} weight="duotone" />
          <span>Campus Flow</span>
        </div>
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {links.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => onClose?.()}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <Icon size={19} weight="duotone" />
            <span className="nav-label">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user-card">
          <div className="user-avatar-sm">
            {profile?.avatar ? (
              <img src={profile.avatar} alt={profile.name} />
            ) : (
              <span>{getInitials(profile?.name)}</span>
            )}
          </div>
          <div className="sidebar-user-meta">
            <span className="sidebar-user-name">
              {profile?.name || "Student"}
            </span>
            <span className="sidebar-user-sub">
              {profile?.major || profile?.email || "Campus Flow"}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
