import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  EnvelopeSimple,
  Eye,
  EyeSlash,
  GraduationCap,
  Lock,
  SignIn,
  Sparkle,
} from "@phosphor-icons/react";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  usePageTitle("Sign In");
  const { isAuthenticated, loading, login } = useAuth();
  const navigate = useNavigate();

  const emailRef = useRef(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const fillDemo = () => {
    setEmail("student@campusflow.edu");
    setPassword("password123");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email address is required.");
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      await login(trimmedEmail, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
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
            <h1>Campus Flow</h1>
            <p>Sign in to manage your courses and tasks</p>
          </div>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="login-email">Email Address</label>
            <div className="input-with-icon">
              <EnvelopeSimple size={18} className="input-icon" />
              <input
                ref={emailRef}
                id="login-email"
                type="email"
                className="input"
                placeholder="student@campusflow.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={loading}
          >
            <SignIn size={18} weight="bold" />
            <span>{loading ? "Signing in..." : "Sign In"}</span>
          </button>
        </form>

        <div className="auth-demo-box">
          <div className="auth-demo-info">
            <span className="auth-demo-title">Demo Student Account</span>
            <code>student@campusflow.edu / password123</code>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={fillDemo}
          >
            <Sparkle size={16} weight="duotone" />
            <span>Fill Demo Student</span>
          </button>
        </div>

        <p className="auth-switch">
          Don&apos;t have an account?{" "}
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
