import { useState } from "react";
import toast from 'react-hot-toast';

export default function Signup({ setShowSignup }) {
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (loading) return;

    const fullName = e.target.fullName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    const role = "Student";

    if (!fullName || !email || !password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, role }),
      });

      const data = await res.json();
      toast.success(data.message || "Signup completed");

      if (res.ok) {
        e.target.reset();
        setShowSignup(false);
      }

    } catch (error) {
      toast.error("Server error. Please try again later.");
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      w-full max-w-sm
      backdrop-blur-2xl bg-white/5 border border-white/10
      rounded-2xl p-8 shadow-xl text-slate-100
      "
    >

      {/* Header */}
      <div className="text-center mb-8">
        <h1
          className="
          text-3xl font-bold tracking-wide
          bg-gradient-to-r from-blue-300 to-purple-300
          bg-clip-text text-transparent
          "
        >
          Create Account
        </h1>

        <p className="text-sm text-slate-300 mt-2">
          Start your learning journey
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={handleSignup}>

        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            placeholder="John Doe"
            required
            className="
              w-full px-4 py-3 rounded-xl
              bg-white/10 border border-white/10
              text-slate-100 placeholder-slate-400
              focus:border-blue-400/40 focus:bg-blue-500/5
              focus:outline-none
              transition
            "
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className="
              w-full px-4 py-3 rounded-xl
              bg-white/10 border border-white/10
              text-slate-100 placeholder-slate-400
              focus:border-blue-400/40 focus:bg-blue-500/5
              focus:outline-none
              transition
            "
          />
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            required
            className="
              w-full px-4 py-3 rounded-xl
              bg-white/10 border border-white/10
              text-slate-100 placeholder-slate-400
              focus:border-blue-400/40 focus:bg-blue-500/5
              focus:outline-none
              transition
            "
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`
            w-full py-3 rounded-xl font-semibold tracking-wide text-white
            transition shadow-md
            ${
              loading
                ? "bg-blue-500/30 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 hover:shadow-blue-500/20"
            }
          `}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-slate-400 mt-6">
        Already have an account?{" "}
        <span
          onClick={() => setShowSignup(false)}
          className="text-blue-300 font-medium cursor-pointer hover:underline"
        >
          Sign In
        </span>
      </p>
    </div>
  );
}
