import { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, Award, TrendingUp, Clock } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import api from "../../api/axios.js";

export default function StudentDashboard() {
  const [exams, setExams] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get("/exams").then((r) => setExams(r.data.data)).catch(() => {});
    api.get("/analytics/student").then((r) => setAnalytics(r.data.data)).catch(() => {});
  }, []);

  const upcoming = exams.filter((e) => e.status === "scheduled");

  return (
    <DashboardLayout title="Student Dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={BookOpen} label="Exams Taken" value={analytics?.examsTaken ?? "—"} />
        <StatCard icon={CheckCircle2} label="Exams Passed" value={analytics?.passCount ?? "—"} />
        <StatCard icon={TrendingUp} label="Average Score" value={analytics ? `${analytics.avgPercentage}%` : "—"} />
        <StatCard icon={Award} label="Best Score" value={analytics ? `${analytics.bestScore}%` : "—"} />
      </div>

      <Card className="p-6">
        <h3 className="font-display font-semibold text-slate-900 mb-5">Upcoming Exams</h3>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500 py-10 text-center">No upcoming exams scheduled right now.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {upcoming.map((e) => (
              <div key={e._id} className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">{e.title}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <Clock size={12} /> {new Date(e.startTime).toLocaleString()}
                  </p>
                </div>
                <Badge color="blue">{e.subject}</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
