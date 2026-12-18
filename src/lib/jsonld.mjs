import { site } from '../config/site.mjs';
import { PLANS, CURRENCY } from '../config/pricing.mjs';
import { FAQ } from '../content/faq.mjs';
import { resolveTokens } from './faq-tokens.mjs';

// Sin site.url no se emiten URLs absolutas (la validación estricta lo exige).
const absolute = (path) => (site.url ? `${site.url.replace(/\/$/, '')}${path}` : undefined);
const withUrl = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export function organizationData() {
  return withUrl({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.brand.name,
    url: absolute('/'),
    logo: absolute('/apple-touch-icon.png'),
    description: site.brand.tagline,
  });
}

export function websiteData() {
  return withUrl({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.brand.name,
    url: absolute('/'),
    inLanguage: 'es-AR',
  });
}

const APP_DESCRIPTIONS = {
  'g-era': 'Generación de horarios escolares: importación desde Excel, disponibilidad docente, vistas por curso y docente, historial y PDF.',
  'm-era': 'Planificación de mesas de exámenes: catálogo, correlativas, inscripciones desde Excel, métricas de conflictos y PDF.',
};

/** Precio regular por plan solo para G-ERA, la aplicación que cubren hoy los planes; la promo no se publica aquí. */
export function softwareApplicationData(app) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: APP_DESCRIPTIONS[app.id] ?? app.summary,
    ...(app.id === 'g-era' && {
      offers: PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        price: plan.priceUsd,
        priceCurrency: CURRENCY,
        description: 'Plan anual por institución y sede',
      })),
    }),
  };
}
export function faqPageData(answers = FAQ) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: answers.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: resolveTokens(item.a) },
    })),
  };
}

/** @param {{ name: string, path: string }[]} items */
export function breadcrumbData(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => withUrl({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
