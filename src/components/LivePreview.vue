<template>
  <div class="live-preview">
    <div class="preview-header">
      <span class="preview-title">Vista Previa</span>
      <div class="preview-actions">
        <button class="action-btn" @click="refreshPreview" title="Actualizar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 4v6h-6M1 20v-6h6"/>
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
          </svg>
        </button>
        <button class="action-btn" @click="openInNewTab" title="Abrir en nueva pestaña">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="preview-frame-container scrollbar">
      <iframe 
        ref="iframeRef"
        :srcdoc="htmlContent"
        sandbox="allow-same-origin"
        title="Email Preview"
      ></iframe>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  htmlContent: {
    type: String,
    default: ''
  }
})

const iframeRef = ref(null)

const refreshPreview = () => {
  if (iframeRef.value) {
    iframeRef.value.srcdoc = props.htmlContent
  }
}

const openInNewTab = () => {
  const blob = new Blob([props.htmlContent], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  window.open(url, '_blank')
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

watch(() => props.htmlContent, () => {
  refreshPreview()
})
</script>

<style scoped>
.live-preview {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #21262d;
  border-bottom: 1px solid #30363d;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: #e6edf3;
}

.preview-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: #30363d;
  border: none;
  border-radius: 6px;
  color: #8b949e;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #484f58;
  color: #e6edf3;
}

.preview-frame-container {
  flex: 1;
  overflow: auto;
  background: #f5f5f5;
}

iframe {
  width: 100%;
  height: 100%;
  border: none;
  background: #ffffff;
}
</style>