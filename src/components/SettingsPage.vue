<template>
  <div class="settings-page">
    <div class="page-header">
      <h2>设置</h2>
    </div>

    <!-- Account -->
    <div class="settings-section">
      <div class="settings-group">
        <div class="settings-item" @click="showToast('账号功能开发中', 'info')">
          <span class="settings-icon">👤</span>
          <div class="settings-content">
            <div class="settings-label">用户昵称</div>
            <div class="settings-value">user@example.com</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- Notification Settings -->
    <div class="settings-section">
      <div class="settings-section-title">🔔 提醒设置</div>
      <div class="settings-group">
        <div class="settings-item">
          <span class="settings-icon">⏰</span>
          <div class="settings-content">
            <div class="settings-label">提前提醒天数</div>
          </div>
          <select class="form-select" style="width: auto; height: 32px; font-size: 14px;" v-model="reminderDays">
            <option :value="1">1天</option>
            <option :value="3">3天</option>
            <option :value="7">7天</option>
            <option :value="14">14天</option>
            <option :value="30">30天</option>
            <option :value="60">60天</option>
            <option :value="90">90天</option>
          </select>
        </div>
        <div class="settings-item">
          <span class="settings-icon">🔔</span>
          <div class="settings-content">
            <div class="settings-label">浏览器推送通知</div>
          </div>
          <button
            class="settings-toggle"
            :class="{ on: pushEnabled }"
            @click="pushEnabled = !pushEnabled"
          ></button>
        </div>
        <div class="settings-item">
          <span class="settings-icon">🌙</span>
          <div class="settings-content">
            <div class="settings-label">免打扰时段</div>
          </div>
          <span class="settings-value">{{ dndStart }} - {{ dndEnd }}</span>
        </div>
      </div>
    </div>

    <!-- Category Management -->
    <div class="settings-section">
      <div class="settings-section-title">📂 分类管理</div>
      <div class="settings-group">
        <div class="settings-item" @click="showCategories = true">
          <span class="settings-icon">📂</span>
          <div class="settings-content">
            <div class="settings-label">管理产品分类</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- Data Management -->
    <div class="settings-section">
      <div class="settings-section-title">📦 数据管理</div>
      <div class="settings-group">
        <div class="settings-item" @click="exportData">
          <span class="settings-icon">📤</span>
          <div class="settings-content">
            <div class="settings-label">导出数据（Excel）</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
        <div class="settings-item" @click="showToast('导入功能开发中', 'info')">
          <span class="settings-icon">📥</span>
          <div class="settings-content">
            <div class="settings-label">导入数据</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
        <div class="settings-item" @click="confirmClear = true">
          <span class="settings-icon">🗑️</span>
          <div class="settings-content">
            <div class="settings-label" style="color: var(--color-danger);">清空所有数据</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- General Settings -->
    <div class="settings-section">
      <div class="settings-section-title">🌐 通用设置</div>
      <div class="settings-group">
        <div class="settings-item">
          <span class="settings-icon">🌍</span>
          <div class="settings-content">
            <div class="settings-label">语言</div>
          </div>
          <span class="settings-value">中文</span>
        </div>
        <div class="settings-item">
          <span class="settings-icon">💰</span>
          <div class="settings-content">
            <div class="settings-label">货币</div>
          </div>
          <span class="settings-value">CNY ¥</span>
        </div>
      </div>
    </div>

    <!-- About -->
    <div class="settings-section">
      <div class="settings-section-title">ℹ️ 关于</div>
      <div class="settings-group">
        <div class="settings-item">
          <span class="settings-icon">📱</span>
          <div class="settings-content">
            <div class="settings-label">版本信息</div>
          </div>
          <span class="settings-value">1.0.0</span>
        </div>
        <div class="settings-item" @click="showToast('感谢您的反馈！', 'info')">
          <span class="settings-icon">💬</span>
          <div class="settings-content">
            <div class="settings-label">意见反馈</div>
          </div>
          <span class="settings-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- Logout -->
    <div style="padding: 24px 16px;">
      <button class="btn-primary" style="background: var(--color-surface); color: var(--color-danger); border: 1px solid var(--color-danger);" @click="showToast('退出登录', 'info')">
        退出登录
      </button>
    </div>

    <!-- Category Management Modal -->
    <div v-if="showCategories" class="modal-overlay" @click.self="showCategories = false">
      <div class="category-modal">
        <div class="page-header">
          <button class="btn-back" @click="showCategories = false">←</button>
          <h2>分类管理</h2>
          <button class="btn-text" @click="addNewCategory">+ 添加</button>
        </div>

        <div class="settings-section-title">预设分类</div>
        <div class="settings-group">
          <div v-for="cat in presetCategories" :key="cat.id" class="settings-item">
            <span class="settings-icon">{{ cat.icon }}</span>
            <div class="settings-content">
              <div class="settings-label">{{ cat.name }}</div>
            </div>
          </div>
        </div>

        <div class="settings-section-title">自定义分类</div>
        <div class="settings-group">
          <div v-if="customCategories.length === 0" class="empty-state" style="padding: 24px;">
            <div class="empty-desc">暂无自定义分类</div>
          </div>
          <div v-for="cat in customCategories" :key="cat.id" class="settings-item">
            <span class="settings-icon">{{ cat.icon }}</span>
            <div class="settings-content">
              <div class="settings-label">{{ cat.name }}</div>
            </div>
            <button class="btn-text danger" @click="deleteCategory(cat.id)">删除</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Clear Confirm Modal -->
    <div v-if="confirmClear" class="modal-overlay" @click.self="confirmClear = false">
      <div class="confirm-modal">
        <h3>清空所有数据</h3>
        <p>此操作将删除所有产品记录，且不可恢复。确定要清空吗？</p>
        <div class="confirm-actions">
          <button class="btn-cancel" @click="confirmClear = false">取消</button>
          <button class="btn-danger" @click="clearAllData">确认清空</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { categories, reminderDays, pushEnabled, dndStart, dndEnd, products, showToast, addCategory, deleteCategory } from '../store'

const showCategories = ref(false)
const confirmClear = ref(false)

const presetCategories = computed(() => categories.value.filter(c => c.isPreset))
const customCategories = computed(() => categories.value.filter(c => !c.isPreset))

function addNewCategory() {
  const name = prompt('请输入分类名称')
  if (name) {
    const icon = prompt('请输入分类图标（emoji）', '📦')
    if (icon) {
      addCategory(name, icon)
      showToast('分类已添加')
    }
  }
}

function clearAllData() {
  products.value = []
  confirmClear.value = false
  showToast('数据已清空')
}

function exportData() {
  const data = JSON.stringify(products.value, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'warranty-data.json'
  a.click()
  URL.revokeObjectURL(url)
  showToast('数据已导出')
}
</script>

<style scoped>
.category-modal {
  width: 390px;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
}
</style>
