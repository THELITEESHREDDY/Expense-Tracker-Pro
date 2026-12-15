import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/formatters";

export default function Settings() {
  const { user, updateProfile, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    gender: user?.gender || "",
    dob: user?.dob || "",
    profilePhoto: user?.profilePhoto || "",
  });
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState(null);
  const [pwSaved, setPwSaved] = useState(false);
  const [editing, setEditing] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Only JPG, JPEG and PNG images are allowed.");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("Image size should be less than 2 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onloadend = () => {
    setForm((prev) => ({
      ...prev,
      profilePhoto: reader.result,
    }));
  };

  reader.readAsDataURL(file);
};

const removePhoto = () => {
  setForm((prev) => ({
    ...prev,
    profilePhoto: "",
  }));
};

  

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const success = await updateProfile(form);
    setSaving(false);
    if (success) {
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwError(null);
    if (pwForm.current !== user.password) {
      setPwError("Current password is incorrect.");
      return;
    }
    if (pwForm.next.length < 6) {
      setPwError("New password must be at least 6 characters.");
      return;
    }
    if (pwForm.next !== pwForm.confirm) {
      setPwError("New passwords do not match.");
      return;
    }
    const success = await updateProfile({ password: pwForm.next });
    if (success) {
      setChangingPw(false);
      setPwForm({ current: "", next: "", confirm: "" });
      setPwSaved(true);
      setTimeout(() => setPwSaved(false), 2500);
    }
  };

  if (!user) return null;

  return (
    <div>
      <div className="page-header">
        <h1>Profile</h1>
      </div>

      {saved && (
        <div className="alert alert-success py-2" role="alert">
          Profile updated successfully.
        </div>
      )}
      {pwSaved && (
        <div className="alert alert-success py-2" role="alert">
          Password changed successfully.
        </div>
      )}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-3 mb-4">
            {user.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt={user.name}
                style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <div
                className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white fw-bold"
                style={{ width: 64, height: 64, fontSize: "1.5rem" }}
              >
                {user.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}
            <div>
              <h4 className="mb-0">{user.name}</h4>
              <span className="text-muted">{user.email}</span>
            </div>
          </div>

          {!editing ? (
            <div className="row gy-3">
              <div className="col-sm-6">
                <div className="text-muted small">Full Name</div>
                <div className="fw-semibold">{user.name}</div>
              </div>
              <div className="col-sm-6">
                <div className="text-muted small">Email Address</div>
                <div className="fw-semibold">{user.email}</div>
              </div>
              <div className="col-sm-6">
                <div className="text-muted small">Mobile Number</div>
                <div className="fw-semibold">{user.phone || "Not provided"}</div>
              </div>
              <div className="col-sm-6">
                <div className="text-muted small">Gender</div>
                <div className="fw-semibold">{user.gender || "Not provided"}</div>
              </div>
              <div className="col-sm-6">
                <div className="text-muted small">Date of Birth</div>
                <div className="fw-semibold">{user.dob ? formatDate(user.dob) : "Not provided"}</div>
              </div>
              <div className="col-sm-6">
                <div className="text-muted small">Member Since</div>
                <div className="fw-semibold">
                  {user.joinedOn ? formatDate(user.joinedOn) : "—"}
                </div>
              </div>
              <div className="col-12 mt-4 d-flex gap-2">
                <button className="btn btn-primary" onClick={() => setEditing(true)}>
                  Edit Profile
                </button>
                <button className="btn btn-outline-secondary" onClick={() => setChangingPw(true)}>
                  Change Password
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave}>
              <div className="row gy-3">
                <div className="col-sm-6">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text" className="form-control" name="name"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="col-sm-6">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel" className="form-control" name="phone"
                    value={form.phone} onChange={handleChange}
                  />
                </div>
                <div className="col-sm-6">
                  <label className="form-label">Gender</label>
                  <select className="form-select" name="gender" value={form.gender} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-sm-6">
                  <label className="form-label">Date of Birth</label>
                  <input
                    type="date" className="form-control" name="dob"
                    value={form.dob} onChange={handleChange}
                  />
                </div>
                <div className="col-12">
                  <div className="col-12">

  <label className="form-label fw-semibold">
    Profile Photo
  </label>

  <input
    type="file"
    className="form-control"
    accept="image/*"
    onChange={handleImageUpload}
  />

  {form.profilePhoto ? (

    <div className="text-center mt-3">

      <img
        src={form.profilePhoto}
        alt="Preview"
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          objectFit: "cover",
          border: "3px solid #0d6efd"
        }}
      />

      <div className="mt-3">

        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={removePhoto}
        >
          Remove Photo
        </button>

      </div>

    </div>

  ) : (

    <div
      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mt-3"
      style={{
        width: 120,
        height: 120,
        fontSize: "40px",
        fontWeight: "bold"
      }}
    >
      {form.name?.charAt(0)?.toUpperCase() || "U"}
    </div>

  )}

</div>
                  
                </div>
              </div>
              <div className="mt-4 d-flex gap-2">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button

                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setForm({
                      name: user.name, phone: user.phone || "", gender: user.gender || "",
                      dob: user.dob || "", profilePhoto: user.profilePhoto || "",
                    });
                    setEditing(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {changingPw && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-3">Change Password</h5>
            {pwError && (
              <div className="alert alert-danger py-2" role="alert">
                {pwError}
              </div>
            )}
            <form onSubmit={handlePasswordChange}>
              <div className="row gy-3">
                <div className="col-sm-4">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password" className="form-control"
                    value={pwForm.current}
                    onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
                    required
                  />
                </div>
                <div className="col-sm-4">
                  <label className="form-label">New Password</label>
                  <input
                    type="password" className="form-control" minLength={6}
                    value={pwForm.next}
                    onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
                    required
                  />
                </div>
                <div className="col-sm-4">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password" className="form-control" minLength={6}
                    value={pwForm.confirm}
                    onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="mt-4 d-flex gap-2">
                <button type="submit" className="btn btn-primary">Update Password</button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => { setChangingPw(false); setPwForm({ current: "", next: "", confirm: "" }); setPwError(null); }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 d-flex align-items-center justify-content-between">
          <div>
            <h5 className="mb-1">Log Out</h5>
            <p className="text-muted mb-0">Sign out of your Expense Tracker Pro account.</p>
          </div>
          <button className="btn btn-outline-danger" onClick={logout}>
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
