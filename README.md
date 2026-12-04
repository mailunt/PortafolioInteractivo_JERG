# José Emilio Rodal Galicia — Portafolio & CV Interactivo

Landing page minimalista, responsiva y exportable a PDF construida con **React**, **TypeScript**, **Vite**, **Tailwind CSS** y **Lucide React**.

## Características principales

- **Arquitectura centralizada y tipada:** Toda la información personal, experiencia, proyectos, habilidades y educación vive en `src/data/cvData.ts`.
- **Tema Oscuro / Claro:** Tema oscuro elegante por defecto (`zinc-950` + acentos `sky-400`) con interruptor persistente en `localStorage`.
- **Filtros interactivos:** Filtrado instantáneo por tecnología en la sección de proyectos destacados.
- **Modo Impresión / CV en PDF (`@media print`):** El botón **Descargar CV (PDF)** ejecuta `window.print()` aplicando una hoja de estilo formal optimizada para exportar el currículum limpio en 1–2 páginas sin barra de navegación ni controles interactivos.

## Personalización rápida

Edita `src/data/cvData.ts` para actualizar:
- `profile.links.linkedin`: URL exacta de tu perfil de LinkedIn.
- `profile.links.email`: Correo electrónico principal (incluye botón de copiado al portapapeles).
- `projects`, `experience`, `skillCategories` y `education`.

## Comandos disponibles

```bash
# Servidor de desarrollo
npm run dev

# Compilación de producción (TypeScript + Vite)
npm run build

# Previsualizar compilación de producción
npm run preview
```
