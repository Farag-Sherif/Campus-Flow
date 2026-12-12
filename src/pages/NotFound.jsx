import { Link } from "react-router-dom";
import { Compass, ArrowLeft } from "@phosphor-icons/react";
import { usePageTitle } from "../hooks";

export default function NotFound() {
  usePageTitle("Not Found");
  return (
    <div className="state-wrap" style={{ padding: "90px 20px" }}>
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "var(--primary-soft)",
          color: "var(--primary)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <Compass size={38} weight="duotone" />
      </div>
      <h2 style={{ margin: "0 0 8px" }}>404 — Page Not Found</h2>
      <p className="card-sub" style={{ marginBottom: 22 }}>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} weight="bold" />
        Back to Dashboard
      </Link>
    </div>
  );
}
