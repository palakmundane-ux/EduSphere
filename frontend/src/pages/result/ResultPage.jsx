import { useEffect, useState } from "react";
import { Download, Award, TrendingUp } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import api from "../../api/axios.js";

export default function ResultPage() {
  const { user } = useAuth();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const endpoint = user?.role === "student" ? "/results/my-results" : "/analytics/admin";
    if (user?.role === "student") {
      api.get("/results/my-results").then((r) => setResults(r.data.data)).catch(() => {});
    }
  }, [user]);

  return (
    <DashboardLayout title="Results">
      {user?.role !== "student" ? (
        <Card className="p-10 text-center text-slate-500">
          Open an exam from "Manage Exams" to view its result list and rankings.
        </Card>
      ) : results.length === 0 ? (
        <Card className="p-10 text-center text-slate-500">No results yet. Complete an exam to see it here.</Card>
      ) : (
        <div className="grid gap-5">
          {results.map((r) => (
            <Card key={r._id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-slate-900">{r.exam?.title}</h3>
                <p className="text-sm text-slate-500">{r.exam?.subject}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-display font-bold text-xl text-slate-900">{r.marksObtained}/{r.totalMarks}</p>
                  <p className="text-xs text-slate-500">Marks</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-xl text-brand-700">{r.percentage.toFixed(1)}%</p>
                  <p className="text-xs text-slate-500">Score</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center gap-1 justify-center">
                    <Award size={16} className="text-amber-500" />
                    <p className="font-display font-bold text-lg text-slate-900">{r.grade}</p>
                  </div>
                  <p className="text-xs text-slate-500">Grade</p>
                </div>
                <Badge color={r.status === "pass" ? "green" : "red"}>{r.status.toUpperCase()}</Badge>
                <Button variant="secondary" className="!px-3 !py-2"><Download size={15} /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
