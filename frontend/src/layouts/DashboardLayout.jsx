import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#0B1220]">

      <Sidebar />

      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>

    </div>
  );
}