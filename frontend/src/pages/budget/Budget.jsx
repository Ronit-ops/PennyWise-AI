import { useEffect, useState } from "react";

import BudgetForm from "../../components/budget/BudgetForm";
import BudgetOverview from "../../components/budget/BudgetOverview";
import BudgetTable from "../../components/budget/BudgetTable";

import {
  getBudgets,
  getBudgetOverview,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../../api/budgetService";

export default function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [overview, setOverview] = useState(null);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [budgetList, budgetOverview] = await Promise.all([
        getBudgets(),
        getBudgetOverview(),
      ]);

      setBudgets(budgetList);
      setOverview(budgetOverview);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (budget) => {
    try {
      await createBudget(budget);
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (budget) => {
    try {
      await updateBudget(selectedBudget.id, budget);
      setSelectedBudget(null);
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this budget?")) return;

    try {
      await deleteBudget(id);
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
        Budget Management
      </h1>

      <BudgetOverview overview={overview} />

      <BudgetForm
        selectedBudget={selectedBudget}
        onSubmit={
          selectedBudget
            ? handleUpdate
            : handleCreate
        }
        onCancel={() => setSelectedBudget(null)}
      />

      <BudgetTable
        budgets={budgets}
        onEdit={setSelectedBudget}
        onDelete={handleDelete}
      />
    </div>
  );
}