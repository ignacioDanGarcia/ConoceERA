import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMessage, buildMailto, buildWhatsapp, isValidWhatsapp } from '../src/lib/message.mjs';

test('mensaje con todos los campos', () => {
  const body = buildMessage({
    institucion: 'Colegio Demo', nombre: 'Ana', cargo: 'Directora', plan: 'Institucional', app: 'G-ERA',
    cursos: 40, materias: 45, docentes: 100, modulos: 1400, mensaje: 'Queremos ver una demo.',
  });
  assert.match(body, /^Hola, quisiera solicitar información sobre ERA\./);
  assert.ok(body.includes('Institución: Colegio Demo'));
  assert.ok(body.includes('Plan de interés: Institucional'));
  assert.ok(body.includes('Aplicación de interés: G-ERA'));
  assert.ok(body.includes('Estructura aproximada: 40 cursos, 45 materias, 100 docentes, 1400 módulos semanales.'));
  assert.ok(body.includes('Queremos ver una demo.'));
});

test('con solo los obligatorios no quedan etiquetas vacías', () => {
  const body = buildMessage({ institucion: 'Colegio Demo', nombre: 'Ana', cursos: '', materias: '', docentes: '', modulos: '' });
  assert.ok(body.includes('Institución: Colegio Demo'));
  assert.ok(!body.includes('Cargo:'));
  assert.ok(!body.includes('Estructura aproximada'));
  assert.ok(!body.includes('Plan de interés:'));
});

test('buildMailto codifica tildes, saltos de línea y &', () => {
  const url = buildMailto('a@b.com', 'Asunto & más', 'Línea 1\nLínea 2 é');
  assert.ok(url.startsWith('mailto:a@b.com?subject='));
  assert.ok(url.includes('subject=Asunto%20%26%20m%C3%A1s'));
  assert.ok(url.endsWith('&body=L%C3%ADnea%201%0AL%C3%ADnea%202%20%C3%A9'));
});

test('buildWhatsapp arma el enlace wa.me con el texto codificado', () => {
  assert.equal(buildWhatsapp('5491112345678', 'Hola & chau'), 'https://wa.me/5491112345678?text=Hola%20%26%20chau');
});

test('isValidWhatsapp acepta solo dígitos con 8 a 15 caracteres', () => {
  assert.equal(isValidWhatsapp('549111234567'), true);
  assert.equal(isValidWhatsapp('+54 9'), false);
  assert.equal(isValidWhatsapp(null), false);
});
