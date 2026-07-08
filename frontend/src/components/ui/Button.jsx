export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-brand-600 text-white shadow-soft hover:bg-brand-700 hover:shadow-lg focus:ring-brand-500 active:scale-[0.98]",
    secondary: "bg-white text-brand-700 border border-slate-200 hover:bg-slate-50 focus:ring-brand-300",
    ghost: "text-slate-600 hover:bg-slate-100 focus:ring-slate-300",
    outline: "border border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-300",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
