export const baseTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email</title>
</head>
<body style="margin:0; padding:0; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px;">
        
        <!-- Contenedor principal -->
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 8px;">
          
          <!-- Header -->
          <tr>
            <td style="padding: 30px 20px; text-align: center; border-bottom: 1px solid #e0e0e0;">
              <h1 style="margin: 0; color: #333333; font-size: 24px; font-family: Arial, sans-serif;">Tu Marca</h1>
            </td>
          </tr>

          <!-- Contenido principal -->
          <tr>
            <td style="padding: 30px 20px;">
              <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 20px; font-family: Arial, sans-serif;">¡Hola!</h2>
              <p style="margin: 0 0 15px 0; color: #666666; font-size: 16px; line-height: 1.5; font-family: Arial, sans-serif;">
                Este es un ejemplo de email compatible con todos los clientes de correo.
              </p>
              <p style="margin: 0; color: #666666; font-size: 16px; line-height: 1.5; font-family: Arial, sans-serif;">
                Edita este contenido según tus necesidades.
              </p>
            </td>
          </tr>

          <!-- Botón CTA -->
          <tr>
            <td align="center" style="padding: 0 20px 30px 20px;">
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td bgcolor="#007BFF" style="border-radius: 6px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 14px 28px; color: #ffffff; text-decoration: none; font-size: 16px; font-family: Arial, sans-serif; font-weight: bold;">
                      Click aquí
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px; text-align: center; border-top: 1px solid #e0e0e0; background-color: #f9f9f9; border-radius: 0 0 8px 8px;">
              <p style="margin: 0; color: #999999; font-size: 12px; font-family: Arial, sans-serif;">
                © 2024 Tu Empresa. Todos los derechos reservados.
              </p>
              <p style="margin: 8px 0 0 0; color: #999999; font-size: 12px; font-family: Arial, sans-serif;">
                <a href="https://tu-sitio.com/unsubscribe" style="color: #007BFF; text-decoration: underline;">Cancelar suscripción</a>
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;

export const codeSnippets = {
  tableContainer: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px;">
        <!-- contenido aqui -->
      </table>
    </td>
  </tr>
</table>`,

  tableRow: `<tr>
  <td style="padding: 20px;">
    <!-- contenido aqui -->
  </td>
</tr>`,

  image: `<img src="https://placehold.co/600x300/f4f4f5/71717a?text=Tu+Imagen" alt="Imagen" width="100%" style="display: block; max-width: 100%; height: auto; border-radius: 8px;">`,

  button: `<table cellpadding="0" cellspacing="0">
  <tr>
    <td bgcolor="#6366f1" style="border-radius: 8px; padding: 0;">
      <a href="https://tu-sitio.com" style="display: block; padding: 14px 28px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">
        Tu texto aqui
      </a>
    </td>
  </tr>
</table>`,

  heading: `<h2 style="margin: 0 0 15px 0; color: #18181b; font-size: 24px; font-weight: 600; font-family: Arial, sans-serif;">Titulo Principal</h2>`,

  paragraph: `<p style="margin: 0 0 15px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">Tu texto aqui</p>`,

  divider: `<tr>
  <td style="padding: 20px 0;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="border-top: 1px solid #e4e4e7; height: 1px;"></td>
      </tr>
    </table>
  </td>
</tr>`,

  spacer: `<tr>
  <td style="height: 30px; font-size: 0; line-height: 0;">&nbsp;</td>
</tr>`,

  twoColumns: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="48%" style="padding-right: 4%; vertical-align: top;">
            Columna 1
          </td>
          <td width="48%" style="padding-left: 4%; vertical-align: top;">
            Columna 2
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  threeColumns: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="32%" style="padding-right: 2%; vertical-align: top;">
            Columna 1
          </td>
          <td width="32%" style="padding-left: 1%; padding-right: 1%; vertical-align: top;">
            Columna 2
          </td>
          <td width="32%" style="padding-left: 2%; vertical-align: top;">
            Columna 3
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  socialIcons: `<table cellpadding="0" cellspacing="0">
  <tr>
    <td style="text-align: center; padding: 20px;">
      <a href="#" style="display: inline-block; margin: 0 8px;">
        <img src="https://cdn-icons-png.flaticon.com/32/2111/2111463.png" alt="Facebook" width="32" height="32">
      </a>
      <a href="#" style="display: inline-block; margin: 0 8px;">
        <img src="https://cdn-icons-png.flaticon.com/32/2111/2111499.png" alt="Twitter" width="32" height="32">
      </a>
      <a href="#" style="display: inline-block; margin: 0 8px;">
        <img src="https://cdn-icons-png.flaticon.com/32/2111/2111497.png" alt="Instagram" width="32" height="32">
      </a>
    </td>
  </tr>
</table>`,

  simpleTable: `<table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden;">
  <tr>
    <td style="padding: 12px; background: #f4f4f5; font-weight: bold; border-bottom: 1px solid #e4e4e7;">Columna 1</td>
    <td style="padding: 12px; background: #f4f4f5; font-weight: bold; border-bottom: 1px solid #e4e4e7;">Columna 2</td>
  </tr>
  <tr>
    <td style="padding: 12px; border-bottom: 1px solid #e4e4e7;">Dato 1</td>
    <td style="padding: 12px; border-bottom: 1px solid #e4e4e7;">Dato 2</td>
  </tr>
  <tr>
    <td style="padding: 12px;">Dato 3</td>
    <td style="padding: 12px;">Dato 4</td>
  </tr>
</table>`,

  pricingTable: `<table width="100%" cellpadding="0" cellspacing="0" style="background: #fafafa; border-radius: 12px; border: 1px solid #e4e4e7;">
  <tr>
    <td style="padding: 30px; text-align: center;">
      <h3 style="margin: 0 0 10px 0; color: #18181b; font-size: 20px;">Plan Basic</h3>
      <p style="margin: 0 0 20px 0; color: #6366f1; font-size: 32px; font-weight: bold;">$19<span style="font-size: 16px; color: #71717a;">/mes</span></p>
      <ul style="margin: 0 0 20px 0; padding: 0; list-style: none; color: #52525b;">
        <li style="padding: 8px 0;">Caracteristica 1</li>
        <li style="padding: 8px 0;">Caracteristica 2</li>
        <li style="padding: 8px 0;">Caracteristica 3</li>
      </ul>
      <table cellpadding="0" cellspacing="0">
        <tr>
          <td bgcolor="#6366f1" style="border-radius: 6px;">
            <a href="#" style="display: block; padding: 12px 24px; color: #ffffff; text-decoration: none; font-weight: 600;">Suscribete</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  heroSection: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 40px 20px; text-align: center; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);">
      <h1 style="margin: 0 0 12px 0; color: #ffffff; font-size: 32px; font-weight: 700; font-family: Arial, sans-serif;">Titulo Principal</h1>
      <p style="margin: 0 0 24px 0; color: #ffffff; font-size: 18px; opacity: 0.9; font-family: Arial, sans-serif;">Subtitulo o descripcion breve</p>
      <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
        <tr>
          <td bgcolor="#ffffff" style="border-radius: 8px; padding: 0;">
            <a href="#" style="display: block; padding: 14px 32px; color: #6366f1; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Call to Action</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  testimonial: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 30px; background: #f9fafb; border-radius: 12px;">
      <p style="margin: 0 0 20px 0; color: #52525b; font-size: 16px; font-style: italic; line-height: 1.6; font-family: Arial, sans-serif;">"Esta es una cita o testimonio de un cliente. Puedo incluir aqui opiniones sobre el producto o servicio."</p>
      <table cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-right: 12px;">
            <img src="https://placehold.co/48x48/6366f1/ffffff?text=JD" alt="Avatar" width="48" height="48" style="border-radius: 50%;">
          </td>
          <td>
            <p style="margin: 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Juan Perez</p>
            <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">CEO, Empresa</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  ctaBanner: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 30px; text-align: center; background: #f4f4f5; border-radius: 12px; border: 2px dashed #d4d4d8;">
      <h3 style="margin: 0 0 12px 0; color: #18181b; font-size: 20px; font-weight: 600; font-family: Arial, sans-serif;">No te pierdas esta oferta</h3>
      <p style="margin: 0 0 20px 0; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">Descripcion breve de la promocion</p>
      <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
        <tr>
          <td bgcolor="#6366f1" style="border-radius: 6px; padding: 0;">
            <a href="#" style="display: block; padding: 12px 24px; color: #ffffff; text-decoration: none; font-weight: 600; font-family: Arial, sans-serif;">Aprovecha Ahora</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  footerTemplate: `<table width="100%" cellpadding="0" cellspacing="0" style="background: #18181b;">
  <tr>
    <td style="padding: 40px 20px; text-align: center;">
      <table cellpadding="0" cellspacing="0" style="margin: 0 auto 20px;">
        <tr>
          <td style="padding: 0 8px;"><a href="#"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111463.png" alt="Facebook" width="32"></a></td>
          <td style="padding: 0 8px;"><a href="#"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111499.png" alt="Twitter" width="32"></a></td>
          <td style="padding: 0 8px;"><a href="#"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111497.png" alt="Instagram" width="32"></a></td>
          <td style="padding: 0 8px;"><a href="#"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111428.png" alt="LinkedIn" width="32"></a></td>
        </tr>
      </table>
      <p style="margin: 0 0 12px 0; color: #a1a1aa; font-size: 14px; font-family: Arial, sans-serif;"><a href="#" style="color: #a1a1aa; text-decoration: underline;">Privacidad</a> | <a href="#" style="color: #a1a1aa; text-decoration: underline;">Terminos</a> | <a href="#" style="color: #a1a1aa; text-decoration: underline;">Unsubscribe</a></p>
      <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">© 2024 Tu Empresa. Todos los derechos reservados.</p>
      <p style="margin: 8px 0 0 0; color: #52525b; font-size: 11px; font-family: Arial, sans-serif;">Tu Empresa, Calle 123, Ciudad, Pais</p>
    </td>
  </tr>
</table>`,

  videoEmbed: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; text-align: center;">
      <a href="https://tu-video.com" target="_blank" style="display: inline-block;">
        <img src="https://placehold.co/540x300/18181b/ffffff?text=Reproducir+Video" alt="Video thumbnail" width="100%" style="display: block; max-width: 100%; border-radius: 8px;">
      </a>
      <p style="margin: 8px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Haz click para ver el video</p>
    </td>
  </tr>
</table>`,

  countdown: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; text-align: center;">
      <p style="margin: 0 0 12px 0; color: #71717a; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; font-family: Arial, sans-serif;">Termina en</p>
      <table cellpadding="0" cellspacing="0" style="margin: 0 auto; display: inline-block;">
        <tr>
          <td style="padding: 12px 16px; background: #f4f4f5; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #18181b; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">02</p>
            <p style="margin: 0; color: #71717a; font-size: 10px; font-family: Arial, sans-serif;">DIAS</p>
          </td>
          <td style="padding: 0 8px; color: #71717a; font-size: 20px;">:</td>
          <td style="padding: 12px 16px; background: #f4f4f5; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #18181b; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">12</p>
            <p style="margin: 0; color: #71717a; font-size: 10px; font-family: Arial, sans-serif;">HORAS</p>
          </td>
          <td style="padding: 0 8px; color: #71717a; font-size: 20px;">:</td>
          <td style="padding: 12px 16px; background: #f4f4f5; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #18181b; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">45</p>
            <p style="margin: 0; color: #71717a; font-size: 10px; font-family: Arial, sans-serif;">MIN</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  listCheck: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px;">
      <ul style="margin: 0; padding: 0; list-style: none;">
        <li style="padding: 10px 0; border-bottom: 1px solid #e4e4e7; display: flex; align-items: center; gap: 12px; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">
          <span style="color: #22c55e; font-size: 18px;">✓</span> Caracteristica numero uno
        </li>
        <li style="padding: 10px 0; border-bottom: 1px solid #e4e4e7; display: flex; align-items: center; gap: 12px; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">
          <span style="color: #22c55e; font-size: 18px;">✓</span> Segunda caracteristica
        </li>
        <li style="padding: 10px 0; display: flex; align-items: center; gap: 12px; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">
          <span style="color: #22c55e; font-size: 18px;">✓</span> Tercera caracteristica
        </li>
      </ul>
    </td>
  </tr>
</table>`,

  alertBox: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 16px; background: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px;">
      <p style="margin: 0; color: #92400e; font-size: 14px; font-family: Arial, sans-serif;"><strong>Nota:</strong> Esta es una nota importante para el destinatario.</p>
    </td>
  </tr>
</table>`,

  infoBox: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 16px; background: #dbeafe; border-left: 4px solid #3b82f6; border-radius: 4px;">
      <p style="margin: 0; color: #1e40af; font-size: 14px; font-family: Arial, sans-serif;"><strong>Informacion:</strong> Aqui va tu mensaje informativo.</p>
    </td>
  </tr>
</table>`,

  successBox: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 16px; background: #dcfce7; border-left: 4px solid #22c55e; border-radius: 4px;">
      <p style="margin: 0; color: #166534; font-size: 14px; font-family: Arial, sans-serif;"><strong>Exito:</strong> Tu operacion se realizo correctamente.</p>
    </td>
  </tr>
</table>`,

  errorBox: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 16px; background: #fee2e2; border-left: 4px solid #ef4444; border-radius: 4px;">
      <p style="margin: 0; color: #991b1b; font-size: 14px; font-family: Arial, sans-serif;"><strong>Error:</strong> Algo salio mal. Por favor intenta de nuevo.</p>
    </td>
  </tr>
</table>`,

  featureBox: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; text-align: center;">
      <img src="https://placehold.co/80x80/6366f1/ffffff?text=Icon" alt="Feature" width="80" height="80" style="border-radius: 50%; margin-bottom: 12px;">
      <h3 style="margin: 0 0 8px 0; color: #18181b; font-size: 18px; font-weight: 600; font-family: Arial, sans-serif;">Titulo de Feature</h3>
      <p style="margin: 0; color: #52525b; font-size: 14px; line-height: 1.5; font-family: Arial, sans-serif;">Descripcion breve de la caracteristica o beneficio.</p>
    </td>
  </tr>
</table>`,

  iconTextRow: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 12px 0; display: flex; align-items: center; gap: 12px;">
      <img src="https://placehold.co/24x24/6366f1/ffffff?text=1" alt="Icon" width="24" height="24">
      <span style="color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">Texto con icono</span>
    </td>
  </tr>
</table>`,

  productCard: `<table width="100%" cellpadding="0" cellspacing="0" style="background: #f9fafb; border-radius: 12px; overflow: hidden;">
  <tr>
    <td style="padding: 0;">
      <img src="https://placehold.co/300x200/f4f4f5/71717a?text=Producto" alt="Product" width="100%" style="display: block; max-width: 100%;">
    </td>
  </tr>
  <tr>
    <td style="padding: 16px;">
      <h3 style="margin: 0 0 8px 0; color: #18181b; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Nombre del Producto</h3>
      <p style="margin: 0 0 12px 0; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">Breve descripcion del producto.</p>
      <p style="margin: 0; color: #6366f1; font-size: 18px; font-weight: 700; font-family: Arial, sans-serif;">$99.99</p>
    </td>
  </tr>
</table>`,

  socialLinks: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; text-align: center;">
      <a href="#" style="display: inline-block; margin: 0 8px;"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111463.png" alt="Facebook" width="32" height="32"></a>
      <a href="#" style="display: inline-block; margin: 0 8px;"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111499.png" alt="Twitter" width="32" height="32"></a>
      <a href="#" style="display: inline-block; margin: 0 8px;"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111497.png" alt="Instagram" width="32" height="32"></a>
      <a href="#" style="display: inline-block; margin: 0 8px;"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111428.png" alt="LinkedIn" width="32" height="32"></a>
      <a href="#" style="display: inline-block; margin: 0 8px;"><img src="https://cdn-icons-png.flaticon.com/32/2111/2111272.png" alt="YouTube" width="32" height="32"></a>
    </td>
  </tr>
</table>`,

  contactInfo: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; background: #f9fafb; border-radius: 8px;">
      <p style="margin: 0 0 8px 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Contacto</p>
      <p style="margin: 0 0 4px 0; color: #18181b; font-size: 14px; font-family: Arial, sans-serif;"><strong>Email:</strong> contacto@tuempresa.com</p>
      <p style="margin: 0 0 4px 0; color: #18181b; font-size: 14px; font-family: Arial, sans-serif;"><strong>Telefono:</strong> +1 234 567 8900</p>
      <p style="margin: 0; color: #18181b; font-size: 14px; font-family: Arial, sans-serif;"><strong>Web:</strong> www.tuempresa.com</p>
    </td>
  </tr>
</table>`,

  barDivider: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 0;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td height="4" style="background: linear-gradient(90deg, #6366f1, #8b5cf6);"></td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  imageTextSplit: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="48%" style="padding-right: 4%; vertical-align: middle;">
            <img src="https://placehold.co/250x250/f4f4f5/71717a?text=Imagen" alt="Image" width="100%" style="display: block; max-width: 100%; border-radius: 8px;">
          </td>
          <td width="48%" style="padding-left: 4%; vertical-align: middle;">
            <h3 style="margin: 0 0 12px 0; color: #18181b; font-size: 20px; font-weight: 600; font-family: Arial, sans-serif;">Titulo</h3>
            <p style="margin: 0 0 12px 0; color: #52525b; font-size: 14px; line-height: 1.6; font-family: Arial, sans-serif;">Descripcion del contenido aqui.</p>
            <table cellpadding="0" cellspacing="0">
              <tr>
                <td bgcolor="#6366f1" style="border-radius: 6px;">
                  <a href="#" style="display: block; padding: 10px 20px; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600;">Boton</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  statsRow: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 30px; text-align: center;">
      <table width="100%" cellpadding="0" cellspacing="0" style="display: inline-block;">
        <tr>
          <td style="padding: 0 20px; text-align: center; border-right: 1px solid #e4e4e7;">
            <p style="margin: 0; color: #6366f1; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">1K+</p>
            <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Usuarios</p>
          </td>
          <td style="padding: 0 20px; text-align: center; border-right: 1px solid #e4e4e7;">
            <p style="margin: 0; color: #6366f1; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">500+</p>
            <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Proyectos</p>
          </td>
          <td style="padding: 0 20px; text-align: center;">
            <p style="margin: 0; color: #6366f1; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">99%</p>
            <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Satisfaccion</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  accordion: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 10px; background: #f4f4f5; border-radius: 8px;">
      <p style="margin: 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Pregunta frequente aqui?</p>
      <p style="margin: 8px 0 0 0; color: #52525b; font-size: 13px; font-family: Arial, sans-serif;">Respuesta a la pregunta aqui.</p>
    </td>
  </tr>
</table>`,

  badge: `<span style="display: inline-block; padding: 4px 12px; background: #6366f1; color: #ffffff; font-size: 12px; font-weight: 600; border-radius: 20px; font-family: Arial, sans-serif;">Nuevo</span>`,

  avatarRow: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 16px; display: flex; align-items: center; gap: 12px;">
      <img src="https://placehold.co/48x48/6366f1/ffffff?text=JD" alt="Avatar" width="48" height="48" style="border-radius: 50%;">
      <div>
        <p style="margin: 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Nombre Apellido</p>
        <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Cargo o titulo</p>
      </div>
    </td>
  </tr>
</table>`,

  progressBar: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px;">
      <p style="margin: 0 0 8px 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Progreso</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="background: #e4e4e7; border-radius: 4px; height: 8px;">
        <tr>
          <td width="70%" style="background: #6366f1; border-radius: 4px;"></td>
        </tr>
      </table>
    </td>
  </tr>
</table>`,

  ratingStars: `<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="padding: 20px; text-align: center;">
      <p style="margin: 0 0 8px 0; color: #f59e0b; font-size: 24px; font-family: Arial, sans-serif;">★★★★★</p>
      <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">5 de 5 estrellas (125 reseñas)</p>
    </td>
  </tr>
</table>`
};

export const inlineStyles = {
  textColor: (color) => `color: ${color};`,
  backgroundColor: (color) => `background-color: ${color};`,
  fontSize: (size) => `font-size: ${size}px;`,
  fontFamily: (font) => `font-family: ${font}, Arial, sans-serif;`,
  padding: (p) => `padding: ${p};`,
  margin: (m) => `margin: ${m};`,
  textAlign: (align) => `text-align: ${align};`,
  borderRadius: (r) => `border-radius: ${r}px;`,
  fontWeight: (w) => `font-weight: ${w};`
};

export const templates = [
  {
    id: 'welcome',
    name: 'Bienvenida',
    icon: 'W',
    previewColor: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); border-radius: 16px; margin: 0 auto 24px;">
                <span style="font-size: 32px; line-height: 64px;">👋</span>
              </div>
              <h1 style="margin: 0 0 12px 0; color: #18181b; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">Bienvenido!</h1>
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Gracias por registrarte. Estamos muy felices de tenerte con nosotros.
              </p>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#6366f1" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Comenzar ahora</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 30px; text-align: center; border-top: 1px solid #e4e4e7;">
              <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">
                © 2024 Tu Empresa. Todos los derechos reservados.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'newsletter',
    name: 'Newsletter',
    icon: 'N',
    previewColor: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #ecfdf5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ecfdf5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 30px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif; text-align: center;">Newsletter Semanal</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px;">
              <p style="margin: 0 0 20px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Estas son las noticias mas importantes de esta semana...
              </p>
              <img src="https://placehold.co/540x300/10b981/ffffff?text=Imagen+Destacada" alt="Featured" width="100%" style="display: block; max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="margin: 0 0 12px 0; color: #18181b; font-size: 20px; font-weight: 600; font-family: Arial, sans-serif;">Titulo del articulo</h2>
              <p style="margin: 0 0 20px 0; color: #52525b; font-size: 14px; line-height: 1.6; font-family: Arial, sans-serif;">
                Descripcion breve del contenido...
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td bgcolor="#10b981" style="border-radius: 6px;">
                    <a href="#" style="display: block; padding: 10px 20px; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600;">Leer mas</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px; text-align: center; border-top: 1px solid #e4e4e7; background: #f9fafb; border-radius: 0 0 16px 16px;">
              <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">
                © 2024 Tu Empresa.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'promo',
    name: 'Promocion',
    icon: '%',
    previewColor: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #fffbeb;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fffbeb;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; border: 2px solid #f59e0b;">
          <tr>
            <td style="padding: 30px; text-align: center; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); border-radius: 14px 14px 0 0;">
              <p style="margin: 0 0 8px 0; color: #ffffff; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-family: Arial, sans-serif;">Oferta especial</p>
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 800; font-family: Arial, sans-serif;">50% DESCUENTO</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px; text-align: center;">
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Por tiempo limitado, obtiene el 50% de descuento en todos nuestros productos.
              </p>
              <div style="background: #fef3c7; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
                <p style="margin: 0; color: #92400e; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Codigo: SEMANA50</p>
              </div>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#f59e0b" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 16px 40px; color: #ffffff; text-decoration: none; font-size: 18px; font-weight: 700; font-family: Arial, sans-serif;">Comprar ahora</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px; text-align: center; border-top: 1px solid #e4e4e7;">
              <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">
                Valido hasta el 31 de diciembre de 2024
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'order',
    name: 'Confirmacion',
    icon: '✓',
    previewColor: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #eff6ff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #eff6ff;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 50%; margin: 0 auto 24px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 40px; color: white;">✓</span>
              </div>
              <h1 style="margin: 0 0 12px 0; color: #18181b; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">Orden confirmada!</h1>
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Tu orden #12345 ha sido confirmada. Te avisaremos cuando este en camino.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background: #f9fafb; border-radius: 8px;">
                <tr>
                  <td style="padding: 16px; border-bottom: 1px solid #e4e4e7;">
                    <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Producto</p>
                    <p style="margin: 4px 0 0 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Nombre del producto</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px; border-bottom: 1px solid #e4e4e7;">
                    <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Total</p>
                    <p style="margin: 4px 0 0 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">$99.99</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px;">
                    <p style="margin: 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Envio</p>
                    <p style="margin: 4px 0 0 0; color: #18181b; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">3-5 dias habiles</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px; text-align: center;">
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#3b82f6" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Ver detalles</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'launch',
    name: 'Lanzamiento',
    icon: 'L',
    previewColor: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #fdf2f8;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fdf2f8;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; border: 2px solid #ec4899;">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #ec4899 0%, #db2777 100%); border-radius: 50%; margin: 0 auto 24px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 40px; color: white;">L</span>
              </div>
              <p style="margin: 0 0 8px 0; color: #ec4899; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-family: Arial, sans-serif;">Nuevo Lanzamiento</p>
              <h1 style="margin: 0 0 16px 0; color: #18181b; font-size: 32px; font-weight: 800; font-family: Arial, sans-serif;">Esta aqui!</h1>
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Despues de meses de trabajo, finalmente podemos presentarte nuestro nuevo producto.
              </p>
              <img src="https://placehold.co/540x300/ec4899/ffffff?text=Nuevo+Producto" alt="Product" width="100%" style="display: block; max-width: 100%; height: auto; border-radius: 12px; margin-bottom: 24px;">
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#ec4899" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 16px 40px; color: #ffffff; text-decoration: none; font-size: 18px; font-weight: 700; font-family: Arial, sans-serif;">Ver Ahora</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'survey',
    name: 'Encuesta',
    icon: 'E',
    previewColor: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #f5f3ff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f3ff;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 30px; text-align: center; background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">Tu opinion nos importa</h1>
              <p style="margin: 8px 0 0 0; color: #ffffff; font-size: 14px; opacity: 0.9; font-family: Arial, sans-serif;">Ayudanos a mejorar con tu feedback</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px;">
              <p style="margin: 0 0 20px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Nos encantaria saber tu opinion sobre nuestros servicios. Takesolo 2 minutos completar esta encuesta.
              </p>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#8b5cf6" style="border-radius: 8px; padding: 0;">
                    <a href="#" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Comenzar Encuesta</a>
                  </td>
                </tr>
              </table>
              <p style="margin: 16px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Tu respuestas son anonimas y confidenciales.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'webinar',
    name: 'Webinar',
    icon: 'W',
    previewColor: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #ecfeff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ecfeff;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 30px; text-align: center; background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); border-radius: 16px 16px 0 0;">
              <p style="margin: 0; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-family: Arial, sans-serif;">Proximo Evento</p>
              <h1 style="margin: 8px 0 0 0; color: #ffffff; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">Webinar Gratuito</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px; text-align: center;">
              <img src="https://placehold.co/540x250/06b6d4/ffffff?text=Webinar+Image" alt="Webinar" width="100%" style="display: block; max-width: 100%; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="margin: 0 0 12px 0; color: #18181b; font-size: 22px; font-weight: 600; font-family: Arial, sans-serif;">Aprende a maximizar tus resultados</h2>
              <p style="margin: 0 0 20px 0; color: #52525b; font-size: 14px; line-height: 1.6; font-family: Arial, sans-serif;">Unete a nuestro expertos en este webinar gratuito donde descubriras estrategias probadas.</p>
              <div style="background: #f0fdfa; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 0; color: #0d9488; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Fecha: 15 de Diciembre 2024</p>
                <p style="margin: 4px 0 0 0; color: #0d9488; font-size: 14px; font-family: Arial, sans-serif;">Hora: 6:00 PM (Hora Local)</p>
              </div>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#06b6d4" style="border-radius: 8px; padding: 0;">
                    <a href="#" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Reservar Mi Lugar</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'reset',
    name: 'Restablecer',
    icon: 'R',
    previewColor: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #fff7ed;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fff7ed;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 32px; color: white;">K</span>
              </div>
              <h1 style="margin: 0 0 12px 0; color: #18181b; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">Restablece tu contrasena</h1>
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Haz click en el boton de abajo para crear una nueva contrasena.
              </p>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#f97316" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com/reset" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Restablecer Contrasena</a>
                  </td>
                </tr>
              </table>
              <p style="margin: 24px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Este enlace expira en 24 horas. Si no solicitaste este cambio, ignora este email.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'thankyou',
    name: 'Gracias',
    icon: 'G',
    previewColor: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #f0fdfa;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f0fdfa;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; border: 2px solid #14b8a6;">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%); border-radius: 50%; margin: 0 auto 24px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 40px; color: white;">G</span>
              </div>
              <h1 style="margin: 0 0 12px 0; color: #18181b; font-size: 28px; font-weight: 700; font-family: Arial, sans-serif;">Muchas Gracias!</h1>
              <p style="margin: 0 0 24px 0; color: #52525b; font-size: 16px; line-height: 1.6; font-family: Arial, sans-serif;">
                Tu compra ha sido procesada exitosamente. Agradecemos tu confianza en nosotros.
              </p>
              <div style="background: #f0fdfa; padding: 20px; border-radius: 8px; margin-bottom: 24px;">
                <p style="margin: 0; color: #0f766e; font-size: 14px; font-weight: 600; font-family: Arial, sans-serif;">Numero de orden: #ORD-2024-12345</p>
              </div>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#14b8a6" style="border-radius: 8px; padding: 0;">
                    <a href="https://tu-sitio.com" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Ver Detalles</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  },
  {
    id: 'event',
    name: 'Evento',
    icon: 'V',
    previewColor: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
    code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color: #faf5ff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #faf5ff;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px;">
          <tr>
            <td style="padding: 20px; text-align: center; background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%); border-radius: 16px 16px 0 0;">
              <p style="margin: 0; color: #ffffff; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-family: Arial, sans-serif;">Estas Invitado</p>
              <h1 style="margin: 8px 0 0 0; color: #ffffff; font-size: 28px; font-weight: 800; font-family: Arial, sans-serif;">Evento Especial</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background: #fdf4ff; border-radius: 12px; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 20px; text-align: center; border-right: 1px solid #f5d0fe;">
                    <p style="margin: 0; color: #a855f7; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">15</p>
                    <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">DIC</p>
                  </td>
                  <td style="padding: 20px; text-align: center;">
                    <p style="margin: 0; color: #a855f7; font-size: 24px; font-weight: 700; font-family: Arial, sans-serif;">7:00 PM</p>
                    <p style="margin: 4px 0 0 0; color: #71717a; font-size: 12px; font-family: Arial, sans-serif;">Hora</p>
                  </td>
                </tr>
              </table>
              <p style="margin: 0 0 16px 0; color: #52525b; font-size: 14px; line-height: 1.6; font-family: Arial, sans-serif;">
                Te invitamos a un evento especial donde compartiremos momentos unicos y grandes sorpresas.
              </p>
              <p style="margin: 0 0 20px 0; color: #52525b; font-size: 14px; font-family: Arial, sans-serif;">
                <strong>Ubicacion:</strong> Salon de Eventos, Calle Principal 123
              </p>
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td bgcolor="#a855f7" style="border-radius: 8px; padding: 0;">
                    <a href="#" style="display: block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; font-family: Arial, sans-serif;">Confirmar Asistencia</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  }
]