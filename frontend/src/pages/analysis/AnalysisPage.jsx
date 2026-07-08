import { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip, Legend,
} from "chart.js";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import api from "../../api/axios.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function AnalysisPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    const endpoint = user?.role === "student" ? "/analytics/student" : "/analytics/admin";
    api.get(endpoint).then((r) => setData(r.data.data)).catch(() => {});
  }, [user]);

  if (!data) {
    return (
      <DashboardLayout title="Analysis">
        <Card className="p-10 text-center text-slate-500">Loading analytics…</Card>
      </DashboardLayout>
    );
  }

  const isStudent = user?.role === "student";

  const barData = isStudent
    ? {
        labels: data.subjectAverages?.map((s) => s.subject) || [],
        datasets: [{
          label: "Average %",
          data: data.subjectAverages?.map((s) => s.average) || [],
          backgroundColor: "#3b82f6",
          borderRadius: 8,
        }],
      }
    : {
        labels: Object.keys(data.monthlyActivity || {}),
        datasets: [{
          label: "Exam Attempts",
          data: Object.values(data.monthlyActivity || {}),
          backgroundColor: "#2563eb",
          borderRadius: 8,
        }],
      };

  const pieData = {
    labels: ["Pass", "Fail"],
    datasets: [{
      data: isStudent
        ? [data.passCount, (data.examsTaken || 0) - (data.passCount || 0)]
        : [data.passPercentage, 100 - data.passPercentage],
      backgroundColor: ["#10b981", "#ef4444"],
      borderWidth: 0,
    }],
  };

  return (
    <DashboardLayout title="Analysis">
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <h3 className="font-display font-semibold text-slate-900 mb-5">
            {isStudent ? "Subject-wise Performance" : "Monthly Exam Activity"}
          </h3>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-slate-900 mb-5">Pass vs Fail</h3>
          <Pie data={pieData} options={{ plugins: { legend: { position: "bottom" } } }} />
        </Card>
      </div>

      {isStudent && (
        <Card className="p-6 mt-6">
          <h3 className="font-display font-semibold text-slate-900 mb-4">Recent Results</h3>
          <div className="divide-y divide-slate-100">
            {data.recentResults?.map((r) => (
              <div key={r._id} className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-700">{r.exam?.title}</span>
                <span className="font-semibold text-slate-900">{r.percentage.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </DashboardLayout>
  );
}
