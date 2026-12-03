import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Check, ArrowLeft, Shield, Truck, RotateCcw } from 'lucide-react'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import { fmt } from '../utils/format'
import { useInventory } from '../hooks/useInventory'
import ProductCard from '../components/ProductCard'
import { categoryNames } from '../data/products'

const guarantees = [
  { icon: Shield, label: 'Calidad Garantizada' },
  { icon: Truck, label: 'Envío Rápido' },
  { icon: RotateCcw, label: 'Devoluciones en 30 días' },
]

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addItem, toggleCart } = useCartStore()
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  const product = products.find((p) => p.id === id)
  const related = products
    .filter((p) => p.category === product?.category && p.id !== id)
    .slice(0, 4)

  if (!product) {
    return (
      <div className="min-h-screen bg-lion-black flex flex-col items-center justify-center text-white gap-4">
        <img src="/Lions_Logo.png" alt="Lion's Gym" className="h-20 w-auto object-contain opacity-40" />
        <p className="text-white/50">Producto no encontrado</p>
        <Link to="/shop" className="btn-gold">Volver a la Tienda</Link>
      </div>
    )
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      toggleCart()
    }, 1200)
  }

  const isMembership = product.category === 'membership'
  const stock = useInventory(product.name)
  const outOfStock = stock !== null && stock !== undefined && stock === 0

  return (
    <div className="min-h-screen bg-lion-black pt-24 pb-20">
      <div className="container-lg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-white/40 mb-8"
        >
          <button onClick={() => navigate(-1)} className="hover:text-gold transition-colors flex items-center gap-1">
            <ArrowLeft size={14} />
            Atrás
          </button>
          <span>/</span>
          <Link to="/shop" className="hover:text-gold transition-colors">Tienda</Link>
          <span>/</span>
          <Link to={`/shop/${product.category}`} className="hover:text-gold transition-colors">
            {categoryNames[product.category]}
          </Link>
          <span>/</span>
          <span className="text-white/70">{product.shortName}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {product.badge && (
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-gold text-black text-xs font-bold rounded-full">
                {product.badge}
              </div>
            )}
            <div className="aspect-square rounded-2xl overflow-hidden bg-lion-card border border-lion-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center space-y-6"
          >
            <div>
              <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-2">
                {categoryNames[product.category]}
              </p>
              <h1 className="font-display text-4xl lg:text-5xl text-white leading-tight mb-3">
                {product.name.toUpperCase()}
              </h1>
              <p className="text-white/60 leading-relaxed">{product.longDescription}</p>
            </div>

            {!isMembership && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-lion-border'}
                    />
                  ))}
                </div>
                <span className="text-white/60 text-sm">
                  {product.rating} ({product.reviews} reseñas)
                </span>
              </div>
            )}

            {stock !== null && stock !== undefined && (
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${outOfStock ? 'bg-red-500' : stock <= 5 ? 'bg-orange-400' : 'bg-green-500'}`} />
                <span className="text-sm text-white/50">
                  {outOfStock ? 'Sin stock' : stock <= 5 ? `¡Últimas ${stock} unidades!` : 'En stock'}
                </span>
              </div>
            )}

            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl gold-text">
                {fmt(product.price)}
                {isMembership && product.membershipType !== 'daily' && (
                  <span className="text-lg text-white/40 font-body font-normal">/mes</span>
                )}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-white/30 line-through">
                  {fmt(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-sm bg-gold/20 text-gold px-2 py-1 rounded-full font-medium">
                  Ahorra {fmt(product.originalPrice - product.price)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-white/70">
                  <Check size={14} className="text-gold flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              {!isMembership && (
                <div className="flex items-center gap-3 bg-lion-card border border-lion-border rounded-full px-4 py-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="text-white/60 hover:text-gold transition-colors font-bold text-lg w-5 text-center"
                  >
                    −
                  </button>
                  <span className="text-white font-medium w-6 text-center">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="text-white/60 hover:text-gold transition-colors font-bold text-lg w-5 text-center"
                  >
                    +
                  </button>
                </div>
              )}

              <motion.button
                onClick={handleAdd}
                whileTap={outOfStock ? {} : { scale: 0.96 }}
                disabled={outOfStock}
                className={`flex-1 py-4 rounded-full font-semibold flex items-center justify-center gap-2 text-base transition-all duration-300 ${
                  outOfStock
                    ? 'bg-white/10 text-white/30 cursor-not-allowed'
                    : added
                    ? 'bg-green-500 text-white'
                    : 'bg-gold text-black hover:bg-gold-light hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]'
                }`}
              >
                {outOfStock ? (
                  'Sin Stock'
                ) : added ? (
                  <>
                    <Check size={18} />
                    ¡Agregado al Carrito!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    {isMembership ? 'Seleccionar Este Plan' : 'Agregar al Carrito'}
                  </>
                )}
              </motion.button>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 border-t border-lion-border">
              {guarantees.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs text-white/40">
                  <Icon size={14} className="text-gold" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="font-display text-3xl text-white mb-8">TAMBIÉN TE PUEDE GUSTAR</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
