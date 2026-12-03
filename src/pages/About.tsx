import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Dumbbell, Users, Trophy, Heart } from 'lucide-react'
import SupportLayout from '../components/SupportLayout'

const values = [
  { icon: Dumbbell, title: 'Excelencia', desc: 'No aceptamos el promedio. Cada producto, cada clase y cada instalación está pensada para superar tus expectativas.' },
  { icon: Users, title: 'Comunidad', desc: 'Somos una familia de atletas que se apoyan mutuamente. Aquí no hay juicios, solo metas y progreso.' },
  { icon: Trophy, title: 'Resultados', desc: 'Todo lo que hacemos está orientado a darte resultados reales y medibles. Sin promesas vacías.' },
  { icon: Heart, title: 'Pasión', desc: 'El fitness es nuestra vida. Esa pasión se traduce en el cuidado que ponemos en cada detalle del gimnasio.' },
]

const team = [
  { name: 'Rodrigo León', role: 'Fundador & Head Coach', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80&fit=crop&facepad=3' },
  { name: 'Valentina Cruz', role: 'Directora de Nutrición', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80&fit=crop&facepad=3' },
  { name: 'Emiliano Reyes', role: 'Head of Strength & Conditioning', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80&fit=crop&facepad=3' },
]

export default function About() {
  return (
    <SupportLayout
      badge="Empresa"
      title="NUESTRA HISTORIA"
      subtitle="Nacidos del hierro. Forjados para ayudarte a convertirte en la mejor versión de ti mismo."
    >
      <div className="space-y-20 max-w-4xl">
        {/* HISTORIA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-white/60 leading-relaxed">
            <p>Lion's Gym nació en 2015 de la visión de Rodrigo León, un powerlifter y entrenador certificado que estaba harto de gimnasios que prometían mucho y entregaban poco: equipamiento en mal estado, entrenadores sin formación real y suplementos de dudosa calidad.</p>
            <p>Con sus ahorros y la ayuda de tres amigos atletas, Rodrigo abrió el primer Lion's Gym en una bodega de 400m² en la CDMX. La filosofía era simple: traer a México el nivel de los mejores gimnasios del mundo, sin los precios exorbitantes.</p>
            <p>Diez años después, Lion's Gym cuenta con más de 5,000 miembros activos, una tienda en línea con más de 100 productos y un equipo de 30 profesionales del fitness que comparten la misma pasión.</p>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-square">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80&fit=crop"
                alt="Lion's Gym"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gold rounded-xl p-4">
              <p className="font-display text-3xl text-black">2015</p>
              <p className="text-black/70 text-xs font-medium">Fundación</p>
            </div>
          </div>
        </div>

        {/*VALORES */}
        <div>
          <h2 className="font-display text-4xl text-white mb-8">NUESTROS VALORES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-lion-card border border-lion-border rounded-2xl"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-gold" />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* EQUIPO FALSO XDDD */}
        <div>
          <h2 className="font-display text-4xl text-white mb-8">EL EQUIPO</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map(({ name, role, img }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold mx-auto mb-4">
                  <img src={img} alt={name} className="w-full h-full object-cover" />
                </div>
                <p className="font-semibold text-white">{name}</p>
                <p className="text-white/40 text-sm">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center p-10 bg-lion-card border border-lion-border rounded-2xl space-y-4">
          <p className="font-display text-3xl text-white">¿LISTO PARA UNIRTE?</p>
          <p className="text-white/50">Sé parte de una comunidad que te impulsa a ser mejor cada día.</p>
          <Link to="/shop/membership" className="btn-gold inline-flex">Ver Membresías</Link>
        </div>
      </div>
    </SupportLayout>
  )
}
