import { useEffect, useState } from "react";

export default function NewsPage() {
  const [adminMessages, setAdminMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("https://open-university-data-integration.onrender.com/admin/news");
        const data = await res.json();

        setAdminMessages(data.news || []);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#091021] via-[#0D162D] to-[#070B17] text-blue-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#091021] via-[#0D162D] to-[#070B17] text-slate-100">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-wide">📢 Latest Announcements</h1>
        <p className="text-slate-300 text-sm mt-1">
          Updates shared by admin
        </p>
      </div>

      {/* Messages */}
      <div className="space-y-4">
        {adminMessages.length === 0 ? (
          <p className="text-slate-400">No announcements yet</p>
        ) : (
          adminMessages.map((item) => (
            <div
              key={item._id}
              className="
              backdrop-blur-2xl bg-white/5 border border-white/10 
              rounded-2xl p-6 shadow-xl
              hover:border-blue-400/30 hover:bg-blue-500/10 
              hover:shadow-blue-500/10 hover:translate-x-1
              transition duration-500
              "
            >
              <h2 className="text-lg font-semibold tracking-wide text-blue-300 mb-2">
                {item.title}
              </h2>

              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">
                {item.message}
              </p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
