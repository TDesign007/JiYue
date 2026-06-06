<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import PrinterCard from '../components/PrinterCard.vue'
import { mockPrinters } from '../mock'

const printers = computed(() => mockPrinters.slice(0, 5))

const viewMode = ref<'card' | 'list'>('card')
const avatarType = ref<'team' | 'personal'>('team')
const statusOpen = ref(false)
const typeOpen = ref(false)
const groupOpen = ref(false)

function closeAll() {
  statusOpen.value = false
  typeOpen.value = false
  groupOpen.value = false
}

function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!target.closest('.filter-dropdown')) {
    closeAll()
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

const statusOptions = [
  { key: 'all',       label: '全部'   },
  { key: 'printing',  label: '打印中' },
  { key: 'paused',    label: '暂停'   },
  { key: 'busy',      label: '忙碌'   },
  { key: 'ready',     label: '准备'   },
  { key: 'completed', label: '完成'   },
  { key: 'offline',   label: '离线'   },
  { key: 'error',     label: '错误'   },
]
const activeStatus = ref('all')

const typeOptions = [
  { key: 'all', label: '全部' },
  { key: 'fff', label: 'FFF' },
  { key: 'dlp', label: 'DLP' },
  { key: 'sls', label: 'SLS' },
]
const activeType = ref('all')

const groupOptions = [
  { key: 'all',    label: '全部' },
  { key: '12345',  label: '12345' },
  { key: 'test',   label: 'test' },
  { key: 'oopp',   label: 'oopp' },
  { key: 'asdf',   label: 'asdf' },
  { key: 'age',    label: 'age' },
  { key: '456672445', label: '456672445' },
]
const activeGroup = ref('all')

const statusLabel = computed(() => statusOptions.find(f => f.key === activeStatus.value)?.label ?? '全部')
const typeLabel = computed(() => typeOptions.find(f => f.key === activeType.value)?.label ?? '全部')
const groupLabel = computed(() => groupOptions.find(f => f.key === activeGroup.value)?.label ?? '全部')

function selectStatus(key: string) {
  activeStatus.value = key
  statusOpen.value = false
  typeOpen.value = false
  groupOpen.value = false
}

function selectType(key: string) {
  activeType.value = key
  statusOpen.value = false
  typeOpen.value = false
  groupOpen.value = false
}

function selectGroup(key: string) {
  activeGroup.value = key
  statusOpen.value = false
  typeOpen.value = false
  groupOpen.value = false
}
</script>

<template>
  <div class="printer-page">

    <!-- ══════════════════════════════════════
         顶部导航栏
    ══════════════════════════════════════ -->
    <header class="nav-bar">

      <!-- 头像（右下角 icon 区分个人/团队） -->
      <button class="avatar" aria-label="切换账号">
        <img
          src="https://picsum.photos/seed/u001/64/64"
          alt="头像"
          class="avatar__img"
        />
        <!-- 团队 badge：两个人的图标 -->
        <span v-if="avatarType === 'team'" class="avatar__badge avatar__badge--team">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="9" cy="7" r="4" stroke="#fff" stroke-width="2.2"/>
            <path d="M23 21v-2a4 4 0 00-3-3.87" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M16 3.13a4 4 0 010 7.75" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </span>
        <!-- 个人 badge：单人图标 -->
        <span v-else class="avatar__badge avatar__badge--personal">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="#fff" stroke-width="2.4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
        </span>
      </button>

      <!-- 中间弹性留白（把搜索推到右侧） -->
      <div class="nav-spacer" />

      <!-- 搜索框（小尺寸，靠右） -->
      <div class="search-bar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" class="search-icon">
          <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
          <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span class="search-placeholder">搜索</span>
      </div>

      <!-- 通知 -->
      <button class="nav-btn" aria-label="通知">
        <span class="nav-btn__badge" />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"
            stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M13.73 21a2 2 0 01-3.46 0"
            stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      </button>

      <!-- 更多：三横线 hamburger -->
      <button class="nav-btn" aria-label="更多">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/>
          <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </button>
    </header>

    <!-- ══════════════════════════════════════
         筛选栏：状态 + 类型 + 分组 + 视图切换
    ══════════════════════════════════════ -->
    <div class="filter-bar">

      <!-- 状态下拉 -->
      <div class="filter-dropdown">
        <button
          class="filter-trigger"
          :class="{ 'filter-trigger--open': statusOpen }"
          @click.stop="statusOpen = !statusOpen; typeOpen = false; groupOpen = false"
        >
          <span class="filter-trigger__label">{{ statusLabel }}</span>
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            class="filter-trigger__arrow"
            :style="{ transform: statusOpen ? 'rotate(180deg)' : 'none' }"
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div v-if="statusOpen" class="filter-menu">
          <button
            v-for="opt in statusOptions"
            :key="opt.key"
            class="filter-menu__item"
            :class="{ 'filter-menu__item--active': opt.key === activeStatus }"
            @click.stop="selectStatus(opt.key)"
          >
            <svg v-if="opt.key === activeStatus" width="14" height="14" viewBox="0 0 24 24" fill="none" class="filter-menu__check">
              <path d="M5 12l5 5L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span v-else class="filter-menu__spacer" />
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- 类型下拉 -->
      <div class="filter-dropdown">
        <button
          class="filter-trigger"
          :class="{ 'filter-trigger--open': typeOpen }"
          @click.stop="typeOpen = !typeOpen; statusOpen = false; groupOpen = false"
        >
          <span class="filter-trigger__label">{{ typeLabel }}</span>
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            class="filter-trigger__arrow"
            :style="{ transform: typeOpen ? 'rotate(180deg)' : 'none' }"
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div v-if="typeOpen" class="filter-menu">
          <button
            v-for="opt in typeOptions"
            :key="opt.key"
            class="filter-menu__item"
            :class="{ 'filter-menu__item--active': opt.key === activeType }"
            @click.stop="selectType(opt.key)"
          >
            <svg v-if="opt.key === activeType" width="14" height="14" viewBox="0 0 24 24" fill="none" class="filter-menu__check">
              <path d="M5 12l5 5L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span v-else class="filter-menu__spacer" />
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- 分组下拉 -->
      <div class="filter-dropdown">
        <button
          class="filter-trigger"
          :class="{ 'filter-trigger--open': groupOpen }"
          @click.stop="groupOpen = !groupOpen; statusOpen = false; typeOpen = false"
        >
          <span class="filter-trigger__label">{{ groupLabel }}</span>
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            class="filter-trigger__arrow"
            :style="{ transform: groupOpen ? 'rotate(180deg)' : 'none' }"
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div v-if="groupOpen" class="filter-menu">
          <button
            v-for="opt in groupOptions"
            :key="opt.key"
            class="filter-menu__item"
            :class="{ 'filter-menu__item--active': opt.key === activeGroup }"
            @click.stop="selectGroup(opt.key)"
          >
            <svg v-if="opt.key === activeGroup" width="14" height="14" viewBox="0 0 24 24" fill="none" class="filter-menu__check">
              <path d="M5 12l5 5L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span v-else class="filter-menu__spacer" />
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- 右侧视图切换 -->
      <div class="filter-bar__controls">
        <button
          class="ctrl-btn"
          :class="{ 'ctrl-btn--active': viewMode === 'card' }"
          aria-label="卡片视图"
          @click="viewMode = 'card'"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <rect x="3"  y="3"  width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/>
            <rect x="13" y="3"  width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/>
            <rect x="3"  y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/>
            <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/>
          </svg>
        </button>
        <button
          class="ctrl-btn"
          :class="{ 'ctrl-btn--active': viewMode === 'list' }"
          aria-label="列表视图"
          @click="viewMode = 'list'"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <line x1="8"  y1="6"  x2="21" y2="6"  stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="8"  y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="8"  y1="18" x2="21" y2="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="3.5" cy="6"  r="1.5" fill="currentColor"/>
            <circle cx="3.5" cy="12" r="1.5" fill="currentColor"/>
            <circle cx="3.5" cy="18" r="1.5" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- ══════════════════════════════════════
         内容区（可滚动）
    ══════════════════════════════════════ -->
    <div class="content-wrap">

      <!-- 卡片模式 -->
      <div v-if="viewMode === 'card'" class="card-list">
        <PrinterCard
          v-for="printer in printers"
          :key="printer.id"
          :printer="printer"
        />
      </div>

      <!-- 列表模式 -->
      <div v-else class="row-list">
        <div
          v-for="printer in printers"
          :key="printer.id"
          class="row-item"
        >
          <span class="row-item__bar" :class="`row-item__bar--${printer.status}`" />
          <div class="row-item__body">
            <div class="row-item__top">
              <span class="row-item__name">{{ printer.name }}</span>
              <span class="row-item__badge" :class="`badge--${printer.status}`">
                {{ { printing:'打印中', online:'在线', offline:'离线', paused:'暂停', error:'错误', busy:'忙碌', ready:'准备', completed:'完成' }[printer.status] }}
              </span>
            </div>
            <div class="row-item__bottom">
              <span class="row-item__model">{{ printer.model }}</span>
              <span class="row-item__sep">·</span>
              <span class="row-item__temp">🌡 {{ printer.nozzleTemp }}°C</span>
              <template v-if="printer.status === 'printing' || printer.status === 'paused'">
                <span class="row-item__sep">·</span>
                <span class="row-item__pct" :class="`pct--${printer.status}`">42%</span>
              </template>
            </div>
            <div
              v-if="printer.status === 'printing' || printer.status === 'paused'"
              class="row-item__bar-track"
            >
              <div class="row-item__bar-fill" :class="`fill--${printer.status}`" style="width:42%" />
            </div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" class="row-item__arrow">
            <path d="M9 18l6-6-6-6" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <div class="list-footer" />
    </div>

  </div>
</template>

<style scoped>
/* ── 页面 ───────────────────────────── */
.printer-page {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-bg);
}

/* ══ 顶部导航栏 ══════════════════════ */
.nav-bar {
  flex-shrink: 0;
  height: 56px;
  background: var(--color-surface);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px 0 14px;
}

/* 头像 */
.avatar {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  padding: 0;
  cursor: pointer;
  position: relative;
  overflow: visible;
  background: none;
}

.avatar__img {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 2px solid var(--color-border);
}

/* 右下角 badge */
.avatar__badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid var(--color-surface);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar__badge--team {
  background: var(--color-brand);        /* 橙红：团队 */
}

.avatar__badge--personal {
  background: var(--color-online);       /* 蓝：个人 */
}

/* 弹性留白 */
.nav-spacer {
  flex: 1;
}

/* 搜索框（小尺寸，靠右） */
.search-bar {
  flex-shrink: 0;
  width: 130px;
  height: 32px;
  background: #F2F4F7;
  border-radius: var(--radius-pill);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
}

.search-icon {
  color: var(--color-text-3);
  flex-shrink: 0;
}

.search-placeholder {
  font-size: 12px;
  color: var(--color-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 通知 / 更多 */
.nav-btn {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border: none;
  background: none;
  border-radius: var(--radius-pill);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-2);
  cursor: pointer;
  position: relative;
}

.nav-btn__badge {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 7px;
  height: 7px;
  background: var(--color-error);
  border-radius: 50%;
  border: 1.5px solid var(--color-surface);
}

/* ══ 筛选栏 ══════════════════════════ */
.filter-bar {
  flex-shrink: 0;
  background: var(--color-surface);
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 14px;
  gap: 12px;
}

/* 下拉容器 */
.filter-dropdown {
  position: relative;
  flex-shrink: 0;
}

/* 下拉触发按钮 */
.filter-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: none;
  cursor: pointer;
  color: var(--color-text-1);
  font-size: 13px;
  font-weight: 500;
  transition: border-color 0.15s, background 0.15s;
}

.filter-trigger--open {
  border-color: var(--color-brand);
  background: var(--color-brand-light);
}

.filter-trigger__label {
  font-size: 12px;
  line-height: 1;
}

.filter-trigger__arrow {
  color: var(--color-text-3);
  transition: transform 0.2s;
  flex-shrink: 0;
}

/* 下拉菜单 */
.filter-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 120px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  z-index: 9999;
}


.filter-menu__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--color-text-1);
  font-size: 13px;
  text-align: left;
  transition: background 0.12s;
}

.filter-menu__item:hover {
  background: var(--color-bg);
}

.filter-menu__item--active {
  color: var(--color-brand);
  font-weight: 600;
}

.filter-menu__check {
  flex-shrink: 0;
  color: var(--color-brand);
}

.filter-menu__spacer {
  width: 14px;
  flex-shrink: 0;
}

/* 右侧视图切换 */
.filter-bar__controls {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.ctrl-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: none;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-text-3);
  transition: color 0.15s, background 0.15s;
}

.ctrl-btn--active {
  color: var(--color-text-1);
  background: var(--color-border);
}

.ctrl-divider {
  width: 1px;
  height: 16px;
  background: var(--color-border);
  margin: 0 3px;
}

/* ══ 内容滚动区 ══════════════════════ */
.content-wrap {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  background: #FFFFFF;
}
.content-wrap::-webkit-scrollbar { display: none; }

/* 卡片模式 */
.card-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 14px 0;
}

/* 列表模式 */
.row-list {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 14px 14px 0;
}

.row-item {
  display: flex;
  align-items: center;
  position: relative;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  margin-bottom: 8px;
  overflow: hidden;
}
.row-item:last-child { margin-bottom: 0; }

.row-item__bar {
  flex-shrink: 0;
  width: 3px;
  align-self: stretch;
}
.row-item__bar--printing { background: var(--color-printing); }
.row-item__bar--online   { background: var(--color-online); }
.row-item__bar--offline  { background: var(--color-offline); }
.row-item__bar--paused   { background: var(--color-paused); }
.row-item__bar--error    { background: var(--color-error); }
.row-item__bar--busy     { background: var(--color-paused); }
.row-item__bar--ready     { background: var(--color-online); }
.row-item__bar--completed { background: var(--color-printing); }

.row-item__body {
  flex: 1;
  min-width: 0;
  padding: 10px 10px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.row-item__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.row-item__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

.row-item__badge {
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: var(--radius-pill);
}
.badge--printing { color: var(--color-printing); background: var(--color-printing-bg); }
.badge--online   { color: var(--color-online);   background: var(--color-online-bg); }
.badge--offline  { color: var(--color-offline);  background: var(--color-offline-bg); }
.badge--paused   { color: var(--color-paused);   background: var(--color-paused-bg); }
.badge--error    { color: var(--color-error);    background: var(--color-error-bg); }
.badge--busy     { color: var(--color-paused);   background: var(--color-paused-bg); }
.badge--ready    { color: var(--color-online);   background: var(--color-online-bg); }
.badge--completed{ color: var(--color-printing); background: var(--color-printing-bg); }

.row-item__bottom {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--color-text-3);
}

.row-item__sep { color: var(--color-border); }

.row-item__pct { font-weight: 600; font-size: 11px; }
.pct--printing { color: var(--color-printing); }
.pct--paused   { color: var(--color-paused); }
.pct--busy     { color: var(--color-paused); }
.pct--ready    { color: var(--color-online); }
.pct--completed { color: var(--color-printing); }

.row-item__bar-track {
  height: 3px;
  background: var(--color-border);
  border-radius: var(--radius-pill);
  overflow: hidden;
  margin-top: 2px;
}
.row-item__bar-fill { height: 100%; border-radius: var(--radius-pill); }
.fill--printing { background: var(--color-printing); }
.fill--paused   { background: var(--color-paused); }
.fill--busy     { background: var(--color-paused); }
.fill--ready    { background: var(--color-online); }
.fill--completed { background: var(--color-printing); }

.row-item__arrow { flex-shrink: 0; margin-right: 12px; }

.list-footer { height: 16px; }
</style>
