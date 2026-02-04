import { motion } from "framer-motion";
import { Search, Sun, Moon } from "lucide-react";

export default function Header({ search, setSearch, dark, toggleDark }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur border-b z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
        <h1 className="text-2xl font-bold">NewsFlow</h1>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400"/>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800"
          />
        </div>

        <button
  onClick={() => toggleDark(!dark)}
  className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700
             hover:bg-indigo-600 hover:text-white transition-all duration-300"
>
  {dark ? <Sun /> : <Moon />}
</button>

      </div>
    </motion.header>
  );
}
