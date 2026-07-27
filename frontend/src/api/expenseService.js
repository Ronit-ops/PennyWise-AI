import api from "./api";

// =============================
// Get All Expenses
// =============================
export const getAllExpenses = async () => {
  const response = await api.get("/expenses/");
  return response.data;
};

// =============================
// Get Expense By ID
// =============================
export const getExpenseById = async (id) => {
  const response = await api.get(`/expenses/${id}`);
  return response.data;
};

// =============================
// Create Expense
// =============================
export const createExpense = async (expense) => {
  const response = await api.post("/expenses/", expense);
  return response.data;
};

// =============================
// Update Expense
// =============================
export const updateExpense = async (id, expense) => {
  const response = await api.put(`/expenses/${id}`, expense);
  return response.data;
};

// =============================
// Delete Expense
// =============================
export const deleteExpense = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};

// =============================
// Search / Filter / Pagination
// =============================
export const searchExpenses = async (params) => {
  const response = await api.get("/expenses/search", {
    params,
  });

  return response.data;
};

// =============================
// Monthly Expense Report
// =============================
export const getMonthlyExpenseReport = async () => {
  const response = await api.get("/expenses/report/monthly");
  return response.data;
};

// =============================
// Category Expense Report
// =============================
export const getCategoryExpenseReport = async () => {
  const response = await api.get("/expenses/report/category");
  return response.data;
};