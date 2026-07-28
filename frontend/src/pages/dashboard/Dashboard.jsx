import { useEffect, useState } from "react";
import {
  FaWallet,
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaPiggyBank,
} from "react-icons/fa6";

import { getDashboardSummary } from "../../api/dashboardService";

import MonthlyChart from "../../components/dashboard/MonthlyChart";

import StatCard from "../../components/common/StatCard";
import PageHeader from "../../components/common/PageHeader";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import GradientCard from "../../components/common/GradientCard";
import SectionTitle from "../../components/common/SectionTitle";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const data = await getDashboardSummary();
      setSummary(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const savings =
    summary.total_income - summary.total_expense;

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-8">

      <PageHeader
        title="Welcome Back 👋"
        subtitle="Here's an overview of your financial activity."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Current Balance"
          value={summary.current_balance}
          icon={<FaWallet />}
          color="from-cyan-500 to-blue-500"
        />

        <StatCard
          title="Income"
          value={summary.total_income}
          icon={<FaArrowTrendUp />}
          color="from-green-500 to-emerald-500"
        />

        <StatCard
          title="Expenses"
          value={summary.total_expense}
          icon={<FaArrowTrendDown />}
          color="from-red-500 to-pink-500"
        />

        <StatCard
          title="Savings"
          value={savings}
          icon={<FaPiggyBank />}
          color="from-violet-500 to-purple-500"
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        <GradientCard>

          <SectionTitle>
            Financial Records
          </SectionTitle>

          <div className="space-y-6">

            <div className="flex justify-between items-center">

              <span className="text-gray-400">
                Income Entries
              </span>

              <span className="text-4xl font-bold text-green-400">
                {summary.income_count}
              </span>

            </div>

            <div className="border border-slate-700"></div>

            <div className="flex justify-between items-center">

              <span className="text-gray-400">
                Expense Entries
              </span>

              <span className="text-4xl font-bold text-red-400">
                {summary.expense_count}
              </span>

            </div>

          </div>

        </GradientCard>

        <GradientCard>

          <SectionTitle>
            Financial Health
          </SectionTitle>

          <div className="space-y-5">

            <div>

              <div className="flex justify-between mb-2">

                <span>Income</span>

                <span>
                  ₹{summary.total_income}
                </span>

              </div>

              <div className="h-3 rounded-full bg-slate-700">

                <div
                  className="h-3 rounded-full bg-green-500"
                  style={{
                    width: "100%",
                  }}
                />

              </div>

            </div>

            <div>

              <div className="flex justify-between mb-2">

                <span>Expenses</span>

                <span>
                  ₹{summary.total_expense}
                </span>

              </div>

              <div className="h-3 rounded-full bg-slate-700">

                <div
                  className="h-3 rounded-full bg-red-500"
                  style={{
                    width:
                      summary.total_income > 0
                        ? `${
                            (summary.total_expense /
                              summary.total_income) *
                            100
                          }%`
                        : "0%",
                  }}
                />

              </div>

            </div>

            <div>

              <div className="flex justify-between mb-2">

                <span>Savings</span>

                <span>
                  ₹{savings}
                </span>

              </div>

              <div className="h-3 rounded-full bg-slate-700">

                <div
                  className="h-3 rounded-full bg-cyan-500"
                  style={{
                    width:
                      summary.total_income > 0
                        ? `${
                            (savings /
                              summary.total_income) *
                            100
                          }%`
                        : "0%",
                  }}
                />

              </div>

            </div>

          </div>

        </GradientCard>

      </div>

      <div className="mt-10">

        <GradientCard>

          <SectionTitle>
            Monthly Income vs Expense
          </SectionTitle>

          <MonthlyChart />

        </GradientCard>

      </div>

    </div>
  );
}