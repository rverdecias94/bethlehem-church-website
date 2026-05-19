## 1. Resumen General del Proyecto
Este documento describe los cambios de interfaz de usuario solicitados para la página web de la iglesia, con el objetivo de mejorar la experiencia del usuario, solucionar problemas de diseño y agregar funcionalidades modernas. Los cambios se enfocan en corregir errores visuales, optimizar la responsividad y añadir efectos dinámicos que mejoren la navegación y la estética general del sitio.

## 2. Características Principales

### 2.1 Roles de Usuario
No se requiere distinción de roles, ya que la página es de acceso público para todos los visitantes.

### 2.2 Módulos de Cambios
Los cambios afectan a las siguientes secciones principales de la página:
1. Página de inicio: Corrección de layout general, soluciones de responsividad y actualización de estilos.
2. Header/navegación: Implementación de sticky header con efectos de transparencia y blur.
3. Sección Hero: Mejora de contraste y legibilidad del menú.
4. Sección Bienvenida: Actualización de iconos por versiones más modernas.
5. Sección "Impactando vidas juntos": Adición de imagen de fondo con efecto parallax.
6. Sección "Galería de momentos": Expansión a 9 fotos con funcionalidad de pantalla completa.
7. Botones y elementos flotantes: Reemplazo del botón de WhatsApp por botón de scroll-to-top.
8. Menú móvil/sidebar: Rediseño del comportamiento en pantallas pequeñas.

### 2.3 Detalles de los Cambios
| Página/Sección | Módulo | Descripción de la funcionalidad |
|----------------|--------|----------------------------------|
| Página completa | Corrección de scroll horizontal | Ajustar los anchos (width) de todas las secciones para eliminar el scroll horizontal no deseado en la parte inferior de la página. |
| Header | Sticky header con transparencia | Aplicar la propiedad CSS `position: sticky` para que el header se mantenga fijo en la parte superior al hacer scroll. Agregar fondo transparente con `backdrop-filter: blur(2px)` para permitir ver el contenido que pasa por debajo sin que los elementos se superpongan totalmente. |
| Sección Hero | Mejora de contraste | Solucionar el bajo contraste entre las letras del menú y el fondo de la sección hero cuando el scroll está en la posición inicial (top: 0), mejorando la legibilidad de la navegación. |
| Sección Bienvenida | Actualización de iconos | Reemplazar los iconos actuales por versiones más modernas y estéticamente actualizadas para mantener una apariencia contemporánea. |
| Sección "Impactando vidas juntos" | Efecto parallax | Agregar una imagen de fondo a la sección e implementar el efecto parallax para que la imagen se desplace a una velocidad diferente al scroll principal, creando profundidad visual. |
| Sección "Galería de momentos" | Expansión de contenido | Aumentar el número de fotos a un mínimo de 9. Cada imagen incluirá un icono de expansión que, al ser clickeado, abrirá la imagen en modo de pantalla completa. |
| Responsividad general | Mejoras de layout | Corregir el diseño responsive existente, optimizando los espaciados, la visibilidad de los botones y el ángulo de inclinación del clip-path utilizado en las secciones. Asegurar que el header se mantenga correctamente ubicado en el top de todas las páginas. |
| Elementos flotantes | Reemplazo de botón | Eliminar el botón circular de WhatsApp ubicado en la esquina inferior derecha. En su lugar, implementar un botón de desplazamiento hacia el inicio de la página (scroll-to-top). |
| Menú móvil/sidebar | Rediseño en pantallas pequeñas | En dispositivos móviles, el menú debe ocupar el 100% de la altura de la pantalla (height: 100%) y el 80% del ancho (width: 80%). Crear un efecto de opacidad que deje visible el 20% del contenido principal de la página, aplicando un blur de 2px a ese contenido tras el menú. |

## 3. Flujo de Navegación Actualizado
```mermaid
graph TD
    A[Página de Inicio] --> B[Scroll por las secciones]
    B --> C[Header sticky permanece visible]
    D[Galería de fotos] --> E[Click en icono expandir]
    E --> F[Imagen en pantalla completa]
    G[Scroll en dispositivos móviles] --> H[Abrir menú hamburguesa]
    H --> I[Sidebar ocupa 80% width + blur en contenido]
```

## 4. Diseño de Interfaz de Usuario

### 4.1 Estilo de Diseño General
- **Colores principales**: Mantener la paleta original de la iglesia, pero asegurar contraste mínimo de 4.5:1 para texto sobre fondos.
- **Botones**: Estilos redondeados, con efectos de hover suaves y tamaño suficiente para interacción táctil en móviles.
- **Tipografía**: Mantener la jerarquía visual existente, asegurando tamaños mínimos de 16px para texto legible en dispositivos móviles.
- **Layout**: Diseño basado en tarjetas para secciones, con espaciados consistentes y max-width controlado para evitar desbordamientos.
- **Iconos**: Estilo lineal moderno para los nuevos iconos de la sección de bienvenida, consistentes con la estética general del sitio.
- **Efectos**: Transiciones suaves en todos los cambios de estado, blur para elementos superpuestos (header y menú móvil), y parallax para profundidad.

### 4.2 Detalles de Implementación por Sección
| Sección | Módulo | Elementos UI |
|---------|--------|--------------|
| Header | Sticky + blur | `position: sticky; top: 0; backdrop-filter: blur(2px); background-color: rgba(255,255,255,0.8);` para asegurar legibilidad en cualquier fondo. |
| Menú móvil | Sidebar full-height | `height: 100vh; width: 80vw;` con backdrop-filter para el contenido principal que permanece visible al 20%. |
| Sección parallax | "Impactando vidas juntos" | `background-attachment: fixed; background-position: center; background-repeat: no-repeat; background-size: cover;` para implementar el efecto parallax clásico. |
| Galería | Grid responsive | Grid CSS con columns que se adaptan al tamaño de pantalla, cada tarjeta de foto incluye icono de expansión (⤢) en la esquina superior derecha. |
| Botón scroll-to-top | Elemento flotante | Botón circular en esquina inferior derecha, visible solo después de cierto scroll, con smooth scroll hacia el top de la página. |

### 4.3 Responsividad
El enfoque sigue siendo desktop-first, pero con mejoras significativas en la adaptación móvil:
- Aplicar principios de mobile-responsive con media queries para todos los breakpoints relevantes (768px, 1024px).
- Optimizar interacciones táctiles: tamaño mínimo de 48x48px para botones y elementos clickeables.
- Ajustar el clip-path de las secciones para que el ángulo de inclinación no cause problemas de recorte en pantallas estrechas.

### 4.4 Consideraciones de Rendimiento
- Las imágenes de la galería y la imagen de fondo de la sección parallax deben ser optimizadas para web (formatos WebP, tamaños adaptativos).
- Los efectos de blur y backdrop-filter se implementarán teniendo en cuenta la compatibilidad entre navegadores.
- El efecto parallax se probará para evitar jank en el scroll, manteniendo 60fps en dispositivos tanto desktop como móviles.