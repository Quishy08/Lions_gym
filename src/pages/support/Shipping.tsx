import { motion } from 'framer-motion'
import { Truck, Clock, MapPin, Gift } from 'lucide-react'
import SupportLayout, { SupportSection } from '../../components/SupportLayout'

const zones = [
  { zone: 'CDMX y Área Metropolitana', time: '1–2 días hábiles', cost: '$79 MXN' },
  { zone: 'Guadalajara y Monterrey', time: '2–3 días hábiles', cost: '$99 MXN' },
  { zone: 'Resto de la República', time: '3–5 días hábiles', cost: '$120 MXN' },
  { zone: 'Zonas remotas', time: '5–7 días hábiles', cost: '$150 MXN' },
]

const highlights = [
  { icon: Truck, label: 'Envío Gratis', desc: 'En pedidos mayores a $1,500 MXN' },
  { icon: Gift, label: 'Elite: Siempre Gratis', desc: 'Miembros Elite tienen envío gratuito en todos sus pedidos' },
  { icon: Clock, label: 'Procesamos en 24h', desc: 'Los pedidos confirmados antes de las 2pm se procesan el mismo día hábil' },
  { icon: MapPin, label: 'Solo México', desc: 'Actualmente solo enviamos dentro de la República Mexicana' },
]

export default function Shipping() {
  return (
    <SupportLayout
      badge="Soporte"
      title="POLÍTICA DE ENVÍOS"
      subtitle="Enviamos a toda la República Mexicana. Aquí están todos los detalles sobre tiempos y costos."
    >
      <div className="max-w-3xl space-y-10">
        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map(({ icon: Icon, label, desc }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 p-5 bg-lion-card border border-lion-border rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-gold" />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{label}</p>
                <p className="text-white/50 text-xs mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Zones table */}
        <div>
          <h2 className="font-display text-2xl text-white mb-4">TIEMPOS Y COSTOS POR ZONA</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-lion-border">
                  <th className="text-left py-3 px-4 text-gold font-semibold uppercase tracking-wider text-xs">Zona</th>
                  <th className="text-left py-3 px-4 text-gold font-semibold uppercase tracking-wider text-xs">Tiempo estimado</th>
                  <th className="text-left py-3 px-4 text-gold font-semibold uppercase tracking-wider text-xs">Costo</th>
                </tr>
              </thead>
              <tbody>
                {zones.map((z, i) => (
                  <tr key={z.zone} className={`border-b border-lion-border/50 ${i % 2 === 0 ? 'bg-lion-card/30' : ''}`}>
                    <td className="py-3 px-4 text-white">{z.zone}</td>
                    <td className="py-3 px-4 text-white/60">{z.time}</td>
                    <td className="py-3 px-4 text-gold font-medium">{z.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-white/40 text-xs mt-3">
            * Envío gratis en pedidos mayores a $1,500 MXN. Miembros Elite siempre con envío gratis.
          </p>
        </div>

        <SupportSection title="PROCESO DE ENVÍO">
          <p>Una vez confirmado tu pago, procesamos tu pedido en 1–2 días hábiles. Recibirás un correo de confirmación con el número de guía para rastrear tu paquete en tiempo real.</p>
          <p>Trabajamos con Estafeta, FedEx y DHL según la zona de entrega, garantizando el mejor servicio disponible en tu área.</p>
          <p>Los envíos se realizan de lunes a viernes en días hábiles. Los pedidos realizados viernes después de las 2pm o en fin de semana se procesan el siguiente lunes hábil.</p>
        </SupportSection>

        <SupportSection title="DIRECCIÓN DE ENTREGA">
          <p>Es responsabilidad del cliente asegurarse de que la dirección de entrega sea correcta al momento de realizar el pedido. Lion's Gym no se hace responsable por envíos no entregados debido a información incorrecta.</p>
          <p>Si necesitas modificar tu dirección después de realizar el pedido, contáctanos dentro de las primeras 2 horas a contacto@lionsgym.mx.</p>
        </SupportSection>
      </div>
    </SupportLayout>
  )
}
