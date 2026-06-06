<template>
  <div class="discover-page">
    <div class="page-header">
      <h2>发现</h2>
    </div>

    <!-- Tabs -->
    <div class="discover-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="discover-tab"
        :class="{ active: discoverTab === tab.key }"
        @click="discoverTab = tab.key as DiscoverTab"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Templates Tab -->
    <div v-if="discoverTab === 'templates'" class="discover-content">
      <div class="search-bar">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input class="search-input" placeholder="搜索模板..." v-model="templateSearch" />
        </div>
      </div>

      <div class="template-list">
        <div v-for="tpl in filteredTemplates" :key="tpl.id" class="template-card">
          <div class="template-header">
            <span v-if="tpl.isOfficial" class="template-badge official">📌 官方</span>
          </div>
          <div class="template-name">{{ tpl.name }}</div>
          <div class="template-desc">{{ tpl.description }}</div>
          <div class="template-stats">
            <span>{{ tpl.uses }} 人使用</span>
            <span>⭐ {{ tpl.rating }}</span>
          </div>
          <div class="template-actions">
            <button class="btn-outline" @click="previewTemplate(tpl)">预览</button>
            <button class="btn-primary-sm" @click="useTemplate(tpl)">复制使用</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Themes Tab -->
    <div v-if="discoverTab === 'themes'" class="discover-content">
      <div class="section-title" style="margin-top: 16px;">🎨 我的主题</div>
      <div class="card" style="margin-bottom: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span>当前使用：{{ currentThemeName }}</span>
          <button class="btn-text" @click="showDIY = true">自定义我的主题</button>
        </div>
      </div>

      <div class="section-title">📌 官方主题</div>
      <div class="theme-grid">
        <div v-for="theme in officialThemes" :key="theme.id" class="theme-card" @click="applyTheme(theme)">
          <div class="theme-preview" :style="{ background: theme.preview }"></div>
          <div class="theme-name">{{ theme.name }}</div>
          <button class="btn-use" :class="{ active: currentTheme === theme.id }">
            {{ currentTheme === theme.id ? '使用中' : '使用' }}
          </button>
        </div>
      </div>

      <div class="section-title" style="margin-top: 16px;">🔥 热门用户主题</div>
      <div class="theme-grid">
        <div v-for="theme in userThemes" :key="theme.id" class="theme-card" @click="applyTheme(theme)">
          <div class="theme-preview" :style="{ background: theme.preview }"></div>
          <div class="theme-name">{{ theme.name }}</div>
          <div style="font-size: 12px; color: var(--color-text-4); margin-bottom: 8px;">by {{ theme.author }}</div>
          <button class="btn-use">使用</button>
        </div>
      </div>

      <!-- DIY Theme Modal -->
      <div v-if="showDIY" class="modal-overlay" @click.self="showDIY = false">
        <div class="diy-modal">
          <div class="page-header">
            <button class="btn-back" @click="showDIY = false">←</button>
            <h2>自定义主题</h2>
            <button class="btn-text" @click="saveDIYTheme">保存</button>
          </div>

          <div class="diy-preview" :style="{ background: customTheme.bgColor }">
            <div class="diy-preview-card" :style="{ borderColor: customTheme.primaryColor }">
              <div :style="{ color: customTheme.primaryColor }">示例卡片</div>
            </div>
          </div>

          <div class="diy-settings">
            <div class="form-group">
              <label class="form-label">主色调</label>
              <div class="color-picker-row">
                <input type="color" v-model="customTheme.primaryColor" />
                <span>{{ customTheme.primaryColor }}</span>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">背景色</label>
              <div class="color-picker-row">
                <input type="color" v-model="customTheme.bgColor" />
                <span>{{ customTheme.bgColor }}</span>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">强调色</label>
              <div class="color-picker-row">
                <input type="color" v-model="customTheme.accentColor" />
                <span>{{ customTheme.accentColor }}</span>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">圆角大小</label>
              <select class="form-select" v-model="customTheme.borderRadius">
                <option value="0px">无圆角</option>
                <option value="4px">小（4px）</option>
                <option value="8px">中（8px）</option>
                <option value="12px">大（12px）</option>
                <option value="16px">特大（16px）</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Community Tab -->
    <div v-if="discoverTab === 'community'" class="discover-content">
      <div class="search-bar">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input class="search-input" placeholder="搜索热门产品..." />
        </div>
      </div>

      <div class="section-title">🔥 本周热门</div>
      <div class="product-list">
        <div v-for="item in hotProducts" :key="item.name" class="template-card">
          <div class="product-card-header">
            <span class="product-icon">{{ item.icon }}</span>
            <div class="product-info">
              <div class="product-name">{{ item.name }}</div>
              <div class="product-meta">质保期：{{ item.warranty }} | {{ item.count }}人记录</div>
            </div>
          </div>
          <div style="margin-top: 12px; display: flex; gap: 8px;">
            <button class="btn-outline" style="flex: 1;">查看详情</button>
            <button class="btn-primary-sm" style="flex: 1;">添加到我的</button>
          </div>
        </div>
      </div>

      <div class="section-title" style="margin-top: 16px;">📊 排行榜</div>
      <div class="card">
        <div v-for="(item, i) in hotProducts" :key="i" class="rank-item">
          <span class="rank-number" :class="{ top: i < 3 }">{{ i + 1 }}</span>
          <span class="rank-name">{{ item.name }}</span>
          <span class="rank-count">{{ item.count }}人</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue'
import { discoverTab, templates, currentTheme, customTheme, showToast } from '../store'
import type { Template, DiscoverTab } from '../types'

const confirmTemplate = inject<any>('confirmTemplate')
const templateSearch = ref('')
const showDIY = ref(false)

const tabs = [
  { key: 'templates', label: '模板' },
  { key: 'themes', label: '主题' },
  { key: 'community', label: '社区' },
]

const filteredTemplates = computed(() => {
  if (!templateSearch.value) return templates.value
  const q = templateSearch.value.toLowerCase()
  return templates.value.filter(t => t.name.toLowerCase().includes(q))
})

function useTemplate(tpl: Template) {
  confirmTemplate.value = tpl
}

function previewTemplate(tpl: Template) {
  showToast(`${tpl.name}：包含 ${tpl.products.length} 个产品`, 'info')
}

const officialThemes = [
  { id: 'default', name: '默认蓝', preview: 'linear-gradient(135deg, #4A90D9, #2E6CB8)' },
  { id: 'green', name: '清新绿', preview: 'linear-gradient(135deg, #52C41A, #389E0D)' },
  { id: 'purple', name: '优雅紫', preview: 'linear-gradient(135deg, #722ED1, #531DAB)' },
  { id: 'orange', name: '活力橙', preview: 'linear-gradient(135deg, #FA8C16, #D46B08)' },
  { id: 'dark', name: '暗夜黑', preview: 'linear-gradient(135deg, #1A1A1A, #333333)' },
  { id: 'red', name: '热情红', preview: 'linear-gradient(135deg, #FF4D4F, #CF1322)' },
]

const userThemes = [
  { id: 'u1', name: '莫兰迪色系', author: '设计师小李', preview: 'linear-gradient(135deg, #A3B5A6, #8B9D83)' },
  { id: 'u2', name: '赛博朋克', author: '极客阿飞', preview: 'linear-gradient(135deg, #00F5FF, #FF00FF)' },
  { id: 'u3', name: '奶油风', author: '甜甜圈', preview: 'linear-gradient(135deg, #FFF5E1, #FFE4C4)' },
]

const currentThemeName = computed(() => {
  const theme = officialThemes.find(t => t.id === currentTheme.value)
  return theme?.name || '自定义'
})

function applyTheme(theme: any) {
  currentTheme.value = theme.id
  showToast(`主题已切换为 ${theme.name}`)
}

function saveDIYTheme() {
  currentTheme.value = 'custom'
  showDIY.value = false
  showToast('主题已保存')
}

const hotProducts = [
  { name: 'iPhone 16 Pro', icon: '📱', warranty: '1年', count: 1230 },
  { name: 'MacBook Pro M4', icon: '💻', warranty: '1年', count: 890 },
  { name: '戴森 V15', icon: '🏠', warranty: '2年', count: 650 },
  { name: 'iPad Air', icon: '📱', warranty: '1年', count: 520 },
  { name: '华为 Mate 70', icon: '📱', warranty: '1年', count: 480 },
]
</script>

<style scoped>
.discover-content {
  padding-bottom: 20px;
}

.template-list {
  padding: 0 16px;
}

.diy-modal {
  width: 390px;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
}

.diy-preview {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 16px;
  border-radius: var(--radius-md);
}

.diy-preview-card {
  padding: 16px 24px;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border: 2px solid;
  font-weight: 600;
}

.diy-settings {
  padding: 16px;
}

.color-picker-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-picker-row input[type="color"] {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}

.rank-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.rank-item:last-child {
  border-bottom: none;
}

.rank-number {
  width: 24px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-4);
}

.rank-number.top {
  color: var(--color-primary);
}

.rank-name {
  flex: 1;
  font-size: 14px;
  color: var(--color-text-1);
}

.rank-count {
  font-size: 13px;
  color: var(--color-text-4);
}
</style>
