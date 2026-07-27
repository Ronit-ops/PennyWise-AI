import { useEffect, useState } from "react";

import { getDashboardSummary } from "../../api/dashboardService";

import SummaryCard from "../../components/dashboard/SummaryCard";
import MonthlyChart from "../../components/dashboard/MonthlyChart";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  const fetchDashboardSummary = async () => {
    try {
      const data = await getDashboardSummary();
      setSummary(data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1220] flex items-center justify-center">
        <h1 className="text-white text-3xl font-bold">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  const savings = summary.total_income - summary.total_expense;

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-8">

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Welcome to PennyWise AI
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <SummaryCard
          title="Current Balance"
          value={summary.current_balance}
        />

        <SummaryCard
          title="Total Income"
          value={summary.total_income}
          color="text-green-400"
        />

        <SummaryCard
          title="Total Expense"
          value={summary.total_expense}
          color="text-red-400"
        />

        <SummaryCard
          title="Savings"
          value={savings}
          color="text-blue-400"
        />

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

        <div className="bg-[#1F2937] rounded-2xl p-6 shadow-lg">

          <h2 className="text-xl font-semibold">
            Total Income Records
          </h2>

          <p className="text-5xl font-bold text-green-400 mt-6">
            {summary.income_count}
          </p>

        </div>

        <div className="bg-[#1F2937] rounded-2xl p-6 shadow-lg">

          <h2 className="text-xl font-semibold">
            Total Expense Records
          </h2>

          <p className="text-5xl font-bold text-red-400 mt-6">
            {summary.expense_count}
          </p>

        </div>

      </div>

      {/* Monthly Chart */}
      <div className="mt-10">
        <MonthlyChart />
      </div>

    </div>
  );
}