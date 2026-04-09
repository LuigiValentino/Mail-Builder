<template>
  <div class="export-modal" v-if="show">
    <div class="modal-overlay" @click="close"></div>
    <div class="modal-content scrollbar">
      <div class="modal-header">
        <h2>Exportar Email</h2>
        <button class="close-btn" @click="close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="export-actions">
        <button class="btn btn-primary" @click="downloadHtml">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Descargar HTML
        </button>
        <button class="btn btn-secondary" @click="copyHtml">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          Copiar Código
        </button>
      </div>

      <div class="guides-section">
        <h3>
          <IconClipboard :size="18" />
          Guias por Servicio de Email
        </h3>
        <p class="guides-intro">Sigue los pasos segun el cliente de email que uses para importar tu diseno:</p>
        
        <div class="service-tabs">
          <button 
            v-for="(guide, key) in exportGuides" 
            :key="key"
            :class="['tab-btn', { active: activeTab === key }]"
            @click="activeTab = key"
          >
            {{ guide.icon }} {{ guide.name }}
          </button>
        </div>

        <div class="guide-content scrollbar" v-if="exportGuides[activeTab]">
          <div class="guide-block" v-for="(section, idx) in exportGuides[activeTab].steps" :key="idx">
            <h4>{{ section.title }}</h4>
            <ol>
              <li v-for="(item, itemIdx) in section.items" :key="itemIdx">{{ item }}</li>
            </ol>
          </div>

          <div class="tips-block">
            <h4>
              <IconHelpCircle :size="14" />
              Tips para {{ exportGuides[activeTab].name }}
            </h4>
            <ul>
              <li v-for="(tip, tipIdx) in exportGuides[activeTab].tips" :key="tipIdx">{{ tip }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="rules-summary">
        <h3>
          <IconClipboard :size="18" />
          Resumen de Reglas del Email
        </h3>
        <div class="rules-grid">
          <div class="rule-item">
            <IconTableGrid :size="18" class="rule-icon" />
            <span>Usa tablas para el layout</span>
          </div>
          <div class="rule-item">
            <IconLayoutSimple :size="18" class="rule-icon" />
            <span>CSS inline obligatorio</span>
          </div>
          <div class="rule-item">
            <IconAlert :size="18" class="rule-icon" />
            <span>Sin JavaScript</span>
          </div>
          <div class="rule-item">
            <IconImage :size="18" class="rule-icon" />
            <span>Imagenes con URLs absolutas</span>
          </div>
          <div class="rule-item">
            <IconLayout :size="18" class="rule-icon" />
            <span>Responsive con media queries</span>
          </div>
          <div class="rule-item">
            <IconButton :size="18" class="rule-icon" />
            <span>Botones como tablas, no button</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { exportGuides, exportToFile, copyToClipboard } from '../utils/exportGuides.js'
import IconClipboard from './icons/IconClipboard.vue'
import IconLayoutSimple from './icons/IconLayoutSimple.vue'
import IconCheckCircle from './icons/IconCheckCircle.vue'
import IconTableGrid from './icons/IconTableGrid.vue'
import IconImage from './icons/IconImage.vue'
import IconLayout from './icons/IconLayout.vue'
import IconButton from './icons/IconButton.vue'
import IconAlert from './icons/IconAlert.vue'

const props = defineProps({
  show: Boolean,
  htmlContent: String
})

const emit = defineEmits(['close'])

const activeTab = ref('gmail')

const close = () => emit('close')

const downloadHtml = () => {
  exportToFile(props.htmlContent, 'email-marketing.html')
}

const copyHtml = async () => {
  await copyToClipboard(props.htmlContent)
  alert('Codigo copiado al portapapeles!')
}
</script>

<style scoped>
.export-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

.modal-content {
  position: relative;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  background: var(--bg-secondary);
  border-radius: 12px;
  border: 1px solid var(--border-light);
  overflow-y: auto;
  padding: 24px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 10px;
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.close-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.export-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-light);
}

.export-actions .btn {
  flex: 1;
  justify-content: center;
  padding: 14px 20px;
  font-size: 15px;
}

.guides-section {
  margin-bottom: 24px;
}

.guides-section h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.guides-intro {
  color: var(--text-muted);
  font-size: 14px;
  margin-bottom: 16px;
}

.service-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tab-btn {
  padding: 10px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.tab-btn.active {
  background: var(--accent-color);
  border-color: var(--accent-color);
  color: #fff;
}

.guide-content {
  max-height: 400px;
  overflow-y: auto;
  padding: 16px;
  background: var(--bg-primary);
  border-radius: 8px;
}

.guide-block {
  margin-bottom: 20px;
}

.guide-block h4 {
  font-size: 15px;
  font-weight: 600;
  color: var(--accent-color);
  margin-bottom: 10px;
}

.guide-block ol {
  margin: 0;
  padding-left: 20px;
}

.guide-block li {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 6px;
}

.tips-block {
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tips-block h4 {
  color: var(--success-color);
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tips-block ul {
  margin: 0;
  padding-left: 20px;
}

.tips-block li {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 6px;
}

.rules-summary {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
}

.rules-summary h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.rules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.rule-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: var(--bg-primary);
  border-radius: 6px;
}

.rule-icon {
  color: var(--accent-color);
}

.rule-item span:last-child {
  color: var(--text-secondary);
  font-size: 13px;
}

@media (max-width: 600px) {
  .modal-content {
    width: 95%;
    padding: 16px;
  }
  
  .export-actions {
    flex-direction: column;
  }
  
  .rules-grid {
    grid-template-columns: 1fr;
  }
}
</style>