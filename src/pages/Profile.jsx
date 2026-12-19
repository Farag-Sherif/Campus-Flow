import { useState, useRef, useEffect, useMemo } from "react";
import {
  FloppyDisk,
  CheckCircle,
  GraduationCap,
  EnvelopeSimple,
  Books,
  ListChecks,
  Trophy,
  User,
  Buildings,
  Image as ImageIcon,
  CalendarBlank,
  Sparkle,
} from "@phosphor-icons/react";
import { useToast } from "../context/ToastContext";
import { useCourses } from "../context/CoursesContext";
import { useTasks } from "../context/TasksContext";
import { usePageTitle, useProfile } from "../hooks";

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
  const { profile: storedProfile, updateProfile } = useProfile();
  const { courses } = useCourses();
  const { tasks } = useTasks();
  const { showToast } = useToast();

  const [profile, setProfile] = useState(storedProfile);
  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    setProfile(storedProfile);
    setImgError(false);
  }, [storedProfile]);

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const total = tasks.length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { courses: courses.length, total, completed, pct };
  }, [courses, tasks]);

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
    setTimeout(() => setSaved(false), 2600);
  };

  const showAvatarImg = Boolean(profile.avatar?.trim()) && !imgError;

  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p>Manage your academic identity and personal workspace details.</p>
        </div>
      </div>

      <div className="profile-grid">
        {/* Left Identity Column */}
        <aside className="card profile-identity-card">
          <div className="profile-cover" aria-hidden="true">
            <span className="profile-cover-badge">
              <Sparkle size={13} weight="fill" />
              Student
            </span>
          </div>

          <div className="profile-identity-body">
            <div className="profile-avatar-wrap">
              {showAvatarImg ? (
                <img
                  src={profile.avatar}
                  alt={profile.name || "User avatar"}
                  className="profile-avatar-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="profile-avatar-fallback" aria-label="User initials">
                  {getInitials(profile.name)}
                </div>
              )}
              <span className="profile-status-dot" title="Active" />
            </div>

            <h3 className="profile-name">{profile.name || "Student"}</h3>

            <div className="profile-email">
              <EnvelopeSimple size={15} weight="duotone" />
              <span>{profile.email || "No email added yet"}</span>
            </div>

            {(profile.major || profile.year || profile.university) && (
              <div className="profile-tags">
                {profile.major && (
                  <span className="profile-tag">
                    <GraduationCap size={14} weight="duotone" />
                    {profile.major}
                  </span>
                )}
                {profile.year && (
                  <span className="profile-tag">
                    <CalendarBlank size={14} weight="duotone" />
                    {profile.year}
                  </span>
                )}
                {profile.university && (
                  <span className="profile-tag profile-tag--full">
                    <Buildings size={14} weight="duotone" />
                    {profile.university}
                  </span>
                )}
              </div>
            )}

            <div className="profile-stats">
              <div className="profile-stat">
                <Books size={18} weight="duotone" className="profile-stat-icon profile-stat-icon--purple" />
                <strong>{stats.courses}</strong>
                <span>Courses</span>
              </div>
              <div className="profile-stat">
                <ListChecks size={18} weight="duotone" className="profile-stat-icon profile-stat-icon--amber" />
                <strong>{stats.total}</strong>
                <span>Tasks</span>
              </div>
              <div className="profile-stat">
                <Trophy size={18} weight="duotone" className="profile-stat-icon profile-stat-icon--cyan" />
                <strong>{stats.completed}</strong>
                <span>Done</span>
              </div>
            </div>

            <div className="profile-completion">
              <div className="row-between" style={{ marginBottom: 6 }}>
                <span className="text-sm muted">Task Completion</span>
                <span className="text-sm mono" style={{ fontWeight: 600 }}>{stats.pct}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill progress-fill--completed"
                  style={{ width: `${stats.pct}%` }}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Right Edit Form Column */}
        <section className="card profile-form-card">
          <form onSubmit={handleSave} className="profile-form">
            <div className="profile-form-section">
              <div className="profile-section-head">
                <User size={18} weight="duotone" />
                <div>
                  <h3>Personal Information</h3>
                  <p className="card-sub">Displayed across your dashboard and sidebar.</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="profile-name">Full Name</label>
                  <input
                    id="profile-name"
                    ref={nameRef}
                    className="input"
                    value={profile.name}
                    onChange={set("name")}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="profile-email">Email Address</label>
                  <input
                    id="profile-email"
                    type="email"
                    className="input"
                    value={profile.email}
                    onChange={set("email")}
                    placeholder="student@university.edu"
                  />
                </div>
              </div>
            </div>

            <div className="profile-form-section">
              <div className="profile-section-head">
                <GraduationCap size={18} weight="duotone" />
                <div>
                  <h3>Academic Details</h3>
                  <p className="card-sub">Keep your university and program info up to date.</p>
                </div>
              </div>

              <div className="field">
                <label htmlFor="profile-uni">Faculty / University</label>
                <input
                  id="profile-uni"
                  className="input"
                  value={profile.university}
                  onChange={set("university")}
                  placeholder="e.g. Faculty of Computers & Information"
                />
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="profile-major">Major</label>
                  <input
                    id="profile-major"
                    className="input"
                    value={profile.major}
                    onChange={set("major")}
                    placeholder="e.g. Computer Science"
                  />
                </div>
                <div className="field">
                  <label htmlFor="profile-year">Academic Year</label>
                  <input
                    id="profile-year"
                    className="input"
                    value={profile.year}
                    onChange={set("year")}
                    placeholder="e.g. Senior / Year 4"
                  />
                </div>
              </div>
            </div>

            <div className="profile-form-section">
              <div className="profile-section-head">
                <ImageIcon size={18} weight="duotone" />
                <div>
                  <h3>Profile Photo</h3>
                  <p className="card-sub">Paste a direct image link, or leave blank to use initials.</p>
                </div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="profile-avatar">Avatar URL (optional)</label>
                <input
                  id="profile-avatar"
                  className="input"
                  value={profile.avatar}
                  onChange={set("avatar")}
                  placeholder="https://example.com/photo.jpg"
                />
              </div>
            </div>

            <div className="profile-form-footer">
              <div className="profile-saved-hint">
                {saved && (
                  <span className="profile-saved-badge">
                    <CheckCircle size={17} weight="fill" />
                    Changes saved
                  </span>
                )}
              </div>
              <button type="submit" className="btn btn-primary">
                <FloppyDisk size={16} weight="bold" />
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
