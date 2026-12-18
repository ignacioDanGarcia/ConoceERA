import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES, seoFor } from '../src/config/seo.mjs';
import { site } from '../src/config/site.mjs';

test('títulos ≤ 60 caracteres y descripciones entre 70 y 160', () => {
  for (const r of ROUTES) {
    assert.ok(r.title.length <= 60, `título largo: ${r.path}`);
    assert.ok(r.description.length >= 70 && r.description.length <= 160, `descripción fuera de rango: ${r.path}`);
  }
});

test('todas las rutas terminan en barra final', () => {
  for (const r of ROUTES) assert.match(r.path, /\/$/, r.path);
});

test('las legales no son indexables mientras legalValidated sea false', () => {
  assert.equal(site.legalValidated, false);
  assert.equal(seoFor('/privacidad/').indexable, false);
  assert.equal(seoFor('/terminos/').indexable, false);
  assert.equal(seoFor('/planes/').indexable, true);
});
