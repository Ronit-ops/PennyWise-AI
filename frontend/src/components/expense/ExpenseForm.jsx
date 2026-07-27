import { useEffect, useState } from "react";

export default function ExpenseForm({
  onSubmit,
  initialData = null,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
    expense_date: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        amount: initialData.amount || "",
        category: initialData.category || "",
        description: initialData.description || "",
        expense_date: initialData.expense_date || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.amount ||
      !formData.category ||
      !formData.expense_date
    ) {
      alert("Please fill all required fields.");
      return;
    }

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
    });

    if (!initialData) {
      setFormData({
        title: "",
        amount: "",
        category: "",
        description: "",
        expense_date: "",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1F2937] rounded-xl p-6 shadow-lg space-y-5"
    >
      <h2 className="text-2xl font-bold text-white">
        {initialData ? "Edit Expense" : "Add Expense"}
      </h2>

      {/* Title */}
      <div>
        <label className="text-gray-300 block mb-2">
          Title
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full bg-[#374151] rounded-lg p-3 text-white outline-none"
          placeholder="Groceries"
        />
      </div>

      {/* Amount */}
      <div>
        <label className="text-gray-300 block mb-2">
          Amount
        </label>

        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full bg-[#374151] rounded-lg p-3 text-white outline-none"
          placeholder="500"
        />
      </div>

      {/* Category */}
      <div>
        <label className="text-gray-300 block mb-2">
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full bg-[#374151] rounded-lg p-3 text-white"
        >
          <option value="">Select Category</option>

          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Health</option>
          <option>Bills</option>
          <option>Entertainment</option>
          <option>Education</option>
          <option>Others</option>
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="text-gray-300 block mb-2">
          Description
        </label>

        <textarea
          rows="4"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full bg-[#374151] rounded-lg p-3 text-white outline-none"
          placeholder="Optional"
        />
      </div>

      {/* Expense Date */}
      <div>
        <label className="text-gray-300 block mb-2">
          Expense Date
        </label>

        <input
          type="date"
          name="expense_date"
          value={formData.expense_date}
          onChange={handleChange}
          className="w-full bg-[#374151] rounded-lg p-3 text-white outline-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-2">

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold"
        >
          {initialData ? "Update Expense" : "Add Expense"}
        </button>

        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg text-white"
          >
            Cancel
          </button>
        )}

      </div>
    </form>
  );
}