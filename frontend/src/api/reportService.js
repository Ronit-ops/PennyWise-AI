import api from "./api";

// ------------------------------
// Report Summary
// ------------------------------
export const getReportSummary = async () => {
  const response = await api.get("/reports/summary");
  return response.data;
};

// ------------------------------
// Monthly Report
// ------------------------------
export const getMonthlyReport = async () => {
  const response = await api.get("/reports/monthly");
  return response.data;
};

// ------------------------------
// Category Report
// ------------------------------
export const getCategoryReport = async () => {
  const response = await api.get("/reports/category");
  return response.data;
};

// ------------------------------
// PDF Download
// ------------------------------
export const downloadPDF = async () => {
  const response = await api.get("/reports/pdf", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(
    new Blob([response.data])
  );

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "expense_report.pdf");
  document.body.appendChild(link);
  link.click();
  link.remove();
};

// ------------------------------
// Excel Download
// ------------------------------
export const downloadExcel = async () => {
  const response = await api.get("/reports/excel", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(
    new Blob([response.data])
  );

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "expense_report.xlsx");
  document.body.appendChild(link);
  link.click();
  link.remove();
};