import { useEffect, useState } from "react";

export default function IncomeForm({
  onSubmit,
  selectedIncome,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    source: "",
    description: "",
    income_date: "",
  });

  useEffect(() => {
    if (selectedIncome) {
      setFormData({
        title: selectedIncome.title,
        amount: selectedIncome.amount,
        source: selectedIncome.source,
        description: selectedIncome.description || "",
        income_date: selectedIncome.income_date,
      });
    } else {
      setFormData({
        title: "",
        amount: "",
        source: "",
        description: "",
        income_date: "",
      });
    }
  }, [selectedIncome]);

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
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-xl mb-8 space-y-4"
    >
      <h2 className="text-2xl font-bold">
        {selectedIncome ? "Edit Income" : "Add Income"}
      </h2>

      <input
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <input
        name="amount"
        type="number"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <input
        name="source"
        placeholder="Income Source"
        value={formData.source}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full p-3 rounded bg-slate-700"
      />

      <input
        type="date"
        name="income_date"
        value={formData.income_date}
        onChange={handleChange}
        required
        className="w-full p-3 rounded bg-slate-700"
      />

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-green-600 px-6 py-3 rounded hover:bg-green-700"
        >
          {selectedIncome ? "Update Income" : "Add Income"}
        </button>

        {selectedIncome && (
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