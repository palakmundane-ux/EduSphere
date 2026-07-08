import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-6">
        <GraduationCap size={26} className="text-white" />
      </div>
      <h1 className="font-display text-6xl font-bold text-slate-900 mb-2">404</h1>
      <p className="text-slate-500 mb-8">This page doesn't exist or has moved.</p>
      <Link to="/"><Button>Back to Home</Button></Link>
    </div>
  );
}
