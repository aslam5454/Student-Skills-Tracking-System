import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/users/Sidebar";
import Navbar from "../components/users/Navbar";

export default function MainLayout() {
  const [sidebar, setSideBar] = useState(false);

  return (
    <div className="flex">

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen z-50">
        <Sidebar isOpen={sidebar} />
      </div>

      {/* Dashboard with navbar */}
      <div
        className={`${sidebar ? "ml-52" : "ml-12"} w-full transition-all duration-300 
        bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 
        min-h-screen
        `}
      >
        <Navbar onToggleSidebar={() => setSideBar(!sidebar)} />

        <div>
          {/* Child page will appear here */}
          <Outlet />
        </div>
      </div>

    </div>
  );
}
