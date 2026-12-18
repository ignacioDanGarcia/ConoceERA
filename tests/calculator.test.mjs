import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recommendPlan } from '../src/lib/plan-calculator.mjs';

const row = (cursos, materias, docentes, modulos) => ({ cursos, materias, docentes, modulos });

test('elige el plan esperado para cada estructura (tabla 14.3)', () => {
  const cases = [
    [row(10, 15, 25, 350), 'inicial'],
    [row(12, 20, 30, 420), 'inicial'],
    [row(13, 20, 30, 420), 'esencial'],
    [row(20, 25, 55, 700), 'esencial'],
    [row(30, 40, 90, 1000), 'institucional'],
    [row(40, 45, 100, 1400), 'institucional'],
    [row(41, 10, 10, 100), 'avanzado'],
    [row(90, 80, 220, 3150), 'superior'],
  ];
  for (const [input, planId] of cases) {
    const result = recommendPlan(input);
    assert.equal(result.status, 'ok', JSON.stringify(input));
    assert.equal(result.plan.id, planId, JSON.stringify(input));
  }
});

test('supera el plan Superior: status consultar y dimensiones excedidas', () => {
  assert.deepEqual(
    recommendPlan(row(91, 10, 10, 100)),
    { status: 'consultar', plan: null, exceeded: ['cursos'] },
  );
  assert.equal(recommendPlan(row(10, 10, 10, 9999)).status, 'consultar');
});

test('el módulo semanal cuenta como una dimensión más', () => {
  assert.equal(recommendPlan(row(10, 10, 10, 421)).plan.id, 'esencial');
});

test('entradas vacías, negativas, decimales o de texto son inválidas', () => {
  const invalid = [
    row('', 15, 25, 350),
    row(null, 15, 25, 350),
    row(-1, 15, 25, 350),
    row(12.5, 15, 25, 350),
    row('abc', 15, 25, 350),
    row(Number.NaN, 15, 25, 350),
  ];
  for (const input of invalid) {
    assert.equal(recommendPlan(input).status, 'invalid', JSON.stringify(input));
  }
});
