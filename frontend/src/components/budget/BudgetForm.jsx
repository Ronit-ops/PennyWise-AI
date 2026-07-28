import { useEffect, useState } from "react";

export default function BudgetForm({
  selectedBudget,
  onSubmit,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    amount: "",
    month: "",
    year: "",
  });

  useEffect(() => {
    if (selectedBudget) {
      setFormData(selectedBudget);
    } else {
      setFormData({
        amount: "",
        month: "",
        year: new Date().getFullYear(),
      });
    }
  }, [selectedBudget]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
      month: Number(formData.month),
      year: Number(formData.year),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 rounded-xl p-6 mb-8 space-y-4"
    >
      <h2 className="text-2xl font-bold">
        {selectedBudget ? "Update Budget" : "Create Budget"}
      </h2>

      <input
        type="number"
        name="amount"
        placeholder="Budget Amount"
        value={formData.amount}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <input
        type="number"
        name="month"
        placeholder="Month"
        value={formData.month}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <input
        type="number"
        name="year"
        placeholder="Year"
        value={formData.year}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <div className="flex gap-3">
        <button
          className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700"
        >
          {selectedBudget ? "Update" : "Create"}
        </button>

        {selectedBudget && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-600 px-6 py-3 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}