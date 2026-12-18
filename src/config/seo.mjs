import { site } from './site.mjs';

// Rutas con barra final (trailingSlash: 'always').
// legal: true = indexable solo cuando site.legalValidated es true.
export const ROUTES = Object.freeze([
  {
    path: '/', legal: false,
    title: 'ERA: aplicaciones para instituciones educativas',
    description: 'ERA (Entorno de Recursos Académicos) reúne aplicaciones para gestionar horarios y mesas de examen en instituciones educativas. Conocé la plataforma.',
    h1: 'Un entorno de aplicaciones para la gestión académica',
    ogTitle: 'ERA: Entorno de Recursos Académicos',
    ogDescription: 'Una plataforma institucional que reúne aplicaciones para horarios, mesas de examen y más. Planes anuales por institución.',
  },
  {
    path: '/quienes-somos/', legal: false,
    title: 'Quiénes somos | ERA',
    description: 'Conocé qué es ERA (Entorno de Recursos Académicos), cuál es su propósito y cómo se organiza la plataforma de aplicaciones para instituciones educativas.',
    h1: 'Quiénes somos',
    ogTitle: 'Qué es ERA y cuál es su propósito',
    ogDescription: 'ERA reúne aplicaciones pensadas para ordenar el trabajo académico de las instituciones educativas.',
  },
  {
    path: '/aplicaciones/', legal: false,
    title: 'Aplicaciones de ERA para instituciones educativas',
    description: 'Las aplicaciones que forman parte de ERA: G-ERA para horarios educativos y M-ERA para mesas de exámenes. Elegí una para ver su detalle.',
    h1: 'Aplicaciones de ERA',
    ogTitle: 'Aplicaciones de ERA',
    ogDescription: 'G-ERA (horarios) y M-ERA (mesas de exámenes): herramientas que comparten el mismo entorno institucional.',
  },
  {
    path: '/aplicaciones/g-era/', legal: false,
    title: 'G-ERA: gestión de horarios educativos | ERA',
    description: 'G-ERA genera propuestas de horarios a partir de docentes, materias, cursos y disponibilidades. Importación desde Excel, vistas por curso y PDF.',
    h1: 'G-ERA: gestión de horarios educativos',
    ogTitle: 'G-ERA: horarios educativos con orden y claridad',
    ogDescription: 'Del Excel al horario: importación validada, restricciones de docentes y cursos, generación, historial y PDF.',
  },
  {
    path: '/aplicaciones/m-era/', legal: false,
    title: 'M-ERA: planificación de mesas de exámenes | ERA',
    description: 'M-ERA propone fechas para mesas de exámenes según el catálogo, las correlativas y las inscripciones de la institución. Métricas de conflictos y PDF.',
    h1: 'M-ERA: planificación de mesas de exámenes',
    ogTitle: 'M-ERA: mesas de exámenes planificadas',
    ogDescription: 'Correlativas, inscripciones desde Excel y una propuesta de fechas con métricas para revisar.',
  },
  {
    path: '/planes/', legal: false,
    title: 'Planes institucionales de ERA',
    description: 'Cinco planes anuales por institución, desde USD 290, con cobertura actual de G-ERA. Sin cobro por alumno ni por usuario. Calculá tu plan.',
    h1: 'Planes institucionales de ERA',
    ogTitle: 'Planes institucionales de ERA',
    ogDescription: 'Planes anuales por institución y sede. Mismas funciones en todos; cambia la capacidad.',
  },
  {
    path: '/instituciones/', legal: false,
    title: 'ERA para instituciones educativas',
    description: 'Qué incluye el servicio de ERA: alojamiento, mantenimiento, actualizaciones y soporte. Cómo se contrata para tu institución educativa.',
    h1: 'ERA para instituciones educativas',
    ogTitle: 'El servicio de ERA para tu institución',
    ogDescription: 'Alojamiento, mantenimiento, actualizaciones y soporte incluidos en cada plan anual.',
  },
  {
    path: '/preguntas-frecuentes/', legal: false,
    title: 'Preguntas frecuentes sobre ERA',
    description: 'Respuestas sobre ERA, sus aplicaciones, planes, límites, usuarios, soporte, datos y personalizaciones para instituciones educativas.',
    h1: 'Preguntas frecuentes',
    ogTitle: 'Preguntas frecuentes sobre ERA',
    ogDescription: 'Todo lo que suelen preguntar las instituciones antes de contratar.',
  },
  {
    path: '/contacto/', legal: false,
    title: 'Contacto y solicitud de información | ERA',
    description: 'Contanos cómo es tu institución y coordinemos una demostración o una consulta sobre las aplicaciones de ERA. Por correo o WhatsApp.',
    h1: 'Contacto',
    ogTitle: 'Solicitá información sobre ERA',
    ogDescription: 'Preparamos juntos la consulta o la demostración según la estructura de tu institución.',
  },
  {
    path: '/privacidad/', legal: true,
    title: 'Política de privacidad',
    description: 'Estructura provisoria de la política de privacidad (pendiente de validación legal).',
    h1: 'Política de privacidad',
    ogTitle: 'Política de privacidad',
    ogDescription: 'Estructura provisoria de la política de privacidad (pendiente de validación legal).',
  },
  {
    path: '/terminos/', legal: true,
    title: 'Términos de uso',
    description: 'Estructura provisoria de los términos de uso (pendiente de validación legal).',
    h1: 'Términos de uso',
    ogTitle: 'Términos de uso',
    ogDescription: 'Estructura provisoria de los términos de uso (pendiente de validación legal).',
  },
  {
    path: '/404/', legal: false, noindex: true,
    title: 'Página no encontrada | ERA',
    description: 'La página que buscás no existe o cambió de dirección. Volvé al inicio de ERA o conocé las aplicaciones de la plataforma.',
    h1: 'No encontramos esa página',
    ogTitle: 'Página no encontrada | ERA',
    ogDescription: 'La página que buscás no existe. Volvé al inicio de ERA.',
  },
]);

export const OG_IMAGE = '/og-default.png';
export const OG_IMAGE_ALT = 'ERA: Entorno de Recursos Académicos';

/** @param {typeof ROUTES[number]} route */
export function isIndexable(route) {
  if (route.noindex) return false;
  return route.legal ? site.legalValidated === true : true;
}

/** @param {string} path ruta con barra final */
export function seoFor(path) {
  const route = ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`Ruta sin SEO definido: ${path}`);
  return { ...route, indexable: isIndexable(route) };
}
