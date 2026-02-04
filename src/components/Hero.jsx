import { motion } from "framer-motion";

export default function Hero({ article }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="grid md:grid-cols-2 gap-8 bg-white/70 dark:bg-zinc-900/60
                   border border-zinc-200 dark:border-zinc-800 rounded-3xl
                   shadow-[0_30px_90px_rgba(99,102,241,0.25)]
                   backdrop-blur-lg overflow-hidden"
      >
        <div className="relative">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-64 md:h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="p-8 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-wide text-indigo-400">
            Featured · {article.category}
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold leading-tight">
            {article.title}
          </h2>

          <p className="mt-4 text-zinc-600 dark:text-zinc-300 text-lg">
            {article.description}
          </p>

          <div className="mt-6">
            <button className="px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold
                               hover:bg-indigo-500 transition-all duration-300 shadow-lg">
              Read Full Story
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
