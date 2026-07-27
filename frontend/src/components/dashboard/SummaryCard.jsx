export default function SummaryCard({
  title,
  value,
  color = "text-white",
}) {
  return (
    <div className="bg-[#1F2937] rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">

      <p className="text-gray-400 text-sm">
        {title}
      </p>

      <h2 className={`text-3xl font-bold mt-4 ${color}`}>
        ₹{Number(value).toLocaleString("en-IN")}
      </h2>

    </div>
  );
}