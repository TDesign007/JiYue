c<template>
  <div class="home-page">
    <!-- Search Bar -->
    <div class="search-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input
          class="search-input"
          placeholder="搜索产品名称、品牌..."
          v-model="searchQuery"
          @focus="showSearch = true"
        />
      </div>
      <button class="btn-scan" @click="showScanModal = true">📷</button>
    </div>

    <!-- Search Page -->
    <div v-if="showSearch" class="search-page">
      <div class="search-bar">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input
            class="search-input"
            placeholder="搜索产品名称、品牌..."
            v-model="searchQuery"
            autofocus
          />
        </div>
        <button class="btn-text" @click="closeSearch">取消</button>
      </div>

      <div v-if="!searchQuery" class="search-history">
        <div class="search-history-header">
          <span class="search-history-title">搜索历史</span>
          <button class="btn-clear" @click="clearRecentSearches">清空</button>
        </div>
        <div class="search-tags">
          <button
            v-for="s in recentSearches"
            :key="s"
            class="search-tag"
            @click="searchQuery = s"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <div v-else class="product-list">
        <div v-if="searchResults.length === 0" class="empty-state">
          <div class="empty-icon">🔍</div>
          <div class="empty-title">没有找到相关产品</div>
          <div class="empty-desc">试试其他关键词</div>
        </div>
        <div
          v-for="p in searchResults"
          :key="p.id"
          class="product-card"
          @click="openDetail(p)"
        >
          <div class="product-card-header">
            <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
            <div class="product-info">
              <div class="product-name">{{ p.name }}</div>
              <div class="product-meta">{{ p.brand || '未填写品牌' }}</div>
            </div>
            <span class="tag" :class="'tag-' + getProductStatus(p.expiryDate)">
              {{ getStatusText(p.expiryDate) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Stats -->
      <div class="stat-cards">
        <div class="stat-card total" @click="currentTab = 'dashboard'">
          <div class="stat-value">¥{{ formatMoney(totalAssets) }}</div>
          <div class="stat-label">总资产</div>
        </div>
        <div class="stat-card expired" @click="filterByStatus()">
          <div class="stat-value">{{ expiredProducts.length }}</div>
          <div class="stat-label">已到期</div>
        </div>
        <div class="stat-card active" @click="filterByStatus()">
          <div class="stat-value">{{ activeProducts.length - expiredProducts.length }}</div>
          <div class="stat-label">未到期</div>
        </div>
      </div>

      <!-- Calendar -->
      <div class="calendar">
        <div class="calendar-header">
          <button class="calendar-nav" @click="prevMonth">◀</button>
          <span class="calendar-title">{{ calendarTitle }}</span>
          <button class="calendar-nav" @click="nextMonth">▶</button>
        </div>
        <div class="calendar-weekdays">
          <span v-for="d in weekdays" :key="d" class="weekday">{{ d }}</span>
        </div>
        <div class="calendar-days">
          <button
            v-for="(day, i) in calendarDays"
            :key="i"
            class="calendar-day"
            :class="{
              today: day.isToday,
              'other-month': !day.isCurrentMonth,
              'has-event': day.hasEvent,
              expiring: day.isExpiring,
              upcoming: day.isUpcoming,
              purchased: day.isPurchased,
            }"
            @click="day.hasEvent && openCalendarDetail(day.date)"
          >
            {{ day.day }}
          </button>
        </div>
        <div class="calendar-legend">
          <span class="legend-item">
            <span class="legend-dot red"></span> 到期
          </span>
          <span class="legend-item">
            <span class="legend-dot yellow"></span> 临近
          </span>
          <span class="legend-item">
            <span class="legend-dot green"></span> 记录
          </span>
        </div>
      </div>

      <!-- Expiring Soon -->
      <div v-if="todayProducts.length > 0">
        <div class="section-title">今日到期（{{ todayProducts.length }}）</div>
        <div class="product-list">
          <div
            v-for="p in todayProducts"
            :key="p.id"
            class="product-card"
            @click="openDetail(p)"
          >
            <div class="product-card-header">
              <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
              <div class="product-info">
                <div class="product-name">{{ p.name }}</div>
                <div class="product-meta">购买价 ¥{{ formatMoney(p.price) }}</div>
              </div>
              <span class="tag tag-today">今天到期</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="upcomingProducts.length > 0">
        <div class="section-title">即将到期（{{ upcomingProducts.length }}）</div>
        <div class="product-list">
          <div
            v-for="p in upcomingProducts"
            :key="p.id"
            class="product-card"
            @click="openDetail(p)"
          >
            <div class="product-card-header">
              <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
              <div class="product-info">
                <div class="product-name">{{ p.name }}</div>
                <div class="product-meta">购买价 ¥{{ formatMoney(p.price) }}</div>
              </div>
              <span class="tag" :class="getTagClass(p.expiryDate)">
                {{ getStatusText(p.expiryDate) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Expired Products -->
      <div v-if="expiredProducts.length > 0">
        <div class="section-title">已过期（{{ expiredProducts.length }}）</div>
        <div class="product-list">
          <div
            v-for="p in expiredProducts.slice(0, 5)"
            :key="p.id"
            class="product-card"
            @click="openDetail(p)"
          >
            <div class="product-card-header">
              <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
              <div class="product-info">
                <div class="product-name">{{ p.name }}</div>
                <div class="product-meta">购买价 ¥{{ formatMoney(p.price) }}</div>
              </div>
              <span class="tag tag-expired">{{ getStatusText(p.expiryDate) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="todayProducts.length === 0 && upcomingProducts.length === 0 && expiredProducts.length === 0" class="empty-state">
        <div class="empty-icon">🎉</div>
        <div class="empty-title">暂无到期提醒</div>
        <div class="empty-desc">所有产品都在保修期内</div>
        <button class="btn-primary" style="width: auto; padding: 10px 24px; margin-top: 8px;" @click="openAdd">+ 添加产品</button>
      </div>

      <!-- Voice Input Bar -->
      <div class="voice-bar">
        <div class="voice-input-wrapper" @click="handleVoiceInput">
          <span class="voice-text">🎤 说出产品信息，快速添加...</span>
          <button class="btn-voice" @click.stop="handleVoiceInput">🎙️</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue'
import {
  activeProducts, expiredProducts, todayProducts, upcomingProducts,
  totalAssets, searchQuery, searchResults, recentSearches, clearRecentSearches,
  currentTab, getCategoryById, addRecentSearch, showCalendarDetail, selectedDate,
  showAddForm, editingProduct, showToast
} from '../store'
import { getProductStatus, getDaysRemaining } from '../types'
import type { Product } from '../types'

const showScanModal = inject<any>('showScanModal')
const viewingProduct = inject<any>('viewingProduct')
const showSearch = ref(false)
const currentMonth = ref(new Date())

const weekdays = ['日', '一', '二', '三', '四', '五', '六']

const calendarTitle = computed(() => {
  const y = currentMonth.value.getFullYear()
  const m = currentMonth.value.getMonth() + 1
  return `${y}年${m}月`
})

const calendarDays = computed(() => {
  const year = currentMonth.value.getFullYear()
  const month = currentMonth.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDay = firstDay.getDay()
  const days = []

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Previous month days
  const prevLastDay = new Date(year, month, 0)
  for (let i = startDay - 1; i >= 0; i--) {
    const d = prevLastDay.getDate() - i
    const date = new Date(year, month - 1, d)
    days.push({
      day: d,
      date: formatDate(date),
      isCurrentMonth: false,
      isToday: false,
      hasEvent: hasEventOnDate(date),
      isExpiring: isExpiringOnDate(date),
      isUpcoming: isUpcomingOnDate(date),
      isPurchased: isPurchasedOnDate(date),
    })
  }

  // Current month days
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d)
    const isToday = date.getTime() === today.getTime()
    days.push({
      day: d,
      date: formatDate(date),
      isCurrentMonth: true,
      isToday,
      hasEvent: hasEventOnDate(date),
      isExpiring: isExpiringOnDate(date),
      isUpcoming: isUpcomingOnDate(date),
      isPurchased: isPurchasedOnDate(date),
    })
  }

  // Next month days
  const remaining = 42 - days.length
  for (let d = 1; d <= remaining; d++) {
    const date = new Date(year, month + 1, d)
    days.push({
      day: d,
      date: formatDate(date),
      isCurrentMonth: false,
      isToday: false,
      hasEvent: hasEventOnDate(date),
      isExpiring: isExpiringOnDate(date),
      isUpcoming: isUpcomingOnDate(date),
      isPurchased: isPurchasedOnDate(date),
    })
  }

  return days
})

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function hasEventOnDate(date: Date): boolean {
  const ds = formatDate(date)
  return activeProducts.value.some(p => p.expiryDate === ds || p.purchaseDate === ds)
}

function isExpiringOnDate(date: Date): boolean {
  const ds = formatDate(date)
  return activeProducts.value.some(p => p.expiryDate === ds)
}

function isUpcomingOnDate(date: Date): boolean {
  const ds = formatDate(date)
  return activeProducts.value.some(p => {
    if (p.expiryDate !== ds) return false
    const status = getProductStatus(p.expiryDate)
    return status === 'soon' || status === 'upcoming'
  })
}

function isPurchasedOnDate(date: Date): boolean {
  const ds = formatDate(date)
  return activeProducts.value.some(p => p.purchaseDate === ds)
}

function prevMonth() {
  const d = new Date(currentMonth.value)
  d.setMonth(d.getMonth() - 1)
  currentMonth.value = d
}

function nextMonth() {
  const d = new Date(currentMonth.value)
  d.setMonth(d.getMonth() + 1)
  currentMonth.value = d
}

function openCalendarDetail(date: string) {
  selectedDate.value = date
  showCalendarDetail.value = date
}

function openDetail(product: Product) {
  viewingProduct.value = product
  if (searchQuery.value) {
    addRecentSearch(searchQuery.value)
  }
}

function closeSearch() {
  showSearch.value = false
  searchQuery.value = ''
}

function getCategoryIcon(categoryId: string): string {
  return getCategoryById(categoryId)?.icon || '📦'
}

function getStatusText(expiryDate: string): string {
  const days = getDaysRemaining(expiryDate)
  if (days < 0) return `已过期${Math.abs(days)}天`
  if (days === 0) return '今天到期'
  return `${days}天后`
}

function getTagClass(expiryDate: string): string {
  const status = getProductStatus(expiryDate)
  return 'tag-' + status
}

function formatMoney(amount: number): string {
  if (amount >= 10000) {
    return (amount / 10000).toFixed(1) + 'w'
  }
  return amount.toLocaleString()
}

function filterByStatus() {
  currentTab.value = 'dashboard'
}

function openAdd() {
  editingProduct.value = null
  showAddForm.value = true
}

function handleVoiceInput() {
  showToast('语音输入功能开发中', 'info')
  openAdd()
}
</script>
