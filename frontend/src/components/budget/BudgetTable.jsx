export default function BudgetTable({
  budgets,
  onEdit,
  onDelete,
}) {
  if (!budgets.length) {
    return (
      <div className="bg-slate-800 rounded-xl p-8 text-center">
        <h2 className="text-xl font-semibold">
          No Budget Found
        </h2>

        <p className="text-gray-400 mt-2">
          Create your monthly budget.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-700">
          <tr>
            <th className="p-4 text-left">Month</th>
            <th className="p-4 text-left">Year</th>
            <th className="p-4 text-left">Budget</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {budgets.map((budget) => (
            <tr
              key={budget.id}
              className="border-t border-slate-700"
            >
              <td className="p-4">{budget.month}</td>

              <td className="p-4">{budget.year}</td>

              <td className="p-4 font-semibold text-green-400">
                ₹{budget.amount}
              </td>

              <td className="p-4 flex justify-center gap-3">
                <button
                  onClick={() => onEdit(budget)}
                  className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(budget.id)}
                  className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}