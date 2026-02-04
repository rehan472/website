import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, setPage, total }) {
  return (
    <div className="flex justify-center gap-6 py-8">
      <motion.button
        whileTap={{ scale: 0.9 }}
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        <ChevronLeft size={28}/>
      </motion.button>

      <motion.div
        key={page}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-lg font-bold"
      >
        {page} / {total}
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        disabled={page === total}
        onClick={() => setPage(page + 1)}
      >
        <ChevronRight size={28}/>
      </motion.button>
    </div>
  );
}
