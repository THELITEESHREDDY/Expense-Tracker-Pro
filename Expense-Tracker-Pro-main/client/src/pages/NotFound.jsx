import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "80px 0" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: 8 }}>404</h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: 20 }}>
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" style={{ color: "var(--color-primary)", fontWeight: 600 }}>
        ← Back to Home
      </Link>
    </div>
  );
}
