export const fmt = (price: number): string =>
  `$${Math.round(price).toLocaleString('es-MX')}`
