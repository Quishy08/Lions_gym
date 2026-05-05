import type { Product, Testimonial } from "../types";

export const categoryNames: Record<string, string> = {
  supplements: "Suplementos",
  equipment: "Equipamiento",
  membership: "Membresía",
};

export const products: Product[] = [
  // ── Suplementos
  {
    id: "supp-1",
    name: "Lion's Whey Proteína",
    shortName: "Lion's Whey",
    description: "Proteína isolada de suero premium — 25g por scoop",
    longDescription:
      "Potencia tus ganancias con Lion's Whey, nuestra proteína isolada de suero ultra-pura. Con 25g de proteína por scoop y menos de 1g de azúcar, te da todo lo que necesitas y nada que no necesitas. Disponible en Chocolate Bestia y Vainilla Rugido.",
    price: 899,
    originalPrice: 1299,
    // prote
    image:
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80&fit=crop",
    category: "supplements",
    badge: "Más Vendido",
    features: [
      "25g proteína por scoop",
      "Menos de 1g de azúcar",
      "Isolada de absorción rápida",
      "Libre de sustancias prohibidas",
    ],
    inStock: true,
    rating: 4.9,
    reviews: 1247,
    popular: true,
  },
  {
    id: "supp-2",
    name: "Lion's Rage Pre-Entreno",
    shortName: "Lion's Rage",
    description: "Energía explosiva y enfoque total para cada sesión",
    longDescription:
      "Domina cada sesión de entrenamiento con Lion's Rage. Nuestra fórmula avanzada combina 300mg de cafeína, citrulina malato y beta-alanina para darte energía incomparable, pump máximo y resistencia sin igual.",
    price: 799,
    // pre
    image:
      "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=800&q=80&fit=crop",
    category: "supplements",
    badge: "Favorito del Público",
    features: [
      "300mg cafeína",
      "Fórmula de pump masivo",
      "Blend de enfoque potenciado",
      "Sin crash post-entreno",
    ],
    inStock: true,
    rating: 4.8,
    reviews: 892,
    popular: true,
  },
  {
    id: "supp-3",
    name: "Creatina Monohidrato",
    shortName: "Creatina",
    description: "Creatina micronizada pura — 500g",
    longDescription:
      "El suplemento más estudiado en el deporte. Nuestra creatina monohidrato micronizada de grado farmacéutico se mezcla al instante y absorbe rápido para maximizar tu fuerza, potencia y ganancias musculares.",
    price: 499,
    // creatina
    image:
      "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=800&q=80&fit=crop",
    category: "supplements",
    features: [
      "5g por porción",
      "Micronizada para mejor absorción",
      "Sin sabor — mezcla en cualquier bebida",
      "Pureza verificada",
    ],
    inStock: true,
    rating: 4.7,
    reviews: 634,
  },
  {
    id: "supp-4",
    name: "BCAA Complejo 2:1:1",
    shortName: "BCAA Complejo",
    description:
      "Aminoácidos de cadena ramificada para recuperación y resistencia",
    longDescription:
      "Entrena más duro y recupérate más rápido con nuestra mezcla BCAA 2:1:1. Los electrolitos añadidos te mantienen hidratado, mientras que la proporción óptima de aminoácidos preserva músculo y potencia el rendimiento.",
    price: 599,
    // capsulas electrolitos
    image:
      "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=800&q=80&fit=crop",
    category: "supplements",
    features: [
      "Proporción 2:1:1 (Leucina dominante)",
      "Con electrolitos",
      "30 porciones",
      "Sabor Mango Fuego",
    ],
    inStock: true,
    rating: 4.6,
    reviews: 421,
  },
  {
    id: "supp-5",
    name: "Lion's Cut Quemador",
    shortName: "Lion's Cut",
    description: "Fórmula termogénica para definir y esculpir",
    longDescription:
      "Esculpe tu físico con Lion's Cut. Nuestra fórmula termogénica premium eleva tu metabolismo, suprime el apetito y ayuda a preservar el músculo ganado mientras reduces grasa corporal.",
    price: 999,
    originalPrice: 1299,
    // quemador
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80&fit=crop",
    category: "supplements",
    badge: "Nueva Fórmula",
    features: [
      "Blend termogénico avanzado",
      "Control de apetito",
      "Energía sin nerviosismo",
      "60 cápsulas",
    ],
    inStock: true,
    rating: 4.5,
    reviews: 318,
  },
  {
    id: "supp-6",
    name: "Omega-3 Aceite de Pescado",
    shortName: "Omega-3",
    description: "Alta potencia EPA/DHA para articulaciones y corazón",
    longDescription:
      "Apoya tus articulaciones, corazón y recuperación con nuestro aceite de pescado omega-3 de triple potencia. Cada cápsula blanda entrega 1000mg de EPA y DHA de alta potencia de pescado silvestre.",
    price: 349,
    // omg3
    image:
      "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&q=80&fit=crop",
    category: "supplements",
    features: [
      "1000mg EPA/DHA por cápsula",
      "Fuente de pescado silvestre",
      "Recubrimiento entérico — sin sabor a pescado",
      "90 cápsulas blandas",
    ],
    inStock: true,
    rating: 4.7,
    reviews: 275,
  },

  // ── Equipamiento
  {
    id: "equip-1",
    name: "Correas de Levantamiento Pro",
    shortName: "Correas de Levantamiento",
    description: "Correas de algodón resistente para máximo agarre",
    longDescription:
      "No dejes que tu agarre sea el factor limitante. Nuestras Correas Pro están hechas de algodón tejido resistente con almohadilla de neopreno acolchada en la muñeca. Diseñadas para peso muerto, remo y cualquier jalón pesado.",
    price: 449,
    // straps
    image:
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&q=80&fit=crop",
    category: "equipment",
    badge: "Mejor Calificado",
    features: [
      "Algodón tejido resistente",
      "Muñequera de neopreno acolchada",
      "Talla universal",
      "Compatible con magnesia",
    ],
    inStock: true,
    rating: 4.8,
    reviews: 567,
    popular: true,
  },
  {
    id: "equip-2",
    name: "Rodilleras Elite",
    shortName: "Rodilleras",
    description: "Vendas de compresión de 2m nivel competencia",
    longDescription:
      "Diseñadas para powerlifters y atletas serios. Nuestras vendas de rodilla elásticas de 2 metros ofrecen compresión nivel competencia y soporte articular, permitiéndote sentadillar más pesado con más confianza.",
    price: 649,
    // rodilleras
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80&fit=crop",
    category: "equipment",
    features: [
      "2 metros de longitud",
      "Elástico nivel competencia",
      "Cierre de velcro",
      "Se venden en par",
    ],
    inStock: true,
    rating: 4.7,
    reviews: 389,
  },
  {
    id: "equip-3",
    name: "Cinturón de Pesas Lion's",
    shortName: "Cinturón de Pesas",
    description: "Cinturón de powerlifting en cuero genuino — 10cm de ancho",
    longDescription:
      "Construido con cuero de grano completo de primera calidad, el Cinturón Lion's ofrece máximo soporte lumbar y presión intraabdominal para sentadillas, peso muerto y press. Un cinturón que dura toda la vida.",
    price: 1599,
    originalPrice: 1999,
    // cinturon
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80&fit=crop",
    category: "equipment",
    badge: "Premium",
    features: [
      "Cuero de grano completo",
      "10cm ancho — legal IPF",
      "Hebilla palanca para ajuste rápido",
      "Tallas S a XXL",
    ],
    inStock: true,
    rating: 4.9,
    reviews: 712,
    popular: true,
  },
  {
    id: "equip-4",
    name: "Guantes de Entrenamiento Pro",
    shortName: "Guantes de Gym",
    description: "Guantes acolchados con soporte de muñeca",
    longDescription:
      "Protege tus manos y mejora tu agarre con nuestros Guantes Pro. Las palmas doble-cosidas absorben la presión, mientras que la muñequera integrada te da soporte articular adicional en movimientos de press.",
    price: 549,
    // gym gloves in use
    image:
      "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800&q=80&fit=crop",
    category: "equipment",
    features: [
      "Protección de palma acolchada",
      "Muñequera integrada",
      "Agarre antideslizante",
      "Transpirable",
    ],
    inStock: true,
    rating: 4.5,
    reviews: 298,
  },
  {
    id: "equip-5",
    name: "Set de Bandas de Resistencia",
    shortName: "Bandas de Resistencia",
    description: "Set de 5 bandas de látex resistente (4–27 kg)",
    longDescription:
      "Eleva tus calentamientos, trabajo accesorio y rehabilitación con nuestro set de 5 bandas. De 4 a 27 kg de resistencia, estas bandas de látex duradero están hechas para uso diario en el gym o en casa.",
    price: 699,
    // resistance bands colorful
    image:
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=800&q=80&fit=crop",
    category: "equipment",
    features: [
      "5 niveles de resistencia (4–27 kg)",
      "Látex natural — anti-ruptura",
      "Bolsa de transporte incluida",
      "Para gym y hogar",
    ],
    inStock: true,
    rating: 4.6,
    reviews: 445,
  },
  {
    id: "equip-6",
    name: "Muñequeras de Soporte",
    shortName: "Muñequeras",
    description: "Muñequeras rígidas de 50cm para movimientos de press",
    longDescription:
      "Dale a tus muñecas el soporte que merecen en press de banca, press de hombro y movimientos de empuje. Nuestras muñequeras rígidas de 50cm ofrecen soporte firme y confiable con lazo de pulgar de fácil ajuste.",
    price: 349,
    // wrist / fitness gear
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&fit=crop",
    category: "equipment",
    features: [
      "50cm de longitud",
      "Tejido de soporte rígido",
      "Lazo de pulgar para ajuste fácil",
      "Se venden en par",
    ],
    inStock: true,
    rating: 4.7,
    reviews: 334,
  },

  // ── Membresías ────────────────────────────────────────────────────────
  {
    id: "mem-1",
    name: "Visita de Día",
    shortName: "Visita",
    description: "Acceso completo al gimnasio por un día",
    longDescription:
      "Prueba Lion's Gym sin compromiso. Acceso completo a todo el equipamiento, vestidores y regaderas por un día completo. Perfecto para visitantes y quienes quieran conocer el gym antes de inscribirse.",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80&fit=crop",
    category: "membership",
    membershipType: "daily",
    features: [
      "Acceso completo al equipamiento",
      "Vestidores y regaderas",
      "Sin compromiso",
      "Válido por 24 horas",
    ],
    inStock: true,
    rating: 4.5,
    reviews: 88,
  },
  {
    id: "mem-2",
    name: "Membresía Básica",
    shortName: "Básica",
    description: "Acceso ilimitado mensual — cancela cuando quieras",
    longDescription:
      "Comienza tu camino en Lion's Gym con nuestra membresía mensual básica. Acceso completo al equipamiento con la libertad de cancelar cuando quieras.",
    price: 360,
    image:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80&fit=crop",
    category: "membership",
    membershipType: "monthly",
    features: [
      "Acceso ilimitado al gimnasio",
      "Sin clases grupales incluidas",
      "Casillero incluido",
      "Cancela cuando quieras",
    ],
    inStock: true,
    rating: 4.6,
    reviews: 234,
  },
  {
    id: "mem-3",
    name: "Membresía Premium",
    shortName: "Premium",
    description:
      "Nuestro plan más popular — incluye clases y evaluación física",
    longDescription:
      "La experiencia completa de Lion's Gym. La membresía Premium incluye todo lo de Básica más clases grupales, evaluación física mensual, 10% de descuento permanente en tienda y 2 visitas para invitados al mes.",
    price: 550,
    originalPrice: 750,
    image:
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80&fit=crop",
    category: "membership",
    membershipType: "monthly",
    badge: "Más Popular",
    features: [
      "Todo lo de Básica",
      "Clases grupales incluidas",
      "Evaluación física mensual",
      "10% descuento permanente en tienda",
      "2 visitas para invitados/mes",
    ],
    inStock: true,
    rating: 4.9,
    reviews: 567,
    popular: true,
  },
  {
    id: "mem-4",
    name: "Membresía Elite",
    shortName: "Elite",
    description:
      "La experiencia definitiva — entrenamiento personalizado y zona VIP",
    longDescription:
      "El paquete más completo de Lion's Gym. Membresía Elite incluye entrenamiento personalizado, zona VIP, acceso exclusivo domingos, nutricionista de cabecera, 15% de descuento permanente en tienda y envío gratis en todos los pedidos.",
    price: 800,
    originalPrice: 1200,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80&fit=crop",
    category: "membership",
    membershipType: "monthly",
    badge: "Mejor Valor",
    features: [
      "Todo lo de Premium",
      "Entrenamiento personalizado",
      "Zona VIP exclusiva",
      "Acceso exclusivo domingos",
      "Nutricionista de cabecera",
      "15% descuento en tienda",
      "Envío gratis en todos los pedidos",
    ],
    inStock: true,
    rating: 5.0,
    reviews: 189,
    popular: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Carlos Ramírez",
    role: "Powerlifter Competitivo",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fit=crop&facepad=2",
    quote:
      "Lion's Gym transformó mi entrenamiento por completo. El equipamiento, el ambiente — no hay nada igual en la ciudad. Aquí rompí mi primer récord de 300kg en sentadilla.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Sofía Mendoza",
    role: "Entrenadora Certificada",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&fit=crop&facepad=2",
    quote:
      "Como entrenadora he estado en muchos gimnasios. Lion's Gym es otro nivel — desde los suplementos hasta el equipamiento, todo es de élite. Mis clientes lo exigen.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Miguel Torres",
    role: "Fisicoculturista Amateur",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80&fit=crop&facepad=2",
    quote:
      "La proteína Lion's Whey y el pre-entreno son genuinamente lo mejor que he probado. Y la membresía Premium se paga sola con las evaluaciones físicas. 10/10.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Alicia Fuentes",
    role: "Atleta CrossFit",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80&fit=crop&facepad=2",
    quote:
      "Las bandas de resistencia y las correas de levantamiento que compré aquí son increíbles. Las he usado en cada entrenamiento por meses y siguen perfectas. Vale cada peso.",
    rating: 5,
  },
];

export const stats = [
  { label: "Miembros Activos", value: 5000, suffix: "+" },
  { label: "Años de Experiencia", value: 10, suffix: "+" },
  { label: "Campeones Formados", value: 50, suffix: "+" },
  { label: "Productos Disponibles", value: 100, suffix: "+" },
];

export const featuredIds = ["supp-1", "equip-3", "mem-3"];
