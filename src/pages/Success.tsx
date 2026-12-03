import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import confetti from 'canvas-confetti'

export default function Success() {
  const { clearCart } = useCartStore()
  const [params] = useSearchParams()

  useEffect(() => {
    clearCart()
    // Register the paid order in ERPNext (invoice, stock, payment) — idempotent on the server
    const sessionId = params.get('session_id')
    if (sessionId) {
      fetch(`/api/confirm-order/${encodeURIComponent(sessionId)}`, { method: 'POST' }).catch(() => {})
    }
    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        origin: { y: 0.6 },
        ...opts,
        particleCount: Math.floor(200 * particleRatio),
        colors: ['#C9A84C', '#F0C040', '#ffffff', '#9A7A30'],
      })
    }
    fire(0.25, { spread: 26, startVelocity: 55 })
    fire(0.2, { spread: 60 })
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 120, startVelocity: 45 })
  }, [])

  return (
    <div className="min-h-screen bg-lion-black flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-lg w-full text-center space-y-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex justify-center"
        >
          <div className="w-24 h-24 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center">
            <CheckCircle2 size={48} className="text-gold" />
          </div>
        </motion.div>

        <div className="space-y-3">
          <h1 className="font-display text-5xl lg:text-6xl text-white">
            ¡PEDIDO <span className="gold-text">CONFIRMADO!</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            ¡Ya eres parte del orgullo! Tu pedido está confirmado y recibirás un correo de confirmación en breve.
          </p>
          <p className="text-white/40 text-sm">
            Es hora de dominar cada repetición.
          </p>
        </div>

        <div className="bg-lion-card border border-lion-border rounded-2xl p-6 space-y-3 text-left">
          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest">
            ¿Qué Sigue?
          </h3>
          {[
            { step: '1', text: 'Revisa tu correo para la confirmación del pedido' },
            { step: '2', text: 'Enviamos tu pedido en 1–2 días hábiles' },
            { step: '3', text: 'Rastrea tu entrega en tiempo real desde el enlace en tu correo' },
          ].map(({ step, text }) => (
            <div key={step} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-gold text-black text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {step}
              </span>
              <p className="text-white/70 text-sm">{text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/shop" className="flex-1 btn-gold py-4 flex items-center justify-center gap-2">
            Seguir Comprando
            <ArrowRight size={16} />
          </Link>
          <Link to="/" className="flex-1 btn-outline py-4 text-center">
            Volver al Inicio
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
