import { useEffect, useState } from "react";
import StatCard from "../components/cards/StatCard";

export default function Dashboard() {

  const [dashboard, setDashboard] = useState(null);
  const [leaderboardType, setLeaderboardType] = useState("global");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const currentUserEmail = user?.email?.toLowerCase() || "";

  useEffect(() => {
    if (!currentUserEmail) {
      setLoading(false);
      return;
    }

    fetch(`https://open-university-data-integration.onrender.com/api/dashboard?email=${currentUserEmail}`)
      .then(res => res.json())
      .then(data => setDashboard(data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, [currentUserEmail]);

  /* ================= LOADING SCREEN ================= */
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-[#091021] via-[#0D162D] to-[#070B17]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-blue-200/60 text-sm tracking-wide">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return <div className="h-screen w-full"></div>;
  }

  const { stats, leaderboard, currentStudent } = dashboard;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#0a0f24] via-[#0f1b33] to-[#091426] text-slate-100">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* HERO STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard 
            title="Total Students" 
            value={stats.totalStudents} 
            gradient="backdrop-blur-2xl bg-white/5 border border-white/10 text-slate-100 shadow-xl rounded-xl"
          />
          <StatCard 
            title="Colleges" 
            value={stats.colleges} 
            gradient="backdrop-blur-2xl bg-white/5 border border-white/10 text-slate-100 shadow-xl rounded-xl"
          />
          <StatCard 
            title="Top Score" 
            value={stats.topScore} 
            gradient="backdrop-blur-2xl bg-white/5 border border-white/10 text-slate-100 shadow-xl rounded-xl"
          />
        </div>

        {/* CURRENT RANK */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 shadow-xl rounded-2xl p-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">

            <div className="text-center sm:text-left">
              <p className="text-sm text-slate-300 mb-2">Your Current Rank</p>
              <h2 className="text-5xl font-extrabold text-emerald-400">
                {currentStudent?.rank ? `#${currentStudent.rank}` : "Not Ranked"}
              </h2>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-sm text-slate-300 mb-2">Total Score</p>
              <h2 className="text-4xl font-extrabold text-blue-400">
                {currentStudent?.score || 0}
              </h2>
            </div>

          </div>
        </div>

        {/* LEADERBOARD */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 shadow-xl rounded-2xl p-6">

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h2 className="text-3xl font-bold">Student Leaderboard</h2>

            <div className="flex flex-wrap gap-2">
              {["global", "leetcode", "activedays", "certification"].map(type => (
                <button
                  key={type}
                  onClick={() => setLeaderboardType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition 
                    ${
                      leaderboardType === type
                        ? "bg-blue-500 text-white shadow-lg scale-105"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="space-y-3">
            {leaderboard[leaderboardType].map((u, index) => {
              const isCurrentUser = u.email?.toLowerCase() === currentUserEmail;
              const isTopThree = index < 3;

              return (
                <div
                  key={u._id}
                  className={`flex items-center justify-between p-4 rounded-xl transition border 
                    ${
                      isCurrentUser
                        ? "bg-blue-900/30 border-blue-600 text-blue-300 shadow-lg"
                        : "bg-white/5 border-white/10 text-slate-100 hover:bg-white/10"
                    }`}
                >

                  {/* left */}
                  <div className="flex items-center gap-4">

                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-lg font-bold
                        ${
                          isTopThree
                            ? "bg-emerald-400 text-slate-900 shadow"
                            : "bg-white/10 text-slate-100"
                        }`}
                    >
                      {index + 1}
                    </div>

                    <div>
                      <p className="font-semibold text-lg">{u.fullName}</p>
                      {isCurrentUser && (
                        <p className="text-xs text-blue-300 font-medium">You</p>
                      )}
                    </div>
                  </div>

                  {/* right value */}
                  <div className="px-4 py-2 rounded-lg text-lg font-bold bg-white/10 text-slate-100">
                    {leaderboardType === "global" && (u.score || 0)}
                    {leaderboardType === "leetcode" && (u.leetcodeSolved || 0)}
                    {leaderboardType === "activedays" && (u.activeDays || 0)}
                    {leaderboardType === "certification" && (u.certifications?.length || 0)}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
