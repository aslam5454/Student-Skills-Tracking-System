import { useNavigate } from "react-router-dom";

export default function Login({ setShowSignup }) {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const role = e.target.role.value;

    const res = await fetch("https://open-university-data-integration.onrender.com/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    const data = await res.json();

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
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
          Welcome Back
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Login to continue learning
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={handleLogin}>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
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
            name="password"
            type="password"
            required
            placeholder="••••••••"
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

        {/* Role */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-300">
            Role
          </label>
          <select
            name="role"
            className="
              w-full px-4 py-3 rounded-xl
              bg-white/10 border border-white/10
              text-slate-100 cursor-pointer
              focus:border-blue-400/40 focus:bg-blue-500/5
              focus:outline-none
              transition
            "
          >
            <option className="text-black">Student</option>
            <option className="text-black">Admin</option>
          </select>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="
          w-full py-3 rounded-xl font-semibold tracking-wide text-white
          bg-gradient-to-r from-blue-500 to-blue-600
          hover:from-blue-400 hover:to-blue-500
          shadow-md hover:shadow-blue-500/20
          transition
          "
        >
          Login
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-slate-400 mt-6">
        Don’t have an account?{" "}
        <span
          onClick={() => setShowSignup(true)}
          className="text-blue-300 font-medium cursor-pointer hover:underline"
        >
          Sign up
        </span>
      </p>
    </div>
  );
}
