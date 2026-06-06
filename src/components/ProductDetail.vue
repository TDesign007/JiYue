<template>
  <div class="product-detail" v-if="viewingProduct">
    <div class="page-header">
      <button class="btn-back" @click="viewingProduct = null">←</button>
      <h2>产品详情</h2>
      <div style="display: flex; gap: 12px;">
        <button class="btn-text" @click="editProduct">编辑</button>
        <button class="btn-text danger" @click="handleDelete">删除</button>
      </div>
    </div>

    <!-- Hero -->
    <div class="detail-hero">
      <div class="detail-icon">{{ getCategoryIcon(viewingProduct.categoryId) }}</div>
      <div class="detail-name">{{ viewingProduct.name }}</div>
      <div class="detail-category">
        {{ getCategoryName(viewingProduct.categoryId) }}
        <span v-if="viewingProduct.brand"> · {{ viewingProduct.brand }}</span>
      </div>
    </div>

    <!-- Countdown -->
    <div class="countdown-card" :class="countdownClass">
      <div class="countdown-label">{{ countdownLabel }}</div>
      <div class="countdown-value" :style="{ color: countdownColor }">
        {{ countdownText }}
      </div>
      <div class="countdown-date">{{ viewingProduct.expiryDate }} 到期</div>
    </div>

    <!-- Product Info -->
    <div class="detail-info">
      <div class="detail-info-title">产品信息</div>
      <div class="detail-info-item">
        <span class="detail-info-label">产品类型</span>
        <span class="detail-info-value">{{ getCategoryName(viewingProduct.categoryId) }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">品牌</span>
        <span class="detail-info-value">{{ viewingProduct.brand || '未填写' }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">购买日期</span>
        <span class="detail-info-value">{{ viewingProduct.purchaseDate }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">到期日期</span>
        <span class="detail-info-value">{{ viewingProduct.expiryDate }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">购买价格</span>
        <span class="detail-info-value">¥{{ viewingProduct.price.toLocaleString() }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">购买渠道</span>
        <span class="detail-info-value">{{ viewingProduct.channel || '未填写' }}</span>
      </div>
      <div class="detail-info-item">
        <span class="detail-info-label">保修类型</span>
        <span class="detail-info-value">{{ warrantyTypeText }}</span>
      </div>
      <div class="detail-info-item" v-if="viewingProduct.note">
        <span class="detail-info-label">备注</span>
        <span class="detail-info-value">{{ viewingProduct.note }}</span>
      </div>
    </div>

    <!-- Attachments -->
    <div class="section-title" style="margin-top: 16px;">附件（{{ viewingProduct.attachments.length }}）</div>
    <div class="attachment-grid">
      <div v-for="att in viewingProduct.attachments" :key="att.id" class="attachment-item">
        📷
      </div>
      <button class="attachment-item attachment-add" @click="showToast('添加附件功能开发中', 'info')">+</button>
    </div>

    <!-- Operation Log -->
    <div class="detail-info" style="margin-top: 16px; margin-bottom: 24px;">
      <div class="detail-info-title">操作记录</div>
      <div class="detail-info-item">
        <span class="detail-info-label">{{ formatDate(viewingProduct.createdAt) }}</span>
        <span class="detail-info-value">创建记录</span>
      </div>
      <div v-if="viewingProduct.updatedAt !== viewingProduct.createdAt" class="detail-info-item">
        <span class="detail-info-label">{{ formatDate(viewingProduct.updatedAt) }}</span>
        <span class="detail-info-value">修改记录</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { editingProduct, showAddForm, getCategoryById, showToast } from '../store'
import { getProductStatus, getDaysRemaining } from '../types'

const viewingProduct = inject<any>('viewingProduct')
const deletingProduct = inject<any>('deletingProduct')

const countdownClass = computed(() => {
  if (!viewingProduct.value) return ''
  const status = getProductStatus(viewingProduct.value.expiryDate)
  return 'countdown-' + status
})

const countdownLabel = computed(() => {
  if (!viewingProduct.value) return ''
  const status = getProductStatus(viewingProduct.value.expiryDate)
  if (status === 'expired') return '已过期'
  if (status === 'today') return '今日到期'
  return '距离到期还有'
})

const countdownText = computed(() => {
  if (!viewingProduct.value) return ''
  const days = getDaysRemaining(viewingProduct.value.expiryDate)
  if (days < 0) return `${Math.abs(days)} 天`
  if (days === 0) return '今天'
  return `${days} 天`
})

const countdownColor = computed(() => {
  if (!viewingProduct.value) return ''
  const status = getProductStatus(viewingProduct.value.expiryDate)
  const colors: Record<string, string> = {
    normal: 'var(--color-success)',
    upcoming: 'var(--color-warning)',
    soon: 'var(--color-orange)',
    today: 'var(--color-danger)',
    expired: 'var(--color-text-4)',
  }
  return colors[status] || 'var(--color-text-1)'
})

const warrantyTypeText = computed(() => {
  if (!viewingProduct.value) return ''
  const types: Record<string, string> = {
    official: '官方质保',
    extended: '官方延保',
    'third-party': '第三方保修',
    monthly: '月付会员',
    annual: '年付会员',
    'one-time': '一次性购买',
    other: '其他',
  }
  return types[viewingProduct.value.warrantyType] || '未填写'
})

function getCategoryIcon(categoryId: string): string {
  return getCategoryById(categoryId)?.icon || '📦'
}

function getCategoryName(categoryId: string): string {
  return getCategoryById(categoryId)?.name || '其他'
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function editProduct() {
  editingProduct.value = viewingProduct.value
  showAddForm.value = true
}

function handleDelete() {
  deletingProduct.value = viewingProduct.value
}
</script>

<style scoped>
.product-detail {
  width: 390px;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
}

.countdown-normal { background: var(--color-success-bg); }
.countdown-upcoming { background: var(--color-warning-bg); }
.countdown-soon { background: var(--color-orange-bg); }
.countdown-today { background: var(--color-danger-bg); }
.countdown-expired { background: #F5F5F5; }
</style>
