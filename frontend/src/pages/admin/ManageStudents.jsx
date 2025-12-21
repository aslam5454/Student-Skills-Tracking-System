import { useEffect, useState } from "react";

export default function ManageStudents() {

  const [students, setStudents] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  const [collegeFilter, setCollegeFilter] = useState("All");
  const [questionFilter, setQuestionFilter] = useState(0);
  const [activeFilter, setActiveFilter] = useState(0);

  useEffect(() => {
    fetchStudents();
  }, [collegeFilter, questionFilter, activeFilter]);

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);

      let url = `https://open-university-data-integration.onrender.com/admin/students?`;
      if (collegeFilter !== "All") url += `college=${collegeFilter}&`;
      if (questionFilter > 0) url += `minQuestions=${questionFilter}&`;
      if (activeFilter > 0) url += `minActiveDays=${activeFilter}&`;

      const res = await fetch(url);
      const data = await res.json();

      setStudents(data.students || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchColleges = async () => {
    try {
      const res = await fetch("https://open-university-data-integration.onrender.com/admin/colleges");
      const data = await res.json();
      setColleges(data.colleges || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 bg-[#0A0F1C] rounded-2xl p-6 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Manage Students</h2>

        <span className="text-sm text-slate-400">
          Total Students — 
          <span className="text-blue-400 ml-1 font-medium">
            {students.length}
          </span>
        </span>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* FILTER */}
        <select
          className="bg-[#111827] text-slate-300 border border-[#1F2937] rounded-lg p-3
                     focus:border-blue-500 focus:outline-none"
          onChange={(e) => setCollegeFilter(e.target.value)}
        >
          <option value="All">All Colleges</option>
          {colleges.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        {/* FILTER */}
        <select
          className="bg-[#111827] text-slate-300 border border-[#1F2937] rounded-lg p-3
                     focus:border-blue-500 focus:outline-none"
          onChange={(e) => setQuestionFilter(Number(e.target.value))}
        >
          <option value="0">All Question Counts</option>
          <option value="100">≥ 100 Questions</option>
          <option value="300">≥ 300 Questions</option>
        </select>

        {/* FILTER */}
        <select
          className="bg-[#111827] text-slate-300 border border-[#1F2937] rounded-lg p-3
                     focus:border-blue-500 focus:outline-none"
          onChange={(e) => setActiveFilter(Number(e.target.value))}
        >
          <option value="0">All Active Days</option>
          <option value="100">≥ 100 Days</option>
          <option value="200">≥ 200 Days</option>
        </select>

      </div>

      {/* TABLE */}
      <div className="bg-[#111827] border border-[#1E2533] rounded-xl overflow-hidden shadow-xl">

        {loading ? (
          <div className="p-10 text-center text-slate-400">Loading students...</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-[#0A0F1C] border-b border-[#1E2533]">
              <tr className="text-blue-300 text-left">
                <th className="p-4">Student</th>
                <th className="p-4">College</th>
                <th className="p-4">Questions</th>
                <th className="p-4">Active Days</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-500">
                    No students found
                  </td>
                </tr>
              ) : (
                students.map((s, i) => (
                  <tr
                    key={i}
                    className="
                      border-t border-[#1E2533]
                      hover:bg-[#1A2235]
                      text-slate-200
                      transition
                    "
                  >
                    <td className="p-4 font-medium">{s.fullName}</td>
                    <td className="p-4 text-slate-400">{s.college}</td>
                    <td className="p-4 text-indigo-400 font-semibold">{s.leetcodeSolved}</td>
                    <td className="p-4 text-emerald-400 font-semibold">{s.activeDays}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
}
