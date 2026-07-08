import { useEffect, useState } from "react";
import { Users, BookOpen, FileCheck2, TrendingUp, Plus } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import api from "../../api/axios.js";

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [exams, setExams] = useState([]);

  useEffect(() => {
    api.get("/analytics/admin").then((r) => setAnalytics(r.data.data)).catch(() => {});
    api.get("/exams").then((r) => setExams(r.data.data)).catch(() => {});
  }, []);

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={Users} label="Total Students" value={analytics?.totalStudents ?? "—"} accent="brand" />
        <StatCard icon={Users} label="Total Faculty" value={analytics?.totalFaculty ?? "—"} accent="brand" />
        <StatCard icon={BookOpen} label="Total Exams" value={analytics?.totalExams ?? "—"} accent="brand" />
        <StatCard icon={TrendingUp} label="Pass Rate" value={analytics ? `${analytics.passPercentage}%` : "—"} accent="brand" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-slate-900">Recent Exams</h3>
            <Button variant="secondary" className="!px-3 !py-1.5 text-xs"><Plus size={14} /> New Exam</Button>
          </div>
          {exams.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">No exams yet. Create your first exam to see it here.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {exams.slice(0, 6).map((e) => (
                <div key={e._id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{e.title}</p>
                    <p className="text-xs text-slate-500">{e.subject}</p>
                  </div>
                  <Badge color={e.status === "published" ? "green" : e.status === "live" ? "amber" : "slate"}>
                    {e.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-slate-900 mb-5 flex items-center gap-2">
            <FileCheck2 size={18} className="text-brand-600" /> Platform Health
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Average Score</span>
              <span className="font-semibold text-slate-900">{analytics?.avgScore ?? "—"}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Total Attempts</span>
              <span className="font-semibold text-slate-900">{analytics?.totalResults ?? "—"}</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-600 rounded-full"
                style={{ width: `${analytics?.passPercentage || 0}%` }}
              />
            </div>
            <p className="text-xs text-slate-400">Pass rate across all published results</p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
