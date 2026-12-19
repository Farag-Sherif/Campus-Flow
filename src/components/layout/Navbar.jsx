import { Link, useLocation } from "react-router-dom";
import { List, Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "../../context/ThemeContext";
import { useProfile } from "../../hooks";

const titles = {
  "/": "Dashboard",
  "/courses": "Courses",
  "/tasks": "Tasks",
  "/profile": "My Profile",
  "/settings": "Settings",
};

function getInitials(name) {
  if (!name) return "ST";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function Navbar({ onMenuToggle }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { profile } = useProfile();

  const title =
    titles[pathname] ||
    (pathname.startsWith("/courses/")
      ? "Course Details"
      : pathname.startsWith("/tasks/")
      ? "Task Details"
      : "Campus Flow");

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuToggle}
          aria-label="Open navigation"
        >
          <List size={20} />
        </button>
        <h1>{title}</h1>
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-btn"
          onClick={toggleTheme}
          title="Toggle light / dark mode"
          aria-label="Toggle light / dark mode"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <Link to="/profile" className="navbar-user-pill">
          <span className="user-avatar-sm">
            {profile?.avatar ? (
              <img src={profile.avatar} alt={profile.name} />
            ) : (
              <span>{getInitials(profile?.name)}</span>
            )}
          </span>
          <span className="nav-label">{profile?.name || "Profile"}</span>
        </Link>
      </div>
    </header>
  );
}
