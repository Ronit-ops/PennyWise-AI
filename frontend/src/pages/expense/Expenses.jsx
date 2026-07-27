import { useEffect, useState } from "react";

import ExpenseForm from "../../components/expense/ExpenseForm";
import ExpenseTable from "../../components/expense/ExpenseTable";

import {
  getAllExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../../api/expenseService";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await getAllExpenses();
      setExpenses(data);
    } catch (error) {
      console.error("Failed to fetch expenses:", error);
      alert("Unable to load expenses.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (expense) => {
    try {
      await createExpense(expense);
      await fetchExpenses();
      alert("Expense added successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to add expense.");
    }
  };

  const handleUpdate = async (expense) => {
    try {
      await updateExpense(selectedExpense.id, expense);
      setSelectedExpense(null);
      await fetchExpenses();
      alert("Expense updated successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to update expense.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      await deleteExpense(id);
      await fetchExpenses();
      alert("Expense deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to delete expense.");
    }
  };

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold text-white">
          Expense Management
        </h1>

        <p className="text-gray-400 mt-2">
          Add, update and manage all your expenses.
        </p>
      </div>

      <ExpenseForm
        onSubmit={
          selectedExpense
            ? handleUpdate
            : handleCreate
        }
        initialData={selectedExpense}
        onCancel={() => setSelectedExpense(null)}
      />

      {loading ? (
        <div className="text-center text-white text-xl">
          Loading expenses...
        </div>
      ) : (
        <ExpenseTable
          expenses={expenses}
          onEdit={setSelectedExpense}
          onDelete={handleDelete}
        />
      )}

    </div>
  );
}