import { NavLink, useNavigate } from "react-router-dom";
import {
  Books,
  CheckSquare,
  Gear,
  GraduationCap,
  SignOut,
  SquaresFour,
  UserCircle,
  X,
} from "@phosphor-icons/react";
import { useAuth } from "../../context/AuthContext";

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
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate("/login", { replace: true });
  };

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
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} />
            ) : (
              <span>{getInitials(user?.name)}</span>
            )}
          </div>
          <div className="sidebar-user-meta">
            <span className="sidebar-user-name">
              {user?.name || "Student"}
            </span>
            <span className="sidebar-user-sub">
              {user?.major || user?.email || "Campus Flow"}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="sidebar-logout-btn"
          onClick={handleLogout}
          title="Sign out"
        >
          <SignOut size={17} />
          <span className="nav-label">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
