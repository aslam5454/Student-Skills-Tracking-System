import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#0A0F1C] text-white overflow-hidden">

      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} />

      {/* Main */}
      <div
        className={`
        flex flex-col flex-1 transition-all duration-300
        ${sidebarOpen ? "ml-0" : ""}
        `}
      >

        {/* Topbar */}
        <AdminTopbar 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Page Content */}
        <main
          className="
          flex-1 overflow-y-auto
          p-6
          bg-[#0A0F1C]
          "
        >
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}
