
import {
  LayoutDashboard,
  Search,
  History,
  LogIn,
  Settings,
  ShieldCheck
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "Check News",
      path: "/check-news",
      icon: Search
    },
    {
      name: "History",
      path: "/history",
      icon: History
    },
    {
      name: "Login",
      path: "/login",
      icon: LogIn
    },
    {
      name: "Admin Panel",
      path: "/admin",
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <ShieldCheck size={30} />
        <h2>SachCheck</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <ShieldCheck size={18} />
        <span>AI News Verification</span>
      </div>
    </aside>
  );
}

export default Sidebar;
