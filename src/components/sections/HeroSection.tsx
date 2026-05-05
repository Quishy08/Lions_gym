import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const headline = ['DOMINA', 'CADA', 'REP.']

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <div ref={ref} className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=80&fit=crop"
          alt="Lion's Gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-lion-black/70 via-lion-black/50 to-lion-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-lion-black/60 via-transparent to-transparent" />
      </motion.div>

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <motion.div
        style={{ y: textY, opacity }}
        className="relative container-lg text-center mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-sm mb-8"
        >
          <img src="/Lions_Logo.png" alt="" className="h-4 w-auto object-contain" />
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">
            Suplementos · Equipamiento · Membresías Premium
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(4rem,12vw,10rem)] leading-none tracking-wider mb-6">
          {headline.map((word, wi) => (
            <motion.span
              key={wi}
              className="block"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + wi * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {wi === 2 ? (
                <span className="gold-text">{word}</span>
              ) : (
                <span className="text-white">{word}</span>
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="text-white/60 text-lg max-w-xl mx-auto mb-10"
        >
          Suplementos de élite, equipamiento premium y membresías diseñadas para quienes se niegan a conformarse.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/shop" className="btn-gold text-base px-10 py-4">
            Comprar Ahora
          </Link>
          <Link to="/shop/membership" className="btn-outline text-base px-10 py-4">
            Ver Membresías
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs tracking-widest uppercase">Desplazar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </div>
  )
}
