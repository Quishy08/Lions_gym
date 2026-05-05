import { Link } from 'react-router-dom'
import { Camera, MessageCircle, PlayCircle, Globe } from 'lucide-react'
import { motion } from 'framer-motion'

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

const socials = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: PlayCircle, href: '#', label: 'YouTube' },
  { icon: Globe, href: '#', label: 'Facebook' },
]

const footerLinks = {
  Tienda: [
    { label: 'Suplementos', href: '/shop/supplements' },
    { label: 'Equipamiento', href: '/shop/equipment' },
    { label: 'Membresías', href: '/shop/membership' },
    { label: 'Todos los Productos', href: '/shop' },
  ],
  Soporte: [
    { label: 'Preguntas Frecuentes', href: '/faq' },
    { label: 'Política de Envíos', href: '/envios' },
    { label: 'Devoluciones', href: '/devoluciones' },
    { label: 'Contáctanos', href: '/contacto' },
  ],
  Empresa: [
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Blog', href: '/blog' },
    { label: 'Trabaja con Nosotros', href: '/trabaja' },
    { label: 'Aviso de Privacidad', href: '/privacidad' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-lion-dark border-t border-lion-border">
      <div className="container-lg py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-5">
            <Link to="/">
              <img src="/Lions_Logo.png" alt="Lion's Gym" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Construido para quienes se niegan a ser promedio. Suplementos premium, equipamiento de élite
              y la membresía de gimnasio que mereces.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full bg-lion-card border border-lion-border flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-colors"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gold">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-lion-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Lion's Gym. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/30">Todos los precios en pesos mexicanos (MXN)</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/30">Pagos seguros con</span>
            <VisaIcon />
            <MastercardIcon />
            <AmexIcon />
          </div>
        </div>
      </div>
    </footer>
  )
}
