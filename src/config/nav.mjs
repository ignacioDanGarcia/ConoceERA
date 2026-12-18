// Navegación y enlaces del sitio. El submenú de Aplicaciones se genera desde apps.mjs.
import { APPS } from './apps.mjs';

export const HEADER_LINKS = Object.freeze([
  { href: '/quienes-somos/', label: 'Quiénes somos' },
  {
    href: '/aplicaciones/',
    label: 'Aplicaciones',
    children: APPS.map((app) => ({ href: app.path, label: app.name, hint: app.kicker })),
  },
  { href: '/planes/', label: 'Planes' },
  { href: '/instituciones/', label: 'Instituciones' },
  { href: '/contacto/', label: 'Contacto' },
]);

export const CTA = Object.freeze({ href: '/contacto/', label: 'Solicitar información' });

export const FOOTER_GROUPS = Object.freeze([
  { title: 'Aplicaciones', links: [
    { href: '/aplicaciones/', label: 'Todas las aplicaciones' },
    ...APPS.map((app) => ({ href: app.path, label: `${app.name} · ${app.kicker}` })),
  ] },
  { title: 'ERA', links: [
    { href: '/quienes-somos/', label: 'Quiénes somos' },
    { href: '/planes/', label: 'Planes' },
    { href: '/instituciones/', label: 'Instituciones' },
    { href: '/preguntas-frecuentes/', label: 'Preguntas frecuentes' },
    { href: '/contacto/', label: 'Contacto' },
  ] },
  { title: 'Legal', legal: true, links: [
    { href: '/privacidad/', label: 'Privacidad' },
    { href: '/terminos/', label: 'Términos' },
  ] },
]);
