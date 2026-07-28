import { useEffect, useState } from "react";

import IncomeForm from "../../components/income/IncomeForm";
import IncomeTable from "../../components/income/IncomeTable";

import {
  getAllIncome,
  createIncome,
  updateIncome,
  deleteIncome,
} from "../../api/incomeService";

export default function Income() {
  const [incomes, setIncomes] = useState([]);
  const [selectedIncome, setSelectedIncome] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchIncome = async () => {
    try {
      const data = await getAllIncome();
      setIncomes(data);
    } catch (error) {
      console.error("Error fetching income:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncome();
  }, []);

  const handleCreate = async (income) => {
    try {
      await createIncome(income);
      fetchIncome();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (income) => {
    try {
      await updateIncome(selectedIncome.id, income);
      setSelectedIncome(null);
      fetchIncome();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this income?"
    );

    if (!confirmDelete) return;

    try {
      await deleteIncome(id);
      fetchIncome();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-white">
        Income Management
      </h1>

      <IncomeForm
        selectedIncome={selectedIncome}
        onSubmit={selectedIncome ? handleUpdate : handleCreate}
        onCancel={() => setSelectedIncome(null)}
      />

      <IncomeTable
        incomes={incomes}
        onEdit={setSelectedIncome}
        onDelete={handleDelete}
      />
    </div>
  );
}