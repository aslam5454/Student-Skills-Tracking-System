import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      className={`
      h-screen 
      ${isOpen ? "w-52" : "w-12"} 
      p-2 flex flex-col transition-all duration-300 overflow-hidden
      bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900
      border-r border-white/10
      backdrop-blur-xl
      shadow-xl
      `}
    >

      <div className="p-1 flex justify-start items-center gap-4">
        <img src={logo} alt="Project logo" className="w-10 h-10 object-contain" />
        <h2 className="text-lg font-semibold text-white opacity-90">CodeProfile</h2>
      </div>

      <hr className="border-t border-gray-700 opacity-50 mb-4" />

      <div className="space-y-4">

        <div
          className="p-1 flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer transition text-sm"
          onClick={() => navigate("/dashboard")}
        >
          <i className="fa-regular fa-house text-xl"></i>
          <span>Dashboard</span>
        </div>

        <div
          className="p-1 flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer transition text-sm"
          onClick={() => navigate("/portfolio")}
        >
          <i className="fa-regular fa-user text-xl"></i>
          <span>&nbsp;Portfolio</span>
        </div>

        <div
          className="p-1 flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer transition text-sm"
          onClick={() => navigate("/news")}
        >
          <i className="fa-regular fa-newspaper text-xl"></i>
          <span>News</span>
        </div>

        <div
          className="p-1 flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer transition text-sm"
          onClick={() => navigate("/jobs")}
        >
          <i className="fa-regular fa-thumbs-up text-xl"></i>
          <span>Opportunity</span>
        </div>

        <div
          className="p-1 flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer transition text-sm"
          onClick={() => navigate("/feedback")}
        >
          <i className="fa-regular fa-message text-xl"></i>
          <span>Feedback</span>
        </div>
      </div>

      <div
        className="mt-auto p-1 flex items-center gap-4 text-gray-300 hover:text-red-400 cursor-pointer transition text-sm"
        onClick={handleLogout}
      >
        <i className="fa-solid fa-arrow-right-from-bracket text-xl"></i>
        <span>Logout</span>
      </div>

    </div>
  );
}
