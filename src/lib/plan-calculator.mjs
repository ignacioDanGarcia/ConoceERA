import { PLANS } from '../config/pricing.mjs';

const KEYS = ['cursos', 'materias', 'docentes', 'modulos'];

/**
 * Devuelve el menor plan que cumple los cuatro límites a la vez.
 * Campos vacíos, nulos o no enteros ≥ 0 son inválidos (nunca se toman como 0).
 * @param {{cursos:number, materias:number, docentes:number, modulos:number}} input
 * @returns {{status:'ok', plan:object, exceeded:string[]} | {status:'consultar', plan:null, exceeded:string[]} | {status:'invalid', plan:null, exceeded:string[]}}
 */
export function recommendPlan(input) {
  const isBlank = (v) => v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
  const values = KEYS.map((k) => (isBlank(input[k]) ? NaN : Number(input[k])));
  if (values.some((v) => !Number.isFinite(v) || v < 0 || !Number.isInteger(v))) {
    return { status: 'invalid', plan: null, exceeded: [] };
  }
  const plan = PLANS.find((p) => KEYS.every((k) => Number(input[k]) <= p[k]));
  if (plan) return { status: 'ok', plan, exceeded: [] };
  const top = PLANS[PLANS.length - 1];
  return { status: 'consultar', plan: null, exceeded: KEYS.filter((k) => Number(input[k]) > top[k]) };
}

/** Límites del plan que la entrada excede (para mensajes). */
export function exceededLimits(plan, input) {
  return KEYS.filter((k) => Number(input[k]) > plan[k]);
}
