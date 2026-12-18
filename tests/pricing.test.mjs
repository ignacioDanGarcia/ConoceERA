import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLANS, PROMO, getPricing, isPromoActive } from '../src/config/pricing.mjs';

test('los cinco planes tienen los valores oficiales', () => {
  const expected = [
    ['inicial', 12, 20, 30, 420, 290],
    ['esencial', 24, 30, 60, 840, 450],
    ['institucional', 40, 45, 100, 1400, 690],
    ['avanzado', 60, 60, 150, 2100, 990],
    ['superior', 90, 80, 220, 3150, 1490],
  ];
  assert.equal(PLANS.length, 5);
  PLANS.forEach((p, i) => {
    const [id, cursos, materias, docentes, modulos, priceUsd] = expected[i];
    assert.deepEqual(
      { id: p.id, cursos: p.cursos, materias: p.materias, docentes: p.docentes, modulos: p.modulos, priceUsd: p.priceUsd },
      { id, cursos, materias, docentes, modulos, priceUsd },
    );
  });
});

test('precios estrictamente crecientes y módulos = 35 × cursos', () => {
  PLANS.forEach((p, i) => {
    assert.equal(p.modulos, 35 * p.cursos, p.id);
    if (i > 0) assert.ok(p.priceUsd > PLANS[i - 1].priceUsd, p.id);
  });
});

test('sin promoción activa el precio es el regular', () => {
  assert.equal(PROMO.enabled, false);
  assert.deepEqual(getPricing(PLANS[2]), { regularUsd: 690, promoUsd: null });
});

test('la promoción solo cambia el plan indicado', () => {
  const promo = { ...PROMO, enabled: true, endsAt: null };
  const now = new Date('2030-01-01');
  assert.equal(getPricing(PLANS[2], now, promo).promoUsd, 490);
  assert.equal(getPricing(PLANS[0], now, promo).promoUsd, null);
  assert.equal(isPromoActive(now, { ...promo, endsAt: '2029-12-31' }), false);
});
