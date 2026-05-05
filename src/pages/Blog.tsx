import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SupportLayout from '../components/SupportLayout'

const posts = [
  {
    id: 1,
    category: 'Nutrición',
    title: 'Cuánta proteína necesitas realmente para ganar músculo',
    excerpt: 'El debate sobre la ingesta óptima de proteína lleva décadas. Te damos los números respaldados por evidencia científica y cómo aplicarlos a tu dieta.',
    date: '28 Abr 2026',
    readTime: '5 min',
    img: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&q=80&fit=crop',
  },
  {
    id: 2,
    category: 'Entrenamiento',
    title: 'Los 5 errores más comunes en el peso muerto (y cómo corregirlos)',
    excerpt: 'El peso muerto es el rey de los ejercicios compuestos, pero también uno de los más mal ejecutados. Nuestro Head Coach analiza los errores más frecuentes.',
    date: '20 Abr 2026',
    readTime: '7 min',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&fit=crop',
  },
  {
    id: 3,
    category: 'Suplementos',
    title: 'Creatina: la guía definitiva para tomarla correctamente',
    excerpt: 'La creatina es el suplemento más respaldado por la ciencia. Pero hay mucha confusión sobre protocolos, timing y combinaciones. Te lo aclaramos todo.',
    date: '14 Abr 2026',
    readTime: '6 min',
    img: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=600&q=80&fit=crop',
  },
  {
    id: 4,
    category: 'Recuperación',
    title: 'Por qué el descanso es parte del entrenamiento (no la ausencia de él)',
    excerpt: 'Muchos atletas subestiman el poder del descanso activo y el sueño. Aquí explicamos la ciencia detrás de la recuperación y cómo optimizarla.',
    date: '5 Abr 2026',
    readTime: '4 min',
    img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80&fit=crop',
  },
  {
    id: 5,
    category: 'Membresías',
    title: '¿Vale la pena la membresía Elite? Un análisis honesto',
    excerpt: 'Comparamos el costo-beneficio de cada plan de membresía de Lion\'s Gym para que tomes la mejor decisión según tus objetivos y presupuesto.',
    date: '28 Mar 2026',
    readTime: '5 min',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80&fit=crop',
  },
  {
    id: 6,
    category: 'Nutrición',
    title: 'Pre-entreno natural vs suplementado: ventajas y desventajas',
    excerpt: 'Antes de tomar cualquier pre-entreno en polvo, entiende qué contiene, cómo funciona y si realmente lo necesitas según tu nivel y objetivos.',
    date: '19 Mar 2026',
    readTime: '6 min',
    img: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=600&q=80&fit=crop',
  },
]

const categoryColors: Record<string, string> = {
  'Nutrición': 'bg-green-500/20 text-green-400',
  'Entrenamiento': 'bg-blue-500/20 text-blue-400',
  'Suplementos': 'bg-gold/20 text-gold',
  'Recuperación': 'bg-purple-500/20 text-purple-400',
  'Membresías': 'bg-orange-500/20 text-orange-400',
}

export default function Blog() {
  return (
    <SupportLayout
      badge="Blog"
      title="BLOG LION'S GYM"
      subtitle="Artículos de entrenamiento, nutrición y suplementación escritos por nuestros expertos."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        {posts.map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="group bg-lion-card border border-lion-border rounded-2xl overflow-hidden hover:border-gold/40 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[post.category]}`}>
                  {post.category}
                </span>
                <span className="text-xs text-white/30">{post.readTime} lectura</span>
              </div>
              <h3 className="font-semibold text-white leading-tight group-hover:text-gold transition-colors">
                {post.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-white/30">{post.date}</span>
                <button className="flex items-center gap-1 text-gold text-xs hover:gap-2 transition-all">
                  Leer más <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SupportLayout>
  )
}
