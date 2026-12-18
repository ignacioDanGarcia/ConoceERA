import { PLANS } from '../config/pricing.mjs';
import { supportWindowText } from '../config/site.mjs';

/**
 * Reemplaza los tokens de contenido por datos de configuración.
 * {{PLAN_RECOMENDADO}} sale de PLANS; {{SOPORTE_PLAZO}} sale de site.support.
 * @param {string} text
 * @returns {string}
 */
export function resolveTokens(text) {
  const recommended = PLANS.find((plan) => plan.recommended);
  return text
    .replaceAll('{{PLAN_RECOMENDADO}}', recommended.name)
    .replaceAll('{{SOPORTE_PLAZO}}', supportWindowText());
}
