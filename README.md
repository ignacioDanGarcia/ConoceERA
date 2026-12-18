# Trama Escolar: sitio comercial de G-ERA

Sitio estático de presentación comercial de **G-ERA** (generación de horarios escolares), una solución de ERA | Instituciones. Se genera con Astro y no tiene backend, base de datos ni formularios que envíen datos.

## Requisitos

- **Node.js 22.23.4** (fijado en `.node-version`; `package.json` exige `>=22.23.4 <23`).
- npm (incluido con Node).

> **Decisión sobre Astro 7:** el proyecto usa Astro 7.5.2 en lugar de la 5.x del plan (§9.1 y §9.2). La 5.18.2 tenía 14 advisories y no había parche 5.x para el crítico. La 7.x requiere Node 22.23.4 o superior. Esta decisión fue aprobada por el responsable.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm ci` | Instala las dependencias exactas de `package-lock.json`. |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321`. |
| `npm run build` | Genera `dist/` y valida el sitio en modo normal (los datos pendientes salen como avisos). |
| `npm run build:strict` | Igual que `build`, pero falla si quedan datos pendientes o contenido no publicable. Es el comando de publicación definitivo. |
| `npm test` | Pruebas unitarias de la lógica (calculadora, precios, tokens, JSON-LD, SEO). |
| `npm run check:contrast` | Verifica los 19 pares de color de `src/styles/tokens.css` contra WCAG (mínimo 4,5:1). |
| `npm run assets` | Regenera `favicon.svg`, `apple-touch-icon.png` y `og-default.png` desde `scripts/generate-assets.mjs`. |
| `npm run icons` | Copia los íconos de Lucide usados por el sitio. |
| `npm audit --omit=dev` | Auditoría de dependencias de producción. |

## Estructura

- `src/config/site.mjs`: datos del sitio (marca, URL, contacto, soporte, estado legal).
- `src/config/pricing.mjs`: **única fuente** de planes, límites, precios y promoción.
- `src/config/seo.mjs`: rutas, metadatos e indexación.
- `src/lib/`: lógica pura (calculadora de planes, tokens de FAQ, JSON-LD). Cubierta por `tests/`.
- `src/pages/`: las 10 páginas del sitio, más `sitemap.xml` y `robots.txt`.
- `src/styles/`: tokens, base, layout, componentes, páginas e impresión.
- `scripts/`: validación (`validate-site.mjs`), contraste, assets y build estricto.
- `render.yaml`: definición del Static Site para Render (no crea el servicio).

## Editar datos

- **Contacto, URL y soporte:** editar `src/config/site.mjs`. Los campos en `null` son datos pendientes (ver lista abajo).
- **Planes y precios:** editar solo `src/config/pricing.mjs`.
- **Textos:** están en `src/pages/`, según la sección 7 del plan. No agregar afirmaciones técnicas, cifras, testimonios ni métricas que no estén verificados.

## Promoción de lanzamiento

Está desactivada (`PROMO.enabled = false` en `src/config/pricing.mjs`). Para activarla con autorización expresa (P-22):

1. Poner `enabled: true`.
2. Opcional: fijar `endsAt` con una fecha ISO 8601. Si está en `null`, no vence.
3. Ejecutar `npm run build:strict`.

`maxInstitutions: 5` es **solo informativo**. El código no puede contar instituciones ni hacer cumplir ese límite; debe controlarlo el equipo comercial.

## Pendientes de datos (sección 16 del plan)

El modo estricto falla mientras estos datos sigan pendientes. Estado al cierre de la implementación:

| ID | Pendiente | Estado en el código |
|---|---|---|
| P-1 | Dominio final y URL (`site.url`) | `null`. Los canónicos usan `localhost` y el sitemap no es válido para producción. |
| P-2 | ¿Las 72 h son corridas o hábiles? (`support.hoursMode`) | `null`. Se muestra «72 horas» sin calificar. |
| P-3 | Facturación, medios de pago y conversión a pesos | Todo en USD; la FAQ indica que se consulta. |
| P-4 | Canales de soporte reales | Texto genérico. |
| P-5 | Proceso de contratación | Redacción genérica (§7.5). |
| P-6 | Horario de atención | No se publica. |
| P-7 | Titular legal, razón social y domicilio (`legalValidated`) | `false`. Privacidad y términos son borradores `noindex`. |
| P-8 | Afirmaciones de alojamiento y seguridad | No se afirma nada técnico no verificado. |
| P-9 | Retención y eliminación de datos | Pendiente en el borrador legal. |
| P-10 | Edición manual de la grilla generada | No se promete. |
| P-11 | Equivalencia módulo = bloque | Se usa «módulo» con nota explicativa. |
| P-12 | Cómo se hacen cumplir los límites por plan en el producto | Los límites son comerciales. |
| P-13 | G-ERA no es sistema de notas ni de asistencia | Se mantiene, a confirmar. |
| P-14 | Publicar un Excel de ejemplo | No se publica. |
| P-15 | Volúmenes de búsqueda | Hipótesis; validar con Search Console. |
| P-16 | Proveedor de formulario externo | `contact.email` y `contact.whatsapp` en `null`. El armador de mensajes funciona sin servidor. |
| P-17 | Analítica | Apagada (`analytics.provider = null`). |
| P-18 | Correo comercial y WhatsApp reales | `null`. Sin botones de contacto directo. |
| P-19 | URL de acceso a ERA | `null`. Sin botón «Ingresar». |
| P-20 | Aprobación de capturas reales (sin datos personales) | **Pendiente.** Se usan dos capturas de G-ERA en `funcionalidades` (estados vacíos, sin datos personales). Si no se aprueban, reemplazar por la ilustración. |
| P-21 | Validación legal de privacidad y términos | Borradores `noindex` hasta validar. |
| P-22 | Activar o no la promoción USD 490 | Desactivada. |
| P-23 | Repositorio remoto y servicio en Render | No creado. Nada se publica desde esta etapa. |

## Publicación en Render

1. Crear el repositorio remoto (P-23) y subir el proyecto. No se hizo `git push` desde la implementación.
2. En Render: **New → Static Site**, o crear el servicio desde el Blueprint `render.yaml`. Build: `npm ci && npm run build`. Publish: `dist`.
3. Completar `site.mjs` con los datos reales y hacer el commit.
4. Cambiar el comando de build a `npm ci && npm run build:strict`. Debe pasar sin errores.
5. Configurar el dominio raíz en *Settings → Custom Domains*, crear los registros DNS indicados por Render y eliminar los registros `AAAA` (Render usa IPv4).
6. Poner la URL final en `site.url`, volver a desplegar y registrar el sitemap en Google Search Console.

Los encabezados de seguridad y la CSP están en `render.yaml`. La CSP no permite estilos ni scripts en línea, así que no agregar atributos `style=` ni scripts inline.

## Seguridad y privacidad

- Sin trackers, cookies ni scripts de terceros. La analítica está especificada pero apagada.
- El JavaScript de cliente es mínimo: el menú (`Header.astro`), la calculadora (`PlanCalculator.astro`), el armador de mensajes (`ContactBuilder.astro`) y `/js/init.js`. Todo se carga como módulos externos, sin scripts en línea.

## Auditoría de dependencias

`npm audit --omit=dev` reporta **4 vulnerabilidades moderadas** (`css-what`, `css-select` y `svgo`) que llegan por `astro`. El fix sugerido por npm baja Astro a una versión anterior, por lo que **no se aplicó**. Revisar cuando Astro publique una versión que actualice `svgo`.

## Verificación

- `npm run build` pasa con 10 páginas y validación en modo normal.
- `npm test`: 20/20 pruebas.
- `npm run check:contrast`: 19/19 pares.
- Desbordamiento horizontal medido en Playwright: 10 páginas × 6 anchos (360 a 1440 px), sin desbordamiento.
- La calculadora de planes se probó en el navegador con el caso del plan (30 cursos, 25 materias, 50 docentes, 1.150 módulos → Institucional, USD 690).

**No verificado aquí:** lectura con NVDA (§11.3 y §14.7), la página 404 personalizada en Render (§14.8) y la revisión legal de los textos.
