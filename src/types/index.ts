export interface ProductVariantRegion {
  region: 'Local' | 'JA' | 'XA' | 'HNA'
  label: string
  description: string
  price: number
  stock: number
}

export interface ProductReviewSummary {
  camera: number
  battery: number
  value: number
  build: number
}

export interface ProductColorOption {
  name: string
  hex: string
}

export interface ProductStorageOption {
  gb: number | string
  priceAdd: number
}

export interface ProductSpecs {
  display?: string
  chip?: string
  camera?: string
  battery?: string
  os?: string
  driver?: string
  anc?: string
  connectivity?: string
  features?: string
  sensors?: string
}

export interface Product {
  id: number
  brand: string
  name: string
  category: 'smartphones' | 'audio' | 'wearables' | 'tablets' | 'accessories'
  subCategory: string
  price: number
  originalPrice: number
  discount: number
  rating: number
  reviews: number
  inStock: boolean
  isNew: boolean
  isFeatured: boolean
  image: string
  images: string[]
  specs: ProductSpecs
  description: string
  regionVariants: ProductVariantRegion[]
  soldCount: number
  badge: 'New' | 'Hot' | 'Sale' | null
  emiMonths: number
  tradeInEligible: boolean
  youtubeUnboxingId: string
  reviewSummary: ProductReviewSummary
  colorOptions: ProductColorOption[]
  storageOptions: ProductStorageOption[]
}

export interface CartItem extends Product {
  qty: number
  selectedVariant: {
    storage?: string
    color?: string
    region?: string
  }
}

export interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, qty?: number, variant?: CartItem['selectedVariant']) => void
  removeFromCart: (productId: number, variant?: CartItem['selectedVariant']) => void
  updateQty: (productId: number, qty: number, variant?: CartItem['selectedVariant']) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

export interface WishlistContextType {
  wishlist: number[]
  toggleWishlist: (productId: number) => void
  isWishlisted: (productId: number) => boolean
  wishlistCount: number
}

export interface ToastType {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

export type CheckoutStep = 1 | 2 | 3

export interface ShippingInfo {
  fullName: string
  phone: string
  address: string
  addressLine2?: string
  city: string
  district: string
  note?: string
}

export type PaymentMethod = 'cod' | 'bank' | 'card' | 'lankaqr' | 'whatsapp' | 'instalment'
