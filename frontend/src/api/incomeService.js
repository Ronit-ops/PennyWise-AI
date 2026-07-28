import api from "./api";

export const getAllIncome = async () => {
  const response = await api.get("/income/");
  return response.data;
};

export const getIncomeById = async (id) => {
  const response = await api.get(`/income/${id}`);
  return response.data;
};

export const createIncome = async (income) => {
  const response = await api.post("/income/", income);
  return response.data;
};

export const updateIncome = async (id, income) => {
  const response = await api.put(`/income/${id}`, income);
  return response.data;
};

export const deleteIncome = async (id) => {
  const response = await api.delete(`/income/${id}`);
  return response.data;
};