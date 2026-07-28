import { useEffect, useState } from "react";

import {
  getReportSummary,
  getMonthlyReport,
  getCategoryReport,
  downloadPDF,
  downloadExcel,
} from "../../api/reportService";

import PageHeader from "../../components/common/PageHeader";
import LoadingSpinner from "../../components/common/LoadingSpinner";

import ReportCards from "../../components/reports/ReportCards";
import ReportChart from "../../components/reports/ReportChart";
import CategoryChart from "../../components/reports/CategoryChart";
import ExportButtons from "../../components/reports/ExportButtons";

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const [summaryRes, monthlyRes, categoryRes] =
        await Promise.all([
          getReportSummary(),
          getMonthlyReport(),
          getCategoryReport(),
        ]);

      setSummary(summaryRes);
      setMonthlyData(monthlyRes);
      setCategoryData(categoryRes);
    } catch (err) {
      console.error("Report Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-8">

      <PageHeader
        title="Financial Reports"
        subtitle="Analyze your financial performance and export reports."
      />

      <ReportCards summary={summary} />

      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        <ReportChart data={monthlyData} />

        <CategoryChart data={categoryData} />

      </div>

      <div className="mt-10">
        <ExportButtons
          onPDF={downloadPDF}
          onExcel={downloadExcel}
        />
      </div>

    </div>
  );
}