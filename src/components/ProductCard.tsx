import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, Check } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import { categoryNames } from '../data/products'
import { fmt } from '../utils/format'
import { useInventory } from '../hooks/useInventory'
import type { Product } from '../types'

interface Props {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addItem } = useCartStore()
  const [added, setAdded] = useState(false)
  const isMembership = product.category === 'membership'
  const stock = useInventory(product.name)
  const outOfStock = stock !== null && stock !== undefined && stock === 0

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (outOfStock) return
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="card-dark overflow-hidden relative transition-all duration-500 hover:border-gold/40 hover:glow-gold hover:-translate-y-1">
          {product.badge && !outOfStock && (
            <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-gold text-black text-xs font-bold rounded-full">
              {product.badge}
            </div>
          )}
          {outOfStock && (
            <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-white/10 text-white/60 text-xs font-bold rounded-full border border-white/20">
              Agotado
            </div>
          )}
          {!outOfStock && stock !== null && stock !== undefined && stock <= 5 && stock > 0 && (
            <div className="absolute top-3 right-3 z-10 px-2 py-1 bg-red-500/80 text-white text-xs font-bold rounded-full">
              ¡Últimas {stock}!
            </div>
          )}

          {/* IMAGEN */}
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lion-black/60 via-transparent to-transparent" />

            {/* BOTON DE AGREGAR */}
            <div className="absolute bottom-3 right-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.95 }}
                disabled={outOfStock}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  outOfStock
                    ? 'bg-white/10 text-white/30 cursor-not-allowed'
                    : added
                    ? 'bg-green-500 text-white'
                    : 'bg-gold text-black hover:bg-gold-light'
                }`}
              >
                {outOfStock ? (
                  'Sin stock'
                ) : added ? (
                  <><Check size={15} /> ¡Agregado!</>
                ) : (
                  <><ShoppingCart size={15} /> {isMembership ? 'Seleccionar Plan' : 'Agregar al Carrito'}</>
                )}
              </motion.button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-white leading-tight line-clamp-2 group-hover:text-gold transition-colors">
                {product.name}
              </h3>
              <span className="text-xs text-white/40 uppercase tracking-wider flex-shrink-0">
                {categoryNames[product.category]}
              </span>
            </div>

            <p className="text-xs text-white/50 line-clamp-2">{product.description}</p>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-gold">
                  {fmt(product.price)}
                  {isMembership && product.membershipType !== 'daily' && (
                    <span className="text-xs font-normal text-white/40">/mes</span>
                  )}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-white/30 line-through">
                    {fmt(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* ESTRELLAS SOLO PARA PRODUCTOS NO DE MEMBRESÍA */}
              {!isMembership && (
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-gold fill-gold" />
                  <span className="text-xs text-white/60">{product.rating}</span>
                  <span className="text-xs text-white/30">({product.reviews})</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
