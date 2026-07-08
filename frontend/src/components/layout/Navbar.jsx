import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../ui/Button.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath =
    user?.role === "admin" ? "/admin" : user?.role === "faculty" ? "/admin" : "/student";

  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-soft">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-slate-900">EduSphere</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-brand-600 transition">Features</a>
          <a href="#dashboard" className="hover:text-brand-600 transition">Dashboard</a>
          <a href="#testimonials" className="hover:text-brand-600 transition">Testimonials</a>
          <a href="#faq" className="hover:text-brand-600 transition">FAQ</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Button variant="ghost" onClick={() => navigate(dashboardPath)}>Dashboard</Button>
              <Button variant="secondary" onClick={() => { logout(); navigate("/"); }}>Logout</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate("/login")}>Log in</Button>
              <Button variant="primary" onClick={() => navigate("/register")}>Get Started</Button>
            </>
          )}
        </div>

        <button className="md:hidden text-slate-700" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3 bg-white border-t border-slate-100">
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#dashboard" onClick={() => setOpen(false)}>Dashboard</a>
          <a href="#testimonials" onClick={() => setOpen(false)}>Testimonials</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
          {user ? (
            <Button variant="primary" onClick={() => navigate(dashboardPath)}>Dashboard</Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => navigate("/login")}>Log in</Button>
              <Button variant="primary" onClick={() => navigate("/register")}>Get Started</Button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
