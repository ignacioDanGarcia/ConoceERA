// Fuente única de planes, límites y promoción. Editar SOLO este archivo para cambios comerciales.

/** @typedef {{ id: string, name: string, cursos: number, materias: number, docentes: number, modulos: number, priceUsd: number, recommended: boolean }} Plan */

/** @type {readonly Plan[]} */
export const PLANS = Object.freeze([
  { id: 'inicial',       name: 'Inicial',       cursos: 12, materias: 20, docentes: 30,  modulos: 420,  priceUsd: 290,  recommended: false },
  { id: 'esencial',      name: 'Esencial',      cursos: 24, materias: 30, docentes: 60,  modulos: 840,  priceUsd: 450,  recommended: false },
  { id: 'institucional', name: 'Institucional', cursos: 40, materias: 45, docentes: 100, modulos: 1400, priceUsd: 690,  recommended: true  },
  { id: 'avanzado',      name: 'Avanzado',      cursos: 60, materias: 60, docentes: 150, modulos: 2100, priceUsd: 990,  recommended: false },
  { id: 'superior',      name: 'Superior',      cursos: 90, materias: 80, docentes: 220, modulos: 3150, priceUsd: 1490, recommended: false },
]);

export const CURRENCY = 'USD';
export const BILLING = Object.freeze({ period: 'anual', scope: 'por institución y para una única sede' });

// Promoción de lanzamiento: mantener enabled en false hasta autorización expresa.
export const PROMO = Object.freeze({
  enabled: false,
  planId: 'institucional',
  priceUsd: 490,
  maxInstitutions: 5,
  label: 'Promoción de lanzamiento',
  // Fecha límite opcional (ISO 8601). null = sin fecha.
  endsAt: null,
});

/** @param {Date} [now] @param {typeof PROMO} [promo] */
export function isPromoActive(now = new Date(), promo = PROMO) {
  if (!promo.enabled) return false;
  if (promo.endsAt && now > new Date(promo.endsAt)) return false;
  return true;
}

/** Precio efectivo de un plan: { regularUsd, promoUsd|null }. */
export function getPricing(plan, now = new Date(), promo = PROMO) {
  const promoUsd = isPromoActive(now, promo) && plan.id === promo.planId ? promo.priceUsd : null;
  return { regularUsd: plan.priceUsd, promoUsd };
}
