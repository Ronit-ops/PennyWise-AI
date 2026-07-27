import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-6">
      <div className="w-full max-w-6xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12">
          <h1 className="text-5xl font-bold mb-6">
            PennyWise AI
          </h1>

          <p className="text-lg text-blue-100 leading-8">
            Take control of your finances with AI-powered insights,
            smart budgeting, expense tracking, and detailed reports.
          </p>
        </div>

        {/* Right Side */}
        <div className="bg-[#111827] p-10">
          <Outlet />
        </div>

      </div>
    </div>
  );
}