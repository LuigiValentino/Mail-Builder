# Mail Builder

Herramienta profesional para crear emails HTML compatibles con todos los clientes de correo.

## Características

- **Editor HTML en vivo** con syntax highlighting (CodeMirror)
- **40+ componentes** organizados por categorías
- **10 templates** prediseñados para diferentes tipos de emails
- **Vista previa en tiempo real**
- **Exportación** múltiple (descargar HTML, copiar al portapapeles)
- **Guías por cliente** de email (Gmail, Outlook, Yahoo, Mailchimp, etc.)
- **Reglas de email HTML** integradas
- **Logos oficiales** de clientes de correo

## Instalación

```bash
# Clonar el repositorio
git clone <repo-url>

# Entrar al directorio
cd mail-marketing

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## Uso

1. **Constructor**: Arrastra y suelta componentes en el editor
2. **Templates**: Elige un template prediseñado como punto de partida
3. **Clientes**: Verifica compatibilidad con diferentes clientes de correo
4. **Exportar**: Descarga tu email o copia el código

### Componentes Disponibles

- **Estructura**: Contenedor, Columnas, Espaciadores
- **Contenido**: Títulos, Párrafos, Imágenes, Botones, Divisores
- **Cajas y Alertas**: Alertas, Info, Éxito, Error, Features, Productos
- **Avanzado**: Hero, Testimonios, CTAs, Footers, Videos, Countdowns, Listas
- **Extras**: Avatares, Ratings, Barras de progreso

### Templates Incluidos

1. Bienvenida
2. Newsletter
3. Promoción
4. Confirmación de orden
5. Lanzamiento de producto
6. Encuesta
7. Webinar
8. Restablecer contraseña
9. Gracias por tu compra
10. Invitación a evento

## Tecnologías

- Vue 3
- Vite
- CodeMirror 6

## Deploy

### Vercel

```bash
npm run build
# Subir carpeta 'dist' a Vercel
```

### Netlify

```bash
npm run build
# Arrastrar carpeta 'dist' a Netlify
```

### GitHub Pages

```bash
npm run build
# Subir contenido de 'dist' a branch gh-pages
```

## Compatibilidad

El código generado es compatible con:
- Gmail (Web y App)
- Outlook (Desktop y Web)
- Yahoo Mail
- Apple Mail
- iOS Mail
- Android Mail

## Licencia

MIT License - lihat archivo LICENSE para más detalles.