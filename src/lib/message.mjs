// Armado de mensajes de contacto. Función pura: sin DOM ni red.
export function buildMessage(f) {
  const lines = ['Hola, quisiera solicitar información sobre ERA.', ''];
  const add = (label, value) => { if (value) lines.push(`${label}: ${value}`); };
  add('Institución', f.institucion); add('Nombre', f.nombre); add('Cargo', f.cargo); add('Aplicación de interés', f.app); add('Plan de interés', f.plan);
  const parts = [['cursos', f.cursos], ['materias', f.materias], ['docentes', f.docentes], ['módulos semanales', f.modulos]]
    .filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${v} ${k}`);
  if (parts.length) lines.push(`Estructura aproximada: ${parts.join(', ')}.`);
  if (f.mensaje) { lines.push('', f.mensaje.trim()); }
  lines.push('', 'Gracias.');
  return lines.join('\n');
}
export const buildSubject = (institucion) => `Solicitud de información sobre ERA – ${institucion}`;
export const buildMailto = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const buildWhatsapp = (digits, body) => `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
export const isValidWhatsapp = (v) => /^\d{8,15}$/.test(v ?? '');
