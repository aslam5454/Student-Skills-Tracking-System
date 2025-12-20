import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logout from "../../helper/Logout.js";

export default function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="
      w-full px-4 h-14 flex items-center justify-between shadow-lg transition sticky top-0 z-40
      bg-gradient-to-r from-gray-900/90 via-gray-800/70 to-gray-900/90
      backdrop-blur-xl border-b border-white/10
      "
    >

      {/* Sidebar Toggle */}
      <div
        className="cursor-pointer p-1 hover:scale-110 transition"
        onClick={onToggleSidebar}
      >
        <i className="fa-regular fa-rectangle-list text-lg text-white opacity-80"></i>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 relative" ref={dropdownRef}>

        {/* Avatar Toggle */}
        <div
          className="w-10 h-10 bg-gray-200 rounded-full flex justify-center items-center cursor-pointer hover:scale-105 transition"
          onClick={() => setOpen(!open)}
        >
          <i className="fa-solid fa-user text-gray-700 text-lg"></i>
        </div>

        {/* Dropdown menu */}
        {open && (
          <div className="absolute right-0 top-14 w-40 bg-white shadow-xl rounded-md p-2 border-gray-300">
            <p className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/dashboard")}>Profile</p>
            <p className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/edit-profile")}>Edit Profile</p>
            <p className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => Logout(navigate)}>Logout</p>
          </div>
        )}

      </div>
    </div>
  );
}
