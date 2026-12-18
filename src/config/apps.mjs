// Catálogo de aplicaciones de ERA. Para sumar una nueva: agregar una entrada aquí,
// crear src/pages/aplicaciones/<slug>/index.astro y una ruta en seo.mjs. El menú,
// el listado y el pie se actualizan solos.

/** @typedef {{ id: string, name: string, slug: string, path: string, short: string, kicker: string, summary: string, icon: string, audience: string, highlights: string[] }} App */

/** @type {readonly App[]} */
export const APPS = Object.freeze([
  {
    id: 'g-era',
    name: 'G-ERA',
    slug: 'g-era',
    path: '/aplicaciones/g-era/',
    short: 'Horarios',
    kicker: 'Gestión de Horarios Educativos',
    summary: 'Reúne cursos, materias, docentes y disponibilidades, y genera una propuesta de horarios para toda la institución.',
    icon: 'calendar-clock',
    audience: 'Dirección, secretaría académica y coordinación.',
    highlights: ['Importación desde Excel con validación', 'Restricciones por docente y curso', 'Vistas por curso, docente y año, con PDF'],
  },
  {
    id: 'm-era',
    name: 'M-ERA',
    slug: 'm-era',
    path: '/aplicaciones/m-era/',
    short: 'Mesas de examen',
    kicker: 'Gestión y planificación de mesas de exámenes',
    summary: 'Organiza propuestas de fechas para las mesas de examen a partir del catálogo, las correlativas y las inscripciones.',
    icon: 'graduation-cap',
    audience: 'Secretaría académica y equipos de gestión de exámenes.',
    highlights: ['Correlativas por materia', 'Inscripciones desde Excel con validación', 'Métricas de conflictos y PDF'],
  },
]);

export const appByPath = (path) => APPS.find((app) => app.path === path);
