const items = [
  "LION'S GYM",
  'DOMINA',
  'ELEVA',
  'CONQUISTA',
  'DESATA LA BESTIA',
  'MENTE DE HIERRO',
  'ENTRENA MÁS FUERTE',
  'SIN LÍMITES',
]

const repeated = [...items, ...items]

export default function MarqueeSection() {
  return (
    <div className="bg-gold py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-display text-3xl text-black tracking-widest mx-8 flex-shrink-0"
          >
            {item}
            <span className="ml-8 opacity-40">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
