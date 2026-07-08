import { useEffect, useState } from "react";
import { Plus, Clock, BookOpen } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import api from "../../api/axios.js";

const statusColor = { draft: "slate", scheduled: "blue", live: "amber", completed: "slate", published: "green" };

export default function ManageExams() {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    api.get("/exams").then((r) => setExams(r.data.data)).catch(() => {});
  }, []);

  return (
    <DashboardLayout title="Manage Exams">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">{exams.length} exam(s) total</p>
        <Button><Plus size={16} /> Create Exam</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {exams.length === 0 ? (
          <Card className="p-10 text-center col-span-full">
            <BookOpen className="mx-auto text-slate-300 mb-3" size={40} />
            <p className="text-slate-500 text-sm">No exams created yet. Click "Create Exam" to get started.</p>
          </Card>
        ) : exams.map((e) => (
          <Card key={e._id} hover className="p-5">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-slate-900">{e.title}</h3>
              <Badge color={statusColor[e.status] || "slate"}>{e.status}</Badge>
            </div>
            <p className="text-sm text-slate-500 mb-4">{e.subject}</p>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Clock size={13} /> {e.duration} min</span>
              <span>{e.totalMarks} marks</span>
              <span>{e.questions?.length || 0} questions</span>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
