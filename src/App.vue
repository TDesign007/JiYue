<template>
  <div class="app">
    <!-- Toast -->
    <div class="toast-container">
      <div v-for="toast in toasts" :key="toast.id" class="toast" :class="toast.type">
        <span v-if="toast.type === 'success'">✓</span>
        <span v-else-if="toast.type === 'error'">✗</span>
        <span v-else>ℹ</span>
        {{ toast.message }}
      </div>
    </div>

    <!-- Pages -->
    <div class="page-container">
      <HomePage v-if="currentTab === 'home'" />
      <DashboardPage v-else-if="currentTab === 'dashboard'" />
      <DiscoverPage v-else-if="currentTab === 'discover'" />
      <SettingsPage v-else-if="currentTab === 'settings'" />
    </div>

    <!-- FAB Button -->
    <button class="fab" @click="openAddForm" v-if="currentTab === 'home'">
      <span>+</span>
    </button>

    <!-- Bottom Tab Bar -->
    <nav class="tab-bar">
      <button class="tab-item" :class="{ active: currentTab === 'home' }" @click="currentTab = 'home'">
        <span class="tab-icon">🏠</span>
        <span class="tab-label">首页</span>
      </button>
      <button class="tab-item" :class="{ active: currentTab === 'dashboard' }" @click="currentTab = 'dashboard'">
        <span class="tab-icon">📊</span>
        <span class="tab-label">看板</span>
      </button>
      <button class="tab-item" :class="{ active: currentTab === 'discover' }" @click="currentTab = 'discover'">
        <span class="tab-icon">🔍</span>
        <span class="tab-label">发现</span>
      </button>
      <button class="tab-item" :class="{ active: currentTab === 'settings' }" @click="currentTab = 'settings'">
        <span class="tab-icon">⚙️</span>
        <span class="tab-label">设置</span>
      </button>
    </nav>

    <!-- Add/Edit Modal -->
    <div v-if="showAddForm || editingProduct" class="modal-overlay" @click.self="closeForm">
      <ProductForm />
    </div>

    <!-- Calendar Detail Modal -->
    <div v-if="showCalendarDetail" class="modal-overlay" @click.self="showCalendarDetail = null">
      <CalendarDetail />
    </div>

    <!-- Product Detail Modal -->
    <div v-if="viewingProduct" class="modal-overlay" @click.self="viewingProduct = null">
      <ProductDetail />
    </div>

    <!-- Scan Modal -->
    <div v-if="showScanModal" class="modal-overlay" @click.self="showScanModal = false">
      <div class="scan-modal">
        <h3>请选择操作方式</h3>
        <button class="scan-option" @click="handleScanOCR">
          <span class="scan-icon">📷</span>
          <div>
            <div class="scan-title">扫描文本（OCR）</div>
            <div class="scan-desc">对准保修卡、发票自动识别</div>
          </div>
        </button>
        <button class="scan-option" @click="handleScanPhoto">
          <span class="scan-icon">📸</span>
          <div>
            <div class="scan-title">拍照保存</div>
            <div class="scan-desc">拍摄产品照片、发票保存</div>
          </div>
        </button>
        <button class="scan-option" @click="handleScanAlbum">
          <span class="scan-icon">🖼️</span>
          <div>
            <div class="scan-title">从相册选择</div>
            <div class="scan-desc">从相册选取图片识别</div>
          </div>
        </button>
        <button class="scan-cancel" @click="showScanModal = false">取消</button>
      </div>
    </div>

    <!-- Template Confirm Modal -->
    <div v-if="confirmTemplate" class="modal-overlay" @click.self="confirmTemplate = null">
      <div class="confirm-modal">
        <h3>复制模板</h3>
        <p>将创建 {{ confirmTemplate.products.length }} 个产品记录，是否继续？</p>
        <div class="confirm-actions">
          <button class="btn-cancel" @click="confirmTemplate = null">取消</button>
          <button class="btn-confirm" @click="applyTemplateAndClose">确认</button>
        </div>
      </div>
    </div>

    <!-- Delete Confirm Modal -->
    <div v-if="deletingProduct" class="modal-overlay" @click.self="deletingProduct = null">
      <div class="confirm-modal">
        <h3>确定删除</h3>
        <p>确定要删除 {{ deletingProduct.name }} 吗？删除后不可恢复。</p>
        <div class="confirm-actions">
          <button class="btn-cancel" @click="deletingProduct = null">取消</button>
          <button class="btn-danger" @click="confirmDelete">确定删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'
import { currentTab, showAddForm, editingProduct, showCalendarDetail, toasts, deleteProduct, applyTemplate, showToast } from './store'
import type { Product, Template } from './types'
import HomePage from './components/HomePage.vue'
import DashboardPage from './components/DashboardPage.vue'
import DiscoverPage from './components/DiscoverPage.vue'
import SettingsPage from './components/SettingsPage.vue'
import ProductForm from './components/ProductForm.vue'
import CalendarDetail from './components/CalendarDetail.vue'
import ProductDetail from './components/ProductDetail.vue'

const showScanModal = ref(false)
const confirmTemplate = ref<Template | null>(null)
const deletingProduct = ref<Product | null>(null)
const viewingProduct = ref<Product | null>(null)

provide('showScanModal', showScanModal)
provide('confirmTemplate', confirmTemplate)
provide('deletingProduct', deletingProduct)
provide('viewingProduct', viewingProduct)

function openAddForm() {
  editingProduct.value = null
  showAddForm.value = true
}

function closeForm() {
  showAddForm.value = false
  editingProduct.value = null
}

function handleScanOCR() {
  showScanModal.value = false
  showAddForm.value = true
  showToast('已打开添加表单，请手动填写', 'info')
}

function handleScanPhoto() {
  showScanModal.value = false
  showToast('拍照功能需要相机权限', 'info')
}

function handleScanAlbum() {
  showScanModal.value = false
  showToast('相册功能需要授权', 'info')
}

function applyTemplateAndClose() {
  if (confirmTemplate.value) {
    applyTemplate(confirmTemplate.value)
    confirmTemplate.value = null
  }
}

function confirmDelete() {
  if (deletingProduct.value) {
    deleteProduct(deletingProduct.value.id)
    deletingProduct.value = null
    viewingProduct.value = null
  }
}
</script>
