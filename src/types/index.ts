export type ProductCategory = 'supplements' | 'equipment' | 'membership'

export interface Product {
  id: string
  name: string
  shortName: string
  description: string
  longDescription: string
  price: number
  originalPrice?: number
  image: string
  hoverImage?: string
  category: ProductCategory
  badge?: string
  features: string[]
  inStock: boolean
  rating: number
  reviews: number
  popular?: boolean
  membershipType?: 'daily' | 'monthly' | 'annual'
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  closeCart: () => void
  total: () => number
  itemCount: () => number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  quote: string
  rating: number
}
