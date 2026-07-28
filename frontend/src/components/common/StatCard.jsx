import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  icon,
  color = "from-blue-500 to-cyan-500",
}) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="rounded-2xl bg-slate-800 border border-slate-700 shadow-lg overflow-hidden"
    >
      <div className={`h-2 bg-gradient-to-r ${color}`} />

      <div className="p-6 flex justify-between items-center">

        <div>

          <p className="text-gray-400 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3">
            ₹{value}
          </h2>

        </div>

        <div
          className={`text-5xl bg-gradient-to-r ${color} bg-clip-text text-transparent`}
        >
          {icon}
        </div>

      </div>

    </motion.div>
  );
}