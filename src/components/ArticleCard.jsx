import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

export default function ArticleCard({ article }) {
  return (
    <Tilt
      glareEnable={true}
      glareMaxOpacity={0.35}
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      scale={1.02}
      transitionSpeed={400}
      className="w-full"
    >
      <motion.div
        whileHover={{ y: -6 }}
        className="bg-white/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800
                   rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                   backdrop-blur-md overflow-hidden
                   hover:border-indigo-400 hover:shadow-[0_30px_90px_rgba(99,102,241,0.35)]
                   transition-all duration-500"
      >
        <div className="relative">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-52 object-cover"
          />
          <div className="absolute inset-0 bg-bg-linear-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="p-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold
                           bg-indigo-600/10 text-indigo-300 border border-indigo-500/30">
            {article.category}
          </span>

          <h3 className="mt-4 text-lg font-bold tracking-tight">
            {article.title}
          </h3>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            {article.description}
          </p>

          <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
            {article.date}
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
}
