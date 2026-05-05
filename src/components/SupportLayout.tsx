import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface Props {
  badge: string
  title: string
  subtitle?: string
  children: React.ReactNode
}

export default function SupportLayout({ badge, title, subtitle, children }: Props) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-lion-black pt-24 pb-20">
      {/* Hero header */}
      <div className="relative overflow-hidden mb-16">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[400px] h-[200px] bg-gold/8 rounded-full blur-[80px]" />
        </div>
        <div className="container-lg relative py-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors text-sm mb-8"
          >
            <ArrowLeft size={14} />
            Atrás
          </button>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold text-sm font-semibold uppercase tracking-widest mb-2"
          >
            {badge}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-5xl lg:text-6xl text-white mb-4"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-white/50 text-lg max-w-2xl"
            >
              {subtitle}
            </motion.p>
          )}
          <div className="h-px w-16 bg-gold mt-6" />
        </div>
      </div>

      <div className="container-lg">{children}</div>
    </div>
  )
}

// Reusable section block used inside support pages
export function SupportSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-12"
    >
      <h2 className="font-display text-2xl text-white mb-4">{title}</h2>
      <div className="border-l-2 border-gold/30 pl-6 space-y-3 text-white/60 leading-relaxed">
        {children}
      </div>
    </motion.div>
  )
}
