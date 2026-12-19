import { Link } from "react-router-dom";
import {
  Sun,
  Moon,
  Palette,
  Bell,
  CheckCircle,
  UserCircle,
  ArrowRight,
  SlidersHorizontal,
  Database,
} from "@phosphor-icons/react";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks";

function ThemeMockup({ mode }) {
  const isDark = mode === "dark";
  return (
    <div
      className={`theme-mockup ${isDark ? "theme-mockup--dark" : "theme-mockup--light"}`}
      aria-hidden="true"
    >
      <div className="tm-sidebar">
        <span className="tm-dot" />
        <span className="tm-nav tm-nav--active" />
        <span className="tm-nav" />
        <span className="tm-nav" />
      </div>
      <div className="tm-main">
        <div className="tm-topbar" />
        <div className="tm-cards">
          <span className="tm-card tm-card--purple" />
          <span className="tm-card tm-card--cyan" />
          <span className="tm-card tm-card--amber" />
        </div>
        <div className="tm-panel" />
      </div>
    </div>
  );
}

export default function Settings() {
  usePageTitle("Settings");
  const { theme, setTheme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const handleSelectTheme = (next) => {
    if (theme === next) return;
    if (typeof setTheme === "function") {
      setTheme(next);
    } else {
      toggleTheme();
    }
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} mode`, "info");
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Personalize your Campus Flow appearance and workspace preferences.</p>
        </div>
      </div>

      {/* Appearance Section */}
      <section className="card settings-section">
        <div className="settings-section-head">
          <div className="settings-icon-box">
            <Palette size={20} weight="duotone" />
          </div>
          <div>
            <h3>Appearance</h3>
            <p className="card-sub">
              Pick the theme that fits your study environment. Saved automatically to this device.
            </p>
          </div>
        </div>

        <div className="theme-picker-grid">
          <button
            type="button"
            onClick={() => handleSelectTheme("light")}
            className={`theme-option${theme === "light" ? " is-active" : ""}`}
            aria-pressed={theme === "light"}
          >
            <ThemeMockup mode="light" />
            <div className="theme-option-footer">
              <div>
                <div className="theme-option-title">
                  <Sun size={18} weight="duotone" />
                  <span>Light Mode</span>
                </div>
                <p className="theme-option-desc">Soft lavender workspace for bright daytime focus.</p>
              </div>
              {theme === "light" && (
                <span className="theme-active-pill">
                  <CheckCircle size={15} weight="fill" />
                  Active
                </span>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTheme("dark")}
            className={`theme-option${theme === "dark" ? " is-active" : ""}`}
            aria-pressed={theme === "dark"}
          >
            <ThemeMockup mode="dark" />
            <div className="theme-option-footer">
              <div>
                <div className="theme-option-title">
                  <Moon size={18} weight="duotone" />
                  <span>Dark Mode</span>
                </div>
                <p className="theme-option-desc">Deep purple gradient glow for late-night study.</p>
              </div>
              {theme === "dark" && (
                <span className="theme-active-pill">
                  <CheckCircle size={15} weight="fill" />
                  Active
                </span>
              )}
            </div>
          </button>
        </div>
      </section>

      {/* Workspace Preferences */}
      <section className="card settings-section">
        <div className="settings-section-head">
          <div className="settings-icon-box settings-icon-box--cyan">
            <SlidersHorizontal size={20} weight="duotone" />
          </div>
          <div>
            <h3>Workspace Preferences</h3>
            <p className="card-sub">Current system defaults active across Campus Flow.</p>
          </div>
        </div>

        <div className="settings-row-list">
          <div className="settings-row">
            <div className="settings-row-info">
              <Bell size={18} weight="duotone" />
              <div>
                <div className="settings-row-title">Toast Notifications</div>
                <div className="settings-row-sub">Alerts for task, course, and profile changes</div>
              </div>
            </div>
            <span className="badge badge-success">Enabled</span>
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <Database size={18} weight="duotone" />
              <div>
                <div className="settings-row-title">Auto-Save Preferences</div>
                <div className="settings-row-sub">Theme and profile persist in local storage</div>
              </div>
            </div>
            <span className="badge badge-primary">Active</span>
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <UserCircle size={18} weight="duotone" />
              <div>
                <div className="settings-row-title">Student Profile</div>
                <div className="settings-row-sub">Update your name, major, year, and avatar</div>
              </div>
            </div>
            <Link to="/profile" className="btn btn-outline btn-sm">
              Edit
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
