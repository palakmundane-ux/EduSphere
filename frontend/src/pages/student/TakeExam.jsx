import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Clock, Flag, ChevronLeft, ChevronRight } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import api from "../../api/axios.js";
import { toast } from "react-toastify";

export default function TakeExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (id) api.get(`/exams/${id}`).then((r) => setExam(r.data.data)).catch(() => {});
  }, [id]);

  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    try {
      const payload = Object.entries(answers).map(([questionId, selectedAnswer]) => ({ questionId, selectedAnswer }));
      await api.post(`/exams/${id}/submit`, { answers: payload });
      toast.success("Exam submitted successfully");
      navigate("/result");
    } catch (e) {
      toast.error("Submission failed");
    }
  };

  if (!exam) {
    return (
      <DashboardLayout title="Take Exam">
        <Card className="p-10 text-center text-slate-500">Select an exam from your dashboard to begin.</Card>
      </DashboardLayout>
    );
  }

  const q = exam.questions[current];

  return (
    <DashboardLayout title={exam.title}>
      <div className="grid lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 p-6">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-slate-500">Question {current + 1} of {exam.questions.length}</span>
            <span className="flex items-center gap-1 text-sm font-medium text-brand-700">
              <Clock size={15} /> {exam.duration}:00
            </span>
          </div>

          <p className="text-base font-medium text-slate-900 mb-6">{q?.questionText}</p>

          <div className="space-y-3">
            {q?.options?.map((opt) => (
              <label
                key={opt}
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                  answers[q._id] === opt ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name={q._id}
                  checked={answers[q._id] === opt}
                  onChange={() => handleSelect(q._id, opt)}
                  className="text-brand-600 focus:ring-brand-400"
                />
                <span className="text-sm text-slate-700">{opt}</span>
              </label>
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
              <ChevronLeft size={16} /> Previous
            </Button>
            <Button variant="ghost"><Flag size={16} /> Mark for Review</Button>
            {current < exam.questions.length - 1 ? (
              <Button onClick={() => setCurrent((c) => c + 1)}>Next <ChevronRight size={16} /></Button>
            ) : (
              <Button onClick={handleSubmit}>Submit Exam</Button>
            )}
          </div>
        </Card>

        <Card className="p-5">
          <h4 className="font-semibold text-sm text-slate-900 mb-4">Question Palette</h4>
          <div className="grid grid-cols-5 gap-2">
            {exam.questions.map((qq, i) => (
              <button
                key={qq._id}
                onClick={() => setCurrent(i)}
                className={`h-9 w-9 rounded-lg text-xs font-medium flex items-center justify-center transition ${
                  i === current ? "bg-brand-600 text-white" :
                  answers[qq._id] ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-6 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-brand-600 rounded-full" style={{ width: `${(Object.keys(answers).length / exam.questions.length) * 100}%` }} />
          </div>
          <p className="text-xs text-slate-400 mt-2">{Object.keys(answers).length} / {exam.questions.length} answered</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
