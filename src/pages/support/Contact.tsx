import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react'
import SupportLayout from '../../components/SupportLayout'

const info = [
  { icon: Mail, label: 'Email', value: 'contacto@lionsgym.mx' },
  { icon: Phone, label: 'Teléfono', value: '+52 55 1234 5678' },
  { icon: MapPin, label: 'Dirección', value: 'Av. Insurgentes Sur 1234, CDMX' },
  { icon: Clock, label: 'Horario de Atención', value: 'Lun–Vie 8am–8pm · Sáb 9am–5pm' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Visual-only demo form — wire up to an email service in production
    setSent(true)
  }

  return (
    <SupportLayout
      badge="Soporte"
      title="CONTÁCTANOS"
      subtitle="Respondemos en menos de 24 horas en días hábiles. Escríbenos y con gusto te ayudamos."
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl">
        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          {info.map(({ icon: Icon, label, value }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                <Icon size={16} className="text-gold" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-widest">{label}</p>
                <p className="text-white font-medium mt-0.5">{value}</p>
              </div>
            </motion.div>
          ))}

          <div className="pt-4 border-t border-lion-border">
            <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Síguenos</p>
            <div className="flex gap-3">
              {['Instagram', 'TikTok', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="px-3 py-1.5 bg-lion-card border border-lion-border rounded-full text-xs text-white/60 hover:text-gold hover:border-gold transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-80 text-center gap-4 bg-lion-card border border-lion-border rounded-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center">
                <Check size={28} className="text-green-400" />
              </div>
              <h3 className="text-white font-bold text-xl">¡Mensaje Enviado!</h3>
              <p className="text-white/50 text-sm max-w-xs">
                Gracias por contactarnos. Te responderemos en las próximas 24 horas.
              </p>
              <button onClick={() => setSent(false)} className="text-gold text-sm hover:underline">
                Enviar otro mensaje
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">Nombre</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Tu nombre completo"
                    className="w-full bg-lion-card border border-lion-border text-white text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-gold/60 placeholder-white/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">Correo</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@correo.com"
                    className="w-full bg-lion-card border border-lion-border text-white text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-gold/60 placeholder-white/20 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">Asunto</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="¿En qué te podemos ayudar?"
                  className="w-full bg-lion-card border border-lion-border text-white text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-gold/60 placeholder-white/20 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">Mensaje</label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Cuéntanos más sobre tu consulta..."
                  className="w-full bg-lion-card border border-lion-border text-white text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-gold/60 placeholder-white/20 transition-colors resize-none"
                />
              </div>
              <button type="submit" className="btn-gold w-full py-4 flex items-center justify-center gap-2">
                <Send size={16} />
                Enviar Mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </SupportLayout>
  )
}
