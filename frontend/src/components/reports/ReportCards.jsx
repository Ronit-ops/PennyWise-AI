import StatCard from "../common/StatCard";
import {
  FaWallet,
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaPiggyBank,
} from "react-icons/fa6";

export default function ReportCards({ summary }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <StatCard
        title="Total Income"
        value={summary.total_income}
        icon={<FaArrowTrendUp />}
        color="from-green-500 to-emerald-500"
      />

      <StatCard
        title="Total Expense"
        value={summary.total_expense}
        icon={<FaArrowTrendDown />}
        color="from-red-500 to-pink-500"
      />

      <StatCard
        title="Savings"
        value={summary.total_savings}
        icon={<FaPiggyBank />}
        color="from-blue-500 to-cyan-500"
      />

      <StatCard
        title="Budget"
        value={summary.total_budget}
        icon={<FaWallet />}
        color="from-violet-500 to-purple-500"
      />

    </div>
  );
}