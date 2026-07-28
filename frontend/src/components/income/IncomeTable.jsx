export default function IncomeTable({
  incomes,
  onEdit,
  onDelete,
}) {
  if (!incomes.length) {
    return (
      <div className="bg-slate-800 rounded-xl p-8 text-center">
        <h2 className="text-xl font-semibold">
          No Income Found
        </h2>
        <p className="text-gray-400 mt-2">
          Add your first income source.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-700">
          <tr>
            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Source</th>
            <th className="p-4 text-left">Amount</th>
            <th className="p-4 text-left">Date</th>
            <th className="p-4 text-left">Description</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {incomes.map((income) => (
            <tr
              key={income.id}
              className="border-t border-slate-700"
            >
              <td className="p-4">{income.title}</td>

              <td className="p-4">
                {income.source}
              </td>

              <td className="p-4 font-semibold text-green-400">
                ₹{income.amount}
              </td>

              <td className="p-4">
                {income.income_date}
              </td>

              <td className="p-4">
                {income.description || "-"}
              </td>

              <td className="p-4 flex justify-center gap-3">
                <button
                  onClick={() => onEdit(income)}
                  className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(income.id)}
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