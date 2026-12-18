import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveTokens } from '../src/lib/faq-tokens.mjs';
import { faqPageData } from '../src/lib/jsonld.mjs';
import { FAQ } from '../src/content/faq.mjs';

test('faqPageData no publica tokens sin resolver', () => {
  assert.equal(JSON.stringify(faqPageData()).includes('{{'), false);
});

test('resolveTokens reemplaza todos los tokens de las preguntas frecuentes', () => {
  for (const item of FAQ) {
    const resolved = resolveTokens(item.a);
    assert.equal(resolved.includes('{{'), false, `pregunta ${item.n} tiene un token sin resolver`);
  }
});

test('resolveTokens inserta el plan recomendado', () => {
  assert.match(resolveTokens('plan {{PLAN_RECOMENDADO}}'), /plan Institucional/);
});
