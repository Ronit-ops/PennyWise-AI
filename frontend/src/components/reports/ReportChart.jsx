import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

import GradientCard from "../common/GradientCard";
import SectionTitle from "../common/SectionTitle";

export default function ReportChart({ data }) {
  return (
    <GradientCard>

      <SectionTitle>
        Monthly Income vs Expense
      </SectionTitle>

      <ResponsiveContainer
        width="100%"
        height={350}
      >

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="income"
            fill="#22c55e"
          />

          <Bar
            dataKey="expense"
            fill="#ef4444"
          />

        </BarChart>

      </ResponsiveContainer>

    </GradientCard>
  );
}