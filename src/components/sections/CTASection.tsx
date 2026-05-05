import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section className="section-pad bg-lion-black relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-gold/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative container-lg text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-widest">
            ¿Listo?
          </p>
          <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-none text-white">
            DESATA LA{' '}
            <span className="gold-text">BESTIA.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-lg mx-auto">
            Únete a miles de atletas que eligieron Lion's Gym. Tu transformación comienza hoy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/shop/membership" className="btn-gold text-base px-12 py-4">
              Obtener Membresía
            </Link>
            <Link to="/shop" className="btn-outline text-base px-12 py-4">
              Explorar la Tienda
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
