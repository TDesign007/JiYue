import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  products,
  categories,
  addProduct,
  updateProduct,
  deleteProduct,
  addCategory,
  deleteCategory,
  getCategoryById,
  activeProducts,
  expiredProducts,
  showToast,
  toasts,
  applyTemplate,
  searchResults,
  searchQuery,
  recentSearches,
  addRecentSearch,
  clearRecentSearches,
  totalAssets,
} from '../store'
import type { Template } from '../types'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    clear: vi.fn(() => { store = {} }),
    removeItem: vi.fn((key: string) => { delete store[key] }),
  }
})()

vi.stubGlobal('localStorage', localStorageMock)

describe('store', () => {
  beforeEach(() => {
    products.value = []
    searchQuery.value = ''
    recentSearches.value = []
    toasts.value = []
    localStorageMock.clear()
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-06'))
  })

  describe('addProduct', () => {
    it('adds a product with generated id and timestamps', () => {
      addProduct({
        name: 'Test Product',
        categoryId: 'cat-1',
        brand: 'TestBrand',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 999,
        channel: '京东',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      expect(products.value).toHaveLength(1)
      expect(products.value[0].name).toBe('Test Product')
      expect(products.value[0].id).toMatch(/^prod-/)
      expect(products.value[0].status).toBe('active')
      expect(products.value[0].createdAt).toBeTruthy()
      expect(products.value[0].updatedAt).toBeTruthy()
    })
  })

  describe('updateProduct', () => {
    it('updates an existing product', () => {
      addProduct({
        name: 'Old Name',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 0,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      const id = products.value[0].id
      updateProduct(id, { name: 'New Name', price: 500 })

      expect(products.value[0].name).toBe('New Name')
      expect(products.value[0].price).toBe(500)
    })

    it('does nothing for non-existent id', () => {
      addProduct({
        name: 'Test',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 0,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      updateProduct('non-existent', { name: 'Nope' })
      expect(products.value[0].name).toBe('Test')
    })
  })

  describe('deleteProduct', () => {
    it('removes a product by id', () => {
      addProduct({
        name: 'To Delete',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 0,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      const id = products.value[0].id
      deleteProduct(id)
      expect(products.value).toHaveLength(0)
    })
  })

  describe('categories', () => {
    it('has default preset categories', () => {
      expect(categories.value.length).toBeGreaterThanOrEqual(10)
      expect(categories.value.filter(c => c.isPreset).length).toBe(10)
    })

    it('getCategoryById returns category', () => {
      const cat = getCategoryById('cat-1')
      expect(cat).toBeDefined()
      expect(cat?.name).toBe('手机/平板')
    })

    it('getCategoryById returns undefined for unknown id', () => {
      expect(getCategoryById('unknown')).toBeUndefined()
    })

    it('adds custom category', () => {
      const before = categories.value.length
      addCategory('自定义', '🎯')
      expect(categories.value.length).toBe(before + 1)
      expect(categories.value.at(-1)?.isPreset).toBe(false)
    })

    it('deleteCategory only removes non-preset', () => {
      addCategory('To Delete', '🗑️')
      const customId = categories.value.at(-1)!.id
      deleteCategory(customId)
      expect(categories.value.find(c => c.id === customId)).toBeUndefined()

      // Preset should not be deleted
      deleteCategory('cat-1')
      expect(categories.value.find(c => c.id === 'cat-1')).toBeDefined()
    })
  })

  describe('computed products', () => {
    it('activeProducts filters by active status', () => {
      addProduct({
        name: 'Active',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 100,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })
      expect(activeProducts.value).toHaveLength(1)
    })

    it('expiredProducts returns products past expiry', () => {
      addProduct({
        name: 'Expired',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2025-01-01',
        expiryDate: '2026-01-01',
        price: 100,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })
      expect(expiredProducts.value).toHaveLength(1)
    })

    it('totalAssets sums prices of active products', () => {
      addProduct({
        name: 'A',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 100,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })
      addProduct({
        name: 'B',
        categoryId: 'cat-1',
        brand: '',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 200,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })
      expect(totalAssets.value).toBe(300)
    })
  })

  describe('search', () => {
    it('searchResults filters by name', () => {
      addProduct({
        name: 'iPhone',
        categoryId: 'cat-1',
        brand: 'Apple',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 999,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })
      addProduct({
        name: 'MacBook',
        categoryId: 'cat-2',
        brand: 'Apple',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 1999,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      searchQuery.value = 'iphone'
      expect(searchResults.value).toHaveLength(1)
      expect(searchResults.value[0].name).toBe('iPhone')
    })

    it('searchResults filters by brand', () => {
      addProduct({
        name: 'Phone',
        categoryId: 'cat-1',
        brand: 'Samsung',
        purchaseDate: '2026-01-01',
        expiryDate: '2027-01-01',
        price: 500,
        channel: '',
        warrantyType: 'official',
        note: '',
        attachments: [],
      })

      searchQuery.value = 'samsung'
      expect(searchResults.value).toHaveLength(1)
    })

    it('searchResults returns empty for no match', () => {
      searchQuery.value = 'nonexistent'
      expect(searchResults.value).toHaveLength(0)
    })
  })

  describe('recentSearches', () => {
    it('adds search term', () => {
      addRecentSearch('test')
      expect(recentSearches.value).toContain('test')
    })

    it('deduplicates search terms', () => {
      addRecentSearch('test')
      addRecentSearch('test')
      expect(recentSearches.value.filter(s => s === 'test')).toHaveLength(1)
    })

    it('limits to 10 entries', () => {
      for (let i = 0; i < 15; i++) {
        addRecentSearch(`term${i}`)
      }
      expect(recentSearches.value.length).toBeLessThanOrEqual(10)
    })

    it('clears all searches', () => {
      addRecentSearch('test')
      clearRecentSearches()
      expect(recentSearches.value).toHaveLength(0)
    })
  })

  describe('showToast', () => {
    it('adds a toast and removes after 2 seconds', () => {
      showToast('Test message', 'success')
      expect(toasts.value).toHaveLength(1)
      expect(toasts.value[0].message).toBe('Test message')
      expect(toasts.value[0].type).toBe('success')

      vi.advanceTimersByTime(2000)
      expect(toasts.value).toHaveLength(0)
    })

    it('defaults to success type', () => {
      showToast('Info')
      expect(toasts.value[0].type).toBe('success')
    })
  })

  describe('applyTemplate', () => {
    it('creates products from template', () => {
      const template: Template = {
        id: 'tpl-test',
        name: 'Test Template',
        category: '测试',
        description: 'A test template',
        products: [
          { name: 'Product A', categoryId: 'cat-1', warrantyType: 'official' },
          { name: 'Product B', categoryId: 'cat-2', warrantyType: 'annual' },
        ],
        isOfficial: true,
        uses: 0,
        likes: 0,
        rating: 0,
      }

      const before = products.value.length
      applyTemplate(template)
      expect(products.value.length).toBe(before + 2)
    })
  })
})
