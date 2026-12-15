import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const links = [
  { to: "/app", label: "Dashboard", icon: "📊" },
  { to: "/app/expenses", label: "Transactions", icon: "🧾" },
  { to: "/app/add", label: "Add Transaction", icon: "➕" },
  { to: "/app/reports", label: "Reports", icon: "📈" },
  { to: "/app/settings", label: "Profile", icon: "⚙️" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-brand">
        <span className="sidebar-logo">💰</span>
        <span>Expense Tracker Pro</span>
      </Link>
      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/app"}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      {user && (
        <div className="sidebar-user">
          {user.profilePhoto && user.profilePhoto.trim() !== "" ? (
  <img
    src={user.profilePhoto}
    alt={user.name}
    className="sidebar-user-avatar-img"
  />
) : (
  <div className="sidebar-user-avatar">
    {user.name?.charAt(0)?.toUpperCase() || "U"}
  </div>
)}
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user.name}</div>
            <button className="sidebar-logout" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
