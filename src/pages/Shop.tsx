import { useState, useMemo, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import type { ProductCategory } from '../types'

const categories: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Todo' },
  { value: 'supplements', label: 'Suplementos' },
  { value: 'equipment', label: 'Equipamiento' },
  { value: 'membership', label: 'Membresías' },
]

const sortOptions = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'rating', label: 'Mejor Calificados' },
]

const categoryHeadings: Record<string, { title: string; desc: string }> = {
  all:          { title: 'TIENDA',        desc: 'Todos los productos premium' },
  supplements:  { title: 'SUPLEMENTOS',   desc: 'Proteínas, pre-entrenos, creatinas y más' },
  equipment:    { title: 'EQUIPAMIENTO',  desc: 'Accesorios y equipo para entrenar' },
  membership:   { title: 'MEMBRESÍAS',    desc: 'Únete al orgullo de Lion\'s Gym' },
}

export default function Shop() {
  const { category: paramCategory } = useParams<{ category: string }>()
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(
    (paramCategory as ProductCategory) || 'all'
  )
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')

  // Sync filter with URL param on every navigation
  useEffect(() => {
    setActiveCategory((paramCategory as ProductCategory) || 'all')
    setSearch('')
  }, [paramCategory])

  const heading = categoryHeadings[activeCategory] ?? categoryHeadings.all

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      activeCategory === 'all' ? true : p.category === activeCategory
    )
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [activeCategory, search, sort])

  return (
    <div className="min-h-screen bg-lion-black pt-24 pb-20">
      {/* Header */}
      <div className="relative overflow-hidden mb-12">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[200px] bg-gold/8 rounded-full blur-[80px]" />
        </div>
        <div className="container-lg relative text-center py-12">
          <motion.p
            key={`${activeCategory}-label`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold text-sm font-semibold uppercase tracking-widest mb-2"
          >
            Tienda Lion's Gym
          </motion.p>
          <motion.h1
            key={`${activeCategory}-title`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-6xl lg:text-7xl text-white"
          >
            {heading.title}
          </motion.h1>
          <motion.p
            key={`${activeCategory}-desc`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 mt-3 text-lg"
          >
            {heading.desc}
          </motion.p>
        </div>
      </div>

      <div className="container-lg">
        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setActiveCategory(value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === value
                    ? 'bg-gold text-black'
                    : 'bg-lion-card border border-lion-border text-white/60 hover:text-white hover:border-gold/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 lg:ml-auto">
            <div className="relative flex-1 lg:flex-none">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full lg:w-56 bg-lion-card border border-lion-border text-white text-sm pl-9 pr-4 py-2 rounded-full focus:outline-none focus:border-gold/60 placeholder-white/30 transition-colors"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-lion-card border border-lion-border text-white text-sm pl-8 pr-8 py-2 rounded-full focus:outline-none focus:border-gold/60 transition-colors cursor-pointer"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value} className="bg-lion-dark">
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-white/30 space-y-3">
            <p className="text-4xl">🔍</p>
            <p className="font-medium">No se encontraron productos</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all') }}
              className="text-gold text-sm hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
