# Documento de Requisitos de Producto: Iglesia Bethlehem

## 1. Descripción General
Sitio web moderno, elegante y espiritual para la Iglesia Bethlehem, diseñado para conectar con la comunidad creyente y visitantes mediante una experiencia visual premium. El proyecto busca crear una plataforma digital que transmita los valores cristianos de fe, esperanza y amor a través de un diseño responsivo, animaciones suaves y estructura profesional.

## 2. Características Principales

### 2.1 Roles de Usuario
El sitio web está abierto al público general sin distinción de roles, permitiendo acceso completo a toda la información a cualquier visitante.

### 2.2 Módulos de Páginas
El sitio web consta de 5 páginas principales:
1. **Página de Inicio**: Hero section cinematográfico, sección de bienvenida, pastores, ministerios destacados, eventos, estadísticas, testimonios, galería y CTA final.
2. **Página "Quiénes Somos"**: Historia, misión, visión y valores de la iglesia con timeline moderno y efectos parallax.
3. **Página de Ministerios**: Tarjetas interactivas para cada uno de los 8 ministerios de la iglesia.
4. **Página de Horarios**: Sección organizada con todos los servicios y actividades semanales.
5. **Página de Contacto**: Formulario de contacto, información de ubicación y mapa integrado de Google Maps.

### 2.3 Detalles de las Páginas
| Página | Módulo | Descripción de Funcionalidades |
|--------|--------|---------------------------------|
| **Inicio** | Topbar | Muestra información de contacto: teléfono, correo, botón de WhatsApp y enlaces a redes sociales (Facebook, Instagram, YouTube). |
| **Inicio** | Navbar | Navegación sticky con logo, menú principal, botón CTA "Visítanos" y menú móvil responsive con animaciones. |
| **Inicio** | Hero Section | Background de imagen/video con overlay oscuro, texto inspirador y botones "Ver Horarios" y "Conoce Más". |
| **Inicio** | Sección Bienvenida | Contenido emocional que recibe a los visitantes y presenta la identidad de la iglesia. |
| **Inicio** | Sección Pastores | Cards modernas con fotografías de los pastores, sus redes sociales y breve presentación. |
| **Inicio** | Ministerios Destacados | Grid visual con iconos representativos de los ministerios principales de la iglesia. |
| **Inicio** | Próximos Eventos | Tarjetas informativas con detalles de eventos cristianos próximos a realizarse. |
| **Inicio** | Estadísticas | Contadores animados que muestran números clave: familias atendidas, miembros, ministerios y eventos organizados. |
| **Inicio** | Testimonios | Carrusel interactivo con experiencias y testimonios de miembros de la comunidad. |
| **Inicio** | Galería | Layout masonry con fotografías de las actividades y vida comunitaria de la iglesia. |
| **Inicio** | CTA Final | Sección de invitación para visitar la iglesia con información de ubicación y horarios. |
| **Quiénes Somos** | Historia | Línea de tiempo interactiva que narra el recorrido y legado de la iglesia desde su fundación. |
| **Quiénes Somos** | Misión, Visión y Valores | Cards glassmorphism que presentan los pilares fundamentales de la institución. |
| **Ministerios** | Tarjetas de Ministerios | 8 cards interactivas para Jóvenes, Infantil, Mujeres, Hombres, Alabanza, Evangelismo, Discipulado y Oración, cada una con imagen, icono, descripción y botón "Conocer más". |
| **Horarios** | Calendario de Servicios | Sección organizada con cards para Domingo Worship, Bible Study, Prayer Night y Youth Service, con opción de agregar al calendario. |
| **Contacto** | Formulario | Formulario moderno con campos de nombre, correo, teléfono y mensaje para comunicación. |
| **Contacto** | Información de Contacto | Dirección física, teléfono, correo y enlaces a redes sociales de la iglesia. |
| **Contacto** | Mapa Google Maps | Embebido interactivo con la ubicación exacta: 1891 Bethlehem Church Rd, Reidsville, NC 27320. |

## 3. Flujo Principal de Navegación
```mermaid
graph TD
    A[Inicio] --> B[Quiénes Somos]
    A --> C[Ministerios]
    A --> D[Horarios]
    A --> E[Contacto]
    B --> C
    B --> D
    C --> D
    D --> E
```

## 4. Diseño de Interfaz de Usuario

### 4.1 Estilo de Diseño
- **Colores Principales**: #0F172A (azul oscuro), #1E293B (secundario), #D4A017 (dorado), #F59E0B (cálido), #FFFFFF, #F8FAFC
- **Colores Espirituales Alternativos**: #0B1F3A (navy profundo), #3B82F6 (azul cielo), #FEF3C7 (luz cálida), #FFFDF7 (crema), #C8A951 (dorado elegante)
- **Estilo de Botones**: Redondeados con sombras suaves, efectos hover y transitions
- **Tipografías**: Playfair Display y Poppins para títulos; Inter y Nunito Sans para cuerpo de texto
- **Layout**: Basado en cards, navegación superior sticky, glassmorphism en elementos flotantes
- **Iconografía**: Font Awesome o Lucide Icons para todos los elementos funcionales

### 4.2 Detalles de Diseño por Página
| Página | Módulo | Elementos UI |
|--------|--------|--------------|
| Todas | Header | Glassmorphism, sombras elegantes, logo centrado, menú desktop y hamburguesa móvil |
| Inicio | Hero | Imagen de fondo con overlay oscuro, texto grande centrado, botones con gradiente dorado |
| Todas | Secciones | SVG dividers entre secciones, clip-path effects, parallax en backgrounds |
| Todas | Cards | Hover animations, sombras dinámicas, microinteracciones al pasar el cursor |
| Footer | Información | Grid de 4 columnas en desktop, diseño apilado en móvil, iconos de redes sociales |

### 4.3 Responsividad
El sitio implementa un enfoque mobile-first, con optimizaciones para dispositivos móviles, tablets, desktops y pantallas ultra-wide. Incluye touch interactions optimizadas y breakpoints adaptativos.

### 4.4 Características de Animación
- Scroll reveal con IntersectionObserver
- Contadores animados para estadísticas
- Parallax effects en secciones principales
- Smooth scrolling entre anclas
- Mobile menu con slide animation
- Botón flotante de WhatsApp
- Botón scroll-to-top