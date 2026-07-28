import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaChartPie,
  FaMoneyBillWave,
  FaWallet,
  FaBullseye,
  FaRobot,
  FaFileAlt,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

const menu = [
  {
    name: "Dashboard",
    icon: <FaChartPie />,
    path: "/dashboard",
  },
  {
    name: "Expenses",
    icon: <FaMoneyBillWave />,
    path: "/expenses",
  },
  {
    name: "Income",
    icon: <FaWallet />,
    path: "/income",
  },
  {
    name: "Budget",
    icon: <FaBullseye />,
    path: "/budget",
  },
  {
    name: "AI Insights",
    icon: <FaRobot />,
    path: "/ai",
  },
  {
    name: "Reports",
    icon: <FaFileAlt />,
    path: "/reports",
  },
  {
    name: "Profile",
    icon: <FaUser />,
    path: "/profile",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#111827] border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 text-2xl font-bold text-blue-400">
        PennyWise AI
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition-all duration-300 text-white font-semibold"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
}