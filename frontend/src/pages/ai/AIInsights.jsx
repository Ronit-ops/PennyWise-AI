import { useEffect, useState } from "react";
import { getAIInsights } from "../../api/aiService";

export default function AIInsights() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchInsights();
  }, []);

  async function fetchInsights() {
    try {
      const response = await getAIInsights();
      console.log("AI Response:", response);
      setData(response);
    } catch (error) {
      console.error("AI Error:", error);

      if (error.response) {
        console.log(error.response.status);
        console.log(error.response.data);
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading AI Insights...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-8 text-red-400">
        Failed to load AI Insights.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">

      <h1 className="text-4xl font-bold text-blue-400 mb-8">
        AI Financial Insights
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-[#1e293b] rounded-xl p-6">
          <p className="text-gray-400">Income</p>
          <h2 className="text-3xl font-bold text-green-400">
            ₹{data.monthly_income}
          </h2>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-6">
          <p className="text-gray-400">Expense</p>
          <h2 className="text-3xl font-bold text-red-400">
            ₹{data.monthly_expense}
          </h2>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-6">
          <p className="text-gray-400">Savings</p>
          <h2 className="text-3xl font-bold text-green-300">
            ₹{data.savings}
          </h2>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-6">
          <p className="text-gray-400">Health Score</p>
          <h2 className="text-3xl font-bold text-blue-400">
            {data.health_score}/100
          </h2>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-[#1e293b] rounded-xl p-6">
          <h2 className="font-bold mb-3">Expense Ratio</h2>
          <p className="text-2xl text-red-400">
            {data.expense_ratio}%
          </p>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-6">
          <h2 className="font-bold mb-3">Savings Ratio</h2>
          <p className="text-2xl text-green-400">
            {data.savings_ratio}%
          </p>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-6">
          <h2 className="font-bold mb-3">Budget Usage</h2>
          <p className="text-2xl text-yellow-400">
            {data.budget_usage}%
          </p>
        </div>

      </div>

      <div className="bg-[#1e293b] rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-3">
          Financial Status
        </h2>

        <p className="text-blue-400 text-2xl">
          {data.financial_status}
        </p>

      </div>

      <div className="bg-[#1e293b] rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-3">
          Highest Spending Category
        </h2>

        <p className="text-xl">
          {data.highest_category}
        </p>

        <p className="text-red-400 text-3xl mt-2">
          ₹{data.highest_spending}
        </p>

      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-3">
          AI Summary
        </h2>

        <p>{data.summary}</p>

      </div>

      <div className="bg-[#1e293b] rounded-xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          AI Recommendations
        </h2>

        <ul className="space-y-3">

          {data.tips.map((tip, index) => (
            <li
              key={index}
              className="bg-[#334155] p-4 rounded-lg"
            >
              💡 {tip}
            </li>
          ))}

        </ul>

      </div>

    </div>
  );
}