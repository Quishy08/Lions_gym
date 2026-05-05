import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { products } from '../../data/products'
import { fmt } from '../../utils/format'

const tiers = [
  { id: 'mem-2', highlight: false },
  { id: 'mem-3', highlight: true },
  { id: 'mem-4', highlight: false },
]

export default function MembershipSection() {
  const { addItem } = useCartStore()

  return (
    <section className="section-pad bg-lion-dark">
      <div className="container-lg">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-sm font-semibold uppercase tracking-widest mb-2"
          >
            Planes de Membresía
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl lg:text-6xl text-white mb-6"
          >
            ÚNETE AL ORGULLO
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map(({ id, highlight }, i) => {
            const product = products.find((p) => p.id === id)!
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl border p-8 flex flex-col transition-all duration-300 ${
                  highlight
                    ? 'bg-lion-card border-gold glow-gold scale-105'
                    : 'bg-lion-surface border-lion-border hover:border-gold/40'
                }`}
              >
                {highlight && product.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gold text-black text-xs font-bold px-4 py-1.5 rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl mb-1">{product.shortName}</h3>
                  <p className="text-white/50 text-sm">{product.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-5xl font-bold ${highlight ? 'gold-text' : 'text-white'}`}>
                      {fmt(product.price)}
                    </span>
                    <span className="text-white/40 text-sm">/mes</span>
                  </div>
                  {product.originalPrice && (
                    <p className="text-white/30 text-sm mt-1">
                      Antes {fmt(product.originalPrice)}/mes
                    </p>
                  )}
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                      <Check size={15} className="text-gold flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => addItem(product)}
                  className={highlight ? 'btn-gold w-full py-3' : 'btn-outline w-full py-3'}
                >
                  Comenzar
                </button>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Link to="/shop/membership" className="text-gold text-sm hover:underline">
            Ver todas las opciones de membresía →
          </Link>
        </div>
      </div>
    </section>
  )
}
