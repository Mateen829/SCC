import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[90vh] text-center bg-gradient-to-b from-blue-50 to-white">
      <motion.h1
        className="text-5xl font-bold text-blue-700 mb-4"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Plan Your Future with AI 🚀
      </motion.h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Get personalized academic and career guidance based on your interests and performance.
      </p>
      <Link to="/advisor">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-700 text-white px-8 py-3 rounded-xl text-lg shadow-lg hover:bg-blue-800 transition"
        >
          Start Assessment
        </motion.button>
      </Link>
    </div>
  );
}
