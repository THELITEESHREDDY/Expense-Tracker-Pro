import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import loginBanner from "../assets/images/login-banner.png";
import "./Login.css";

export default function Login() {
  const { login, authError } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/app";

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);

    const success = await login(form.email, form.password);

    setSubmitting(false);

    if (success) {
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <div className="login-page">

      <img
        src={loginBanner}
        alt="Background"
        className="login-bg"
      />

      <Link to="/" className="login-brand">
        <span className="login-brand-logo">💰</span>
        <span>Expense Tracker Pro</span>
      </Link>

      <div className="login-overlay">

        <div className="right-panel">

          <div className="login-card">

            <h2>Welcome back</h2>

            <p className="login-subtitle">
              Log in to keep track of your income and expenses.
            </p>

            {authError && (
              <div className="alert alert-danger">
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />

              </div>

              <div className="mb-3">

                <label>Password</label>

                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

              </div>

              <button
                className="login-btn"
                disabled={submitting}
              >
                {submitting ? "Logging in..." : "Login"}
              </button>

            </form>

            <p className="register-text">
              Don't have an account?{" "}
              <Link to="/register">Sign Up</Link>
            </p>

            <p className="back-home-text">
              <Link to="/">← Back to home</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}
