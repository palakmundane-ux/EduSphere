export default function StatCard({ icon: Icon, label, value, trend, accent = "brand" }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-soft p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl bg-${accent}-50 text-${accent}-600 flex items-center justify-center flex-shrink-0`}>
        {Icon && <Icon size={22} strokeWidth={2} />}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-slate-500 truncate">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-slate-900 font-display">{value}</p>
          {trend && <span className="text-xs font-medium text-emerald-600">{trend}</span>}
        </div>
      </div>
    </div>
  );
}
