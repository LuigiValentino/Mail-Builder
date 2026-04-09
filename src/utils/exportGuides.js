export const exportGuides = {
  gmail: {
    name: 'Gmail',
    icon: '📧',
    steps: [
      {
        title: 'Desde Gmail Web',
        items: [
          'Abre Gmail y haz clic en "Redactar" (escribir)',
          'En la ventana de composición, haz clic en el icono de tres puntos (más opciones)',
          'Selecciona "Insertar HTML"',
          'Copia y pega tu código HTML en el campo de texto',
          'Haz clic en "Insertar"',
          'El email se mostrará como diseño visual'
        ]
      },
      {
        title: 'Desde Gmail App (Android/iOS)',
        items: [
          'Gmail mobile no soporta HTML personalizado directamente',
          'Usa la versión web desde el navegador móvil o',
          'Envía el HTML a tu cuenta y ábrelo en desktop'
        ]
      },
      {
        title: 'Notas importantes',
        items: [
          'Gmail puede eliminar estilos en bloque <style>',
          'Asegúrate de tener estilos inline',
          'Las imágenes Base64 pueden no renderizar en algunos casos',
          'Usa URLs absolutas para mejores resultados'
        ]
      }
    ],
    tips: [
      'Usa direcciones de remitente verificadas',
      'Evita excesivas imágenes - Gmail las bloquea por defecto',
      'Incluye texto alternativo en imágenes'
    ]
  },

  outlook: {
    name: 'Outlook',
    icon: '📅',
    steps: [
      {
        title: 'Outlook Desktop (Windows/Mac)',
        items: [
          'Abre Outlook y crea un nuevo mensaje',
          'En la barra de herramientas, busca "Insertar como HTML"',
          'Si no ves la opción: Archivo > Opciones > Correo > Compositor',
          'Copia todo el código HTML y pégalo directamente en el cuerpo del mensaje',
          'Para insertar archivo HTML: Insertar > Elemento > Como archivo HTML'
        ]
      },
      {
        title: 'Outlook.com / Hotmail',
        items: [
          'Inicia sesión en outlook.com o hotmail.com',
          'Crea un nuevo mensaje',
          'Haz clic en el icono de "Más opciones de composición" (tres puntos)',
          'Selecciona "Insertar HTML"',
          'Pega tu código y acepta'
        ]
      },
      {
        title: 'Outlook App (Mobile)',
        items: [
          'Las apps móviles no soportan HTML personalizado',
          'Usa la versión web para insertar HTML'
        ]
      },
      {
        title: 'Outlook para Microsoft 365',
        items: [
          'Archivo > Nuevo > Elemento nuevo',
          'Como HTML (requires add-in o método alternativo)',
          'Método alternativo: guarda tu HTML como .htm y arrástralo al cuerpo del email'
        ]
      }
    ],
    tips: [
      'Outlook usa el motor de Word - usa tablas para layout',
      'Evita flexbox y grid',
      'Verifica en Outlook Windows desktop específicamente',
      'Los estilos inline son obligatorios'
    ]
  },

  appleMail: {
    name: 'Apple Mail',
    icon: '🍎',
    steps: [
      {
        title: 'Mac (Mail app)',
        items: [
          'Abre la app Mail en tu Mac',
          'Crea un nuevo mensaje',
          'Selecciona "Formato" > "Rich Text" si está en plain text',
          'Copia el código HTML y pégalo en el cuerpo',
          'También puedes: Editar > Insertar > Archivo HTML...',
          'Selecciona tu archivo .html y se insertará como diseño'
        ]
      },
      {
        title: 'iPhone / iPad (Mail app)',
        items: [
          'Abre Mail y crea un nuevo mensaje',
          'Copia tu código HTML',
          'Pega en el cuerpo del mensaje',
          'En iOS el rendering puede variar'
        ]
      },
      {
        title: 'iCloud.com',
        items: [
          'Inicia sesión en icloud.com/mail',
          'Redacta un nuevo mensaje',
          'Copia y pega el HTML en el cuerpo',
          'Solo disponible en versión desktop'
        ]
      }
    ],
    tips: [
      'Apple Mail tiene excelente soporte para CSS',
      'Soporta media queries para responsive',
      'Las fuentes personalizadas pueden tener limitaciones',
      'Buen soporte para imágenes inline/Base64'
    ]
  },

  yahoo: {
    name: 'Yahoo Mail',
    icon: '📮',
    steps: [
      {
        title: 'Yahoo Mail Web',
        items: [
          'Inicia sesión en mail.yahoo.com',
          'Haz clic en "Redactar"',
          'En la composición, busca el icono de código HTML',
          'Si no lo ves, haz clic en el menú de tres puntos',
          'Selecciona "Insertar HTML"',
          'Pega tu código y acepta'
        ]
      },
      {
        title: 'Yahoo Mail App',
        items: [
          'La app móvil no soporta HTML directo',
          'Usa la versión web desde el navegador'
        ]
      },
      {
        title: 'Nota sobre imágenes',
        items: [
          'Yahoo bloquea imágenes externas por defecto',
          'Usa imágenes embebidas (Base64) o hélasas primero',
          'Los usuarios deben "mostrar imágenes" manualmente'
        ]
      }
    ],
    tips: [
      'Yahoo es muy estricto con estilos',
      'Todo CSS debe ser inline',
      'Evita <style> en <head>',
      'Usa tablas para cualquier estructura'
    ]
  },

  hotmail: {
    name: 'Hotmail / Live',
    icon: '🔥',
    steps: [
      {
        title: 'Hotmail.com / Live.com / Outlook.com',
        items: [
          'Todos usan el mismo motor que outlook.com',
          'Ver pasos en guía de Outlook.com arriba',
          'URL: https://outlook.live.com/mail/0/inbox',
          ' mismos pasos de "Insertar HTML"'
        ]
      },
      {
        title: 'Hotmail en Windows 10 (Mail app)',
        items: [
          'La app de Windows 10 Mail tiene soporte limitado',
          'Mejor usar la versión web',
          'También puedes enviar el HTML como archivo adjunto'
        ]
      }
    ],
    tips: [
      'Compatible con los mismos estándares de Outlook.com',
      'Bloquea JS completamente',
      'Los formularios no funcionan',
      'Soporta imágenes pero requiere autorización del usuario'
    ]
  }
};

export const exportToFile = (htmlContent, filename = 'email.html') => {
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  }
};