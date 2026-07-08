import { useEffect, useState } from "react";
import { Search, UserPlus, Trash2 } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import api from "../../api/axios.js";
import { toast } from "react-toastify";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const load = () => {
    api.get(`/admin/users?role=student&search=${search}`).then((r) => setStudents(r.data.data)).catch(() => {});
  };

  useEffect(() => { load(); }, [search]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("Student removed");
      load();
    } catch (e) {
      toast.error("Failed to remove student");
    }
  };

  return (
    <DashboardLayout title="Manage Students">
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <Button><UserPlus size={16} /> Add Student</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.length === 0 ? (
                <tr><td colSpan={5} className="py-10 text-center text-slate-400">No students found</td></tr>
              ) : students.map((s) => (
                <tr key={s._id}>
                  <td className="py-3 font-medium text-slate-900">{s.name}</td>
                  <td className="py-3 text-slate-600">{s.email}</td>
                  <td className="py-3 text-slate-600">{s.department || "—"}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${s.isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                      {s.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button onClick={() => handleDelete(s._id)} className="text-slate-400 hover:text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}
