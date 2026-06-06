<script setup lang="ts">
const activeTab = 'printer'

const tabs = [
  {
    key: 'printer',
    label: '打印机',
    // 线形小房子：屋顶三角 + 墙体 + 门洞，填满 18×18 有效区域
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 11.5L12 3l9 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M5 10.5V20a1 1 0 001 1h4v-5.5h4V21h4a1 1 0 001-1v-9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    key: 'file',
    label: '文件',
    // 文件夹打开：底部主体 + 上方开口（去掉斜线），横线区分盖体
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 9a2 2 0 012-2h4l2.5 2.5H20a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V9z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="2" y1="13" x2="22" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    key: 'job',
    label: '打印任务',
    // 单页文档：带折角的页面轮廓
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 4a2 2 0 012-2h7l5 5v13a2 2 0 01-2 2H7a2 2 0 01-2-2V4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M14 2v5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    key: 'mine',
    label: '我的',
    // 极简用户：头部圆 + 肩膀弧，比例与其他 icon 对齐
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
]
</script>

<template>
  <nav class="tab-bar">
    <div class="tab-bar__inner">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-item"
        :class="{ 'tab-item--active': tab.key === activeTab }"
      >
        <span class="tab-icon" v-html="tab.icon" />
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </div>
    <div class="safe-area" />
  </nav>
</template>

<style scoped>
.tab-bar {
  flex-shrink: 0;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}

.tab-bar__inner {
  height: 49px;
  display: flex;
  align-items: stretch;
}

.safe-area {
  height: 34px;
  background: var(--color-surface);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  color: var(--color-text-3);
  padding: 4px 0;
  transition: color 0.2s;
}

.tab-item--active {
  color: var(--color-brand);
}

/* 统一 icon 容器尺寸，强制所有 SVG 为 22×22 */
.tab-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
}

.tab-icon :deep(svg) {
  width: 22px;
  height: 22px;
}

.tab-label {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.2px;
  line-height: 1;
}

.tab-badge {
  position: absolute;
  top: 4px;
  left: calc(50% + 6px);
  min-width: 16px;
  height: 16px;
  background: var(--color-error);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--color-surface);
}
</style>
