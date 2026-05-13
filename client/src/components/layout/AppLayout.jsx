import { NavLink } from "react-router-dom";
import { ClipboardList, LayoutDashboard, Send } from "lucide-react";

export function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <ClipboardList size={24} />
          <div>
            <strong>Placement Portal</strong>
            <span>Interview data hub</span>
          </div>
        </div>
        <nav className="nav">
          <NavLink to="/">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/submit">
            <Send size={18} />
            Submit Experience
          </NavLink>
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
