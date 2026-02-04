export const articles = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  title: `Breaking Tech Insight #${i + 1}`,
  description:
    'A deep dive into modern technology, design systems, and the future of digital experiences.',
  image: `https://picsum.photos/seed/news${i}/600/400`,
  category: ['Technology', 'Design', 'Business'][i % 3],
  date: 'Jan 2026',
}))
