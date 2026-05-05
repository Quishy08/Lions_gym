import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Dumbbell, Shield, Zap } from 'lucide-react'

const pillars = [
  { icon: Dumbbell, title: 'Equipamiento de Élite', desc: 'Cada pieza construida para el rendimiento.' },
  { icon: Shield, title: 'Suplementos Certificados', desc: 'Libres de sustancias prohibidas. Siempre.' },
  { icon: Zap, title: 'Coaching Experto', desc: 'Guiado por profesionales certificados.' },
]

export default function AboutSection() {
  return (
    <section className="section-pad bg-lion-surface overflow-hidden">
      <div className="container-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=80&fit=crop"
                alt="Atleta de Lion's Gym"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lion-black/40 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-gold rounded-2xl p-6 shadow-2xl"
            >
              <p className="font-display text-4xl text-black">10+</p>
              <p className="text-black/70 text-sm font-medium">Años de Excelencia</p>
            </motion.div>

            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold/40 rounded-tl-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div>
              <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-3">
                Nuestra Historia
              </p>
              <h2 className="font-display text-5xl lg:text-6xl text-white leading-none mb-6">
                NACIDO DEL<br />
                <span className="gold-text">HIERRO.</span>
              </h2>
              <p className="text-white/60 leading-relaxed">
                Lion's Gym nació de la mano de atletas que estaban hartos de gimnasios mediocres y marcas de suplementos que prometían mucho y entregaban poco. Construimos el lugar que siempre quisimos tener — y los productos que siempre necesitamos.
              </p>
              <p className="text-white/60 leading-relaxed mt-4">
                Hoy, más de 5,000 miembros entrenan bajo nuestro techo. Cada producto en nuestra tienda fue probado primero por nuestros entrenadores y atletas. Si no cumple nuestro estándar, no lleva nuestro nombre.
              </p>
            </div>

            <div className="space-y-4">
              {pillars.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-lion-card border border-lion-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{title}</p>
                    <p className="text-white/40 text-sm">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/shop/membership" className="btn-gold inline-flex">
              Únete a Lion's Gym
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
