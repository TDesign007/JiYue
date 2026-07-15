export interface Product {
  id: string
  name: string
  categoryId: string
  brand: string
  purchaseDate: string
  expiryDate: string
  price: number
  channel: string
  warrantyType: string
  note: string
  attachments: Attachment[]
  status: 'active' | 'archived'
  createdAt: string
  updatedAt: string
}

export interface Attachment {
  id: string
  productId: string
  fileUrl: string
  fileType: 'image' | 'document'
  createdAt: string
}

export interface Category {
  id: string
  name: string
  icon: string
  isPreset: boolean
  sortOrder: number
}

export interface ThemeConfig {
  primaryColor: string
  bgColor: string
  accentColor: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadowLevel: string
  iconStyle: string
}

export interface Template {
  id: string
  name: string
  category: string
  description: string
  products: { name: string; categoryId: string; warrantyType: string }[]
  isOfficial: boolean
  uses: number
  likes: number
  rating: number
}

export type TabType = 'home' | 'dashboard' | 'discover' | 'settings'
export type DiscoverTab = 'templates' | 'themes' | 'community'
export type ProductStatus = 'normal' | 'upcoming' | 'soon' | 'today' | 'expired'

export function getProductStatus(expiryDate: string): ProductStatus {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const expiry = new Date(expiryDate)
  expiry.setHours(0, 0, 0, 0)
  const diff = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  if (diff < 0) return 'expired'
  if (diff === 0) return 'today'
  if (diff <= 7) return 'soon'
  if (diff <= 30) return 'upcoming'
  return 'normal'
}

export function getDaysRemaining(expiryDate: string): number {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const expiry = new Date(expiryDate)
  expiry.setHours(0, 0, 0, 0)
  return Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}
