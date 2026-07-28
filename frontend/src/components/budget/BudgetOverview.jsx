import { FaWallet, FaMoneyBillWave, FaPiggyBank } from "react-icons/fa";

export default function BudgetOverview({ overview }) {
  if (!overview) return null;

  const percentage = Math.min(overview.utilization, 100);

  const getStatusColor = () => {
    switch (overview.status.toLowerCase()) {
      case "good":
        return "text-green-400";
      case "warning":
        return "text-yellow-400";
      case "danger":
        return "text-red-400";
      default:
        return "text-blue-400";
    }
  };

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      <div className="bg-slate-800 rounded-xl p-6">
        <FaWallet className="text-3xl text-blue-400 mb-3" />
        <h3 className="text-gray-400">Budget</h3>
        <h2 className="text-3xl font-bold">
          ₹{overview.budget}
        </h2>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <FaMoneyBillWave className="text-3xl text-red-400 mb-3" />
        <h3 className="text-gray-400">Spent</h3>
        <h2 className="text-3xl font-bold">
          ₹{overview.spent}
        </h2>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <FaPiggyBank className="text-3xl text-green-400 mb-3" />
        <h3 className="text-gray-400">Remaining</h3>
        <h2 className="text-3xl font-bold">
          ₹{overview.remaining}
        </h2>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-gray-400 mb-2">Utilization</h3>

        <div className="w-full bg-slate-700 rounded-full h-4">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <p className="mt-3 text-lg font-bold">
          {overview.utilization.toFixed(1)}%
        </p>

        <p className={`font-semibold ${getStatusColor()}`}>
          {overview.status}
        </p>
      </div>
    </div>
  );
}