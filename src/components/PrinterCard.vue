<script setup lang="ts">
import type { Printer } from '../mock/types'

defineProps<{ printer: Printer }>()

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  printing:  { label: '打印中', color: 'var(--color-printing)', bg: 'var(--color-printing-bg)' },
  online:    { label: '在线',   color: 'var(--color-online)',   bg: 'var(--color-online-bg)' },
  offline:   { label: '离线',   color: 'var(--color-offline)',  bg: 'var(--color-offline-bg)' },
  paused:    { label: '暂停',   color: 'var(--color-paused)',   bg: 'var(--color-paused-bg)' },
  error:     { label: '错误',   color: 'var(--color-error)',    bg: 'var(--color-error-bg)' },
  busy:      { label: '忙碌',   color: 'var(--color-paused)',   bg: 'var(--color-paused-bg)' },
  ready:     { label: '准备',   color: 'var(--color-online)',   bg: 'var(--color-online-bg)' },
  completed: { label: '完成',   color: 'var(--color-printing)', bg: 'var(--color-printing-bg)' },
}

/** 格式化剩余时间 */
function formatRemaining(estimated: number, elapsed: number): string {
  const remaining = Math.max(0, estimated - elapsed)
  const h = Math.floor(remaining / 3600)
  const m = Math.floor((remaining % 3600) / 60)
  if (h > 0) return `剩余 ${h}h ${m}m`
  return `剩余 ${m}m`
}
</script>

<template>
  <div class="card">
    <!-- ① 头部：摄像头缩略图 + 名称 + 状态 -->
    <div class="card__head">
      <div class="card__thumb">
        <img
          v-if="printer.cameraEnabled && printer.cameraSnapshotUrl"
          :src="printer.cameraSnapshotUrl"
          :alt="printer.name"
          class="card__thumb-img"
        />
        <div v-else class="card__thumb-empty">
          <!-- 打印机占位图标 -->
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="2" width="16" height="4" rx="1" fill="#D1D5DB"/>
            <rect x="2" y="7" width="20" height="10" rx="2" stroke="#9CA3AF" stroke-width="1.5"/>
            <rect x="6" y="17" width="12" height="5" rx="1" stroke="#9CA3AF" stroke-width="1.5"/>
            <circle cx="18" cy="12" r="1.5" fill="#9CA3AF"/>
          </svg>
        </div>
      </div>

      <div class="card__info">
        <div class="card__name-row">
          <span class="card__name">{{ printer.name }}</span>
          <span
            class="card__badge"
            :style="{
              color: statusMap[printer.status].color,
              background: statusMap[printer.status].bg,
            }"
          >
            <span
              class="card__dot"
              :style="{ background: statusMap[printer.status].color }"
            />
            {{ statusMap[printer.status].label }}
          </span>
        </div>
        <div class="card__meta">
          <span class="card__model">{{ printer.model }}</span>
        </div>
      </div>
    </div>

    <!-- ② 温度区 -->
    <div class="card__divider" />
    <div class="card__temps">
      <!-- 喷头温度 -->
      <div class="card__temp-item">
        <svg width="14" height="14" viewBox="0 0 1024 1024" fill="none" class="card__temp-icon">
          <path d="M383.044267 269.277867m30.344533 0l60.672 0q30.344533 0 30.344533 30.344533l0 0q0 30.344533-30.344533 30.344533l-60.672 0q-30.344533 0-30.344533-30.344533l0 0q0-30.344533 30.344533-30.344533Z" stroke="currentColor" stroke-width="40"/>
          <path d="M383.044267 405.8112m30.344533 0l60.672 0q30.344533 0 30.344533 30.344533l0 0q0 30.344533-30.344533 30.344534l-60.672 0q-30.344533 0-30.344533-30.344534l0 0q0-30.344533 30.344533-30.344533Z" stroke="currentColor" stroke-width="40"/>
          <path d="M507.562667 68.334933a147.9168 147.9168 0 0 0-143.479467 147.848534v312.951466l-4.283733 3.464534A238.557867 238.557867 0 0 0 273.066667 716.8c0 131.959467 106.973867 238.933333 238.933333 238.933333s238.933333-106.973867 238.933333-238.933333l-0.085333-6.1952a238.5408 238.5408 0 0 0-86.647467-178.005333l-4.3008-3.464534V216.183467A147.9168 147.9168 0 0 0 512 68.266667l-4.437333 0.068266zM512 136.533333a79.650133 79.650133 0 0 1 79.650133 79.650134V546.474667a34.133333 34.133333 0 0 0 15.138134 28.3648A170.4448 170.4448 0 0 1 682.666667 716.8c0 94.2592-76.407467 170.666667-170.666667 170.666667S341.333333 811.0592 341.333333 716.8c0-57.685333 28.808533-110.421333 75.8784-141.943467a34.133333 34.133333 0 0 0 15.138134-28.3648V216.183467A79.650133 79.650133 0 0 1 512 136.533333z" stroke="currentColor" stroke-width="40"/>
          <path d="M426.666667 665.6a34.133333 34.133333 0 0 1 34.133333 34.389333l0.085333 3.072a64.477867 64.477867 0 0 0 64.392534 61.149867v68.266667l-4.215467-0.068267A132.744533 132.744533 0 0 1 392.533333 699.733333l0.085334-2.56A34.133333 34.133333 0 0 1 426.666667 665.6z" fill="var(--color-printing)" stroke="var(--color-printing)" stroke-width="40"/>
        </svg>
        <span class="card__temp-val">{{ printer.nozzleTemp }}°C</span>
        <span class="card__temp-target">/ {{ printer.nozzleTempTarget }}°C</span>
        <span class="card__temp-label">喷头</span>
      </div>

      <div class="card__temp-divider" />

      <!-- 热床温度 -->
      <div class="card__temp-item">
        <svg width="14" height="14" viewBox="0 0 1024 1024" fill="none" class="card__temp-icon">
          <path d="M383.044267 269.277867m30.344533 0l60.672 0q30.344533 0 30.344533 30.344533l0 0q0 30.344533-30.344533 30.344533l-60.672 0q-30.344533 0-30.344533-30.344533l0 0q0-30.344533 30.344533-30.344533Z" stroke="currentColor" stroke-width="40"/>
          <path d="M383.044267 405.8112m30.344533 0l60.672 0q30.344533 0 30.344533 30.344533l0 0q0 30.344533-30.344533 30.344534l-60.672 0q-30.344533 0-30.344533-30.344534l0 0q0-30.344533 30.344533-30.344533Z" stroke="currentColor" stroke-width="40"/>
          <path d="M507.562667 68.334933a147.9168 147.9168 0 0 0-143.479467 147.848534v312.951466l-4.283733 3.464534A238.557867 238.557867 0 0 0 273.066667 716.8c0 131.959467 106.973867 238.933333 238.933333 238.933333s238.933333-106.973867 238.933333-238.933333l-0.085333-6.1952a238.5408 238.5408 0 0 0-86.647467-178.005333l-4.3008-3.464534V216.183467A147.9168 147.9168 0 0 0 512 68.266667l-4.437333 0.068266zM512 136.533333a79.650133 79.650133 0 0 1 79.650133 79.650134V546.474667a34.133333 34.133333 0 0 0 15.138134 28.3648A170.4448 170.4448 0 0 1 682.666667 716.8c0 94.2592-76.407467 170.666667-170.666667 170.666667S341.333333 811.0592 341.333333 716.8c0-57.685333 28.808533-110.421333 75.8784-141.943467a34.133333 34.133333 0 0 0 15.138134-28.3648V216.183467A79.650133 79.650133 0 0 1 512 136.533333z" stroke="currentColor" stroke-width="40"/>
          <path d="M426.666667 665.6a34.133333 34.133333 0 0 1 34.133333 34.389333l0.085333 3.072a64.477867 64.477867 0 0 0 64.392534 61.149867v68.266667l-4.215467-0.068267A132.744533 132.744533 0 0 1 392.533333 699.733333l0.085334-2.56A34.133333 34.133333 0 0 1 426.666667 665.6z" fill="var(--color-printing)" stroke="var(--color-printing)" stroke-width="40"/>
        </svg>
        <span class="card__temp-val">{{ printer.bedTemp }}°C</span>
        <span class="card__temp-target">/ {{ printer.bedTempTarget }}°C</span>
        <span class="card__temp-label">热床</span>
      </div>

      <!-- 右侧操作箭头 -->
      <div class="card__action">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M9 18l6-6-6-6" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <!-- ③ 打印进度条（仅打印中/暂停显示） -->
    <template v-if="printer.status === 'printing' || printer.status === 'paused'">
      <div class="card__divider" />
      <div class="card__progress">
        <div class="card__progress-head">
          <span class="card__progress-label">打印进度</span>
          <div class="card__progress-right">
            <span
              v-if="printer.currentJobId"
              class="card__progress-remain"
            >
              {{
                formatRemaining(
                  14400,  /* TODO: 从 job 数据获取 */
                  6048,
                )
              }}
            </span>
            <span class="card__progress-pct">42%</span>
          </div>
        </div>
        <div class="card__progress-bar">
          <div
            class="card__progress-fill"
            :style="{
              width: '42%',
              background: printer.status === 'paused'
                ? 'var(--color-paused)'
                : 'var(--color-printing)',
            }"
          />
        </div>
      </div>
    </template>

    <!-- ④ 错误状态提示 -->
    <template v-if="printer.status === 'error'">
      <div class="card__divider" />
      <div class="card__error-bar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="var(--color-error)" stroke-width="1.5"/>
          <line x1="12" y1="8" x2="12" y2="12" stroke="var(--color-error)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="12" cy="16" r="1" fill="var(--color-error)"/>
        </svg>
        <span>设备异常，请检查喷头温度或耗材状态</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* ── 卡片容器 ────────────────────────── */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

/* ── 头部 ────────────────────────────── */
.card__head {
  display: flex;
  gap: 12px;
  padding: 14px 14px 14px 14px;
  align-items: flex-start;
}

.card__thumb {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.card__thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__thumb-empty {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card__name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.card__name {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

.card__badge {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  letter-spacing: 0.2px;
}

.card__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.card__meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--color-text-2);
}

.card__sep {
  color: var(--color-text-3);
}

.card__sn {
  color: var(--color-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card__firmware {
  font-size: 11px;
  color: var(--color-text-3);
}

/* ── 分割线 ─────────────────────────── */
.card__divider {
  height: 1px;
  background: var(--color-border);
  margin: 0 14px;
}

/* ── 温度区 ──────────────────────────── */
.card__temps {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  gap: 0;
}

.card__temp-item {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.card__temp-icon {
  color: var(--color-text-3);
  flex-shrink: 0;
}

.card__temp-val {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-1);
}

.card__temp-target {
  font-size: 12px;
  color: var(--color-text-3);
}

.card__temp-label {
  font-size: 11px;
  color: var(--color-text-3);
  margin-left: 2px;
}

.card__temp-divider {
  width: 1px;
  height: 20px;
  background: var(--color-border);
  margin: 0 12px;
}

.card__action {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

/* ── 进度区 ──────────────────────────── */
.card__progress {
  padding: 10px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card__progress-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card__progress-label {
  font-size: 12px;
  color: var(--color-text-2);
  font-weight: 500;
}

.card__progress-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card__progress-remain {
  font-size: 11px;
  color: var(--color-text-3);
}

.card__progress-pct {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text-1);
}

.card__progress-bar {
  height: 6px;
  background: var(--color-border);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.card__progress-fill {
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width 0.3s ease;
}

/* ── 错误提示 ────────────────────────── */
.card__error-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  font-size: 12px;
  color: var(--color-error);
  background: var(--color-error-bg);
}
</style>
