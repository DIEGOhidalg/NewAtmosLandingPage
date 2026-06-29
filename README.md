# ATMOS SPA – Landing Page

Landing page profesional para captación de leads B2B orientada a empresas que necesitan la **Huella de Carbono para licitaciones del Gobierno de Chile / Mercado Público**.

## Estructura del proyecto

```
Atmos/
├── index.html             # Página principal (HTML puro)
├── contact.php            # Manejador del formulario (PHP)
├── package.json           # Configuración Node.js
├── assets/
│   ├── css/
│   │   └── styles.css     # Estilos personalizados
│   ├── js/
│   │   └── main.js        # JavaScript principal
│   └── img/
│       └── logo.jpeg      # Logo ATMOS
└── README.md
```

## Requisitos del hosting

- PHP >= 7.4 (con función `mail()` habilitada)
- Servidor Apache/Nginx con soporte PHP
- Compatible con Hostinger, SiteGround, y cualquier hosting PHP estándar

## Ejecutar localmente

Con PHP instalado:

```bash
php -S localhost:8080
```

O con Node.js (alias en package.json):

```bash
npm start
```

Luego abre: http://localhost:8080

## Configuración del formulario

El formulario envía correos a `atmoschilespa@gmail.com` via `contact.php`.

En Hostinger, la función `mail()` funciona de forma nativa. Si se necesita SMTP (por ejemplo, con Gmail), instalar PHPMailer:

```bash
composer require phpmailer/phpmailer
```

Y modificar `contact.php` para usar SMTP autenticado.

## Despliegue en Hostinger

1. Subir todos los archivos via FTP o el administrador de archivos
2. Asegurarse de que `index.html` y `contact.php` estén en la raíz `/public_html/`
3. Verificar que PHP esté habilitado en el panel de control
4. Testear el formulario enviando un mensaje de prueba

## Paleta de colores

| Variable | Color |
|---|---|
| `--color-primary` | `#127D80` |
| `--color-primary-dark` | `#0B5E61` |
| `--color-secondary` | `#CEEBEA` |
| `--color-cta` | `#40B63C` |
| `--color-text` | `#183B3D` |

## WhatsApp

Número configurado: **+56 9 8433 5211**

Link: `https://wa.me/56984335211?text=...`

## Contacto

- Web: atmosSPA.cl
- Email: atmoschilespa@gmail.com
- Tel: +56 9 8433 5211
