import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SupportLayout from '../../components/SupportLayout'

const faqs = [
  {
    section: 'Membresías',
    items: [
      {
        q: '¿Cómo funciona la membresía digital?',
        a: 'Al comprar tu membresía recibirás un código QR por correo electrónico. Ese código funciona como tu pase de acceso al gimnasio — simplemente muéstralo en la entrada cada vez que visites.',
      },
      {
        q: '¿Puedo cancelar mi membresía en cualquier momento?',
        a: 'Sí. Las membresías Básica y Premium se pueden cancelar en cualquier momento desde tu área de cliente en el sitio, sin necesidad de venir al gimnasio. La cancelación aplica al final del período facturado.',
      },
      {
        q: '¿Qué diferencia hay entre Básica, Premium y Elite?',
        a: 'Básica: acceso ilimitado sin clases. Premium: todo lo anterior + clases grupales, evaluación física mensual y 10% de descuento en tienda. Elite: todo lo anterior + entrenamiento personalizado, zona VIP, acceso exclusivo domingos, nutricionista y 15% de descuento con envío gratis.',
      },
      {
        q: '¿Puedo cambiar de plan?',
        a: 'Sí, puedes subir o bajar de plan en cualquier momento. El cambio aplica en tu siguiente ciclo de facturación. Escríbenos a contacto@lionsgym.mx para gestionar el cambio.',
      },
    ],
  },
  {
    section: 'Pedidos y Envíos',
    items: [
      {
        q: '¿Cuánto tarda mi pedido en llegar?',
        a: 'Los pedidos se procesan en 1–2 días hábiles. Una vez enviado, el tiempo de entrega estimado es de 3–5 días hábiles dentro de la República Mexicana. Miembros Elite tienen envío exprés gratuito.',
      },
      {
        q: '¿Puedo rastrear mi pedido?',
        a: 'Sí. Una vez que tu pedido sea enviado recibirás un correo con el número de guía y un enlace para rastrear tu paquete en tiempo real.',
      },
      {
        q: '¿Hacen envíos fuera de México?',
        a: 'Por el momento solo realizamos envíos dentro de la República Mexicana.',
      },
    ],
  },
  {
    section: 'Productos y Pagos',
    items: [
      {
        q: '¿Qué métodos de pago aceptan?',
        a: 'Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express) y pago en efectivo en OXXO. Todos los pagos se procesan de forma segura a través de Stripe.',
      },
      {
        q: '¿Los suplementos están certificados?',
        a: 'Sí. Todos nuestros suplementos son libres de sustancias prohibidas y cuentan con certificación de calidad. Nunca vendemos productos con ingredientes cuestionables o no declarados.',
      },
      {
        q: '¿Qué hago si mi producto llega dañado?',
        a: 'Contáctanos dentro de las 48 horas posteriores a la entrega enviando fotos del daño a contacto@lionsgym.mx y te enviamos un reemplazo sin costo adicional.',
      },
    ],
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-lion-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-lion-card transition-colors"
      >
        <span className="text-white font-medium pr-4">{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={18} className="text-gold flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-5 text-white/60 text-sm leading-relaxed border-t border-lion-border pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <SupportLayout
      badge="Ayuda"
      title="PREGUNTAS FRECUENTES"
      subtitle="Encontramos las respuestas que más necesitas. Si no encuentras lo que buscas, escríbenos."
    >
      <div className="max-w-3xl space-y-12">
        {faqs.map(({ section, items }) => (
          <div key={section}>
            <h2 className="font-display text-2xl text-gold mb-4">{section}</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <FAQItem key={item.q} {...item} />
              ))}
            </div>
          </div>
        ))}

        <div className="bg-lion-card border border-lion-border rounded-2xl p-8 text-center space-y-4">
          <p className="text-white font-semibold">¿No encontraste tu respuesta?</p>
          <p className="text-white/50 text-sm">Nuestro equipo responde en menos de 24 horas.</p>
          <a href="/contacto" className="btn-gold inline-flex">
            Contáctanos
          </a>
        </div>
      </div>
    </SupportLayout>
  )
}
