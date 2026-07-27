import { NavLink } from "react-router-dom";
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
  return (
    <aside className="w-64 bg-[#111827] border-r border-gray-800 min-h-screen flex flex-col">

      <div className="p-6 text-2xl font-bold text-blue-400">
        PennyWise AI
      </div>

      <nav className="flex-1 px-4 space-y-2">

        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}

      </nav>

      <button className="m-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700">
        <FaSignOutAlt />
        Logout
      </button>

    </aside>
  );
}