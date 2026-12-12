import { Sun, Moon, Palette, Bell, SignOut, UserCircle } from "@phosphor-icons/react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks";

export default function Settings() {
  usePageTitle("Settings");
  const { theme, setTheme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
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
    <div style={{ maxWidth: 680 }}>
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Customize how Campus Flow looks and manage your session.</p>
        </div>
      </div>

      {/* Appearance */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Palette size={20} weight="duotone" />
          Appearance
        </h3>
        <p className="card-sub" style={{ marginBottom: 16 }}>
          Choose your preferred interface theme. Changes apply immediately and are saved automatically.
        </p>

        <div className="grid-2">
          <button
            type="button"
            onClick={() => handleSelectTheme("light")}
            className="card"
            style={{
              textAlign: "left",
              cursor: "pointer",
              border: theme === "light" ? "2px solid var(--primary)" : "1px solid var(--border)",
              background: theme === "light" ? "var(--primary-soft)" : "var(--surface-2)",
              padding: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
              <Sun size={22} weight="duotone" />
              <span>Light Mode</span>
            </div>
            <p className="card-sub" style={{ marginTop: 6, fontSize: "0.84rem" }}>
              Bright, clean workspace for daytime study.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTheme("dark")}
            className="card"
            style={{
              textAlign: "left",
              cursor: "pointer",
              border: theme === "dark" ? "2px solid var(--primary)" : "1px solid var(--border)",
              background: theme === "dark" ? "var(--primary-soft)" : "var(--surface-2)",
              padding: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
              <Moon size={22} weight="duotone" />
              <span>Dark Mode</span>
            </div>
            <p className="card-sub" style={{ marginTop: 6, fontSize: "0.84rem" }}>
              Reduced glare for late-night study sessions.
            </p>
          </button>
        </div>
      </div>

      {/* Notifications / Preferences */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Bell size={20} weight="duotone" />
          Notifications
        </h3>
        <p className="card-sub">
          Toast feedback is enabled for task updates, course changes, and profile edits.
        </p>
      </div>

      {/* Account Session */}
      <div className="card">
        <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <UserCircle size={20} weight="duotone" />
          Account Session
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            marginTop: 10,
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{user?.name || "Student"}</div>
            <div className="card-sub">{user?.email || "Signed in"}</div>
          </div>
          {logout && (
            <button type="button" className="btn btn-outline" onClick={logout}>
              <SignOut size={16} weight="bold" />
              Sign Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
