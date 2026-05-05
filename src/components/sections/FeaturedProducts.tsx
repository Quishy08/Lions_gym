import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { products, featuredIds } from '../../data/products'
import ProductCard from '../ProductCard'

export default function FeaturedProducts() {
  const featured = featuredIds.map((id) => products.find((p) => p.id === id)!)

  return (
    <section className="section-pad bg-lion-black">
      <div className="container-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold text-sm font-semibold uppercase tracking-widest mb-2"
            >
              Lo Más Destacado
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl lg:text-6xl text-white"
            >
              DESTACADOS
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/shop"
              className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors group"
            >
              <span className="text-sm font-medium">Ver Todos los Productos</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
