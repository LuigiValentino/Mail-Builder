<template>
  <div class="toolbar">
    <div class="toolbar-section">
      <span class="toolbar-label">Herramientas</span>
      <div class="toolbar-buttons">
        <button class="tool-btn" @click="insertSnippet('tableContainer')" title="Contenedor tabla">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="3" y1="15" x2="21" y2="15"/>
            <line x1="9" y1="3" x2="9" y2="21"/>
            <line x1="15" y1="3" x2="15" y2="21"/>
          </svg>
          <span>Tabla</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('image')" title="Insertar imagen">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <span>Imagen</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('button')" title="Botón CTA">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="6" width="20" height="12" rx="3"/>
          </svg>
          <span>Botón</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('heading')" title="Título">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 12h8"/>
            <path d="M4 18V6"/>
            <path d="M12 18V6"/>
            <path d="M17 10v8"/>
            <path d="M21 10v8"/>
          </svg>
          <span>Título</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('paragraph')" title="Párrafo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="15" y2="12"/>
            <line x1="3" y1="18" x2="18" y2="18"/>
          </svg>
          <span>Párrafo</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('divider')" title="Divisor">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/>
          </svg>
          <span>Divisor</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('spacer')" title="Espaciador">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="12 5 12 19"/>
          </svg>
          <span>Espacio</span>
        </button>
        
        <button class="tool-btn" @click="insertSnippet('twoColumns')" title="Dos columnas">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="8" height="18"/>
            <rect x="13" y="3" width="8" height="18"/>
          </svg>
          <span>2 Col</span>
        </button>
      </div>
    </div>

    <div class="toolbar-section">
      <span class="toolbar-label">Acciones</span>
      <div class="toolbar-buttons">
        <button class="tool-btn action" @click="$emit('uploadImage')" title="Subir imagen">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <span>Subir</span>
        </button>
        
        <button class="tool-btn action" @click="copyHtml" title="Copiar HTML">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          <span>Copiar</span>
        </button>
        
        <button class="tool-btn action primary" @click="$emit('export')" title="Exportar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>Exportar</span>
        </button>
      </div>
    </div>

    <input 
      type="file" 
      ref="fileInput"
      accept="image/*" 
      style="display: none"
      @change="handleFileUpload"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { codeSnippets } from '../utils/emailRules.js'
import { copyToClipboard } from '../utils/exportGuides.js'

const props = defineProps({
  htmlContent: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['insertCode', 'uploadImage', 'export', 'copyHtml'])

const fileInput = ref(null)

const insertSnippet = (type) => {
  const snippet = codeSnippets[type]
  if (snippet) {
    emit('insertCode', snippet)
  }
}

const copyHtml = async () => {
  const success = await copyToClipboard(props.htmlContent)
  if (success) {
    emit('copyHtml')
  }
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target.result
      const imgTag = `<img src="${base64}" alt="Imagen" width="100%" style="display: block; max-width: 100%; height: auto;">`
      emit('insertCode', imgTag)
    }
    reader.readAsDataURL(file)
  }
  event.target.value = ''
}
</script>

<style scoped>
.toolbar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background: #161b22;
  border-bottom: 1px solid #30363d;
}

.toolbar-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toolbar-label {
  font-size: 12px;
  font-weight: 600;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.toolbar-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tool-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: #21262d;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #e6edf3;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.tool-btn:hover {
  background: #30363d;
  border-color: #484f58;
}

.tool-btn.action {
  background: #238636;
  border-color: #2ea043;
}

.tool-btn.action:hover {
  background: #2ea043;
}

.tool-btn.action.primary {
  background: #58a6ff;
  border-color: #58a6ff;
}

.tool-btn.action.primary:hover {
  background: #79c0ff;
}

.tool-btn svg {
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .toolbar-buttons {
    justify-content: center;
  }
  
  .tool-btn span {
    display: none;
  }
  
  .tool-btn {
    padding: 10px;
  }
}
</style>