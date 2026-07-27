import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";

export default function ExpenseTable({
  expenses,
  onEdit,
  onDelete,
}) {

  if (!expenses || expenses.length === 0) {
    return (
      <div className="bg-[#1F2937] rounded-xl p-10 text-center text-gray-400">
        No expenses found.
      </div>
    );
  }

  return (
    <div className="bg-[#1F2937] rounded-xl shadow-lg overflow-x-auto">

      <table className="w-full">

        <thead className="bg-[#111827]">

          <tr>

            <th className="px-6 py-4 text-left">
              Title
            </th>

            <th className="px-6 py-4 text-left">
              Category
            </th>

            <th className="px-6 py-4 text-left">
              Amount
            </th>

            <th className="px-6 py-4 text-left">
              Date
            </th>

            <th className="px-6 py-4 text-left">
              Description
            </th>

            <th className="px-6 py-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {expenses.map((expense) => (

            <tr
              key={expense.id}
              className="border-b border-gray-700 hover:bg-[#374151] transition"
            >

              <td className="px-6 py-4">
                {expense.title}
              </td>

              <td className="px-6 py-4">
                {expense.category}
              </td>

              <td className="px-6 py-4 font-semibold text-red-400">
                ₹{Number(expense.amount).toLocaleString("en-IN")}
              </td>

              <td className="px-6 py-4">
                {expense.expense_date}
              </td>

              <td className="px-6 py-4">
                {expense.description || "-"}
              </td>

              <td className="px-6 py-4">

                <div className="flex justify-center gap-4">

                  <button
                    onClick={() => onEdit(expense)}
                    className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => onDelete(expense.id)}
                    className="bg-red-600 hover:bg-red-700 p-2 rounded-lg"
                  >
                    <FaTrash />
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}