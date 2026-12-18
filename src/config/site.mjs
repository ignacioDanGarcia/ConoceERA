// Datos públicos y marcadores pendientes. null = pendiente: NO inventar valores.
export const site = {
  brand: {
    name: 'Conocé ERA',
    short: 'ERA',
    tagline: 'Entorno de Recursos Académicos: aplicaciones para instituciones educativas.',
    parentLine: 'Entorno de Recursos Académicos',
  },
  url: 'https://conoceera.onrender.com',          // P-1: dominio final, p. ej. 'https://dominio.ejemplo' (sin barra final)
  locale: 'es-AR',
  contact: {
    email: null,      // P-18: correo comercial real
    whatsapp: null,   // P-18: solo dígitos con código de país, p. ej. '549XXXXXXXXXX'
  },
  productUrl: null,   // P-19: URL de acceso a ERA | Instituciones (si es null no se muestra «Ingresar»)
  support: {
    hours: 72,
    hoursMode: null,  // P-2: 'corridas' | 'habiles' | null
  },
  legalValidated: false, // P-21: true solo cuando un profesional validó privacidad y términos
  analytics: { provider: null }, // P-17: apagado
  social: {},         // vacío hasta que existan perfiles reales: { instagram: 'https://…' }
};

export function supportWindowText() {
  const suffix = { corridas: ' corridas', habiles: ' hábiles' }[site.support.hoursMode] ?? '';
  return `${site.support.hours} horas${suffix}`;
}
export const hasContactChannel = () => Boolean(site.contact.email || site.contact.whatsapp);
