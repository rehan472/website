// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { useState, useEffect } from 'react'
import { articles } from './data/articles'
import { useDarkMode } from './hooks/useDarkMode'
import { useDebounce } from './hooks/useDebounce'

import Header from './components/Header'
import Hero from './components/Hero'
import ArticleGrid from './components/ArticleGrid'
import SkeletonPage from './components/SkeletonPage'
import Pagination from './components/Pagination'
import Footer from './components/Footer'
import CategoryFilter from './components/CategoryFilter'

import "nprogress/nprogress.css";

const PER_PAGE = 6


  // const[ newData , setNewsData ] = useState([])
  // const [Loading , setLoading] = useState(false)
  // const fetchNews = async () => {
  //   const API_KEY = ``
  //   try{
  //     setLoading(true)
  //     const res = await fetch(``)
  //     const result = await res.json()
  //     setNewsData(result?.articles)
      
  //   } catch(error){
  //  console(error)

  //   } finally{
  //     setLoading(false)
  //   }

     

  // }

function App() {
  const [dark, setDark] = useDarkMode()
  const [search, setSearch] = useState(localStorage.getItem('search') || '')
  const debounced = useDebounce(search)

  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState(localStorage.getItem('category') || 'All')

  useEffect(() => {
    localStorage.setItem('category', category)
  }, [category])

  useEffect(() => {
    localStorage.setItem('search', search)
  }, [search])

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

 const filteredArticles = articles.filter(article => {
  const matchCategory = category === "All" || article.category === category

  const matchSearch =
    article.title.toLowerCase().includes(debounced.toLowerCase()) ||
    article.description.toLowerCase().includes(debounced.toLowerCase())

  return matchCategory && matchSearch
})

  const totalPages = Math.ceil(filteredArticles.length / PER_PAGE)
  const visibleArticles = filteredArticles.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      <Header dark={dark} toggleDark={setDark} search={search} setSearch={setSearch} />

      <Hero article={articles[0]} />

      <main className="max-w-7xl mx-auto px-6">
        <CategoryFilter activeCategory={category} setActive={setCategory} />

        <ArticleGrid articles={visibleArticles} loading={loading} />

        <Pagination page={page} setPage={setPage} total={totalPages} />
      </main>

      <Footer />
    </div>
  )
}

export default App