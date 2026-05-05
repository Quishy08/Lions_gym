import { motion } from 'framer-motion'
import { RotateCcw, AlertCircle, CheckCircle2, XCircle } from 'lucide-react'
import SupportLayout, { SupportSection } from '../../components/SupportLayout'

const steps = [
  { n: '1', text: 'Envía un correo a contacto@lionsgym.mx con tu número de pedido y el motivo de la devolución' },
  { n: '2', text: 'Nuestro equipo te responderá dentro de 24–48 horas con instrucciones y etiqueta de envío' },
  { n: '3', text: 'Empaqueta el producto en su embalaje original y envíalo usando la guía prepagada que te proporcionamos' },
  { n: '4', text: 'Una vez recibido e inspeccionado, procesamos tu reembolso en 3–5 días hábiles' },
]

const eligible = [
  'Producto en empaque original, sin abrir ni usar',
  'Productos recibidos en mal estado o con defecto de fábrica',
  'Artículo diferente al que pediste',
  'Solicitud dentro de los 30 días de recibido el pedido',
]

const notEligible = [
  'Suplementos abiertos (por cuestiones de higiene y seguridad alimentaria)',
  'Ropa o accesorios sin etiqueta o usados',
  'Membresías ya utilizadas',
  'Productos dañados por mal uso del cliente',
]

export default function Returns() {
  return (
    <SupportLayout
      badge="Soporte"
      title="DEVOLUCIONES"
      subtitle="Tu satisfacción es nuestra prioridad. Tienes 30 días para gestionar cualquier devolución."
    >
      <div className="max-w-3xl space-y-10">
        {/* Process */}
        <div>
          <h2 className="font-display text-2xl text-white mb-6">CÓMO INICIAR UNA DEVOLUCIÓN</h2>
          <div className="space-y-4">
            {steps.map(({ n, text }) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-4 bg-lion-card border border-lion-border rounded-xl"
              >
                <span className="w-8 h-8 rounded-full bg-gold text-black font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {n}
                </span>
                <p className="text-white/70 text-sm leading-relaxed pt-1">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Eligible / Not eligible */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-400" />
              Aplica para devolución
            </h3>
            <ul className="space-y-2">
              {eligible.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-white/60">
                  <CheckCircle2 size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <XCircle size={16} className="text-red-400" />
              No aplica para devolución
            </h3>
            <ul className="space-y-2">
              {notEligible.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-white/60">
                  <XCircle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <SupportSection title="POLÍTICA DE REEMBOLSO">
          <p>Los reembolsos aprobados se acreditan al método de pago original (tarjeta o crédito en cuenta). El procesamiento puede tardar hasta 5 días hábiles dependiendo de tu banco.</p>
          <p>Para pagos realizados con OXXO, el reembolso se procesa como crédito a tu cuenta de Lion's Gym para uso en compras futuras.</p>
        </SupportSection>

        <div className="flex items-start gap-4 p-5 bg-gold/10 border border-gold/30 rounded-xl">
          <AlertCircle size={20} className="text-gold flex-shrink-0 mt-0.5" />
          <p className="text-white/70 text-sm">
            Para productos dañados en tránsito, toma fotos del daño antes de abrir el paquete y envíalas junto con tu solicitud. Esto acelera el proceso de reemplazo o reembolso.
          </p>
        </div>
      </div>
    </SupportLayout>
  )
}
