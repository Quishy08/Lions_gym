import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ShoppingBag, Minus, Plus, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { fmt } from '../utils/format'

function VisaIcon() {
  return (
    <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#1A1F71"/>
      <text x="19" y="16" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontStyle="italic" fontFamily="serif">VISA</text>
    </svg>
  )
}

function MastercardIcon() {
  return (
    <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#252525"/>
      <circle cx="15" cy="12" r="7" fill="#EB001B"/>
      <circle cx="23" cy="12" r="7" fill="#F79E1B"/>
      <path d="M19 6.8a7 7 0 010 10.4A7 7 0 0119 6.8z" fill="#FF5F00"/>
    </svg>
  )
}

function AmexIcon() {
  return (
    <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#2E77BC"/>
      <text x="19" y="16" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.5">AMEX</text>
    </svg>
  )
}

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCartStore()
  const overlayRef = useRef<HTMLDivElement>(null)

  const handleCheckout = async () => {
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            name: i.product.name,
            description: i.product.description,
            price: i.product.price,
            image: i.product.image,
            quantity: i.quantity,
          })),
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(`Error al crear sesión de pago: ${data.error || 'Verifica tu configuración de Stripe.'}`)
      }
    } catch {
      alert('Error de servidor — asegúrate de que el backend esté corriendo (npm run server).')
    }
  }

  const itemCount = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-lion-surface border-l border-lion-border flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-lion-border">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-gold" />
                <h2 className="text-lg font-semibold text-white">Tu Carrito</h2>
                {itemCount > 0 && (
                  <span className="px-2 py-0.5 bg-gold/20 text-gold text-xs font-bold rounded-full">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-lion-muted"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3" data-lenis-prevent>
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 gap-4 text-white/30"
                  >
                    <ShoppingBag size={48} />
                    <p className="font-medium">Tu carrito está vacío</p>
                    <Link
                      to="/shop"
                      onClick={closeCart}
                      className="text-gold text-sm hover:underline"
                    >
                      Empieza a comprar →
                    </Link>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40, height: 0 }}
                      className="flex gap-4 p-4 bg-lion-card rounded-xl border border-lion-border group"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-lion-muted">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white leading-tight line-clamp-2">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-white/40 mt-0.5">
                            {fmt(item.product.price)} c/u
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 bg-lion-muted rounded-full px-2 py-1 border border-lion-border">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="text-white/50 hover:text-gold transition-colors w-5 h-5 flex items-center justify-center"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold text-white w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="text-white/50 hover:text-gold transition-colors w-5 h-5 flex items-center justify-center"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-gold font-bold text-sm">
                              {fmt(item.product.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-white/20 hover:text-red-400 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-lion-border px-6 pt-5 pb-6 space-y-4 bg-lion-surface">
                {/* Order summary */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/50">Subtotal ({itemCount} art.)</span>
                    <span className="text-white font-medium">{fmt(total())}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/50">Envío</span>
                    <span className="text-white/40 text-xs">Calculado al pagar</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-lion-border">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-2xl font-bold text-gold">{fmt(total())}</span>
                  </div>
                </div>

                {/* Checkout button */}
                <motion.button
                  onClick={handleCheckout}
                  whileTap={{ scale: 0.97 }}
                  className="w-full btn-gold py-4 text-base font-bold flex items-center justify-center gap-2"
                >
                  <Lock size={15} />
                  Pagar de Forma Segura
                </motion.button>

                {/* Security + card badges */}
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center gap-1.5 text-white/30 text-xs">
                    <Lock size={11} />
                    Pago 100% seguro con encriptación SSL
                  </div>
                  <div className="flex items-center gap-2">
                    <VisaIcon />
                    <MastercardIcon />
                    <AmexIcon />
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
