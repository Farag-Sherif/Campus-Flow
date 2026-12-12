import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  Buildings,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  GraduationCap,
  Lock,
  User,
  UserPlus,
} from "@phosphor-icons/react";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  usePageTitle("Create Account");
  const { isAuthenticated, loading, register } = useAuth();
  const navigate = useNavigate();

  const nameRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    university: "",
    major: "",
    year: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!form.email.trim()) {
      setError("Email address is required.");
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.password) {
      setError("Password is required.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      await register(form);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to create account. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <GraduationCap size={26} weight="duotone" />
          </div>
          <div>
            <h1>Create Account</h1>
            <p>Join Campus Flow and organize your semester</p>
          </div>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="register-name">Full Name</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input
                ref={nameRef}
                id="register-name"
                type="text"
                className="input"
                placeholder="Omar Hassan"
                value={form.name}
                onChange={updateField("name")}
                autoComplete="name"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="register-email">Email Address</label>
            <div className="input-with-icon">
              <EnvelopeSimple size={18} className="input-icon" />
              <input
                id="register-email"
                type="email"
                className="input"
                placeholder="student@campusflow.edu"
                value={form.email}
                onChange={updateField("email")}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="register-password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={updateField("password")}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="input-action-btn"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="register-university">University / Faculty</label>
            <div className="input-with-icon">
              <Buildings size={18} className="input-icon" />
              <input
                id="register-university"
                type="text"
                className="input"
                placeholder="Cairo University — Faculty of Computers & AI"
                value={form.university}
                onChange={updateField("university")}
              />
            </div>
          </div>

          <div className="auth-row">
            <div className="field">
              <label htmlFor="register-major">Major</label>
              <input
                id="register-major"
                type="text"
                className="input"
                placeholder="Computer Science"
                value={form.major}
                onChange={updateField("major")}
              />
            </div>
            <div className="field">
              <label htmlFor="register-year">Academic Year</label>
              <input
                id="register-year"
                type="text"
                className="input"
                placeholder="Year 3"
                value={form.year}
                onChange={updateField("year")}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={loading}
          >
            <UserPlus size={18} weight="bold" />
            <span>{loading ? "Creating account..." : "Create Account"}</span>
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
