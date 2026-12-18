// Calculadora de plan (§9.8). Todo el texto del usuario se escribe con textContent.
import { PLANS, getPricing } from '../config/pricing.mjs';
import { recommendPlan } from '../lib/plan-calculator.mjs';
import { formatNumber, formatUsd } from '../lib/format.mjs';

const FIELDS = [
  { key: 'cursos', id: 'calc-cursos' },
  { key: 'materias', id: 'calc-materias' },
  { key: 'docentes', id: 'calc-docentes' },
  { key: 'modulos', id: 'calc-modulos' },
];
const ERROR_TEXT = 'Completá los cuatro campos con números enteros, sin decimales.';
const INTEGER = /^\d+$/;

const form = document.getElementById('calc-form');
const errorBox = document.getElementById('calc-error');
const result = document.getElementById('calc-result');

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const link = (href, text, variant) => {
  const a = el('a', text, `btn btn--${variant}`);
  a.href = href;
  return a;
};

function showError(show) {
  errorBox.textContent = show ? ERROR_TEXT : '';
  errorBox.hidden = !show;
}

function renderOk(plan) {
  const { regularUsd, promoUsd } = getPricing(plan);
  const priceLine = el('p', undefined, 'calculator__result-text');
  priceLine.append('Te corresponde el plan ');
  priceLine.append(el('strong', plan.name));
  priceLine.append(`: `);
  if (promoUsd !== null) {
    priceLine.append(el('s', formatUsd(regularUsd)), ' ', el('strong', formatUsd(promoUsd)));
  } else {
    priceLine.append(el('strong', formatUsd(regularUsd)));
  }
  priceLine.append(' por año.');

  const limits = el(
    'p',
    `Límites del plan: ${formatNumber(plan.cursos)} cursos, ${formatNumber(plan.materias)} materias, ` +
      `${formatNumber(plan.docentes)} docentes y ${formatNumber(plan.modulos)} módulos semanales.`,
  );

  const actions = el('div', undefined, 'btn-group');
  actions.append(link(`/contacto/?plan=${plan.id}`, `Consultar por el plan ${plan.name}`, 'primary'));
  result.replaceChildren(priceLine, limits, actions);
}

function renderConsultar() {
  const top = PLANS[PLANS.length - 1];
  const text = el(
    'p',
    `Tu institución supera los límites del plan ${top.name}. Escribinos y armamos una propuesta a medida.`,
  );
  const actions = el('div', undefined, 'btn-group');
  actions.append(link('/contacto/', 'Escribirnos', 'primary'));
  result.replaceChildren(text, actions);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = {};
  let firstInvalid = null;
  for (const field of FIELDS) {
    const node = document.getElementById(field.id);
    const value = node.value.trim();
    const valid = INTEGER.test(value);
    input[field.key] = value;
    node.setAttribute('aria-invalid', valid ? 'false' : 'true');
    if (!valid && !firstInvalid) firstInvalid = node;
  }

  if (firstInvalid) {
    showError(true);
    result.replaceChildren();
    firstInvalid.focus();
    return;
  }

  showError(false);
  const outcome = recommendPlan(input);
  if (outcome.status === 'ok') renderOk(outcome.plan);
  else renderConsultar();
});
