import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function AdminSidebar({ isOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      className={`
      h-screen bg-[#0B0E14]
      flex flex-col overflow-hidden transition-all duration-300
      border-r border-[#1b1f27]
      ${isOpen ? "w-64" : "w-16"}
      `}
    >
      {/* Top Section */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1b1f27]">
        <img src={logo} alt="logo" className="w-9 h-9 rounded-lg" />
        {isOpen && (
          <h2 className="text-base font-semibold text-gray-100 tracking-wide">
            Admin Panel
          </h2>
        )}
      </div>

      {/* Nav Section */}
      <div className="flex-1 overflow-auto px-2 py-4 space-y-1">

        <NavItem
          icon="fa-house"
          label="Dashboard"
          isOpen={isOpen}
          onClick={() => navigate("/admin")}
        />

        <NavItem
          icon="fa-users"
          label="Manage Students"
          isOpen={isOpen}
          onClick={() => navigate("/admin/students")}
        />

        <NavItem
          icon="fa-newspaper"
          label="Post News"
          isOpen={isOpen}
          onClick={() => navigate("/admin/news")}
        />

        <NavItem
          icon="fa-briefcase"
          label="Post Jobs"
          isOpen={isOpen}
          onClick={() => navigate("/admin/jobs")}
        />

      </div>

      {/* Logout */}
      <div
        onClick={handleLogout}
        className="
        px-4 py-4 flex items-center gap-3 cursor-pointer
        text-gray-400 hover:text-red-400 hover:bg-[#141920]
        border-t border-[#1b1f27] transition
        "
      >
        <i className="fa-solid fa-arrow-right-from-bracket text-lg"></i>
        {isOpen && <span className="text-sm font-medium">Logout</span>}
      </div>

    </div>
  );
}

function NavItem({ icon, label, isOpen, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
      flex items-center gap-3 cursor-pointer
      px-3 py-2.5 rounded-md
      text-gray-300 hover:text-[#00E0FF]
      hover:bg-[#141920]
      transition
      "
    >
      <i className={`fa-solid ${icon} text-base`}></i>
      {isOpen && (
        <span className="text-sm font-medium tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
}
