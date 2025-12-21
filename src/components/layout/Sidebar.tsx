import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  Hash,
  Building2,
  Users,
  Heart,
  FileText,
  Activity,
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Trends", href: "/trends", icon: TrendingUp },
  { name: "Keywords", href: "/keywords", icon: Hash },
  { name: "Companies", href: "/companies", icon: Building2 },
  { name: "Creators", href: "/creators", icon: Users },
  { name: "Sentiment", href: "/sentiment", icon: Heart },
  { name: "Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-60 bg-sidebar min-h-screen flex flex-col border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-sidebar-foreground">
              LinkedIn Trends
            </h1>
            <p className="text-xs text-sidebar-muted">Analytics Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`nav-link ${isActive ? "nav-link-active" : "nav-link-inactive"}`}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-sidebar-muted">
          Last updated: 2 hours ago
        </div>
      </div>
    </aside>
  );
}
