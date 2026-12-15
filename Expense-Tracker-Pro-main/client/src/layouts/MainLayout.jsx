import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

// Shell layout rendered for every route via <Outlet />.
// Keeping this separate from App.jsx keeps routing config clean.
export default function MainLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
