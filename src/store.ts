import { ref, computed, watch } from 'vue'
import type { Product, Category, ThemeConfig, Template, TabType, DiscoverTab } from './types'
import { getProductStatus, getDaysRemaining } from './types'

const STORAGE_KEY = 'warranty_app'

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

function saveToStorage(data: any) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

const defaultCategories: Category[] = [
  { id: 'cat-1', name: '手机/平板', icon: '📱', isPreset: true, sortOrder: 1 },
  { id: 'cat-2', name: '电脑/笔记本', icon: '💻', isPreset: true, sortOrder: 2 },
  { id: 'cat-3', name: '家电', icon: '🏠', isPreset: true, sortOrder: 3 },
  { id: 'cat-4', name: '数码配件', icon: '🎧', isPreset: true, sortOrder: 4 },
  { id: 'cat-5', name: '软件会员', icon: '💿', isPreset: true, sortOrder: 5 },
  { id: 'cat-6', name: '订阅服务', icon: '📺', isPreset: true, sortOrder: 6 },
  { id: 'cat-7', name: '健身/健康', icon: '💪', isPreset: true, sortOrder: 7 },
  { id: 'cat-8', name: '保险', icon: '🛡️', isPreset: true, sortOrder: 8 },
  { id: 'cat-9', name: '车辆', icon: '🚗', isPreset: true, sortOrder: 9 },
  { id: 'cat-10', name: '其他', icon: '📦', isPreset: true, sortOrder: 10 },
]

const defaultTemplates: Template[] = [
  {
    id: 'tpl-1', name: '家庭电器模板', category: '家电', description: '包含冰箱、洗衣机、空调等常见家电',
    products: [
      { name: '冰箱', categoryId: 'cat-3', warrantyType: 'official' },
      { name: '洗衣机', categoryId: 'cat-3', warrantyType: 'official' },
      { name: '空调', categoryId: 'cat-3', warrantyType: 'official' },
      { name: '电视', categoryId: 'cat-3', warrantyType: 'official' },
      { name: '热水器', categoryId: 'cat-3', warrantyType: 'official' },
      { name: '微波炉', categoryId: 'cat-3', warrantyType: 'official' },
    ],
    isOfficial: true, uses: 1230, likes: 890, rating: 4.8
  },
  {
    id: 'tpl-2', name: '数码产品模板', category: '数码', description: '包含手机、电脑、平板等数码产品',
    products: [
      { name: '手机', categoryId: 'cat-1', warrantyType: 'official' },
      { name: '笔记本电脑', categoryId: 'cat-2', warrantyType: 'official' },
      { name: '平板电脑', categoryId: 'cat-1', warrantyType: 'official' },
      { name: '耳机', categoryId: 'cat-4', warrantyType: 'official' },
      { name: '智能手表', categoryId: 'cat-4', warrantyType: 'official' },
    ],
    isOfficial: true, uses: 890, likes: 650, rating: 4.7
  },
  {
    id: 'tpl-3', name: '软件会员模板', category: '软件', description: '包含常用软件和订阅服务',
    products: [
      { name: 'Office 365', categoryId: 'cat-5', warrantyType: 'annual' },
      { name: 'Adobe CC', categoryId: 'cat-5', warrantyType: 'annual' },
      { name: 'iCloud+', categoryId: 'cat-6', warrantyType: 'monthly' },
      { name: 'Netflix', categoryId: 'cat-6', warrantyType: 'monthly' },
      { name: 'Spotify', categoryId: 'cat-6', warrantyType: 'monthly' },
    ],
    isOfficial: true, uses: 650, likes: 430, rating: 4.6
  },
  {
    id: 'tpl-4', name: '车辆保养模板', category: '车辆', description: '包含车险、年检、保养等',
    products: [
      { name: '车险', categoryId: 'cat-8', warrantyType: 'annual' },
      { name: '年检', categoryId: 'cat-9', warrantyType: 'other' },
      { name: '保养', categoryId: 'cat-9', warrantyType: 'other' },
      { name: '轮胎', categoryId: 'cat-9', warrantyType: 'official' },
    ],
    isOfficial: true, uses: 430, likes: 320, rating: 4.5
  },
]

const saved = loadFromStorage()

export const products = ref<Product[]>(saved?.products || [])
export const categories = ref<Category[]>(saved?.categories || defaultCategories)
export const currentTab = ref<TabType>('home')
export const discoverTab = ref<DiscoverTab>('templates')
export const searchQuery = ref('')
export const showAddForm = ref(false)
export const editingProduct = ref<Product | null>(null)
export const showCalendarDetail = ref<string | null>(null)
export const selectedDate = ref<string | null>(null)
export const reminderDays = ref(saved?.reminderDays || 30)
export const pushEnabled = ref(saved?.pushEnabled ?? true)
export const dndStart = ref(saved?.dndStart || '22:00')
export const dndEnd = ref(saved?.dndEnd || '08:00')
export const currentTheme = ref<string>(saved?.currentTheme || 'default')
export const customTheme = ref<ThemeConfig>(saved?.customTheme || {
  primaryColor: '#4A90D9', bgColor: '#F5F5F5', accentColor: '#FF6B6B',
  fontFamily: 'system', fontSize: 'normal', borderRadius: '8px', shadowLevel: 'light', iconStyle: 'linear'
})
export const templates = ref<Template[]>(defaultTemplates)
export const toasts = ref<{ id: number; message: string; type: 'success' | 'error' | 'info' }[]>([])

let toastId = 0

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
  const id = ++toastId
  toasts.value.push({ id, message, type })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 2000)
}

export function saveData() {
  saveToStorage({
    products: products.value,
    categories: categories.value,
    reminderDays: reminderDays.value,
    pushEnabled: pushEnabled.value,
    dndStart: dndStart.value,
    dndEnd: dndEnd.value,
    currentTheme: currentTheme.value,
    customTheme: customTheme.value,
  })
}

watch([products, categories, reminderDays, pushEnabled, dndStart, dndEnd, currentTheme, customTheme], saveData, { deep: true })

export function addProduct(product: Omit<Product, 'id' | 'status' | 'createdAt' | 'updatedAt'>) {
  const now = new Date().toISOString()
  products.value.unshift({
    ...product,
    id: 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
    status: 'active',
    createdAt: now,
    updatedAt: now,
  })
  showToast('添加成功')
}

export function updateProduct(id: string, data: Partial<Product>) {
  const idx = products.value.findIndex(p => p.id === id)
  if (idx >= 0) {
    products.value[idx] = { ...products.value[idx], ...data, updatedAt: new Date().toISOString() }
    showToast('保存成功')
  }
}

export function deleteProduct(id: string) {
  products.value = products.value.filter(p => p.id !== id)
  showToast('已删除')
}

export function addCategory(name: string, icon: string) {
  categories.value.push({
    id: 'cat-' + Date.now(),
    name, icon, isPreset: false,
    sortOrder: categories.value.length + 1,
  })
}

export function deleteCategory(id: string) {
  categories.value = categories.value.filter(c => c.id !== id || c.isPreset)
}

export function getCategoryById(id: string) {
  return categories.value.find(c => c.id === id)
}

export const activeProducts = computed(() => products.value.filter(p => p.status === 'active'))

export const expiredProducts = computed(() =>
  activeProducts.value.filter(p => getProductStatus(p.expiryDate) === 'expired')
)

export const todayProducts = computed(() =>
  activeProducts.value.filter(p => getProductStatus(p.expiryDate) === 'today')
)

export const upcomingProducts = computed(() =>
  activeProducts.value.filter(p => {
    const s = getProductStatus(p.expiryDate)
    return s === 'soon' || s === 'upcoming'
  }).sort((a, b) => getDaysRemaining(a.expiryDate) - getDaysRemaining(b.expiryDate))
)

export const totalAssets = computed(() =>
  activeProducts.value.reduce((sum, p) => sum + (p.price || 0), 0)
)

export const searchResults = computed(() => {
  if (!searchQuery.value) return []
  const q = searchQuery.value.toLowerCase()
  return activeProducts.value.filter(p =>
    p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
  )
})

export const recentSearches = ref<string[]>(saved?.recentSearches || [])

export function addRecentSearch(query: string) {
  if (!query) return
  recentSearches.value = [query, ...recentSearches.value.filter(s => s !== query)].slice(0, 10)
  saveData()
}

export function clearRecentSearches() {
  recentSearches.value = []
  saveData()
}

export function getProductsByDate(date: string) {
  return activeProducts.value.filter(p => {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    const purchase = new Date(p.purchaseDate)
    purchase.setHours(0, 0, 0, 0)
    const expiry = new Date(p.expiryDate)
    expiry.setHours(0, 0, 0, 0)
    return purchase.getTime() === d.getTime() || expiry.getTime() === d.getTime()
  })
}

export function getExpiringOnDate(date: string) {
  return activeProducts.value.filter(p => {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    const expiry = new Date(p.expiryDate)
    expiry.setHours(0, 0, 0, 0)
    return expiry.getTime() === d.getTime()
  })
}

export function hasExpiringOnDate(date: string) {
  return getExpiringOnDate(date).length > 0
}

export function applyTemplate(template: Template) {
  const now = new Date()
  template.products.forEach(tp => {
    const expiryDate = new Date(now)
    expiryDate.setFullYear(expiryDate.getFullYear() + 1)
    addProduct({
      name: tp.name,
      categoryId: tp.categoryId,
      brand: '',
      purchaseDate: now.toISOString().split('T')[0],
      expiryDate: expiryDate.toISOString().split('T')[0],
      price: 0,
      channel: '',
      warrantyType: tp.warrantyType,
      note: '',
      attachments: [],
    })
  })
  showToast(`已添加 ${template.products.length} 个产品`)
}

export const searchHistory = ref<string[]>(saved?.searchHistory || [])
