<template>
  <div class="product-form">
    <div class="page-header">
      <button class="btn-back" @click="closeForm">←</button>
      <h2>{{ isEditing ? '编辑产品' : '添加产品' }}</h2>
      <button class="btn-text" @click="saveForm">保存</button>
    </div>

    <div class="form-content">
      <!-- Product Name -->
      <div class="form-group">
        <label class="form-label required">产品名称</label>
        <input
          class="form-input"
          :class="{ error: errors.name }"
          placeholder="请输入产品名称"
          v-model="form.name"
        />
        <div v-if="errors.name" class="form-error">{{ errors.name }}</div>
      </div>

      <!-- Category -->
      <div class="form-group">
        <label class="form-label required">产品类型</label>
        <select class="form-select" :class="{ error: errors.categoryId }" v-model="form.categoryId">
          <option value="">请选择类型</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.icon }} {{ cat.name }}
          </option>
        </select>
        <div v-if="errors.categoryId" class="form-error">{{ errors.categoryId }}</div>
      </div>

      <!-- Brand -->
      <div class="form-group">
        <label class="form-label">品牌</label>
        <input class="form-input" placeholder="请输入品牌名称" v-model="form.brand" />
      </div>

      <!-- Purchase Date -->
      <div class="form-group">
        <label class="form-label required">购买日期</label>
        <input
          class="form-input"
          :class="{ error: errors.purchaseDate }"
          type="date"
          v-model="form.purchaseDate"
        />
        <div v-if="errors.purchaseDate" class="form-error">{{ errors.purchaseDate }}</div>
      </div>

      <!-- Expiry Date -->
      <div class="form-group">
        <label class="form-label required">到期日期</label>
        <input
          class="form-input"
          :class="{ error: errors.expiryDate }"
          type="date"
          v-model="form.expiryDate"
        />
        <div v-if="errors.expiryDate" class="form-error">{{ errors.expiryDate }}</div>
      </div>

      <!-- Price -->
      <div class="form-group">
        <label class="form-label">购买价格</label>
        <input
          class="form-input"
          type="number"
          placeholder="¥ 0.00"
          v-model.number="form.price"
          min="0"
          step="0.01"
        />
      </div>

      <!-- Channel -->
      <div class="form-group">
        <label class="form-label">购买渠道</label>
        <input class="form-input" placeholder="如：京东自营、天猫旗舰店" v-model="form.channel" />
      </div>

      <!-- Warranty Type -->
      <div class="form-group">
        <label class="form-label">质保/会员类型</label>
        <select class="form-select" v-model="form.warrantyType">
          <option value="">请选择类型</option>
          <option value="official">官方质保</option>
          <option value="extended">官方延保</option>
          <option value="third-party">第三方保修</option>
          <option value="monthly">月付会员</option>
          <option value="annual">年付会员</option>
          <option value="one-time">一次性购买</option>
          <option value="other">其他</option>
        </select>
      </div>

      <!-- Note -->
      <div class="form-group">
        <label class="form-label">备注</label>
        <textarea
          class="form-textarea"
          placeholder="发票号、序列号、保修卡号等"
          v-model="form.note"
          rows="3"
          maxlength="500"
        ></textarea>
        <div v-if="form.note.length > 0" class="form-hint">{{ form.note.length }}/500</div>
      </div>

      <!-- Attachments -->
      <div class="form-group">
        <label class="form-label">附件</label>
        <div class="attachment-grid">
          <div
            v-for="(att, idx) in form.attachments"
            :key="idx"
            class="attachment-item"
            @click="removeAttachment(idx)"
          >
            <span v-if="att.fileType === 'image'">🖼️</span>
            <span v-else>📄</span>
          </div>
          <div
            v-if="form.attachments.length < 9"
            class="attachment-item attachment-add"
            @click="addAttachment"
          >
            +
          </div>
        </div>
        <div class="form-hint">最多 9 张，点击已有附件可删除</div>
      </div>

      <!-- Delete Button (Edit Mode) -->
      <div v-if="isEditing" style="margin-top: 24px;">
        <button class="btn-text danger" style="width: 100%; text-align: center;" @click="handleDelete">
          删除产品
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue'
import { showAddForm, editingProduct, categories, addProduct, updateProduct, showToast } from '../store'
import type { Attachment } from '../types'

const deletingProduct = inject<any>('deletingProduct')

const isEditing = computed(() => !!editingProduct.value)

const form = ref({
  name: '',
  categoryId: '',
  brand: '',
  purchaseDate: '',
  expiryDate: '',
  price: 0,
  channel: '',
  warrantyType: '',
  note: '',
  attachments: [] as Attachment[],
})

const errors = ref({
  name: '',
  categoryId: '',
  purchaseDate: '',
  expiryDate: '',
})

onMounted(() => {
  if (editingProduct.value) {
    form.value = {
      name: editingProduct.value.name,
      categoryId: editingProduct.value.categoryId,
      brand: editingProduct.value.brand,
      purchaseDate: editingProduct.value.purchaseDate,
      expiryDate: editingProduct.value.expiryDate,
      price: editingProduct.value.price,
      channel: editingProduct.value.channel,
      warrantyType: editingProduct.value.warrantyType,
      note: editingProduct.value.note,
      attachments: editingProduct.value.attachments || [],
    }
  } else {
    const today = new Date().toISOString().split('T')[0]
    form.value.purchaseDate = today
  }
})

function validate(): boolean {
  errors.value = { name: '', categoryId: '', purchaseDate: '', expiryDate: '' }
  let valid = true

  if (!form.value.name.trim()) {
    errors.value.name = '请输入产品名称'
    valid = false
  } else if (form.value.name.length > 50) {
    errors.value.name = '产品名称不能超过50个字符'
    valid = false
  }
  if (!form.value.categoryId) {
    errors.value.categoryId = '请选择产品类型'
    valid = false
  }
  if (!form.value.purchaseDate) {
    errors.value.purchaseDate = '请选择购买日期'
    valid = false
  }
  if (!form.value.expiryDate) {
    errors.value.expiryDate = '请选择到期日期'
    valid = false
  }
  if (form.value.purchaseDate && form.value.expiryDate) {
    if (new Date(form.value.expiryDate) <= new Date(form.value.purchaseDate)) {
      errors.value.expiryDate = '到期日期必须晚于购买日期'
      valid = false
    }
  }
  if (form.value.purchaseDate) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (new Date(form.value.purchaseDate) > today) {
      errors.value.purchaseDate = '购买日期不能晚于今天'
      valid = false
    }
  }

  return valid
}

function saveForm() {
  if (!validate()) return

  if (isEditing.value && editingProduct.value) {
    updateProduct(editingProduct.value.id, {
      name: form.value.name,
      categoryId: form.value.categoryId,
      brand: form.value.brand,
      purchaseDate: form.value.purchaseDate,
      expiryDate: form.value.expiryDate,
      price: form.value.price,
      channel: form.value.channel,
      warrantyType: form.value.warrantyType,
      note: form.value.note,
      attachments: form.value.attachments,
    })
  } else {
    addProduct({
      name: form.value.name,
      categoryId: form.value.categoryId,
      brand: form.value.brand,
      purchaseDate: form.value.purchaseDate,
      expiryDate: form.value.expiryDate,
      price: form.value.price,
      channel: form.value.channel,
      warrantyType: form.value.warrantyType,
      note: form.value.note,
      attachments: form.value.attachments,
    })
  }

  closeForm()
}

function closeForm() {
  showAddForm.value = false
  editingProduct.value = null
}

function handleDelete() {
  if (editingProduct.value) {
    deletingProduct.value = editingProduct.value
  }
}

function addAttachment() {
  // In a real app, this would open a file picker or camera
  // For now, create a placeholder attachment
  const id = 'att-' + Date.now()
  form.value.attachments.push({
    id,
    productId: editingProduct.value?.id || '',
    fileUrl: '',
    fileType: 'image',
    createdAt: new Date().toISOString(),
  })
  showToast('附件已添加（演示模式）', 'info')
}

function removeAttachment(index: number) {
  form.value.attachments.splice(index, 1)
  showToast('附件已移除', 'info')
}
</script>

<style scoped>
.product-form {
  width: 390px;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
}

.form-content {
  padding: 16px;
}
</style>
