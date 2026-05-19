# Documento de Arquitectura Técnica: Iglesia Bethlehem

## 1. Arquitectura General

```mermaid
graph TD
    A[Navegador del Usuario] --> B[Frontend HTML5 + TailwindCSS]
    B --> C[Recursos Estáticos]
    
    subgraph "Cliente"
        B
    end
    
    subgraph "Recursos y Servicios Externos"
        C[Google Fonts]
        D[Font Awesome / Lucide Icons]
        E[Unsplash (Imágenes)]
        F[Google Maps API]
        G[WhatsApp Widget]
    end
```

## 2. Stack Tecnológico

* **Frontend**: HTML5 + TailwindCSS v3 + JavaScript Vanilla (ES6+)

* **Inicialización**: Proyecto estático sin build tool, estructura de archivos vanilla

* **Backend**: No aplica (sitio estático)

* **Base de Datos**: No aplica

* **Servicios Externos**: Google Fonts, Font Awesome, Google Maps Embed API, Unsplash

## 3. Definición de Rutas

| Ruta                  | Propósito                                                                  |
| --------------------- | -------------------------------------------------------------------------- |
| `/index.html`         | Página de inicio con hero section, bienvenida, pastores, eventos y galería |
| `/quienes-somos.html` | Historia, misión, visión y valores de la iglesia                           |
| `/ministerios.html`   | Listado completo de ministerios con tarjetas interactivas                  |
| `/horarios.html`      | Calendario de servicios y actividades semanales                            |
| `/contacto.html`      | Formulario de contacto, información de ubicación y mapa integrado          |

## 4. Estructura de Directorios

```
/
├── index.html
├── quienes-somos.html
├── ministerios.html
├── horarios.html
├── contacto.html
├── assets/
│   ├── icons/          # Iconos SVG personalizados
│   ├── images/        # Imágenes optimizadas
│   └── fonts/         # Fuentes locales (si se requieren)
├── css/
│   └── main.css       # Estilos personalizados adicionales a Tailwind
├── js/
│   ├── main.js        # JavaScript principal
│   ├── animations.js  # Animaciones de scroll y efectos
│   └── carousel.js    # Funcionalidad del carrusel de testimonios
└── images/            # Imágenes de contenido del sitio
```

## 5. Características Técnicas Implementadas

### 5.1 Rendimiento y SEO

* Lazy loading de imágenes para optimizar carga

* Meta tags y Open Graph implementados

* HTML semántico para accesibilidad

* Optimización de imágenes (WebP/AVIF)

* Estructura amigable para Lighthouse

* CDN para recursos externos (Tailwind, Fonts, Icons)

### 5.2 JavaScript Core Features

```javascript
// Funcionalidades principales implementadas en vanilla JS
- IntersectionObserver para scroll animations
- Smooth scroll para navegación interna
- Contadores animados para estadísticas
- Navbar scroll spy y efectos sticky
- Mobile menu toggle con animaciones
- Carrusel de testimonios con touch support
- Botón scroll-to-top
- WhatsApp floating button
- Lazy loading de imágenes
```

### 5.3 TailwindCSS Configuración

```javascript
// tailwind.config.js (extracto de configuración)
theme: {
  extend: {
    colors: {
      primary: '#0F172A',
      secondary: '#1E293B',
      'gold-accent': '#D4A017',
      'warm-accent': '#F59E0B',
      'soft-gray': '#F8FAFC',
      'deep-navy': '#0B1F3A',
      'sky-blue': '#3B82F6',
      'cream': '#FFFDF7'
    },
    fontFamily: {
      'playfair': ['"Playfair Display"', 'serif'],
      'poppins': ['Poppins', 'sans-serif'],
      'inter': ['Inter', 'sans-serif'],
      'nunito': ['"Nunito Sans"', 'sans-serif']
    }
  }
}
```

## 6. Servicios Externos Integrados

* **Google Fonts**: Carga de Playfair Display, Poppins, Inter y Nunito Sans

* **Font Awesome**: Iconografía para redes sociales, ministerios y funcionalidades

* **Google Maps Embed**: Mapa interactivo en página de contacto con dirección exacta

* **Unsplash**: Imágenes de alta calidad para todas las secciones del sitio

* **WhatsApp API**: Integración del botón flotante para comunicación directa

## 7. Optimización de Recursos

* Compresión GZIP para todos los archivos estáticos

* Minificación de CSS y JavaScript en producción

* Caching de recursos mediante headers HTTP apropiados

* Responsive images con srcset para diferentes resoluciones

* Preload de fuentes críticas para mejorar LCP

