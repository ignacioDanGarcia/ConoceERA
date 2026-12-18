// Armador de mensajes de contacto (§7.7, §9.9). No envía nada: arma el texto en el navegador.
import { PLANS } from '../config/pricing.mjs';
import { APPS } from '../config/apps.mjs';
import {
  buildMessage,
  buildSubject,
  buildMailto,
  buildWhatsapp,
  isValidWhatsapp,
} from '../lib/message.mjs';

const form = document.getElementById('contact-form');
const errorBox = document.getElementById('contact-error');
const status = document.getElementById('contact-status');
const REQUIRED_ERROR = 'Completá el nombre de la institución y tu nombre y apellido para continuar.';
const MSG_MAIL = 'Se abrió tu aplicación de correo con el mensaje listo. Revisalo y enviálo.';
const MSG_WHATSAPP = 'Se abrió WhatsApp con el mensaje listo. Revisalo y enviálo.';
const MSG_COPIED = 'Mensaje copiado. Pegalo donde prefieras.';
const MSG_COPY_FAILED = 'No pudimos copiar el mensaje. Seleccionalo y copialo manualmente.';

const field = (name) => form.elements.namedItem(name);

// Preselecciona el plan indicado en ?plan=<id> (enlaces desde las tarjetas de planes).
const planParam = new URLSearchParams(window.location.search).get('plan');
const appParam = new URLSearchParams(window.location.search).get('app');
if (appParam && APPS.some((a) => a.id === appParam)) {
  field('app').value = appParam;
}
if (planParam && PLANS.some((p) => p.id === planParam)) {
  field('plan').value = planParam;
}

function readValues() {
  const values = {};
  for (const name of ['institucion', 'nombre', 'cargo', 'app', 'plan', 'cursos', 'materias', 'docentes', 'modulos', 'mensaje']) {
    values[name] = field(name).value.trim();
  }
  // El mensaje usa el nombre del plan, no su identificador.
  values.app = APPS.find((a) => a.id === values.app)?.name ?? '';
  values.plan = PLANS.find((p) => p.id === values.plan)?.name ?? '';
  return values;
}

function setStatus(text) {
  status.textContent = text;
}

function validate() {
  const required = ['institucion', 'nombre'];
  const missing = required.filter((name) => !field(name).value.trim());
  for (const name of required) {
    field(name).setAttribute('aria-invalid', missing.includes(name) ? 'true' : 'false');
  }
  errorBox.textContent = missing.length ? REQUIRED_ERROR : '';
  errorBox.hidden = missing.length === 0;
  if (missing.length) field(missing[0]).focus();
  return missing.length === 0;
}

function handleAction(action) {
  if (!validate()) return;
  const values = readValues();
  const body = buildMessage(values);
  setStatus('');

  if (action === 'mail') {
    window.location.href = buildMailto(form.dataset.email, buildSubject(values.institucion), body);
    setStatus(MSG_MAIL);
  } else if (action === 'whatsapp') {
    const digits = form.dataset.whatsapp;
    if (!isValidWhatsapp(digits)) return;
    window.open(buildWhatsapp(digits, body), '_blank', 'noopener');
    setStatus(MSG_WHATSAPP);
  } else if (action === 'copy') {
    if (!navigator.clipboard) {
      setStatus(MSG_COPY_FAILED);
      return;
    }
    navigator.clipboard.writeText(body).then(
      () => setStatus(MSG_COPIED),
      () => setStatus(MSG_COPY_FAILED),
    );
  }
}

form.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  handleAction(button.dataset.action);
});
