import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

const perks = [
  "Track income & expenses in seconds",
  "Visual reports that show where money goes",
  "Set budgets and stay on top of goals",
  "Your data stays private to your account",
];

export default function Register() {
  const { register, authError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "Female",
    dob: "",
    profilePhoto: "",
  });

  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Upload Profile Photo
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFormError("Only JPG, JPEG and PNG images are allowed.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFormError("Image size should be less than 2 MB.");
      return;
    }

    setFormError(null);

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        profilePhoto: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (form.password !== form.confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    const success = await register(form);

    setSubmitting(false);

    if (success) {
      navigate("/app", { replace: true });
    }
  };

  return (
    <div className="register-page">
      <div className="register-shell">

        {/* Brand / benefits panel */}
        <div className="register-side">
          <Link to="/" className="register-brand">
            <span className="register-brand-logo">💰</span>
            <span>Expense Tracker Pro</span>
          </Link>

          <h1>Start tracking your money the easy way</h1>
          <p className="register-side-sub">
            Create a free account and get a clear, visual picture of your
            income and spending in minutes.
          </p>

          <ul className="register-perks">
            {perks.map((perk) => (
              <li key={perk}>
                <span className="perk-check">✓</span>
                {perk}
              </li>
            ))}
          </ul>

          <Link to="/" className="register-back-home">← Back to home</Link>
        </div>

        {/* Form panel */}
        <div className="register-form-panel">
          <div className="register-card">
            <div className="register-card-head">
              <h2>Create your account</h2>
              <p>Start tracking your income and expenses today</p>
            </div>

            {(authError || formError) && (
              <div className="alert alert-danger py-2">
                {formError || authError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-12">
                  <label className="form-label">
                    Full name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">
                    Email address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="col-sm-6">
                  <label className="form-label">
                    Mobile number
                  </label>

                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-sm-6">
                  <label className="form-label">
                    Gender
                  </label>

                  <select
                    className="form-select"
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-sm-6">
                  <label className="form-label">
                    Date of birth
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-sm-6">
                  <label className="form-label">
                    Profile photo (optional)
                  </label>

                  <input
                    type="file"
                    className="form-control"
                    accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                    onChange={handleImageUpload}
                  />
                </div>

                {form.profilePhoto && (
                  <div className="col-12 text-center">
                    <img
                      src={form.profilePhoto}
                      alt="Preview"
                      className="register-photo-preview"
                    />
                  </div>
                )}

                <div className="col-sm-6">
                  <label className="form-label">
                    Password
                  </label>

                  <div className="password-field">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      name="password"
                      placeholder="At least 6 characters"
                      minLength={6}
                      value={form.password}
                      onChange={handleChange}
                      autoComplete="new-password"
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

                <div className="col-sm-6">
                  <label className="form-label">
                    Confirm password
                  </label>

                  <div className="password-field">
                    <input
                      type={showConfirm ? "text" : "password"}
                      className="form-control"
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      minLength={6}
                      value={form.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirm((s) => !s)}
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                    >
                      {showConfirm ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

              </div>

              <button
                type="submit"
                className="register-submit-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Creating account..."
                  : "Create account"}
              </button>
            </form>

            <p className="register-login-text">
              Already have an account?{" "}
              <Link to="/login">
                Log in
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
