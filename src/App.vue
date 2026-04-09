<template>
  <div class="app">
    <header class="header">
      <div class="header-left">
        <div class="logo">
          <IconLogo :size="28" />
          <h1>Mail Builder</h1>
        </div>
        <div class="header-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            :class="['tab-item', { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            <component :is="tab.icon" :size="16" />
            <span>{{ tab.label }}</span>
          </button>
        </div>
      </div>
      <div class="header-right">
        <div class="header-actions">
          <button class="header-btn" @click="copyHtml" title="Copiar HTML">
            <IconCopy :size="18" />
          </button>
          <button class="header-btn primary" @click="showExportModal = true" title="Exportar">
            <IconDownload :size="18" />
            <span>Exportar</span>
          </button>
        </div>
      </div>
    </header>

    <div class="main-layout">
      <aside class="sidebar">
        <div v-if="activeTab === 'builder'" class="sidebar-content">
          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Estructura</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('tableContainer')" title="Contenedor tabla">
                <IconLayout :size="20" />
                <span>Contenedor</span>
              </button>
              <button class="tool-item" @click="insertSnippet('twoColumns')" title="Dos columnas">
                <IconColumns :size="20" />
                <span>2 Columnas</span>
              </button>
              <button class="tool-item" @click="insertSnippet('threeColumns')" title="Tres columnas">
                <IconColumns :size="20" />
                <span>3 Columnas</span>
              </button>
              <button class="tool-item" @click="insertSnippet('spacer')" title="Espaciador">
                <IconSpacer :size="20" />
                <span>Espacio</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconHeading :size="16" />
              <h3>Contenido</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('heading')" title="Título">
                <IconHeading :size="20" />
                <span>Titulo</span>
              </button>
              <button class="tool-item" @click="insertSnippet('paragraph')" title="Párrafo">
                <IconParagraph :size="20" />
                <span>Texto</span>
              </button>
              <button class="tool-item" @click="insertSnippet('image')" title="Insertar imagen">
                <IconImage :size="20" />
                <span>Imagen</span>
              </button>
              <button class="tool-item" @click="insertSnippet('button')" title="Botón CTA">
                <IconButton :size="20" />
                <span>Boton</span>
              </button>
              <button class="tool-item" @click="insertSnippet('divider')" title="Divisor">
                <IconDivider :size="20" />
                <span>Divisor</span>
              </button>
              <button class="tool-item" @click="insertSnippet('socialIcons')" title="Iconos sociales">
                <IconMailStroke :size="20" />
                <span>Social</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconUpload :size="16" />
              <h3>Archivos</h3>
            </div>
            <button class="action-btn" @click="triggerFileUpload">
              <IconUpload :size="16" />
              <span>Subir Imagen (Base64)</span>
            </button>
            <input 
              type="file" 
              ref="fileInput"
              accept="image/*" 
              style="display: none"
              @change="handleImageUpload"
            />
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconTable :size="16" />
              <h3>Tablas</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('simpleTable')" title="Tabla simple">
                <IconTable :size="20" />
                <span>Simple</span>
              </button>
              <button class="tool-item" @click="insertSnippet('pricingTable')" title="Tabla precios">
                <IconTable :size="20" />
                <span>Precios</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Avanzado</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('heroSection')" title="Seccion hero">
                <IconLayout :size="20" />
                <span>Hero</span>
              </button>
              <button class="tool-item" @click="insertSnippet('testimonial')" title="Testimonio">
                <IconMail :size="20" />
                <span>Testimonio</span>
              </button>
              <button class="tool-item" @click="insertSnippet('ctaBanner')" title="Banner CTA">
                <IconButton :size="20" />
                <span>Banner</span>
              </button>
              <button class="tool-item" @click="insertSnippet('footerTemplate')" title="Footer">
                <IconLayout :size="20" />
                <span>Footer</span>
              </button>
              <button class="tool-item" @click="insertSnippet('videoEmbed')" title="Video">
                <IconImage :size="20" />
                <span>Video</span>
              </button>
              <button class="tool-item" @click="insertSnippet('countdown')" title="Cuenta regresiva">
                <IconLayout :size="20" />
                <span>Cuenta</span>
              </button>
              <button class="tool-item" @click="insertSnippet('listCheck')" title="Lista">
                <IconParagraph :size="20" />
                <span>Lista</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Cajas y Alertas</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('alertBox')" title="Alerta">
                <IconLayout :size="20" />
                <span>Alerta</span>
              </button>
              <button class="tool-item" @click="insertSnippet('infoBox')" title="Informacion">
                <IconInfo :size="20" />
                <span>Info</span>
              </button>
              <button class="tool-item" @click="insertSnippet('successBox')" title="Exito">
                <IconCheckCircle :size="20" />
                <span>Exito</span>
              </button>
              <button class="tool-item" @click="insertSnippet('errorBox')" title="Error">
                <IconLayout :size="20" />
                <span>Error</span>
              </button>
              <button class="tool-item" @click="insertSnippet('featureBox')" title="Feature">
                <IconLayout :size="20" />
                <span>Feature</span>
              </button>
              <button class="tool-item" @click="insertSnippet('productCard')" title="Producto">
                <IconImage :size="20" />
                <span>Producto</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Avanzado</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('socialLinks')" title="Redes">
                <IconMail :size="20" />
                <span>Redes</span>
              </button>
              <button class="tool-item" @click="insertSnippet('contactInfo')" title="Contacto">
                <IconLayout :size="20" />
                <span>Contacto</span>
              </button>
              <button class="tool-item" @click="insertSnippet('barDivider')" title="Barra">
                <IconDivider :size="20" />
                <span>Barra</span>
              </button>
              <button class="tool-item" @click="insertSnippet('imageTextSplit')" title="Imagen-Texto">
                <IconImage :size="20" />
                <span>Img+Texto</span>
              </button>
              <button class="tool-item" @click="insertSnippet('statsRow')" title="Estadisticas">
                <IconLayout :size="20" />
                <span>Stats</span>
              </button>
              <button class="tool-item" @click="insertSnippet('accordion')" title="Acordeon">
                <IconLayout :size="20" />
                <span>FAQ</span>
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Extras</h3>
            </div>
            <div class="tools-grid">
              <button class="tool-item" @click="insertSnippet('avatarRow')" title="Avatar">
                <IconImage :size="20" />
                <span>Avatar</span>
              </button>
              <button class="tool-item" @click="insertSnippet('ratingStars')" title="Estrellas">
                <IconLayout :size="20" />
                <span>Rating</span>
              </button>
              <button class="tool-item" @click="insertSnippet('progressBar')" title="Progreso">
                <IconLayout :size="20" />
                <span>Progreso</span>
              </button>
            </div>
          </div>
        </div>

        <div v-else-if="activeTab === 'templates'" class="sidebar-content">
          <div class="sidebar-section">
            <div class="section-header">
              <IconLayout :size="16" />
              <h3>Templates</h3>
            </div>
            <div class="templates-grid">
              <button 
                v-for="template in templates" 
                :key="template.id"
                class="template-card"
                @click="loadTemplate(template.id)"
              >
                <div class="template-preview" :style="{ background: template.previewColor }">
                  <span>{{ template.icon }}</span>
                </div>
                <span class="template-name">{{ template.name }}</span>
              </button>
            </div>
          </div>
        </div>

        <div v-else-if="activeTab === 'clients'" class="sidebar-content">
          <div class="sidebar-section">
            <div class="section-header">
              <IconMail :size="16" />
              <h3>Clientes de Correo</h3>
            </div>
            <div class="clients-list">
              <div class="client-item">
                <i class="fa-brands fa-google" style="font-size: 20px; color: #EA4335;"></i>
                <span>Gmail</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-microsoft" style="font-size: 20px; color: #00A4EF;"></i>
                <span>Outlook</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-yahoo" style="font-size: 20px; color: #410093;"></i>
                <span>Yahoo</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-apple" style="font-size: 20px;"></i>
                <span>Apple Mail</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-google" style="font-size: 20px; color: #EA4335;"></i>
                <span>Gmail App</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-apple" style="font-size: 20px;"></i>
                <span>iOS Mail</span>
                <div class="client-badge support">Soporta</div>
              </div>
              <div class="client-item">
                <i class="fa-brands fa-android" style="font-size: 20px; color: #3DDC84;"></i>
                <span>Android</span>
                <div class="client-badge support">Soporta</div>
              </div>
            </div>
          </div>

          <div class="sidebar-section">
            <div class="section-header">
             
            </div>
            <div class="stats-grid">
              
            </div>
          </div>
        </div>

          <div v-else-if="activeTab === 'about'" class="sidebar-content">
            <div class="about-section">
              <div class="about-logo">
                <IconLogo :size="48" />
              </div>
              <h2 class="about-title">Mail Builder</h2>
              <p class="about-version">Version 1.0.0</p>
              <p class="about-description">
                Herramienta profesional para crear emails HTML compatibles con todos los clientes de correo.
              </p>
              
              <div class="about-features">
                <div class="feature-item">
                  <IconCheckCircle :size="16" />
                  <span>Editor HTML en vivo</span>
                </div>
                <div class="feature-item">
                  <IconCheckCircle :size="16" />
                  <span>Templates predisenados</span>
                </div>
                <div class="feature-item">
                  <IconCheckCircle :size="16" />
                  <span>Compatible con todos los clientes</span>
                </div>
                <div class="feature-item">
                  <IconCheckCircle :size="16" />
                  <span>Exportacion multiple</span>
                </div>
              </div>


              <div class="about-contact">
                <h4>Contacto</h4>
                <p class="contact-text">luigiadduccidev@gmail.com</p>
                <p class="contact-text"><b>Github:</b> LuigiValentino</p>
                <br>
                <p class="contact-text">Para encargos y desarollo a medida: arcynox.software@gmail.com</p>
              </div>
            </div>
          </div>
        </aside>

      <main class="editor-area">
        <div class="panels">
          <div class="panel editor-panel">
            <div class="panel-header">
              <div class="panel-title-wrap">
                <IconCode :size="16" />
                <span class="panel-title">Editor HTML</span>
              </div>
              <button class="panel-btn" @click="resetTemplate" title="Restablecer">
                <IconRefresh :size="16" />
              </button>
            </div>
            <div class="panel-content">
              <CodeEditor v-model="htmlContent" />
            </div>
          </div>

          <div class="panel preview-panel">
            <div class="panel-header">
              <div class="panel-title-wrap">
                <IconEye :size="16" />
                <span class="panel-title">Vista Previa</span>
              </div>
              <div class="panel-actions">
                <button class="panel-btn" @click="refreshPreview" title="Actualizar">
                  <IconRefresh :size="16" />
                </button>
                <button class="panel-btn" @click="openInNewTab" title="Nueva pestaña">
                  <IconExternal :size="16" />
                </button>
              </div>
            </div>
            <div class="panel-content">
              <LivePreview :htmlContent="htmlContent" />
            </div>
          </div>
        </div>
      </main>
    </div>

    <footer class="footer">
      <button class="rules-toggle" @click="showRules = !showRules">
        <IconBook :size="16" />
        <span>{{ showRules ? 'Ocultar' : 'Ver' }} Reglas</span>
      </button>
      <div class="footer-info">
        <IconCheckCircle :size="14" />
        <span>Todo el codigo se genera inline - Compatible con todos los clientes</span>
      </div>
    </footer>

    <RuleGuide v-if="showRules" />

    <ExportModal 
      :show="showExportModal" 
      :htmlContent="htmlContent"
      @close="showExportModal = false"
    />
  </div>
</template>

<script setup>
import { ref, markRaw } from 'vue'
import CodeEditor from './components/CodeEditor.vue'
import LivePreview from './components/LivePreview.vue'
import RuleGuide from './components/RuleGuide.vue'
import ExportModal from './components/ExportModal.vue'
import IconMail from './components/icons/IconMail.vue'
import IconLayout from './components/icons/IconLayout.vue'
import IconTable from './components/icons/IconTable.vue'
import IconColumns from './components/icons/IconColumns.vue'
import IconSpacer from './components/icons/IconSpacer.vue'
import IconHeading from './components/icons/IconHeading.vue'
import IconParagraph from './components/icons/IconParagraph.vue'
import IconImage from './components/icons/IconImage.vue'
import IconButton from './components/icons/IconButton.vue'
import IconDivider from './components/icons/IconDivider.vue'
import IconUpload from './components/icons/IconUpload.vue'
import IconCopy from './components/icons/IconCopy.vue'
import IconDownload from './components/icons/IconDownload.vue'
import IconRefresh from './components/icons/IconRefresh.vue'
import IconExternal from './components/icons/IconExternal.vue'
import IconMailStroke from './components/icons/IconMailStroke.vue'
import IconGmail from './components/icons/IconGmail.vue'
import IconOutlook from './components/icons/IconOutlook.vue'
import IconYahoo from './components/icons/IconYahoo.vue'
import IconCode from './components/icons/IconCode.vue'
import IconEye from './components/icons/IconEye.vue'
import IconBook from './components/icons/IconBook.vue'
import IconCheckCircle from './components/icons/IconCheckCircle.vue'
import IconLogo from './components/icons/IconLogo.vue'
import IconInfo from './components/icons/IconInfo.vue'
import IconSettings from './components/icons/IconSettings.vue'
import { baseTemplate, codeSnippets, templates } from './utils/emailRules.js'
import { copyToClipboard } from './utils/exportGuides.js'

const htmlContent = ref(baseTemplate)
const showExportModal = ref(false)
const showRules = ref(false)
const fileInput = ref(null)
const activeTab = ref('builder')

const tabs = [
  { id: 'builder', label: 'Constructor', icon: markRaw(IconLayout) },
  { id: 'templates', label: 'Templates', icon: markRaw(IconTable) },
  { id: 'clients', label: 'Clientes', icon: markRaw(IconMail) },
  { id: 'about', label: 'Acerca de', icon: markRaw(IconInfo) }
]

const resetTemplate = () => {
  if (confirm('¿Restablecer al template inicial?')) {
    htmlContent.value = baseTemplate
  }
}

const insertSnippet = (type) => {
  const snippet = codeSnippets[type]
  if (snippet) {
    htmlContent.value = htmlContent.value + '\n' + snippet
  }
}

const loadTemplate = (templateId) => {
  const template = templates.find(t => t.id === templateId)
  if (template) {
    htmlContent.value = template.code
  }
}

const triggerFileUpload = () => {
  fileInput.value.click()
}

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target.result
      const imgTag = `\n<img src="${base64}" alt="Imagen" width="100%" style="display: block; max-width: 100%; height: auto;">`
      htmlContent.value = htmlContent.value + imgTag
    }
    reader.readAsDataURL(file)
  }
  event.target.value = ''
}

const copyHtml = async () => {
  const success = await copyToClipboard(htmlContent.value)
  if (success) {
    alert('Codigo copiado al portapapeles!')
  }
}

const refreshPreview = () => {}

const openInNewTab = () => {
  const blob = new Blob([htmlContent.value], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  window.open(url, '_blank')
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #0f0f12;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background: #18181b;
  border-bottom: 1px solid #27272a;
  height: 56px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 32px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon-wrap {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.logo h1 {
  font-size: 16px;
  font-weight: 600;
  color: #fafafa;
  letter-spacing: -0.02em;
}

.header-tabs {
  display: flex;
  gap: 4px;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: #71717a;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-item:hover {
  color: #a1a1aa;
  background: #27272a;
}

.tab-item.active {
  color: #fafafa;
  background: #27272a;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  color: #e4e4e7;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.header-btn:hover {
  background: #3f3f46;
  border-color: #52525b;
}

.header-btn.primary {
  background: #6366f1;
  border-color: #6366f1;
  color: white;
}

.header-btn.primary:hover {
  background: #4f46e5;
  border-color: #4f46e5;
}

.main-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.sidebar {
  width: 280px;
  background: #18181b;
  border-right: 1px solid #27272a;
  overflow-y: auto;
  flex-shrink: 0;
}

.sidebar-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #71717a;
}

.section-header h3 {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 14px 10px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  color: #a1a1aa;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tool-item:hover {
  background: #3f3f46;
  border-color: #52525b;
  color: #fafafa;
}

.tool-item:active {
  transform: scale(0.98);
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 14px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  color: #e4e4e7;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.action-btn:hover {
  background: #3f3f46;
  border-color: #52525b;
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.template-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.template-card:hover {
  background: #3f3f46;
  border-color: #6366f1;
}

.template-preview {
  width: 100%;
  height: 48px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.template-name {
  font-size: 11px;
  font-weight: 500;
  color: #a1a1aa;
  text-align: center;
}

.clients-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.client-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 13px;
}

.client-badge {
  margin-left: auto;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
}

.client-badge.support {
  background: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #6366f1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 11px;
  color: #71717a;
}

.editor-area {
  flex: 1;
  padding: 16px;
  overflow: hidden;
}

.panels {
  display: flex;
  gap: 16px;
  height: 100%;
}

.panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #18181b;
  border-radius: 10px;
  border: 1px solid #27272a;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: #1f1f23;
  border-bottom: 1px solid #27272a;
}

.panel-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #a1a1aa;
}

.panel-title {
  font-size: 13px;
  font-weight: 500;
}

.panel-actions {
  display: flex;
  gap: 6px;
}

.panel-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: #71717a;
  cursor: pointer;
  transition: all 0.15s ease;
}

.panel-btn:hover {
  background: #27272a;
  color: #e4e4e7;
}

.panel-content {
  flex: 1;
  overflow: hidden;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background: #18181b;
  border-top: 1px solid #27272a;
  flex-shrink: 0;
}

.rules-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  color: #a1a1aa;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.rules-toggle:hover {
  background: #3f3f46;
  color: #fafafa;
}

.footer-info {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #52525b;
  font-size: 12px;
}

.about-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px 10px;
}

.about-logo {
  margin-bottom: 16px;
}

.about-title {
  margin: 0 0 4px 0;
  font-size: 20px;
  font-weight: 700;
  color: #fafafa;
}

.about-version {
  margin: 0 0 16px 0;
  font-size: 12px;
  color: #71717a;
}

.about-description {
  margin: 0 0 24px 0;
  font-size: 13px;
  color: #a1a1aa;
  line-height: 1.5;
}

.about-features {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #27272a;
  border-radius: 8px;
  font-size: 13px;
  color: #e4e4e7;
}

.feature-item svg {
  color: #22c55e;
}

.about-tech {
  width: 100%;
  margin-bottom: 24px;
}

.about-tech h4 {
  margin: 0 0 12px 0;
  font-size: 12px;
  font-weight: 600;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.tech-tags {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
}

.tech-tag {
  padding: 6px 12px;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  font-size: 12px;
  color: #a1a1aa;
}

.about-contact {
  width: 100%;
}

.about-contact h4 {
  margin: 0 0 8px 0;
  font-size: 12px;
  font-weight: 600;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.contact-text {
  margin: 0;
  font-size: 13px;
  color: #71717a;
}

@media (max-width: 1024px) {
  .main-layout {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
    border-right: none;
    border-bottom: 1px solid #27272a;
    max-height: 300px;
  }
  
  .sidebar-content {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .sidebar-section {
    flex: 1;
    min-width: 200px;
  }
  
  .panels {
    flex-direction: column;
  }
  
  .panel {
    min-height: 300px;
  }
}

@media (max-width: 768px) {
  .header h1 {
    display: none;
  }
  
  .header-tabs {
    display: none;
  }
  
  .tools-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>