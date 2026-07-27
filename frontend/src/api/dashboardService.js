import api from "./api";

export const getDashboardSummary = async () => {
  const response = await api.get("/dashboard/summary");
  return response.data;
};

export const getCategoryBreakdown = async () => {
  const response = await api.get("/dashboard/categories");
  return response.data;
};

export const getMonthlyData = async () => {
  const response = await api.get("/dashboard/monthly");
  return response.data;
};

export const getRecentTransactions = async () => {
  const response = await api.get("/dashboard/recent-transactions");
  return response.data;
};

export const getSavingsRate = async () => {
  const response = await api.get("/dashboard/savings-rate");
  return response.data;
};