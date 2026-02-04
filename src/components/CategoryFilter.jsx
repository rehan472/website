const categories = ['All', 'Technology', 'Business', 'Design']

export default function CategoryFilter({ activeCategory, setActive }) {
  return (
    <div className="flex gap-3 flex-wrap py-6">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
            ${activeCategory === cat
              ? 'bg-indigo-600 text-white shadow-[0_10px_40px_rgba(99,102,241,0.35)]'
              : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:scale-105 hover:bg-indigo-600 hover:text-white'
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
