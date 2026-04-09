<template>
  <div class="rule-guide" :class="{ open: isOpen }">
    <button class="toggle-btn" @click="isOpen = !isOpen">
      <IconBook :size="18" class="toggle-icon" />
      <span class="toggle-text">Reglas de Email HTML</span>
      <svg class="arrow" :class="{ rotated: isOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="6 9 12 15 18 9"/>
      </svg>
    </button>
    
    <div class="guide-content scrollbar" v-show="isOpen">
      <div class="rule-section">
        <h3>
          <IconHelpCircle :size="16" />
          Concepto Base
        </h3>
        <p>Los emails HTML no se renderizan como páginas web modernas. Cada cliente de email tiene su propio motor de renderizado, muchos de ellos limitados o antiguos.</p>
        
        <div class="clients">
          <span class="client-tag">Gmail</span>
          <span class="client-tag">Outlook</span>
          <span class="client-tag">Apple Mail</span>
          <span class="client-tag">Yahoo</span>
        </div>
        
        <div class="warning">
          <IconAlert :size="16" class="warning-icon" />
          <span>Outlook usa el motor de Word para renderizar HTML</span>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconLayoutSimple :size="16" />
          Layout con Tablas
        </h3>
        <p>Olvídate de los &lt;divs&gt; y flexbox. El layout se construye con tablas:</p>
        
        <div class="code-example">
          <code>&lt;table&gt; para estructura&lt;/table&gt;</code>
        </div>
        
        <div class="do-dont">
          <div class="do">
            <IconCheckCircle :size="14" />
            <span>Correcto</span>
            <code>&lt;table&gt;&lt;tr&gt;&lt;td&gt;Contenido&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code>
          </div>
          <div class="dont">
            <IconX :size="14" />
            <span>Incorrecto</span>
            <code>&lt;div class="container"&gt;Contenido&lt;/div&gt;</code>
          </div>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconLayout :size="16" />
          CSS Inline
        </h3>
        <p>Los estilos en bloque &lt;style&gt; pueden ser eliminados por algunos clientes. Usa estilos inline:</p>
        
        <div class="code-example">
          <code>&lt;td style="color: red; font-size: 18px;"&gt;Texto&lt;/td&gt;</code>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconLayout :size="16" />
          Diseño Responsive
        </h3>
        <p>Las media queries tienen soporte limitado. Usa tablas fluidas:</p>
        
        <div class="code-example">
          <code>&lt;table width="100%" style="max-width: 600px;"&gt;</code>
        </div>
        
        <p class="note">No uses: flexbox, grid, position absolute</p>
      </div>

      <div class="rule-section">
        <h3>
          <IconImage :size="16" />
          Imagenes
        </h3>
        <ul>
          <li>Usa URLs absolutas (ej: <code>https://...</code>)</li>
          <li>Define siempre el ancho</li>
          <li>Usa <code>display: block</code> para evitar espacios</li>
          <li>Los clientes suelen bloquear imágenes por defecto</li>
        </ul>
        
        <div class="code-example">
          <code>&lt;img src="..." width="200" style="display:block;"&gt;</code>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconButton :size="16" />
          Botones (CTA)
        </h3>
        <p>No uses &lt;button&gt;. Simula botones con tablas:</p>
        
        <div class="code-example">
          <pre>&lt;table&gt;
  &lt;tr&gt;
    &lt;td bgcolor="#007BFF" style="padding: 12px 20px;"&gt;
      &lt;a href="#" style="color:#fff; text-decoration:none;"&gt;
        Comprar ahora
      &lt;/a&gt;
    &lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconAlert :size="16" />
          Que NO Funciona
        </h3>
        <div class="dont-list">
          <span>JavaScript</span>
          <span>Formularios</span>
          <span>Animaciones complejas</span>
          <span>Fuentes externas</span>
          <span>Videos</span>
        </div>
      </div>

      <div class="rule-section">
        <h3>
          <IconCheckCircle :size="16" />
          Testing Obligatorio
        </h3>
        <p>El mismo email se ve diferente en cada cliente. Prueba en:</p>
        
        <div class="clients">
          <span class="client-tag">Gmail Web</span>
          <span class="client-tag">Gmail App</span>
          <span class="client-tag">Outlook Desktop</span>
          <span class="client-tag">Outlook Web</span>
          <span class="client-tag">Apple Mail</span>
          <span class="client-tag">Yahoo Mail</span>
        </div>
        
        <p class="tools">Herramientas: Litmus, Email on Acid</p>
      </div>

      <div class="rule-section">
        <h3>
          <IconBook :size="16" />
          Stack Recomendado
        </h3>
        <div class="stack-list">
          <div class="stack-item">
            <span class="stack-name">MJML</span>
            <span class="stack-desc">Genera HTML compatible automaticamente</span>
          </div>
          <div class="stack-item">
            <span class="stack-name">Maizzle</span>
            <span class="stack-desc">Moderno y optimizado para emails</span>
          </div>
          <div class="stack-item">
            <span class="stack-name">Templates</span>
            <span class="stack-desc">Mailchimp, Foundation, etc.</span>
          </div>
        </div>
      </div>

      <div class="rule-section tl-dr">
        <h3>
          <IconCheckCircle :size="16" />
          TL;DR
        </h3>
        <ul>
          <li>Tablas para layout</li>
          <li>CSS inline</li>
          <li>Nada de JS</li>
          <li>Compatibilidad mayor que estetica</li>
          <li>Testing obligatorio</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import IconBook from './icons/IconBook.vue'
import IconLayoutSimple from './icons/IconLayoutSimple.vue'
import IconCheckCircle from './icons/IconCheckCircle.vue'
import IconAlert from './icons/IconAlert.vue'
import IconImage from './icons/IconImage.vue'
import IconButton from './icons/IconButton.vue'
import IconX from './icons/IconX.vue'
import IconLayout from './icons/IconLayout.vue'
import IconHelpCircle from './icons/IconHelpCircle.vue'

const isOpen = ref(false)
</script>

<style scoped>
.rule-guide {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-light);
  transition: all 0.3s ease;
}

.rule-guide.open {
  height: 400px;
}

.toggle-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 20px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.toggle-btn:hover {
  background: var(--bg-card);
}

.toggle-icon {
  color: var(--accent-color);
}

.toggle-text {
  flex: 1;
  text-align: left;
}

.arrow {
  transition: transform 0.3s;
  color: var(--text-muted);
}

.arrow.rotated {
  transform: rotate(180deg);
}

.guide-content {
  height: calc(100% - 48px);
  overflow-y: auto;
  padding: 0 20px 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  align-content: start;
}

.rule-section {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 16px;
}

.rule-section h3 {
  font-size: 14px;
  font-weight: 600;
  color: var(--accent-color);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.rule-section p {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 10px;
}

.rule-section ul {
  margin: 0;
  padding-left: 20px;
}

.rule-section li {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 6px;
}

.clients {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.client-tag {
  padding: 4px 10px;
  background: var(--bg-primary);
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.warning {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: rgba(245, 158, 11, 0.15);
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 6px;
  margin-top: 10px;
}

.warning-icon {
  color: var(--warning-color);
}

.warning span:last-child {
  color: var(--warning-color);
  font-size: 13px;
}

.code-example {
  background: var(--bg-primary);
  border-radius: 6px;
  padding: 12px;
  margin: 10px 0;
  overflow-x: auto;
}

.code-example code,
.code-example pre {
  color: #7ee787;
  font-size: 12px;
  font-family: 'Fira Code', monospace;
  white-space: pre-wrap;
  word-break: break-all;
}

.do-dont {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.do, .dont {
  padding: 10px;
  border-radius: 6px;
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.do {
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.do span {
  color: var(--success-color);
  font-weight: 600;
}

.dont {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.dont span {
  color: var(--danger-color);
  font-weight: 600;
}

.do code, .dont code {
  font-family: monospace;
  color: var(--text-secondary);
  font-size: 11px;
}

.note {
  color: #f85149 !important;
  font-size: 12px !important;
  margin-top: 8px !important;
}

.dont-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dont-list span {
  padding: 6px 12px;
  background: rgba(248, 81, 73, 0.15);
  border-radius: 4px;
  font-size: 12px;
  color: #f85149;
}

.tools {
  color: #8b949e !important;
  font-size: 12px !important;
  margin-top: 10px !important;
}

.stack-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stack-item {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: baseline;
}

.stack-name {
  padding: 4px 10px;
  background: #58a6ff;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
}

.stack-desc {
  color: #8b949e;
  font-size: 12px;
}

.tl-dr {
  grid-column: 1 / -1;
}

.tl-dr ul {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.tl-dr li {
  padding: 6px 12px;
  background: rgba(88, 166, 255, 0.15);
  border-radius: 4px;
  color: #58a6ff;
  font-weight: 500;
}

@media (max-width: 768px) {
  .guide-content {
    grid-template-columns: 1fr;
  }
  
  .rule-guide.open {
    height: 500px;
  }
}
</style>