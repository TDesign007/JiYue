<template>
  <div class="calendar-detail">
    <div class="page-header">
      <button class="btn-back" @click="showCalendarDetail = null">←</button>
      <h2>{{ formattedDate }}</h2>
      <div style="width: 24px;"></div>
    </div>

    <div v-if="expiringProducts.length > 0">
      <div class="section-title">到期产品（{{ expiringProducts.length }}）</div>
      <div class="product-list">
        <div
          v-for="p in expiringProducts"
          :key="p.id"
          class="product-card"
          @click="openDetail(p)"
        >
          <div class="product-card-header">
            <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
            <div class="product-info">
              <div class="product-name">{{ p.name }}</div>
              <div class="product-meta">购买价 ¥{{ p.price.toLocaleString() }}</div>
            </div>
            <span class="tag tag-today">到期</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="purchasedProducts.length > 0">
      <div class="section-title">购买记录（{{ purchasedProducts.length }}）</div>
      <div class="product-list">
        <div
          v-for="p in purchasedProducts"
          :key="p.id"
          class="product-card"
          @click="openDetail(p)"
        >
          <div class="product-card-header">
            <span class="product-icon">{{ getCategoryIcon(p.categoryId) }}</span>
            <div class="product-info">
              <div class="product-name">{{ p.name }}</div>
              <div class="product-meta">购买价 ¥{{ p.price.toLocaleString() }}</div>
            </div>
            <span class="tag tag-normal">购买</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="expiringProducts.length === 0 && purchasedProducts.length === 0" class="empty-state">
      <div class="empty-icon">📅</div>
      <div class="empty-title">暂无记录</div>
      <div class="empty-desc">该日期没有到期或购买记录</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { showCalendarDetail, selectedDate, activeProducts, getCategoryById } from '../store'
import type { Product } from '../types'

const viewingProduct = inject<any>('viewingProduct')

const formattedDate = computed(() => {
  if (!selectedDate.value) return ''
  const d = new Date(selectedDate.value)
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${weekdays[d.getDay()]}）`
})

const expiringProducts = computed(() => {
  if (!selectedDate.value) return []
  return activeProducts.value.filter(p => p.expiryDate === selectedDate.value)
})

const purchasedProducts = computed(() => {
  if (!selectedDate.value) return []
  return activeProducts.value.filter(p => p.purchaseDate === selectedDate.value)
})

function getCategoryIcon(categoryId: string): string {
  return getCategoryById(categoryId)?.icon || '📦'
}

function openDetail(product: Product) {
  viewingProduct.value = product
}
</script>

<style scoped>
.calendar-detail {
  width: 390px;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
}
</style>
