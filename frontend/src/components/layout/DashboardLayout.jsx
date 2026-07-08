import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, BookOpen, FileText, BarChart3,
  GraduationCap, LogOut, Bell, Settings,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/students", label: "Manage Students", icon: Users },
  { to: "/admin/exams", label: "Manage Exams", icon: BookOpen },
  { to: "/result", label: "Results", icon: FileText },
  { to: "/analysis", label: "Analysis", icon: BarChart3 },
];

const studentLinks = [
  { to: "/student", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/student/exams", label: "Take Exam", icon: BookOpen },
  { to: "/result", label: "My Results", icon: FileText },
  { to: "/analysis", label: "My Analysis", icon: BarChart3 },
];

export default function DashboardLayout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user?.role === "student" ? studentLinks : adminLinks;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col fixed h-screen">
        <div className="h-16 flex items-center gap-2 px-6 border-b border-slate-100">
          <div className="h-8 w-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-slate-900">EduSphere</span>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-slate-100">
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 w-full transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 ml-64">
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="font-display font-semibold text-lg text-slate-900">{title}</h1>
          <div className="flex items-center gap-4">
            <button className="text-slate-500 hover:text-brand-600 relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <button className="text-slate-500 hover:text-brand-600">
              <Settings size={20} />
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
              <div className="h-9 w-9 rounded-full bg-brand-600 text-white flex items-center justify-center text-sm font-semibold">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-900 leading-tight">{user?.name}</p>
                <p className="text-xs text-slate-500 capitalize leading-tight">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
