<template>
  <div class="dashboard-page">
    <div class="page-header">
      <h2>数据看板</h2>
    </div>

    <!-- Overview Cards -->
    <div class="dashboard-overview">
      <div class="overview-card">
        <div class="overview-value">{{ currentMonthExpiring }}</div>
        <div class="overview-label">本月到期</div>
      </div>
      <div class="overview-card">
        <div class="overview-value">{{ currentMonthAdded }}</div>
        <div class="overview-label">本月新增</div>
      </div>
      <div class="overview-card">
        <div class="overview-value">{{ currentMonthRenewed }}</div>
        <div class="overview-label">续费</div>
      </div>
    </div>

    <!-- Expiry Trend Chart -->
    <div class="chart-card">
      <div class="chart-header">
        <span class="chart-title">到期趋势（近6个月）</span>
        <div class="chart-toggle">
          <button :class="{ active: chartType === 'bar' }" @click="chartType = 'bar'">柱状</button>
          <button :class="{ active: chartType === 'line' }" @click="chartType = 'line'">折线</button>
        </div>
      </div>
      <div class="bar-chart">
        <div v-for="(item, i) in trendData" :key="i" class="bar-item">
          <div class="bar-value">{{ item.count }}</div>
          <div class="bar" :style="{ height: barHeight(item.count) + '%', background: 'var(--color-primary)' }"></div>
          <div class="bar-label">{{ item.month }}</div>
        </div>
      </div>
    </div>

    <!-- Category Distribution -->
    <div class="chart-card">
      <div class="chart-header">
        <span class="chart-title">类型分布</span>
      </div>
      <div class="pie-chart-container">
        <div class="pie-chart" :style="pieStyle"></div>
        <div class="pie-legend">
          <div v-for="(item, i) in categoryData" :key="i" class="pie-legend-item">
            <span class="pie-legend-dot" :style="{ background: item.color }"></span>
            <span class="pie-legend-label">{{ item.name }}</span>
            <span class="pie-legend-value">{{ item.percent }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Consumption Stats -->
    <div class="chart-card">
      <div class="chart-header">
        <span class="chart-title">消费统计</span>
      </div>
      <div class="consumption-stats">
        <div class="consumption-item">
          <span class="consumption-label">总消费</span>
          <span class="consumption-value">¥{{ totalAssets.toLocaleString() }}</span>
        </div>
        <div class="consumption-item">
          <span class="consumption-label">月均消费</span>
          <span class="consumption-value">¥{{ monthlyAvg.toLocaleString() }}</span>
        </div>
        <div class="consumption-item">
          <span class="consumption-label">最贵单品</span>
          <span class="consumption-value">{{ mostExpensive?.name || '-' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { activeProducts, totalAssets, getCategoryById } from '../store'

const chartType = ref<'bar' | 'line'>('bar')

const currentMonthExpiring = computed(() => {
  const now = new Date()
  return activeProducts.value.filter(p => {
    const d = new Date(p.expiryDate)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  }).length
})

const currentMonthAdded = computed(() => {
  const now = new Date()
  return activeProducts.value.filter(p => {
    const d = new Date(p.createdAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  }).length
})

const currentMonthRenewed = computed(() => {
  return 0
})

const trendData = computed(() => {
  const data = []
  const now = new Date()
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const count = activeProducts.value.filter(p => {
      const ed = new Date(p.expiryDate)
      return ed.getFullYear() === d.getFullYear() && ed.getMonth() === d.getMonth()
    }).length
    data.push({
      month: `${d.getMonth() + 1}月`,
      count,
    })
  }
  return data
})

const maxTrend = computed(() => Math.max(...trendData.value.map(d => d.count), 1))

function barHeight(count: number): number {
  return (count / maxTrend.value) * 100
}

const categoryColors = ['#4A90D9', '#52C41A', '#FAAD14', '#FF4D4F', '#722ED1', '#13C2C2', '#FA8C16', '#EB2F96', '#2F54EB', '#A0D911']

const categoryData = computed(() => {
  const map = new Map<string, number>()
  activeProducts.value.forEach(p => {
    const cat = getCategoryById(p.categoryId)
    const name = cat?.name || '其他'
    map.set(name, (map.get(name) || 0) + 1)
  })
  const total = activeProducts.value.length || 1
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count], i) => ({
      name,
      count,
      percent: Math.round((count / total) * 100),
      color: categoryColors[i % categoryColors.length],
    }))
})

const pieStyle = computed(() => {
  const data = categoryData.value
  if (data.length === 0) return { background: '#E8E8E8' }
  let acc = 0
  const stops: string[] = []
  data.forEach(item => {
    const start = acc
    acc += item.percent
    stops.push(`${item.color} ${start}% ${acc}%`)
  })
  if (acc < 100) {
    stops.push(`#E8E8E8 ${acc}% 100%`)
  }
  return { background: `conic-gradient(${stops.join(', ')})` }
})

const monthlyAvg = computed(() => {
  if (activeProducts.value.length === 0) return 0
  const months = new Set<string>()
  activeProducts.value.forEach(p => {
    const d = new Date(p.createdAt)
    months.add(`${d.getFullYear()}-${d.getMonth()}`)
  })
  return Math.round(totalAssets.value / Math.max(months.size, 1))
})

const mostExpensive = computed(() => {
  if (activeProducts.value.length === 0) return null
  return activeProducts.value.reduce((max, p) => (p.price > (max?.price || 0) ? p : max), activeProducts.value[0])
})
</script>

<style scoped>
.consumption-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.consumption-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
}

.consumption-item:last-child {
  border-bottom: none;
}

.consumption-label {
  font-size: 14px;
  color: var(--color-text-3);
}

.consumption-value {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-1);
}
</style>
