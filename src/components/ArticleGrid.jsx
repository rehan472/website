import ArticleCard from './ArticleCard'
import SkeletonPage from './SkeletonPage'

export default function ArticleGrid({ articles, loading }) {
  if (loading) return <SkeletonPage />

  if (!articles.length) {
    return (
      <div className="col-span-full py-32 text-center animate-fadeInSlow">
        <div className="text-7xl mb-6 animate-bounceSoft">📰</div>
        <h3 className="text-2xl font-bold">
          No articles found
        </h3>
        <p className="text-zinc-500 mt-3">
          Try another keyword or category
        </p>
      </div>
    )
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}
