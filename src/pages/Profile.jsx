import { useState, useRef, useEffect } from "react";
import { FloppyDisk, CheckCircle, GraduationCap, EnvelopeSimple } from "@phosphor-icons/react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks";

const getInitials = (name) => {
  if (!name) return "CF";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
};

export default function Profile() {
  usePageTitle("Profile");
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    university: user?.university || "",
    major: user?.major || "",
    year: user?.year || "",
    avatar: user?.avatar || "",
  });

  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        university: user.university || "",
        major: user.major || "",
        year: user.year || "",
        avatar: user.avatar || "",
      });
      setImgError(false);
    }
  }, [user]);

  const set = (key) => (e) => {
    setSaved(false);
    if (key === "avatar") setImgError(false);
    setProfile((p) => ({ ...p, [key]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(profile);
    setSaved(true);
    showToast("Profile updated successfully", "success");
    setTimeout(() => setSaved(false), 2500);
  };

  const showAvatarImg = Boolean(profile.avatar?.trim()) && !imgError;

  return (
    <div style={{ maxWidth: 680 }}>
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p>Manage your academic profile and personal details.</p>
        </div>
      </div>

      {/* Profile Header Card */}
      <div
        className="card"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        {showAvatarImg ? (
          <img
            src={profile.avatar}
            alt={profile.name || "User avatar"}
            onError={() => setImgError(true)}
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid var(--border)",
            }}
          />
        ) : (
          <div
            aria-label="User initials"
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "var(--primary-soft)",
              color: "var(--primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.4rem",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {getInitials(profile.name)}
          </div>
        )}

        <div style={{ minWidth: 0 }}>
          <h3 style={{ margin: "0 0 4px" }}>{profile.name || "Student"}</h3>
          <div className="card-sub" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <EnvelopeSimple size={15} weight="duotone" />
            <span>{profile.email || "No email set"}</span>
          </div>
          {(profile.university || profile.major || profile.year) && (
            <div className="card-sub" style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
              <GraduationCap size={15} weight="duotone" />
              <span>
                {[profile.major, profile.year, profile.university].filter(Boolean).join(" • ")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Edit Form */}
      <div className="card">
        <form onSubmit={handleSave}>
          <div className="grid-2">
            <div className="field">
              <label>Full Name</label>
              <input ref={nameRef} className="input" value={profile.name} onChange={set("name")} required />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" className="input" value={profile.email} onChange={set("email")} required />
            </div>
          </div>

          <div className="field">
            <label>Faculty / University</label>
            <input
              className="input"
              value={profile.university}
              onChange={set("university")}
              placeholder="e.g. Faculty of Computers & Information"
            />
          </div>

          <div className="grid-2">
            <div className="field">
              <label>Major</label>
              <input
                className="input"
                value={profile.major}
                onChange={set("major")}
                placeholder="e.g. Computer Science"
              />
            </div>
            <div className="field">
              <label>Academic Year</label>
              <input
                className="input"
                value={profile.year}
                onChange={set("year")}
                placeholder="e.g. Junior / Year 3"
              />
            </div>
          </div>

          <div className="field">
            <label>Avatar URL (optional)</label>
            <input
              className="input"
              value={profile.avatar}
              onChange={set("avatar")}
              placeholder="https://..."
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary">
              <FloppyDisk size={16} weight="bold" />
              Save Changes
            </button>
            {saved && (
              <span
                style={{
                  color: "var(--success)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <CheckCircle size={18} weight="fill" />
                Profile updated
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
