import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock } from 'lucide-react'
import SupportLayout, { SupportSection } from '../components/SupportLayout'

const openings = [
  {
    title: 'Entrenador Personal Certificado',
    dept: 'Operaciones',
    type: 'Tiempo completo',
    location: 'CDMX',
    desc: 'Buscamos entrenador con certificación vigente (NSCA, ACSM o equivalente), mínimo 2 años de experiencia y pasión por ayudar a otros a alcanzar sus metas.',
  },
  {
    title: 'Nutriólogo/a Deportivo',
    dept: 'Salud',
    type: 'Tiempo completo',
    location: 'CDMX',
    desc: 'Licenciatura en Nutrición con especialidad o experiencia en deporte. Responsable de consultas individuales y programación nutricional para miembros Elite.',
  },
  {
    title: 'Community Manager',
    dept: 'Marketing',
    type: 'Tiempo completo',
    location: 'Remoto',
    desc: 'Experto en redes sociales (Instagram, TikTok, YouTube) con pasión por el fitness. Responsable de crear contenido de valor y hacer crecer la comunidad digital de Lion\'s Gym.',
  },
  {
    title: 'Encargado de Tienda / Ecommerce',
    dept: 'Ventas',
    type: 'Tiempo completo',
    location: 'CDMX',
    desc: 'Gestión de inventario, atención a clientes de la tienda online y coordinación de envíos. Experiencia en plataformas de e-commerce y excelente servicio al cliente.',
  },
]

export default function Careers() {
  return (
    <SupportLayout
      badge="Empresa"
      title="TRABAJA CON NOSOTROS"
      subtitle="Si el fitness es tu pasión y quieres hacer carrera en la industria, Lion's Gym es tu lugar."
    >
      <div className="max-w-3xl space-y-10">
        <SupportSection title="¿POR QUÉ LION'S GYM?">
          <p>En Lion's Gym creemos que el mejor lugar de trabajo es aquel donde tu pasión y tu carrera se alinean. Nuestro equipo está formado por atletas, entrenadores y profesionales del deporte que viven lo que enseñan.</p>
          <p>Ofrecemos membresía gratuita, descuento del 30% en todos los productos de la tienda, bonos por desempeño y un ambiente donde el crecimiento personal y profesional van de la mano.</p>
        </SupportSection>

        <div>
          <h2 className="font-display text-2xl text-white mb-6">POSICIONES ABIERTAS</h2>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-lion-card border border-lion-border rounded-2xl hover:border-gold/40 transition-all duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-bold text-white text-lg">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-white/40">
                        <Briefcase size={12} /> {job.dept}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-white/40">
                        <Clock size={12} /> {job.type}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-white/40">
                        <MapPin size={12} /> {job.location}
                      </span>
                    </div>
                  </div>
                  <a
                    href="/contacto"
                    className="btn-outline text-xs py-2 px-4 flex-shrink-0"
                  >
                    Aplicar
                  </a>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{job.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="p-8 bg-gold/10 border border-gold/30 rounded-2xl text-center space-y-3">
          <p className="font-display text-2xl text-white">¿No ves tu puesto ideal?</p>
          <p className="text-white/50 text-sm">Mándanos tu CV a <span className="text-gold">rrhh@lionsgym.mx</span> con el puesto que te gustaría desempeñar. Siempre estamos buscando talento excepcional.</p>
        </div>
      </div>
    </SupportLayout>
  )
}
