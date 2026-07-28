import { FaFilePdf, FaFileExcel } from "react-icons/fa6";

export default function ExportButtons({
  onPDF,
  onExcel,
}) {
  return (
    <div className="flex flex-wrap gap-5">

      <button
        onClick={onPDF}
        className="flex items-center gap-3 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition"
      >
        <FaFilePdf />
        Export PDF
      </button>

      <button
        onClick={onExcel}
        className="flex items-center gap-3 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition"
      >
        <FaFileExcel />
        Export Excel
      </button>

    </div>
  );
}