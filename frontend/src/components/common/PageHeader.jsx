import { motion } from "framer-motion";

export default function PageHeader({
  title,
  subtitle,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="mb-10"
    >
      <h1 className="text-5xl font-bold">
        {title}
      </h1>

      <p className="text-gray-400 mt-2 text-lg">
        {subtitle}
      </p>

    </motion.div>
  );
}