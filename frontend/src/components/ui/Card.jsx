export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-100 shadow-soft ${
        hover ? "transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
