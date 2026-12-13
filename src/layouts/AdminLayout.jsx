import {
  Bell,
  CarFront,
  Check,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const adminLinks = [
  ["/admin", LayoutDashboard, "Overview"],
  ["/admin/cars", CarFront, "Manage cars"],
  ["/admin/add", Plus, "Add new car"],
  ["/admin/sold", Check, "Sold cars"],
  ["/admin/inquiries", MessageSquare, "Inquiries"],
  ["/admin/settings", Settings, "Settings"],
];

export default function AdminLayout({ children }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand brand-light">
          <span className="brand-mark">A</span>
          <span>
            AUTOHUB<small>MOTORS</small>
          </span>
        </Link>
        <span className="admin-label">WORKSPACE</span>
        <nav>
          {adminLinks.map(([to, Icon, label]) => (
            <NavLink end={to === "/admin"} key={to} to={to}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-side-bottom">
          <div className="admin-user">
            <span>AM</span>
            <div>
              <strong>Showroom Admin</strong>
              <small>Demo account</small>
            </div>
          </div>
          <Link to="/">
            <LogOut size={16} /> Back to website
          </Link>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <div>
            <span className="admin-top-label">AUTOHUB MOTORS</span>
            <span className="admin-top-sep">/</span>
            <strong>Dashboard</strong>
          </div>
          <div>
            <span className="demo-pill"><span /> DEMO MODE</span>
            <button aria-label="Notifications" className="icon-btn">
              <Bell size={18} />
            </button>
            <span className="admin-avatar">AM</span>
          </div>
        </header>
        <div className="admin-content">
          {children}
          <div className="admin-demo-note">
            <ShieldCheck size={16} /> Frontend demonstration - Changes are saved
            locally in this browser.
          </div>
        </div>
      </div>
    </div>
  );
}
