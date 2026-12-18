# Plan de implementación — Web comercial de G-ERA (marca «Trama Escolar»)

> **Estado:** especificación lista para ejecutar. Fecha de elaboración: 18/12/2026.
> **Destinatario:** una IA ejecutora de menor capacidad. Este documento contiene las decisiones tomadas, los textos definitivos, el código base de los archivos críticos y el orden de ejecución.
> **Alcance de esta etapa:** solo planificación. No se instaló nada, no se programó, no se publicó nada.

---

## Índice

0. [Reglas para la IA ejecutora (leer primero)](#0-reglas-para-la-ia-ejecutora-leer-primero)
1. [Auditoría del proyecto y del producto](#1-auditoría-del-proyecto-y-del-producto)
2. [Marca y nombre comercial](#2-marca-y-nombre-comercial)
3. [Posicionamiento comercial](#3-posicionamiento-comercial)
4. [Identidad visual y sistema de diseño](#4-identidad-visual-y-sistema-de-diseño)
5. [Datos comerciales oficiales y lógica de planes](#5-datos-comerciales-oficiales-y-lógica-de-planes)
6. [Arquitectura de información, rutas y SEO por ruta](#6-arquitectura-de-información-rutas-y-seo-por-ruta)
7. [Copywriting definitivo por página](#7-copywriting-definitivo-por-página)
8. [Diseño de componentes y páginas (UX/UI y responsive)](#8-diseño-de-componentes-y-páginas-uxui-y-responsive)
9. [Arquitectura técnica y estructura completa de archivos](#9-arquitectura-técnica-y-estructura-completa-de-archivos)
10. [SEO técnico](#10-seo-técnico)
11. [Rendimiento, accesibilidad y seguridad](#11-rendimiento-accesibilidad-y-seguridad)
12. [Publicación en Render](#12-publicación-en-render)
13. [Analítica y conversión](#13-analítica-y-conversión)
14. [Pruebas y criterios de aceptación](#14-pruebas-y-criterios-de-aceptación)
15. [Plan de ejecución por fases](#15-plan-de-ejecución-por-fases)
16. [Pendientes que requieren información o autorización humana](#16-pendientes-que-requieren-información-o-autorización-humana)
17. [Autorrevisión del plan](#17-autorrevisión-del-plan)

---

## 0. Reglas para la IA ejecutora (leer primero)

1. **Leé este documento completo antes de tocar un archivo.** Después ejecutá la [sección 15](#15-plan-de-ejecución-por-fases) en orden, una fase por vez.
2. **No cambies decisiones** comerciales, visuales ni técnicas. Si algo parece un error, no lo corrijas por tu cuenta: detenete e informá el bloqueo.
3. **No inventes** textos, funcionalidades, cifras, clientes, testimonios, teléfonos, correos, redes sociales ni URLs. Usá exclusivamente los textos de la [sección 7](#7-copywriting-definitivo-por-página) y los datos de la [sección 5](#5-datos-comerciales-oficiales-y-lógica-de-planes).
4. **Precios y límites:** copialos tal cual de la sección 5. Un solo archivo los contiene (`src/config/pricing.mjs`). Ningún componente puede escribir un precio o un límite a mano.
5. **No agregues dependencias** fuera de las listadas en la [sección 9.2](#92-dependencias-cerradas). Tampoco frameworks de UI, librerías de animación, iconos por CDN ni fuentes por CDN.
6. **No modifiques** nada fuera de `C:\Users\igarc\source\repos\Somos ERA`. La carpeta `C:\Users\igarc\source\repos\ERA` (producto ERA | Instituciones) es **solo de lectura**; las únicas operaciones permitidas sobre ella son copiar los archivos indicados en la fase 11.
7. **Marcadores pendientes:** los datos que no existen (correo, WhatsApp, URL del producto, dominio) están en `src/config/site.mjs` con valor `null`. No los reemplaces por valores inventados. El sitio debe construir sin ellos (modo borrador) y **fallar** en modo estricto (`STRICT_PUBLISH=1`).
8. **Al terminar cada fase:** ejecutá `npm run build` (y `npm test` cuando exista), corregí errores, e informá: archivos creados/modificados, comandos ejecutados y resultado. No avances con errores.
9. **Si detectás un bloqueo real** que contradice este plan (por ejemplo, un comando falla por una versión), detenete, describí el error exacto y esperá instrucciones. No improvises alternativas grandes.
10. **Idioma:** todo el contenido visible va en español de Argentina (voseo: «Contanos», «Solicitá», «Revisá»). Código, nombres de archivos y variables en inglés o en español técnico según lo indicado en este plan. Sin anglicismos innecesarios en el texto visible.
11. **Sin trackers.** No agregues analítica, píxeles, cookies ni scripts de terceros. La analítica está solo *especificada* (sección 13) y apagada.
12. **Commits y despliegues:** no hagas `git commit`, `git push` ni despliegues salvo que la persona responsable lo pida expresamente.

---

## 1. Auditoría del proyecto y del producto

### 1.1 Estado del entorno de trabajo

| Elemento | Hallazgo |
|---|---|
| Carpeta de trabajo `C:\Users\igarc\source\repos\Somos ERA` | **Vacía** (no es un repositorio git, no hay `package.json`). Se inicia un proyecto nuevo e independiente. |
| Carpeta de referencia `C:\Users\igarc\source\repos\ERA` | Repositorio del producto «ERA \| Instituciones». **Solo lectura.** |
| Node.js local | v20.9.0, npm 10.2.5. |
| Astro en npm (consultado) | La versión más reciente exige Node ≥ 22.23; **Astro 5.18.2 exige `18.20.8 \|\| ^20.3.0 \|\| >=22`** y es compatible con el Node local. **Decisión: fijar Astro 5.18.2.** |

### 1.2 Qué es el producto (verificado en el código y el manual de usuario)

- **ERA** = «Entorno de Recursos Académicos». Portal con inicio de sesión (Blazor Server, ASP.NET Core Identity, PostgreSQL) que reúne aplicaciones: **G-ERA** (Gestión de Horarios Educativos) y **M-ERA** (planificación de mesas de finales). Fuente: `README.md`, `docs/manual-usuario/manual_usuario.html`.
- Un usuario inicia sesión con correo institucional y contraseña, elige aplicación y, si corresponde, elige la **institución o espacio de trabajo**. Cada espacio tiene su propia información e historial.
- Existen páginas de administración de **usuarios** y de **espacios de trabajo** reservadas al rol `Administrator`.
- No se encontró en el código ninguna lógica de **planes, licencias, límites por plan ni cobro**. Conclusión: los límites comerciales de la sección 5 son, por ahora, un acuerdo comercial, **no un control técnico del producto**. (Pendiente P-12.)
- No se encontraron datos de contacto, correo comercial, WhatsApp, redes sociales ni URL pública de producción en los archivos revisados. El producto se despliega con Docker (`DEPLOYMENT.md` menciona Northflank). **Todo dato de contacto y toda URL son pendientes.**

### 1.3 Qué hace G-ERA realmente (verificado)

**Entrada de datos**
- Importa un archivo Excel `.xlsx` de hasta **20 MiB**, hoja activa, con cinco encabezados exactos: `Profesor`, `Materia`, `Cant_Horas`, `Curso`, `GrupoSimultaneo` (esta última puede estar vacía).
- Ofrece **descargar un Excel de ejemplo** sin datos reales.
- Muestra un **resumen de importación** (docentes, materias, cursos, asignaciones, filas válidas e inválidas). Un archivo con errores no se puede confirmar. La confirmación exige tildar una casilla y **reemplaza el dataset activo**; el **historial de planificaciones se conserva**.
- Infiere el año desde los dígitos iniciales del código de curso y la modalidad desde el nombre (reconoce SOCIALES y ECONOMIA; si no, básica).

**Configuración**
- Días de la semana: de **1 a 7**. Bloques por día: de **1 a 20**. (Por defecto: L, M, X, J, V y 8 bloques.)
- Docentes: búsqueda, edición, materias asociadas, **indisponibilidad por día y bloque**, estado **habilitado/deshabilitado** para planificar.
- Materias: nombre, año, modalidad, intervalos/horas. Cursos: nombre o código, año, intervalos diarios, recortes semanales, **disponibilidad por curso** (pantalla «Control de Divisiones»).
- Asignaciones docente–materia–curso con cantidad de horas.
- Panel lateral con cantidades de cursos, profesores y materias y cuántos docentes no tienen indisponibilidades cargadas.
- La eliminación de registros se solicita a soporte (en la pantalla se pide «contactate con soporte»); se puede deshabilitar a un docente.

**Generación (motor de optimización, Google OR-Tools CP-SAT; verificado en `PlanClasesStrategy.py`)**
- Reglas que el motor **exige**: todas las horas de cada asignación se ubican; un docente no puede estar en dos clases a la vez; se respetan las indisponibilidades de docentes y de cursos; las clases de un curso se ubican contiguas desde la primera hora del día (sin huecos intermedios); las horas de una materia en un mismo día son contiguas; los **grupos simultáneos** se dictan en el mismo horario.
- Reglas que el motor **procura** (penalizaciones): menos días de asistencia por docente, menos huecos para los docentes, evitar jornadas muy largas seguidas, evitar que una misma materia se concentre en un día, evitar la primera y la última hora del día.
- Puede **no encontrar solución** con los datos y restricciones cargados; en ese caso lo informa.
- Puede **demorar algunos minutos** (el manual lo dice textualmente).

**Resultados**
- Vistas: **Por Curso - Docentes**, **Por Curso - Materias**, **Por Docente**, **Por Año**, horario completo. Leyenda de colores.
- **Descarga en PDF** (todo, o una vista filtrada).
- **Historial** de planificaciones por espacio de trabajo, con fecha y estado, y botón para volver a ver una anterior.

**Limitaciones reales (no ocultar, no exagerar)**
- La generación no está garantizada: depende de que los datos admitan una solución.
- La importación reemplaza el dataset activo (no suma).
- No se verificó que la grilla generada pueda editarse manualmente celda por celda: **no afirmar edición manual de la grilla** (Pendiente P-10). Lo verificado es: editar docentes, materias, cursos y asignaciones y volver a generar.
- La app tiene una interfaz en tonos arena/tierra con acentos verdes; no tiene versión pública de marketing.
- «Módulo semanal» es el término comercial; el producto usa «bloques» e «intervalos/horas». **Equivalencia pendiente de confirmar (P-11).** En esta web se usa «módulos semanales» solo donde lo exige el esquema de planes.

**Coherencia numérica detectada (útil para el discurso):** los límites de módulos de cada plan equivalen a **35 módulos por curso** (12×35=420; 24×35=840; 40×35=1.400; 60×35=2.100; 90×35=3.150). Corresponde, por ejemplo, a 5 días × 7 módulos. El ejemplo del comparador usa esa cuenta.

### 1.4 Activos reutilizables de `ERA` (solo lectura)

| Activo | Ruta | Uso en la web |
|---|---|---|
| Variables CSS (colores, radios, sombras, espaciado, ancho `76rem`) | `ERA\ERA\wwwroot\app.css` | Base de la paleta (sección 4). Valores exactos reutilizados. |
| Capturas reales de G-ERA | `ERA\docs\manual-usuario\recursos\captura-g-era-planificacion.png`, `captura-g-era-historial.png`, `captura-inicio-sesion.png` | Candidatas a copiarse (fase 11) **después de revisar que no muestren datos personales reales**. Muestran la interfaz arena/verde del producto. |
| Diagramas SVG del manual | `ERA\docs\manual-usuario\recursos\g-era-*.svg` | **No usar**: están marcados como fuentes no insertadas del manual. |
| Excel de ejemplo | `ERA\ERA\wwwroot\plantilla-listado-profes-ejemplo.xlsx` | Se **referencia** en el texto, no se copia ni se publica (pendiente P-14: decidir si se ofrece para descarga pública). |
| Logo / isotipo | No hay archivo de logo. En la app, «ERA» aparece como texto sobre un cuadrado terracota. | No reutilizable. Se crea el isotipo de la nueva marca (sección 4.7). |
| Tipografía | `"Segoe UI", "Aptos", "Helvetica Neue", sans-serif` (fuentes del sistema) | Se mantiene la **sensación** humanista; la web usa fuentes propias autoalojadas (sección 4.3). |

---

## 2. Marca y nombre comercial

### 2.1 Criterios
Nombre propio, corto, pronunciable en español, relacionado con horarios/organización escolar, sin «ERA» como protagonista, que admita una identidad visual verde/orgánica y que funcione con la leyenda secundaria «Una solución de ERA | Instituciones».

### 2.2 Alternativas evaluadas (18)

Escala 1–5 (5 = mejor). «Genericidad» alta es un riesgo.

| # | Nombre | Concepto | Relación con la planificación escolar | Pronunciación / escritura | Potencial de marca | Riesgo (ambigüedad / genericidad) | Identidad visual posible |
|---|---|---|---|---|---|---|---|
| 1 | **Trama Escolar** | La trama de un tejido: docentes, cursos y materias entrelazados en una grilla | Un horario es literalmente una trama de cruces ordenados | 5 | 4 | Media: «trama» también significa argumento; «Trama» puede estar usado por otras marcas | Hoja cuyas nervaduras forman una grilla: encaja con verde/naturaleza |
| 2 | Ritmo Escolar | Cadencia del año lectivo | Horarios como ritmo de la semana | 5 | 3 | Media-alta: expresión muy común | Ondas/barras rítmicas |
| 3 | Aula en Orden | Orden del aula | Directa | 5 | 3 | Alta: descriptivo, difícil de registrar | Pupitre/aula estilizada |
| 4 | Nexo Escolar | Conexión entre actores | Conecta docentes, cursos y materias | 5 | 3 | Alta: «Nexo» es muy usado | Nodos conectados |
| 5 | Horaria | Nombre inventado a partir de «horario» | Directa y corta | 4 | 4 | Media: parece adjetivo; probable colisión comercial | Reloj-hoja |
| 6 | Grilla Escolar | La grilla horaria | Directa | 4 | 2 | Alta: genérico, poco cálido | Cuadrícula |
| 7 | Cadencia Escolar | Ritmo regular | Orden temporal | 3 | 3 | Media: palabra menos cotidiana | Pulso/onda |
| 8 | Brújula Escolar | Orientación | Guía para decidir | 5 | 3 | Alta: muy usado en educación | Brújula-hoja |
| 9 | Compás Escolar | Medida y ritmo | Ordena el tiempo | 5 | 3 | Alta: confusión con instrumento de dibujo | Compás |
| 10 | Raíz Horaria | Base sólida | Fundamento de la organización | 4 | 3 | Media: no se entiende de inmediato | Raíz/árbol |
| 11 | Tiempo de Aula | Tiempo en el aula | Directa | 5 | 2 | Muy alta: genérico | Reloj |
| 12 | Somos Horarios | Comunidad (estilo «Somos…») | Directa | 5 | 2 | Alta: confunde con «Somos ERA» y suena a eslogan | Texto |
| 13 | Calendaria | Calendario + «aria» | Planificación temporal | 4 | 3 | Media-alta: parece agenda genérica | Calendario-hoja |
| 14 | Horizonte Escolar | Mirada a futuro | Planificación del año | 5 | 2 | Muy alta: genérico | Línea de horizonte |
| 15 | Arce | Árbol (verde, madera) | Poca: metáfora lejana | 5 | 3 | Media: «Arce» no dice educación | Hoja de arce |
| 16 | Tejido Escolar | Entramado de la comunidad | Similar a Trama | 4 | 3 | Media: connota textil/biológico | Tejido |
| 17 | Claustro Horario | Claustro docente | Institucional | 3 | 3 | Alta: «claustro» suena universitario | Arco |
| 18 | Hojas de Ruta Escolar | Camino planificado | Planificación | 3 | 2 | Alta: largo | Hoja + camino |

### 2.3 Recomendación

- **Principal: «Trama Escolar».** Es la única que combina un concepto *visual* (nervaduras de hoja = grilla de horario = tejido de relaciones) con un nombre corto, fácil de escribir y claramente educativo por el adjetivo «Escolar». Permite una identidad verde/orgánica propia sin parecerse a ERA.
- **Alternativa 1: «Horaria».** Más corta y más registrable; menos explícita sobre el ámbito educativo (requiere siempre una bajada «para instituciones educativas»).
- **Alternativa 2: «Ritmo Escolar».** Cálida y clara, pero más genérica y más difícil de diferenciar.

**Cómo se mantiene intercambiable:** el nombre vive en una sola constante (`site.brand.name` en `src/config/site.mjs`). Si la persona responsable elige otra alternativa, se cambia ahí y en el isotipo (`src/assets/brand/`). Ningún componente escribe el nombre a mano.

### 2.4 Comprobaciones pendientes (no verificadas en esta etapa)
No se afirma disponibilidad de ningún nombre. Antes de publicar deben hacerse (ver P-1):
1. **Dominio:** `.com.ar` y `.com` (NIC Argentina y registrador). Variantes: `tramaescolar.com.ar`, `tramaescolar.com`, `trama-escolar.com.ar`.
2. **Marcas registradas:** búsqueda en INPI Argentina (clases 9, 41 y 42) y, si se apunta a Latinoamérica, en las oficinas de los países objetivo. Buscar también homónimos en el rubro software/educación.
3. **Redes sociales:** disponibilidad del identificador en Instagram, LinkedIn, Facebook y YouTube.
4. **Búsqueda en Google** del nombre exacto para detectar competidores homónimos.
5. **Revisión legal** si se decide registrar la marca.

### 2.5 Relación con ERA
- Leyenda secundaria fija en header (opcional, solo escritorio) y footer: **«Una solución de ERA | Instituciones»** en tamaño pequeño, color atenuado, sin logotipo de ERA.
- La marca nueva es la protagonista; «G-ERA» aparece como **nombre del sistema** («el sistema G-ERA»), no como marca de la web.
- Frase de marca (tagline): **«Horarios escolares con orden y claridad.»**

---

## 3. Posicionamiento comercial

### 3.1 Cliente ideal
Colegios de **500 a 1.000 alumnos** de gestión privada o con autonomía administrativa, con 24 a 40 cursos, que hoy arman horarios con planillas y revisiones manuales. Decide: directivo / representante legal. Influyen: secretaría académica y coordinación. Usa: equipo de organización escolar.

### 3.2 Propuesta de valor principal
**«Reuní cursos, materias, docentes y disponibilidades en un solo lugar y obtené una propuesta de horarios que respeta tus restricciones. Vos revisás y decidís.»**

### 3.3 Diferenciadores (todos verificables)
1. Precio por **capacidad de la institución** (cursos, materias, docentes, módulos), **no por alumno ni por usuario**.
2. **Todas las funciones en todos los planes**: lo único que cambia es la capacidad.
3. **Validación antes de guardar**: la importación muestra un resumen y marca filas con errores; nada se reemplaza sin confirmación explícita.
4. **Restricciones de docentes y de cursos** con indisponibilidad por día y bloque, y grupos de materias simultáneas.
5. **Historial** de planificaciones y **descarga en PDF** por curso, docente o año.
6. **Soporte, hosting, mantenimiento y actualizaciones incluidos** (plazo objetivo de 72 horas).

### 3.4 Mensaje central y secundarios
- **Central:** orden y claridad para armar los horarios del colegio.
- **Secundarios:** ahorro de tiempo en la coordinación; control sobre restricciones y disponibilidades; información ordenada en un único lugar; acompañamiento durante el uso; precio claro.

### 3.5 Tono
Profesional, cercano e institucional; voseo rioplatense; frases cortas; verbos concretos («cargá», «revisá», «generá»). Sin superlativos vacíos («revolucionario», «único», «el futuro»), sin promesas absolutas, sin anglicismos innecesarios.

### 3.6 Objeciones y respuestas

| Objeción | Respuesta (base para FAQ y copy) |
|---|---|
| «Ya armamos los horarios con planillas.» | Se parte de un Excel con cinco columnas; el sistema valida los datos y concentra la información de docentes y cursos en un solo lugar. |
| «¿Y si el sistema no encuentra un horario?» | Lo informa y permite corregir datos o restricciones y volver a generar. No se promete solución garantizada. |
| «¿Perdemos el control?» | La institución carga los datos, define restricciones y decide si usa el resultado. Cada planificación queda en el historial. |
| «¿Cuánto cuesta realmente?» | Precio anual visible por plan, sin cobro por alumno ni por usuario; calculadora de plan en la web. |
| «¿Y si crecemos?» | Si se supera un límite, corresponde el plan siguiente; funciones idénticas en todos los planes. |
| «¿Quién nos ayuda si hay un problema?» | Soporte técnico incluido, plazo objetivo de 72 horas (no es 24/7). |
| «¿Nuestros datos están seguros?» | Sin afirmaciones no verificadas: se informa dónde se aloja el servicio y las condiciones **cuando** estén definidas (P-8, P-9). |
| «Necesitamos algo a medida.» | Personalizaciones, módulos nuevos, integraciones y migraciones complejas se cotizan aparte. |

### 3.7 Recorrido del cliente
Búsqueda («software horarios escolares») → **Inicio** (¿qué es?) → **Cómo funciona** (¿es para mí?) → **Planes** (calculadora: ¿cuál me corresponde y cuánto cuesta?) → **Contacto** (preparar mensaje de demostración por correo/WhatsApp) → demostración y respuesta del equipo comercial → contrato y alta (fuera de esta web) → acceso al producto existente.

---

## 4. Identidad visual y sistema de diseño

### 4.1 Principios
- **Verde protagonista**, con madera/crema/terracota como complemento (los mismos tonos de ERA).
- **Nunca blanco puro** (`#ffffff` está prohibido salvo en la imagen Open Graph si hiciera falta). Superficies: verde-grisáceo claro (`--bg`), «papel» cálido (`--paper`), crema y madera.
- Reutilización exacta de valores de `ERA\ERA\wwwroot\app.css`: `--era-green-800/700/600/300/200/100`, `--era-terracotta`, `--era-peach`, `--era-wood`, `--era-cream`, `--era-earth-950/800`, `--era-ink-950/650`, `--era-focus`, `--era-danger`, radios y sombras.
- **Valores nuevos** (derivados, no existen en ERA): `--forest-900 #1f3a2c`, `--forest-800 #26402f`, `--green-850 #2c493c`, `--bg #e3ebdc`, `--paper #f4f0e3`, `--line #b8cfbd`, `--field-border #5f7d68`, y los de estado `--warning-*`.
- El fondo arena de la app (`#c8b296`) **no** se usa como fondo de página (es muy oscuro para una web comercial); se usa la madera `#e8c39e` solo como acento.

### 4.2 Paleta con contraste verificado (WCAG, calculado)

| Token | HEX | Uso | Verificación de contraste |
|---|---|---|---|
| `--ink` | `#292a25` | Texto principal | 11,83:1 sobre `--bg`; 12,68:1 sobre `--paper`; 11,07:1 sobre `--green-200` |
| `--ink-soft` | `#555349` | Texto secundario | 6,32:1 sobre `--bg`; 6,77:1 sobre `--paper` |
| `--bg` | `#e3ebdc` | Fondo de página | — |
| `--bg-alt` (= `--green-200`) | `#d7e5d7` | Franjas alternas | — |
| `--paper` | `#f4f0e3` | Tarjetas, campos, texto sobre verde | — |
| `--cream` | `#f5e1ce` | Franjas cálidas, tarjetas destacadas | texto `--ink`: 11,39:1 |
| `--wood` | `#e8c39e` | Acento madera, botón sobre oscuro | texto `--ink`: 8,77:1 |
| `--green-800` | `#38594a` | **Color primario**: botones, enlaces, títulos de marca | `--paper` sobre él: 6,83:1; como texto sobre `--bg`: 6,37:1 |
| `--green-850` | `#2c493c` | Hover botón primario | `--paper` sobre él: 8,67:1 |
| `--forest-800` | `#26402f` | Active, texto sobre madera | sobre `--wood`: 6,86:1 |
| `--forest-900` | `#1f3a2c` | Footer, hero profundo, anillo de foco | `--paper` sobre él: 10,84:1; anillo sobre `--bg`: 10,11:1 |
| `--green-700` | `#496d5b` | Fondos de iconos, bordes fuertes, **no** para texto pequeño sobre `--bg` (4,74:1) | `--paper` sobre él: 5,09:1 |
| `--green-600` | `#628673` | Decorativo (ilustraciones) | — |
| `--green-300` | `#b8cfbd` | Bordes decorativos | — |
| `--green-100` | `#eaf1e8` | Fondo de campos deshabilitados / hover suave | — |
| `--on-dark-soft` | `#cfe0d0` | Texto secundario sobre verde oscuro | 8,96:1 sobre `--forest-900`; 5,65:1 sobre `--green-800` |
| `--terracotta` | `#c57d56` | Acento decorativo, bordes, números grandes | **No usar como texto** sobre fondos claros (2,67:1). Texto `--ink` sobre él: 4,44:1 (solo ≥ 18,66 px negrita) |
| `--terracotta-ink` | `#a05a38` | Texto de acento (etiquetas «Lanzamiento») | 4,59:1 sobre `--paper`; 4,28:1 sobre `--bg` (solo en tamaño ≥ 18,66 px negrita o sobre `--paper`) |
| `--peach` | `#ffb48a` | Acento cálido en ilustraciones | texto `--ink`: 8,36:1 |
| `--earth-800` | `#705742` | Texto de madera | 5,88:1 sobre `--paper` |
| `--earth-950` | `#514035` | Texto sobre madera | 5,96:1 sobre `--wood` |
| `--field-border` | `#5f7d68` | Borde de campos y controles (≥ 3:1) | 3,99:1 sobre `--paper`; 3,72:1 sobre `--bg` |
| `--focus` | `#1f3a2c` | Anillo de foco (3 px, offset 2 px) | 10,11:1 sobre `--bg` |
| `--danger` | `#873f34` | Error (texto/borde) | 6,60:1 sobre `--paper` |
| `--danger-soft` | `#f3d9cf` | Fondo de error | texto `--danger`: 5,60:1 |
| `--success` | `#38594a` | Confirmación | igual que primario |
| `--success-soft` | `#d3ddc8` | Fondo de confirmación | — |
| `--warning` | `#7a4a12` | Aviso (texto) | 6,54:1 sobre `--paper`; 6,09:1 sobre `--warning-soft` |
| `--warning-soft` | `#f6e7c4` | Fondo de aviso | — |
| `--disabled-bg` / `--disabled-ink` | `#cfd8c8` / `#6b6a5f` | Botón deshabilitado | (exento de WCAG) |

El script `scripts/check-contrast.mjs` (fase 14) recalcula estos pares y falla si alguno baja de su mínimo.

### 4.3 Tipografías (autoalojadas con Fontsource; sin CDN)
- **Títulos:** `Fraunces Variable` (serif orgánica cálida), peso 600, `letter-spacing: -0.01em`. Paquete `@fontsource-variable/fraunces`.
- **Texto e interfaz:** `Nunito Sans Variable`, pesos 400/600/700. Paquete `@fontsource-variable/nunito-sans`.
- Fallbacks: títulos `Georgia, "Times New Roman", serif`; texto `"Segoe UI", "Aptos", "Helvetica Neue", sans-serif` (los mismos de ERA).
- `font-display: swap` (viene por defecto en Fontsource). Solo subconjunto latino: importar `@fontsource-variable/fraunces/index.css` y `@fontsource-variable/nunito-sans/index.css` (el CSS usa `unicode-range`; el navegador descarga solo lo necesario). Precargar **únicamente** el archivo `latin` wght de Nunito Sans si Lighthouse lo recomienda en la fase 13.

### 4.4 Escala tipográfica (fluida)

| Token | Valor | Uso |
|---|---|---|
| `--fs-display` | `clamp(2.25rem, 1.55rem + 2.9vw, 3.75rem)` | H1 del hero |
| `--fs-h1` | `clamp(2rem, 1.5rem + 2.1vw, 3rem)` | H1 de páginas internas |
| `--fs-h2` | `clamp(1.625rem, 1.3rem + 1.4vw, 2.375rem)` | H2 de sección |
| `--fs-h3` | `clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)` | H3 de tarjeta |
| `--fs-lead` | `clamp(1.125rem, 1.06rem + 0.3vw, 1.3125rem)` | Subtítulos |
| `--fs-body` | `1.0625rem` (17 px) | Texto |
| `--fs-small` | `0.9375rem` | Notas |
| `--fs-caption` | `0.8125rem` | Pies, etiquetas |
Interlineado: títulos 1,15; lead 1,5; texto 1,65. Ancho de lectura máximo: `42rem` (≈ 66 caracteres).

### 4.5 Espaciado, anchos, radios, sombras, quiebres
- Escala (base 4 px): `--space-1 .25rem`, `-2 .5rem`, `-3 .75rem`, `-4 1rem`, `-5 1.5rem`, `-6 2rem`, `-7 3rem`, `-8 4rem`, `-9 6rem`.
- Relleno vertical de sección: `clamp(3rem, 2rem + 4vw, 6rem)`.
- Contenedor: `--container: 72rem` (1152 px) con relleno lateral `clamp(1rem, 4vw, 2rem)`. Contenedor angosto: `--container-narrow: 48rem`. Lectura: `--measure: 42rem`.
- Radios (de ERA): `--radius-sm .6rem`, `--radius-md 1rem`, `--radius-lg 1.4rem`, `--radius-pill 999px`.
- Sombras (de ERA): `--shadow-sm: 0 2px 8px rgb(41 42 37 / 5%)`, `--shadow-md: 0 14px 36px rgb(41 42 37 / 12%)`.
- **Quiebres** (mobile-first, `min-width`): `sm 30rem (480)`, `md 48rem (768)`, `lg 64rem (1024)`, `xl 80rem (1280)`. Comportamiento en la sección 8.

### 4.6 `src/styles/tokens.css` (contenido exacto)

```css
:root {
  /* Verdes (valores exactos de ERA app.css salvo los marcados NUEVO) */
  --green-100: #eaf1e8;
  --green-200: #d7e5d7;
  --green-300: #b8cfbd;
  --green-600: #628673;
  --green-700: #496d5b;
  --green-800: #38594a;
  --green-850: #2c493c;   /* NUEVO */
  --forest-800: #26402f;  /* NUEVO */
  --forest-900: #1f3a2c;  /* NUEVO */

  /* Madera / cálidos (ERA) */
  --terracotta: #c57d56;
  --terracotta-ink: #a05a38; /* NUEVO */
  --peach: #ffb48a;
  --wood: #e8c39e;
  --cream: #f5e1ce;
  --earth-800: #705742;
  --earth-950: #514035;

  /* Neutros */
  --ink: #292a25;
  --ink-soft: #555349;
  --bg: #e3ebdc;         /* NUEVO */
  --bg-alt: #d7e5d7;
  --paper: #f4f0e3;      /* NUEVO */
  --line: #b8cfbd;
  --field-border: #5f7d68; /* NUEVO */
  --on-dark: #f4f0e3;
  --on-dark-soft: #cfe0d0; /* NUEVO */

  /* Estados */
  --focus: #1f3a2c;
  --danger: #873f34;
  --danger-soft: #f3d9cf;
  --success: #38594a;
  --success-soft: #d3ddc8;
  --warning: #7a4a12;
  --warning-soft: #f6e7c4;
  --disabled-bg: #cfd8c8;
  --disabled-ink: #6b6a5f;

  /* Semánticos */
  --primary: var(--green-800);
  --primary-hover: var(--green-850);
  --primary-active: var(--forest-800);

  /* Tipografía */
  --font-heading: "Fraunces Variable", Georgia, "Times New Roman", serif;
  --font-body: "Nunito Sans Variable", "Segoe UI", "Aptos", "Helvetica Neue", sans-serif;
  --fs-display: clamp(2.25rem, 1.55rem + 2.9vw, 3.75rem);
  --fs-h1: clamp(2rem, 1.5rem + 2.1vw, 3rem);
  --fs-h2: clamp(1.625rem, 1.3rem + 1.4vw, 2.375rem);
  --fs-h3: clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);
  --fs-lead: clamp(1.125rem, 1.06rem + 0.3vw, 1.3125rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.9375rem;
  --fs-caption: 0.8125rem;

  /* Espaciado */
  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem;
  --space-5: 1.5rem; --space-6: 2rem; --space-7: 3rem; --space-8: 4rem; --space-9: 6rem;
  --section-y: clamp(3rem, 2rem + 4vw, 6rem);

  /* Layout */
  --container: 72rem;
  --container-narrow: 48rem;
  --measure: 42rem;
  --gutter: clamp(1rem, 4vw, 2rem);
  --header-h: 4.5rem;

  /* Forma */
  --radius-sm: 0.6rem; --radius-md: 1rem; --radius-lg: 1.4rem; --radius-pill: 999px;
  --shadow-sm: 0 2px 8px rgb(41 42 37 / 5%);
  --shadow-md: 0 14px 36px rgb(41 42 37 / 12%);

  /* Movimiento */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --t-fast: 150ms;
  --t-base: 220ms;
}
```

### 4.7 Isotipo y logotipo
- **Isotipo** (`src/assets/brand/isotipo.svg`, 48×48): cuadrado redondeado `rx=12` relleno `#38594a`; una hoja en `#f4f0e3` y tres nervaduras que forman una grilla. Código exacto:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" role="img" aria-label="Trama Escolar">
  <rect width="48" height="48" rx="12" fill="#38594a"/>
  <path d="M12 36C12 22 20 12 36 12c0 14-8 24-24 24z" fill="#f4f0e3"/>
  <path d="M16 32L32 16M22 33l-5-5M28 27l-5-5M33 21l-5-5" stroke="#38594a" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <circle cx="35" cy="35" r="3" fill="#e8c39e"/>
</svg>
```
- **Logotipo horizontal** (componente `Logo.astro`): isotipo 40 px + texto «Trama Escolar» en Fraunces 600, 1.375rem, color `--green-800` (sobre fondos oscuros `--paper`). Debajo del nombre, **solo en footer y en el header de escritorio ≥ 1280 px**: «Una solución de ERA | Instituciones» en `--fs-caption`, color `--ink-soft`.
- Favicon: `public/favicon.svg` = el mismo isotipo. `apple-touch-icon.png` (180×180) y `og-default.png` (1200×630) se **generan** con `scripts/generate-assets.mjs` (sharp) desde SVG; no se dibujan a mano.
- Fondo decorativo del hero: patrón de hojas SVG (`src/assets/brand/patron-hojas.svg`), opacidad 6 %, `aria-hidden`.

### 4.8 Componentes visuales (especificación exacta)

**Botones** (`.btn`): `min-height 3rem` (48 px, ≥ 44 px táctil), `padding 0.75rem 1.5rem`, `border-radius var(--radius-pill)`, Nunito Sans 700 1rem, `gap 0.5rem`, transición `background-color, border-color, transform var(--t-fast) var(--ease)`.
| Variante | Normal | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| `.btn--primary` | fondo `--green-800`, texto `--paper` | fondo `--green-850` | fondo `--forest-800`, `translateY(1px)` | anillo `3px solid var(--focus)`, offset `2px` | fondo `--disabled-bg`, texto `--disabled-ink`, `cursor:not-allowed` |
| `.btn--secondary` | transparente, borde `2px solid --green-800`, texto `--green-800` | fondo `--green-200` | fondo `--green-300` | ídem | borde y texto `--disabled-ink` |
| `.btn--onDark` (sobre verde oscuro) | fondo `--wood`, texto `--forest-800` | fondo `--cream` | fondo `--wood`, `translateY(1px)` | anillo `3px solid var(--paper)` | — |
| `.btn--lg` | `min-height 3.5rem`, `padding 0.9rem 1.9rem`, `font-size 1.0625rem` | | | | |
| `.btn--link` | texto `--green-800`, subrayado `2px` con `text-underline-offset 0.25em` | subrayado más grueso | | | |

**Tarjetas** (`.card`): fondo `--paper`, borde `1px solid --green-300`, radio `--radius-md`, relleno `1.5rem`, sombra `--shadow-sm`. Hover (solo si el elemento es interactivo): `translateY(-2px)` + `--shadow-md`. Variantes: `.card--cream` (fondo `--cream`), `.card--featured` (borde `2px solid --green-800`, etiqueta «Recomendado»), `.card--dark` (fondo `--green-800`, texto `--paper`).

**Navegación:** header sticky (`position: sticky; top:0`), fondo `--bg` al 92 % con `backdrop-filter: blur(6px)` (con fallback sólido), borde inferior `1px solid --green-300`. Enlaces `--ink` 600; hover `--green-800` + subrayado; activo `aria-current="page"` con subrayado `3px --terracotta` (decorativo).

**Formularios:** etiqueta visible sobre el campo (Nunito 700 `--fs-small`); campo `min-height 3rem`, fondo `--paper`, borde `2px solid --field-border`, radio `--radius-sm`, texto `--ink`; placeholder `--ink-soft`; foco: borde `--focus` + anillo `3px` `--focus` offset `2px`; error: borde `--danger`, fondo `--danger-soft`, mensaje con icono y texto (`role="alert"` o `aria-live="polite"`); deshabilitado: fondo `--green-100`, texto `--disabled-ink`. Campos obligatorios marcados con «(obligatorio)» en texto, no solo con asterisco.

**Iconografía:** Lucide (licencia ISC), trazo `1.75`, 24 px, `currentColor`, `aria-hidden="true"` salvo que sea el único contenido de un control (entonces `aria-label`). Lista cerrada (todas verificadas como existentes): `file-spreadsheet`, `users`, `book-open`, `calendar-clock`, `shield-check`, `clock`, `history`, `file-down`, `layers`, `sliders-horizontal`, `check`, `chevron-down`, `menu`, `x`, `mail`, `message-circle`, `arrow-right`, `graduation-cap`, `building-2`, `life-buoy`, `server`, `refresh-cw`, `user-x`, `calculator`, `copy`, `info`, `triangle-alert`, `calendar-x`, `leaf`, `table-2`, `circle-check`. Contenedor de icono en tarjetas: círculo 3rem, fondo `--green-200`, icono `--green-800`.

**Ilustraciones y mockups:** (1) **Ilustración esquemática de grilla horaria** (`HeroGrid.astro`): HTML/CSS/SVG propio, 5 columnas × 6 filas con celdas en `--green-300/--wood/--cream/--peach`, con etiquetas genéricas («Lengua», «Matemática», «Taller») y epígrafe obligatorio «Ilustración esquemática. No es una captura del sistema.» (2) **Capturas reales** de G-ERA (fase 11) con epígrafe «Captura real de G-ERA» y `alt` descriptivo. **Prohibido** fabricar pantallas que aparenten ser el producto.

**Animaciones:** solo (a) hover/focus/active de botones y tarjetas (150–220 ms) y (b) aparición suave de secciones (`opacity` + `translateY(12px)` 350 ms) mediante `IntersectionObserver` opcional. Todo se desactiva con `@media (prefers-reduced-motion: reduce)`. Sin parallax, sin autoplay, sin carruseles.

### 4.9 Estados globales
`:focus-visible` siempre visible (anillo `3px solid var(--focus)`, `outline-offset: 2px`; sobre fondos oscuros, `var(--paper)`). `::selection` fondo `--green-300`. `a` por defecto: color `--green-800`, subrayado, `text-underline-offset: .2em`. `[disabled]`, `[aria-disabled="true"]` según tabla de botones. `.skip-link` visible solo en foco.

---

## 5. Datos comerciales oficiales y lógica de planes

### 5.1 Fuente única
Todos los datos viven en **`src/config/pricing.mjs`**. Ningún otro archivo repite un precio ni un límite. Cualquier cambio comercial = editar solo este archivo.

### 5.2 Planes (datos oficiales; no modificar)

| Plan | Cursos | Materias | Docentes | Módulos semanales | Precio anual (USD) |
|---|---:|---:|---:|---:|---:|
| Inicial | 12 | 20 | 30 | 420 | 290 |
| Esencial | 24 | 30 | 60 | 840 | 450 |
| **Institucional** (recomendado) | 40 | 45 | 100 | 1.400 | 690 |
| Avanzado | 60 | 60 | 150 | 2.100 | 990 |
| Superior | 90 | 80 | 220 | 3.150 | 1.490 |

Reglas: planes **anuales**, **por institución y para una única sede**; precio por cuatro indicadores; **no se cobra por alumno ni por usuario autorizado**; los cuatro límites son **independientes y acumulativos** (se deben cumplir todos; si se excede cualquiera, corresponde el siguiente nivel). El plan **Institucional** es el de referencia para colegios de 500 a 1.000 alumnos **siempre que** cumplan sus cuatro límites.

### 5.3 Definiciones de indicadores (texto oficial)
- **Cursos:** cada división o grupo que tiene un horario propio. Por ejemplo, 1.º A y 1.º B son dos cursos diferentes.
- **Materias:** cantidad de asignaturas diferentes registradas en el catálogo de la institución. Una materia que se dicta en diez cursos cuenta como una sola.
- **Docentes:** cantidad de personas distintas incluidas en la planificación.
- **Módulos semanales:** suma de todos los módulos semanales de todos los cursos. Un bloque de dos módulos consecutivos cuenta como dos módulos.

### 5.4 Incluido en todos los planes (todas las funcionalidades iguales)
Acceso a G-ERA · Gestión de materias, cursos y docentes · Planificación y generación de horarios · Edición y administración de planificaciones · Historial de planificaciones · Gestión de disponibilidades y restricciones · Alojamiento de la información · Mantenimiento · Actualizaciones del sistema · Soporte técnico incluido · Usuarios institucionales autorizados sin cobro adicional.

### 5.5 Condiciones comerciales
Vigencia 12 meses · Pago anual anticipado · Una institución y una sede · Usuarios sin límite artificial dentro de los autorizados de la institución · Hosting, mantenimiento, actualizaciones generales y soporte incluidos · **Personalizaciones exclusivas, módulos nuevos, integraciones especiales o migraciones complejas: cotización aparte** · Soporte: atención y resolución de incidencias con **plazo objetivo de 72 horas** (no 24 h al día). **Pendiente P-2:** si las 72 horas son corridas o hábiles. · Importes en USD como referencia; para Argentina, el mecanismo de facturación y conversión a pesos se define contractualmente (**P-3**). No inventar cotizaciones.

### 5.6 Promoción de lanzamiento
Plan Institucional a **USD 490** el primer año para las **primeras cinco instituciones** (regular USD 690). **Desactivada por defecto.** Se activa cambiando `PROMO.enabled` a `true` en `pricing.mjs`; no se toca ningún componente. Nunca se muestra como precio permanente ni como vigente si no está habilitada. La promoción **no** modifica los datos de JSON-LD a menos que esté habilitada.

### 5.7 `src/config/pricing.mjs` (contenido exacto)

```js
// Fuente única de planes, límites y promoción. Editar SOLO este archivo para cambios comerciales.

/** @typedef {{ id: string, name: string, cursos: number, materias: number, docentes: number, modulos: number, priceUsd: number, recommended: boolean }} Plan */

/** @type {readonly Plan[]} */
export const PLANS = Object.freeze([
  { id: 'inicial',       name: 'Inicial',       cursos: 12, materias: 20, docentes: 30,  modulos: 420,  priceUsd: 290,  recommended: false },
  { id: 'esencial',      name: 'Esencial',      cursos: 24, materias: 30, docentes: 60,  modulos: 840,  priceUsd: 450,  recommended: false },
  { id: 'institucional', name: 'Institucional', cursos: 40, materias: 45, docentes: 100, modulos: 1400, priceUsd: 690,  recommended: true  },
  { id: 'avanzado',      name: 'Avanzado',      cursos: 60, materias: 60, docentes: 150, modulos: 2100, priceUsd: 990,  recommended: false },
  { id: 'superior',      name: 'Superior',      cursos: 90, materias: 80, docentes: 220, modulos: 3150, priceUsd: 1490, recommended: false },
]);

export const CURRENCY = 'USD';
export const BILLING = Object.freeze({ period: 'anual', scope: 'por institución y para una única sede' });

// Promoción de lanzamiento: mantener enabled en false hasta autorización expresa.
export const PROMO = Object.freeze({
  enabled: false,
  planId: 'institucional',
  priceUsd: 490,
  maxInstitutions: 5,
  label: 'Promoción de lanzamiento',
  // Fecha límite opcional (ISO 8601). null = sin fecha.
  endsAt: null,
});

export function isPromoActive(now = new Date()) {
  if (!PROMO.enabled) return false;
  if (PROMO.endsAt && now > new Date(PROMO.endsAt)) return false;
  return true;
}

/** Precio efectivo de un plan: { regularUsd, promoUsd|null }. */
export function getPricing(plan, now = new Date()) {
  const promoUsd = isPromoActive(now) && plan.id === PROMO.planId ? PROMO.priceUsd : null;
  return { regularUsd: plan.priceUsd, promoUsd };
}
```

### 5.8 `src/lib/plan-calculator.mjs` (contenido exacto)

```js
import { PLANS } from '../config/pricing.mjs';

/**
 * Devuelve el menor plan que cumple los cuatro límites a la vez.
 * @param {{cursos:number, materias:number, docentes:number, modulos:number}} input
 * @returns {{status:'ok', plan:object, exceeded:string[]} | {status:'consultar', plan:null, exceeded:string[]} | {status:'invalid', plan:null, exceeded:string[]}}
 */
export function recommendPlan(input) {
  const keys = ['cursos', 'materias', 'docentes', 'modulos'];
  const values = keys.map((k) => Number(input[k]));
  if (values.some((v) => !Number.isFinite(v) || v < 0 || !Number.isInteger(v))) {
    return { status: 'invalid', plan: null, exceeded: [] };
  }
  const plan = PLANS.find((p) => keys.every((k) => Number(input[k]) <= p[k]));
  if (plan) return { status: 'ok', plan, exceeded: [] };
  const top = PLANS[PLANS.length - 1];
  return { status: 'consultar', plan: null, exceeded: keys.filter((k) => Number(input[k]) > top[k]) };
}

/** Límites del plan que la entrada excede (para mensajes). */
export function exceededLimits(plan, input) {
  return ['cursos', 'materias', 'docentes', 'modulos'].filter((k) => Number(input[k]) > plan[k]);
}
```

Reglas del calculador: si todos los campos están vacíos no se calcula; los campos vacíos se interpretan como inválidos (no como 0); se admite 0 solo si el usuario lo escribe. Resultado «consultar» = supera el plan Superior → mensaje «Tu institución supera los límites del plan Superior. Escribinos y armamos una propuesta a medida.» (cotización aparte; no inventar precio).

---

## 6. Arquitectura de información, rutas y SEO por ruta

### 6.1 Rutas (todas con barra final; `trailingSlash: 'always'`, `build.format: 'directory'`)

| Ruta | Archivo | Propósito | Indexable |
|---|---|---|---|
| `/` | `src/pages/index.astro` | Qué es, por qué, resumen | Sí |
| `/como-funciona/` | `src/pages/como-funciona.astro` | Proceso real paso a paso | Sí |
| `/funcionalidades/` | `src/pages/funcionalidades.astro` | Funciones reales como beneficios | Sí |
| `/planes/` | `src/pages/planes.astro` | Precios, comparador, calculadora | Sí |
| `/instituciones/` | `src/pages/instituciones.astro` | Alcance, servicio, soporte, contratación | Sí |
| `/preguntas-frecuentes/` | `src/pages/preguntas-frecuentes.astro` | 20 preguntas | Sí |
| `/contacto/` | `src/pages/contacto.astro` | Solicitar demostración | Sí |
| `/privacidad/` | `src/pages/privacidad.astro` | Estructura de política (borrador) | **No** (`noindex`) hasta validación legal |
| `/terminos/` | `src/pages/terminos.astro` | Estructura de términos (borrador) | **No** (`noindex`) hasta validación legal |
| `/404.html` | `src/pages/404.astro` | Página de error | No |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Generado | — |
| `/robots.txt` | `src/pages/robots.txt.ts` | Generado | — |

Las páginas legales llevan `<meta name="robots" content="noindex">` y **no** entran al sitemap mientras `site.legalValidated` sea `false`.

### 6.2 Navegación
- **Header:** Logo · Cómo funciona · Funcionalidades · Planes · Instituciones · Preguntas · (si `site.productUrl`) «Ingresar» · botón «Solicitar demostración».
- **Footer:** columnas «Producto» (Cómo funciona, Funcionalidades, Planes), «Institución» (Instituciones, Preguntas frecuentes, Contacto), «Legal» (Privacidad, Términos), bloque de marca con «Una solución de ERA | Instituciones», contacto (solo los datos no nulos) y © año de build.
- **Enlaces internos recomendados:** Inicio → Cómo funciona, Planes, FAQ, Contacto; Cómo funciona → Funcionalidades, Planes; Funcionalidades → Cómo funciona, Planes; Planes → FAQ, Contacto, Instituciones; Instituciones → Planes, Contacto; FAQ → Planes, Contacto.

### 6.3 SEO por ruta

`seo.mjs` (`src/config/seo.mjs`) contiene estos valores exactos. Longitudes: título ≤ 60 caracteres, descripción ≤ 160.

| Ruta | Title | Meta description | H1 | H2 principales | KW principal | KW secundarias | Intención | OG title | OG description |
|---|---|---|---|---|---|---|---|---|---|
| `/` | `Software para horarios escolares \| Trama Escolar` | `Organizá los horarios de tu colegio con G-ERA: cursos, materias, docentes y disponibilidades en un solo lugar. Planes anuales, soporte incluido.` | Armá los horarios de tu colegio sin cruzar planillas | El problema · Cómo funciona · Lo que podés hacer · Planes · Qué podés esperar · Preguntas frecuentes | software para horarios escolares | generador de horarios escolares, gestión de horarios educativos | Informacional/comercial | `Trama Escolar: horarios escolares con orden y claridad` | `G-ERA reúne cursos, materias, docentes y disponibilidades para generar una propuesta de horarios. Planes anuales por institución.` |
| `/como-funciona/` | `Cómo generar horarios escolares con G-ERA` | `Importá tu Excel, cargá disponibilidades y generá la planificación de horarios de tu institución. Conocé el proceso paso a paso.` | Cómo funciona G-ERA, paso a paso | Antes de empezar · Los seis pasos · Qué tiene en cuenta el sistema al generar · Si no encuentra una solución | generador de horarios escolares | planificación de horarios docentes, disponibilidad docente | Informacional | `Cómo se generan los horarios con G-ERA` | `Del Excel al horario: importación validada, restricciones de docentes y cursos, generación, historial y PDF.` |
| `/funcionalidades/` | `Funcionalidades de gestión de horarios educativos` | `Importación desde Excel, disponibilidad docente, generación de horarios, vistas por curso y docente, historial y PDF. Lo que hace G-ERA.` | Funcionalidades de G-ERA | Datos · Restricciones · Generación · Resultados · Administración · Lo que G-ERA no hace | gestión de horarios educativos | disponibilidad docente, horarios por curso y docente | Informacional/comparativa | `Qué puede hacer G-ERA por tus horarios` | `Funciones reales de G-ERA explicadas en términos simples para equipos directivos.` |
| `/planes/` | `Planes y precios de G-ERA para colegios` | `Cinco planes anuales por institución, desde USD 290. Sin cobro por alumno ni por usuario. Calculá qué plan corresponde a tu colegio.` | Planes y precios de G-ERA | Calculá tu plan · Compará los planes · Qué incluyen todos · Cómo se mide cada límite · Si superás un límite · Condiciones · Preguntas sobre planes | precios software horarios escolares | plan anual por institución, cuánto cuesta un sistema de horarios | Comercial | `Planes y precios de G-ERA` | `Planes anuales por institución y sede. Mismas funciones en todos; cambia la capacidad.` |
| `/instituciones/` | `G-ERA para instituciones educativas` | `Qué incluye el servicio: alojamiento, mantenimiento, actualizaciones y soporte. Cómo se contrata G-ERA para tu institución.` | G-ERA para instituciones educativas | Alcance del servicio · Qué incluye · Soporte · Cómo se contrata · A medida | software de gestión de horarios para instituciones educativas | soporte, hosting, contratación | Comercial | `El servicio de G-ERA para tu institución` | `Alojamiento, mantenimiento, actualizaciones y soporte incluidos en cada plan anual.` |
| `/preguntas-frecuentes/` | `Preguntas frecuentes sobre G-ERA` | `Respuestas sobre planes, límites, usuarios, soporte, datos y personalizaciones de G-ERA, el sistema de horarios escolares.` | Preguntas frecuentes | Sobre G-ERA · Planes y límites · Servicio y soporte | organización de horarios de colegios | cómo se calcula el plan | Informacional | `Preguntas frecuentes sobre G-ERA` | `Todo lo que suelen preguntar las instituciones antes de contratar.` |
| `/contacto/` | `Solicitar una demostración de G-ERA` | `Contanos cómo es tu institución y coordinemos una demostración de G-ERA. Por correo o WhatsApp.` | Solicitá una demostración | Contanos de tu institución · Otras formas de contacto | solicitar demo software horarios | consultar G-ERA | Transaccional | `Solicitá una demostración de G-ERA` | `Preparamos juntos la demostración según la estructura de tu institución.` |
| `/privacidad/` | `Política de privacidad` | `Estructura provisoria de la política de privacidad (pendiente de validación legal).` | Política de privacidad | (ver 7.9) | — | — | — | — | — |
| `/terminos/` | `Términos de uso` | `Estructura provisoria de los términos de uso (pendiente de validación legal).` | Términos de uso | (ver 7.9) | — | — | — | — | — |

- **Slug / canonical:** `{site.url}{ruta}` (ruta con barra final). Una sola canonical por página.
- **Open Graph image:** `/og-default.png` (1200×630) para todas las rutas (alt: «Trama Escolar: horarios escolares con orden y claridad»).
- **Palabras clave:** los volúmenes de búsqueda **no fueron medidos**. Todos los grupos son **hipótesis** hasta revisar Google Search Console y Google Keyword Planner (P-15). Grupos: (A) software/generador de horarios escolares; (B) planificación de horarios docentes / disponibilidad docente; (C) gestión de horarios en instituciones educativas; (D) comerciales: precio, plan anual, demo. Priorizar A y C para Argentina; el voseo y «colegio» (en lugar de «escuela» a secas) responden a hipótesis de uso local.

---

## 7. Copywriting definitivo por página

> Convenciones: `{BRAND}` = «Trama Escolar» (de `site.brand.name`). Los números se formatean con `Intl.NumberFormat('es-AR')` (1.400; USD 1.490). Nada de lo que sigue puede modificarse.

### 7.1 Inicio (`/`)

**Hero** (fondo `--green-800` → `--forest-900`, texto `--paper`)
- Etiqueta: «Software para horarios escolares»
- **H1:** «Armá los horarios de tu colegio sin cruzar planillas»
- Subtítulo: «{BRAND} te ofrece G-ERA: cursos, materias, docentes y disponibilidades en un solo lugar, y una propuesta de horarios que respeta las restricciones que cargás. Vos revisás y decidís.»
- CTA principal: «Solicitar una demostración» → `/contacto/`
- CTA secundario: «Ver planes y precios» → `/planes/`
- Microcopy: «Planes anuales por institución · Soporte incluido»
- Visual: `HeroGrid` + epígrafe «Ilustración esquemática. No es una captura del sistema.»

**Beneficios destacados (4 tarjetas)**
1. *Todo en un mismo lugar* — «Cursos, materias, docentes y disponibilidades se cargan en un único espacio de trabajo, en lugar de repartirse en planillas sueltas.» (icono `layers`)
2. *Restricciones bajo control* — «Marcás cuándo no está disponible cada docente o cada curso y el sistema lo respeta al generar.» (`sliders-horizontal`)
3. *Una propuesta completa* — «G-ERA calcula una planificación para toda la institución. Según el tamaño del colegio, puede demorar algunos minutos.» (`calendar-clock`)
4. *Historial y PDF* — «Cada planificación queda guardada y podés descargarla en PDF por curso, docente o año.» (`history`)

**El problema** — H2: «Armar horarios a mano es un rompecabezas que se repite cada año»
Texto: «Cada docente tiene días en los que no puede asistir. Cada curso necesita las horas de cada materia. Un docente no puede estar en dos aulas a la vez. Y cuando cambia una sola cosa, hay que revisar todas las planillas.»
Lista (4): «Cruces de docentes entre cursos que aparecen cuando el horario ya está armado.» · «Disponibilidades repartidas en mensajes, planillas y papeles.» · «Cambios de último momento que obligan a rehacer buena parte del trabajo.» · «Poca visibilidad de cómo queda la semana de cada docente y de cada curso.»

**Cómo funciona (resumen)** — H2: «De tus datos al horario, en cuatro pasos»
1. *Cargá tus datos* — «Importá un archivo de Excel con docentes, materias, cursos y horas, o descargá la plantilla de ejemplo.»
2. *Revisá y confirmá* — «El sistema valida el archivo, muestra un resumen y marca las filas con errores antes de guardar nada.»
3. *Definí las restricciones* — «Configurá los días y los bloques, y marcá cuándo no está disponible cada docente o curso.»
4. *Generá y consultá* — «Generá la planificación, mirala por curso, por docente o por año y descargá el PDF.»
Enlace: «Ver el proceso completo» → `/como-funciona/`

**Funcionalidades (6 tarjetas)** — H2: «Lo que podés hacer con G-ERA»
- *Importar desde Excel* — «Un archivo con cinco columnas alcanza para empezar. La plantilla de ejemplo te guía.» (`file-spreadsheet`)
- *Gestionar docentes, materias y cursos* — «Buscá, editá y agregá registros, y habilitá o deshabilitá docentes para la planificación.» (`users`)
- *Disponibilidad y restricciones* — «Indicá por día y bloque cuándo no están disponibles los docentes y los cursos.» (`calendar-x`)
- *Materias en simultáneo* — «Agrupá materias que deben dictarse en el mismo horario.» (`layers`)
- *Vistas por curso, docente y año* — «Consultá el mismo horario desde cada punto de vista, con leyenda de colores.» (`table-2`)
- *Historial y descarga en PDF* — «Volvé a una planificación anterior o descargá el horario que necesitás compartir.» (`file-down`)
Enlace: «Ver todas las funcionalidades» → `/funcionalidades/`

**Planes (resumen)** — H2: «Planes anuales, con precio claro»; texto: «El precio depende de la capacidad de tu institución: cursos, materias, docentes y módulos semanales. No se cobra por alumno ni por usuario.» Cinco mini-tarjetas (nombre, «Hasta N cursos», «USD X por año») con `Institucional` marcado «Recomendado». CTA: «Comparar los planes» → `/planes/`. Si `isPromoActive()`: banda «Promoción de lanzamiento: plan Institucional a USD 490 el primer año para las primeras 5 instituciones. Precio regular: USD 690.»

**Qué podés esperar (bloque de confianza, sin cifras ni testimonios)** — H2: «Un servicio con condiciones claras»
- «Sin cobro por alumno ni por usuario autorizado.» (`users-round`)
- «Alojamiento, mantenimiento y actualizaciones incluidos.» (`server`)
- «Soporte técnico incluido, con plazo objetivo de resolución de 72 horas.» (`life-buoy`) — el sufijo «corridas/hábiles» se agrega según `site.support.hoursMode` (P-2).
- «Las mismas funciones en todos los planes.» (`circle-check`)
Pie: «Una solución de ERA | Instituciones.»

**Preguntas frecuentes (resumen):** H2 «Preguntas frecuentes» con las FAQ #1, #4, #9, #11, #16 desplegables; enlace «Ver todas las preguntas» → `/preguntas-frecuentes/`.

**CTA final** (franja `--green-800`): H2 «¿Querés ver cómo quedaría en tu institución?» · texto «Contanos cuántos cursos, materias y docentes tiene tu colegio y te ayudamos a identificar el plan que corresponde.» · botón `onDark` «Solicitar una demostración» · enlace «Calcular mi plan» → `/planes/#calculadora`.

### 7.2 Cómo funciona (`/como-funciona/`)

- **H1:** «Cómo funciona G-ERA, paso a paso» · Subtítulo: «Del archivo de Excel al horario generado. Así es el recorrido real dentro del sistema.»

**Antes de empezar** (H2) — «Tené a mano:» lista: «Un listado con docente, materia, curso y cantidad de horas de cada asignación.» · «Los días y la cantidad de bloques de tu jornada.» · «Los momentos en que cada docente no puede asistir.»

**Los seis pasos** (H2: «Los seis pasos»)
1. **Prepará el archivo de Excel.** «G-ERA recibe un archivo `.xlsx` de hasta 20 MiB. Los datos van en la hoja activa, con estos encabezados exactos en la primera fila: *Profesor*, *Materia*, *Cant_Horas*, *Curso* y *GrupoSimultaneo* (esta última puede quedar vacía).» + tabla de ejemplo **ficticia** (Álvarez · Matemática · 3 · 1A SOCIALES · —; Gómez · Lengua · 2 · 1A SOCIALES · —) con leyenda «Datos de ejemplo ficticios». Nota: «Podés descargar una plantilla de ejemplo desde el sistema.»
2. **Importá y revisá el resumen.** «Antes de guardar, el sistema muestra cuántos docentes, materias, cursos y asignaciones encontró, y cuáles filas son válidas o inválidas. Si hay errores, corregís el Excel y lo volvés a seleccionar: un archivo con errores no se puede confirmar.»
3. **Confirmá la importación.** «Para guardar los datos tenés que tildar una casilla de confirmación. Si ya había datos cargados, el nuevo archivo los reemplaza. El historial de planificaciones generadas se conserva.»
4. **Configurá días, bloques y restricciones.** «Definí de 1 a 7 días y de 1 a 20 bloques por día. Después ajustá docentes, materias y cursos, y marcá los momentos en que un docente o un curso no está disponible. También podés habilitar o deshabilitar a un docente para la planificación.»
5. **Generá la planificación.** «Con los datos confirmados, el sistema calcula una propuesta para toda la institución. Puede demorar algunos minutos.»
6. **Consultá, descargá y guardá.** «Mirá el horario por curso (con docentes o con materias), por docente o por año, descargalo en PDF y volvé al historial cuando necesites una planificación anterior.»

**Qué tiene en cuenta el sistema al generar** (H2) — intro: «El sistema busca una distribución que cumpla estas condiciones:»
- «Cada materia recibe todas las horas asignadas.»
- «Un docente no está en dos clases al mismo tiempo.»
- «Se respetan los momentos de no disponibilidad de docentes y cursos.»
- «Las clases de cada curso comienzan desde la primera hora del día, sin huecos en el medio.»
- «Las horas de una misma materia en un día van seguidas.»
- «Las materias marcadas como simultáneas se dictan en el mismo horario.»
Y además «procura»: «Cuando es posible, también procura: reducir los huecos y los días de asistencia de cada docente, evitar jornadas muy largas seguidas, repartir cada materia a lo largo de la semana y no concentrar clases en la primera y la última hora del día.»
Nota (`.callout--warning`): «El resultado es una propuesta de trabajo. La institución la revisa y decide cómo usarla.»

**Si no encuentra una solución** (H2) — «A veces los datos y las restricciones cargados no permiten armar un horario. En ese caso, G-ERA lo informa. Revisá las asignaciones, las horas, los días y bloques y las indisponibilidades, corregí lo necesario y volvé a generar. Si la información parece correcta, el soporte te acompaña.»
**Diagrama** (`FlowDiagram.astro`, SVG propio): Excel → Validación → Confirmación → Restricciones → Generación → Vistas/PDF/Historial. `role="img"` con `aria-label` descriptivo.
**CTA:** «¿Querés verlo funcionando con los datos de tu colegio?» → «Solicitar una demostración».

### 7.3 Funcionalidades (`/funcionalidades/`)

- **H1:** «Funcionalidades de G-ERA» · Subtítulo: «Lo que hace el sistema, explicado para quienes organizan la institución.»
Cada grupo: H2 + tarjetas (beneficio en negrita + explicación).

**Datos y carga**
- *Importación desde Excel con validación* — «Revisá un resumen antes de guardar. Las filas con errores se informan para que las corrijas en el archivo original.»
- *Plantilla de ejemplo* — «Descargá un Excel de ejemplo para ver cómo completar los datos.»
- *Reemplazo con confirmación* — «Reemplazar los datos requiere una confirmación explícita, y el historial de planificaciones se conserva.»

**Docentes, materias y cursos**
- *Docentes* — «Buscá, editá las materias asociadas y habilitá o deshabilitá a cada docente para la planificación.»
- *Materias* — «Catálogo con nombre, año, modalidad e intervalos o horas.»
- *Cursos y asignaciones* — «Cada curso con sus asignaciones de docente, materia y horas.»
- *Panel de resumen* — «Cantidades de cursos, docentes y materias, y cuántos docentes todavía no tienen indisponibilidades cargadas.»

**Disponibilidad y restricciones**
- *Indisponibilidad de docentes por día y bloque* — «Marcá en una grilla los momentos en que el docente no puede asistir.»
- *Disponibilidad de cursos* — «Definí momentos en que un curso no tiene clases.»
- *Días y bloques configurables* — «Hasta 7 días y hasta 20 bloques por día.»
- *Materias simultáneas* — «Indicá qué materias deben dictarse en el mismo horario.»

**Generación**
- *Propuesta de horarios para toda la institución* — «El sistema asigna las horas respetando las condiciones obligatorias y procura mejorar la experiencia de docentes y cursos.»
- *Aviso cuando no hay solución* — «Si los datos no admiten un horario, el sistema lo informa para que puedas corregirlos.»

**Resultados**
- *Vistas por curso (docentes o materias), por docente y por año* — «El mismo horario desde cada punto de vista, con leyenda de colores.»
- *Descarga en PDF* — «Descargá todo el horario o la vista de un curso, un docente o un año.»
- *Historial* — «Cada planificación se guarda con fecha y estado; podés abrir una anterior cuando la necesites.»

**Acceso y administración**
- *Espacios de trabajo por institución* — «Cada institución trabaja con su propia información e historial.»
- *Usuarios institucionales autorizados* — «Sin cobro adicional por usuario.»
- *Acceso con cuenta* — «Ingreso con correo institucional y contraseña.»

**Lo que G-ERA no hace** (H2; `.callout`)
- «No garantiza que siempre exista un horario posible: depende de los datos y restricciones cargados.»
- «No reemplaza las decisiones de la institución: la planificación generada es una propuesta para revisar.»
- «No es un sistema de gestión de alumnos, notas o asistencia.» *(verificar con P-13 antes de publicar; si no se confirma, quitar esta línea)*.
Enlaces: «Ver cómo funciona» · «Ver planes».

### 7.4 Planes (`/planes/`)

- **H1:** «Planes y precios de G-ERA» · Subtítulo: «Planes anuales por institución y para una única sede. Todos incluyen las mismas funciones: lo único que cambia es la capacidad.»
- **Banda de promoción** (solo si `isPromoActive()`): «{PROMO.label}: plan Institucional a USD 490 el primer año para las primeras 5 instituciones. Precio regular: USD 690.»

**Calculadora** (`id="calculadora"`, H2 «Calculá tu plan»; texto: «Escribí la estructura de tu institución. Te mostramos el plan más chico que cumple los cuatro límites.»)
Campos (todos numéricos enteros, `inputmode="numeric"`, mín. 0): «Cursos» (ayuda: «Cada división con horario propio, por ejemplo 1.º A.»), «Materias» (ayuda: «Asignaturas distintas del catálogo. Una materia que se dicta en varios cursos cuenta una vez.»), «Docentes» (ayuda: «Personas distintas incluidas en la planificación.»), «Módulos semanales» (ayuda: «Suma de los módulos semanales de todos los cursos.»).
Botón: «Calcular mi plan». Resultados:
- OK: «Te corresponde el plan **{Plan}**: USD {precio} por año.» + línea «Límites del plan: {cursos} cursos, {materias} materias, {docentes} docentes y {modulos} módulos semanales.» + botón «Consultar por el plan {Plan}» → `/contacto/?plan={id}` (con promo activa: tachar el regular y mostrar el promocional **solo** para Institucional).
- Consultar: «Tu institución supera los límites del plan Superior. Escribinos y armamos una propuesta a medida.» + botón «Escribirnos» → `/contacto/`.
- Error: «Completá los cuatro campos con números enteros, sin decimales.» (`role="alert"`)
- Nota: «Este cálculo es orientativo. El plan definitivo se confirma al contratar.»

**Tarjetas de planes** (H2 «Compará los planes»). Cada tarjeta: nombre · «USD {precio}» · «por año, por institución y sede» · lista con los cuatro límites rotulados («Cursos: 40», «Materias: 45», «Docentes: 100», «Módulos semanales: 1.400») · insignia «Todas las funciones incluidas» · botón «Consultar plan {Plan}» → `/contacto/?plan={id}`. Institucional: insignia «Recomendado» y texto «Pensado para colegios de aproximadamente 500 a 1.000 alumnos, si su estructura cumple los cuatro límites.» **Escritorio:** tabla comparativa (filas: Cursos, Materias, Docentes, Módulos semanales, Precio anual; columnas: planes; columna Institucional resaltada). **Móvil (< 768 px):** tarjetas apiladas (la tabla se oculta con CSS; ambas versiones están en el DOM, la oculta con `display:none` para que no duplique lectura de pantalla).

**Qué incluyen todos los planes** (H2) lista de 11 (sección 5.4), en dos columnas ≥ 768 px.

**Cómo se mide cada límite** (H2) — cuatro definiciones (sección 5.3) como `<dl>`.

**Qué pasa si superás un límite** (H2) — «Los cuatro límites son independientes y se tienen que cumplir todos a la vez. Si tu institución supera cualquiera de ellos, corresponde el plan siguiente.» Ejemplo 1: «Un colegio con 30 cursos, 25 materias, 50 docentes y 1.150 módulos semanales cumple los límites del plan Institucional.» Ejemplo 2: «Si ese mismo colegio tuviera 110 docentes, aunque cumpla los otros tres límites necesitaría el plan Avanzado, porque el Institucional admite hasta 100 docentes.» (los ejemplos se **generan en el componente** con `recommendPlan`; no se escriben a mano los números de los planes.)

**Condiciones** (H2) — lista: «Vigencia: 12 meses.» · «Pago anual anticipado.» · «Alcance: una institución y una sede.» · «Usuarios: sin límite artificial dentro de los usuarios autorizados de la institución.» · «Alojamiento, mantenimiento, actualizaciones generales y soporte incluidos.» · «Personalizaciones exclusivas, módulos nuevos, integraciones especiales o migraciones complejas se cotizan aparte.» · «Importes en dólares estadounidenses (USD) como referencia comercial. Para Argentina, el mecanismo de facturación y conversión a pesos se define en el contrato.»

**Preguntas sobre planes:** FAQ #4, #5, #6, #7, #8, #9, #15, #20 (desplegables) + enlace a todas.
**CTA final:** «¿No sabés qué plan te corresponde?» · «Contanos la estructura de tu colegio y lo revisamos juntos.» · «Solicitar una demostración».

### 7.5 Instituciones (`/instituciones/`)

- **H1:** «G-ERA para instituciones educativas» · Subtítulo: «Un servicio anual, por institución y sede, con alojamiento, mantenimiento y soporte incluidos.»
- **Alcance del servicio** (H2): «Cada plan corresponde a una institución y a una única sede. Cada institución trabaja en su propio espacio, con su información y su historial de planificaciones.»
- **Qué incluye** (H2; 6 tarjetas): *Acceso a G-ERA* — «Ingreso con cuenta institucional y todas las funciones del sistema.» (`graduation-cap`) · *Alojamiento* — «La información se aloja en el servicio: no necesitás instalar ni mantener servidores.» (`server`) · *Mantenimiento* — «Nos ocupamos de que el sistema siga funcionando.» (`refresh-cw`) · *Actualizaciones* — «Las actualizaciones generales del sistema están incluidas.» (`refresh-cw`) · *Soporte técnico* — «Atención de incidencias con plazo objetivo de {{SOPORTE_PLAZO}}.» (`life-buoy`) · *Usuarios autorizados* — «Sin cobro adicional por usuario.» (`users-round`)
- **Soporte** (H2): «Atendemos y resolvemos las incidencias dentro de un plazo objetivo de {{SOPORTE_PLAZO}}. No ofrecemos asistencia las 24 horas del día.» · «Antes de consultar, anotá qué pantalla estabas usando, qué acción elegiste y el mensaje que apareció. No envíes contraseñas ni datos personales de alumnos.»
- **Cómo se contrata** (H2; 3 pasos numerados): 1 «Nos contás la estructura de tu institución: cursos, materias, docentes y módulos semanales.» 2 «Identificamos el plan que corresponde y coordinamos una demostración.» 3 «Acordamos las condiciones, la facturación y el alta del servicio.» (La redacción exacta del proceso requiere confirmación: P-5.)
- **Pensado para** (H2; 4 ítems): *Dirección y representantes legales* — «Una visión clara de cómo queda la semana de cada curso y de cada docente.» · *Secretaría académica* — «Datos de docentes, materias y cursos ordenados en un solo lugar.» · *Coordinación* — «Restricciones y disponibilidades cargadas y a la vista.» · *Equipos de organización escolar* — «Menos cruces entre planillas y un historial de planificaciones.»
- **A medida** (H2 + párrafo): «Personalizaciones exclusivas, módulos nuevos, integraciones especiales y migraciones complejas no forman parte del plan y se cotizan aparte. Contanos qué necesitás.» + botón «Escribinos» → `/contacto/`.
- **CTA final:** «Veamos si G-ERA se ajusta a tu institución» · «Solicitar una demostración».

### 7.6 Preguntas frecuentes (`/preguntas-frecuentes/`)

- **H1:** «Preguntas frecuentes» · Subtítulo: «Lo que suelen preguntar las instituciones antes de contratar.»
- Tres grupos con H2: «Sobre G-ERA» (1, 2, 16, 17, 18) · «Planes y límites» (4, 5, 6, 7, 8, 9, 15, 19, 20) · «Contratación, servicio y soporte» (3, 10, 11, 12, 13, 14).
- Cada pregunta: `<details>`/`<summary>` nativo (sin JS), con `id="faq-{n}"`.
- Tokens a reemplazar al renderizar: `{{PLAN_RECOMENDADO}}` → nombre del plan con `recommended: true`; `{{SOPORTE_PLAZO}}` → «72 horas» + (` corridas` | ` hábiles` | `` según `site.support.hoursMode`).
- **CTA final:** «¿Te quedó alguna duda?» · «Escribinos y te respondemos» · «Contactar».

Contenido exacto de **`src/content/faq.mjs`**:

```js
export const FAQ_GROUPS = [
  { id: 'g-era', title: 'Sobre G-ERA', ids: [1, 2, 16, 17, 18] },
  { id: 'planes', title: 'Planes y límites', ids: [4, 5, 6, 7, 8, 9, 15, 19, 20] },
  { id: 'servicio', title: 'Contratación, servicio y soporte', ids: [3, 10, 11, 12, 13, 14] },
];

export const FAQ = [
  { n: 1, q: '¿Qué es G-ERA?', a: 'G-ERA es el sistema de Gestión de Horarios Educativos de ERA | Instituciones. Reúne en un solo lugar los cursos, las materias, los docentes y sus disponibilidades, y genera una propuesta de horarios para la institución. Después podés consultarla por curso, por docente o por año, descargarla en PDF y volver a planificaciones anteriores desde el historial.' },
  { n: 2, q: '¿A quién está dirigido?', a: 'A instituciones educativas que necesitan organizar sus horarios semanales. Está pensado para equipos directivos, secretarías académicas y coordinaciones. Los planes contemplan instituciones de distintos tamaños; el plan {{PLAN_RECOMENDADO}} es el de referencia para colegios de aproximadamente 500 a 1.000 alumnos, siempre que su estructura cumpla los cuatro límites del plan.' },
  { n: 3, q: '¿Cómo se contrata?', a: 'Escribinos desde la página de contacto con la estructura de tu institución: cantidad de cursos, materias, docentes y módulos semanales. Te ayudamos a identificar el plan que corresponde y coordinamos la contratación. La vigencia es de 12 meses y el pago es anual anticipado. Los detalles del contrato y de la facturación se acuerdan en esa instancia.' },
  { n: 4, q: '¿Cómo se calcula el plan que necesito?', a: 'Se compara la estructura de tu institución con cuatro límites: cursos, materias, docentes y módulos semanales. Corresponde el plan más chico que cumple los cuatro a la vez. No influyen la cantidad de alumnos ni la de usuarios. Podés hacer el cálculo con la calculadora de la página de planes.' },
  { n: 5, q: '¿Qué cuenta como curso?', a: 'Cada división o grupo que tiene un horario propio. Por ejemplo, 1.º A y 1.º B son dos cursos diferentes.' },
  { n: 6, q: '¿Qué cuenta como materia?', a: 'Cada asignatura distinta registrada en el catálogo de la institución. Una materia que se dicta en diez cursos cuenta como una sola.' },
  { n: 7, q: '¿Qué cuenta como docente?', a: 'Cada persona distinta incluida en la planificación.' },
  { n: 8, q: '¿Cómo se calculan los módulos semanales?', a: 'Es la suma de todos los módulos semanales de todos los cursos. Un bloque de dos módulos consecutivos cuenta como dos módulos. Por ejemplo, si cada uno de tus 20 cursos tiene 35 módulos semanales, la institución suma 700 módulos.' },
  { n: 9, q: '¿Qué pasa si supero un límite?', a: 'Los cuatro límites son independientes y se tienen que cumplir todos. Si tu institución supera cualquiera de ellos, corresponde el plan siguiente. Todos los planes tienen las mismas funciones: cambia solo la capacidad.' },
  { n: 10, q: '¿Cuántas personas pueden usar el sistema?', a: 'No se cobra por usuario. Pueden ingresar los usuarios institucionales autorizados, sin costo adicional.' },
  { n: 11, q: '¿Qué incluye el soporte?', a: 'El soporte técnico está incluido en todos los planes. El compromiso es atender y resolver las incidencias dentro de un plazo objetivo de {{SOPORTE_PLAZO}}. No es una asistencia las 24 horas del día. Antes de consultar, conviene anotar qué pantalla estabas usando, qué acción elegiste y el mensaje que apareció, sin enviar contraseñas ni datos personales de alumnos.' },
  { n: 12, q: '¿Cómo se renueva el servicio?', a: 'Cada plan tiene una vigencia de 12 meses y se paga de forma anual anticipada. Para renovar, la institución confirma si su estructura sigue dentro del plan contratado o si necesita pasar al siguiente. El procedimiento detallado se acuerda en el contrato.' },
  { n: 13, q: '¿La institución conserva sus datos?', a: 'La información que carga la institución (cursos, materias, docentes y disponibilidades) es la de la institución, y cada planificación generada queda guardada en el historial y puede descargarse en PDF. Las condiciones de conservación, exportación y baja al finalizar el servicio se detallan en los términos de contratación.' },
  { n: 14, q: '¿Se pueden hacer personalizaciones?', a: 'Las personalizaciones exclusivas, los módulos nuevos, las integraciones especiales y las migraciones complejas no están incluidos en los planes y se cotizan aparte. Contanos qué necesitás desde la página de contacto.' },
  { n: 15, q: '¿Se cobra por alumno?', a: 'No. El precio depende de la capacidad de planificación de la institución (cursos, materias, docentes y módulos semanales). No se cobra por alumno ni por usuario autorizado.' },
  { n: 16, q: '¿El sistema garantiza un horario perfecto?', a: 'No. G-ERA genera una propuesta que respeta las condiciones obligatorias y procura mejorar otras, pero el resultado depende de los datos y las restricciones cargados. A veces no existe un horario posible y el sistema lo informa. La planificación es una propuesta que la institución revisa y decide cómo usar.' },
  { n: 17, q: '¿Cuánto demora en generarse un horario?', a: 'La generación puede demorar algunos minutos.' },
  { n: 18, q: '¿Puedo usar la planilla de Excel que ya tengo?', a: 'G-ERA importa un archivo .xlsx de hasta 20 MiB con cinco columnas: Profesor, Materia, Cant_Horas, Curso y GrupoSimultaneo. Si tu planilla tiene otro formato, hay que reorganizarla con esos encabezados. Antes de guardar, el sistema muestra un resumen y marca las filas con errores.' },
  { n: 19, q: '¿Funciona para instituciones con varias sedes?', a: 'Cada plan corresponde a una institución y a una única sede. Si tu institución tiene más de una sede, escribinos para analizar el caso.' },
  { n: 20, q: '¿En qué moneda se paga?', a: 'Los importes están expresados en dólares estadounidenses (USD) como referencia comercial. Para Argentina, la facturación y la conversión a pesos se definen en el contrato.' },
];
```

### 7.7 Contacto (`/contacto/`)

- **H1:** «Solicitá una demostración» · Subtítulo: «Contanos cómo es tu institución y coordinemos una demostración de G-ERA.»
- **Decisión de mecanismo de contacto:** **correo (`mailto:`) y WhatsApp (`https://wa.me/<número>?text=...`)** con un **armador de mensaje** que funciona 100 % en el navegador. Motivos: es estático, sin backend, sin secretos, sin tratamiento de datos en servidores propios y sin spam. **No** se implementa un formulario con envío a servidor: requeriría un proveedor externo (Formspree, Web3Forms u otro) y una decisión de privacidad (P-16). Si más adelante se elige uno, se agrega como mejora y se prueba con un envío real antes de publicar.
- **H2 «Contanos de tu institución».** Texto: «Completá los datos y preparamos un mensaje listo para enviar. Desde esta página no se envía nada: el mensaje se arma en tu dispositivo y lo enviás vos por correo o por WhatsApp.»
- **Campos** (etiquetas exactas): «Nombre de la institución (obligatorio)» · «Tu nombre y apellido (obligatorio)» · «Tu cargo» (select: «Dirección», «Representante legal», «Secretaría académica», «Coordinación», «Otro») · «Plan de interés» (select: «Todavía no lo sé» + los planes generados desde `PLANS`; se preselecciona con `?plan=<id>`) · «Cursos (aproximado)», «Materias (aproximado)», «Docentes (aproximado)», «Módulos semanales (aproximado)» (numéricos opcionales) · «Mensaje (opcional)» (textarea 4 filas). Aviso bajo el textarea: «No incluyas datos personales de alumnos.»
- **Botones:** «Preparar correo» (solo si hay correo) · «Abrir WhatsApp» (solo si hay número) · «Copiar mensaje» (siempre).
- **Plantilla del mensaje** (se omiten las líneas vacías):

```
Hola, quisiera solicitar una demostración de G-ERA.

Institución: {institucion}
Nombre: {nombre}
Cargo: {cargo}
Plan de interés: {plan}
Estructura aproximada: {cursos} cursos, {materias} materias, {docentes} docentes, {modulos} módulos semanales.

{mensaje}

Gracias.
```
Asunto del correo: `Solicitud de demostración de G-ERA – {institucion}`.
- **Mensajes:** error de validación: «Completá el nombre de la institución y tu nombre y apellido para continuar.» · correo: «Se abrió tu aplicación de correo con el mensaje listo. Revisalo y enviálo.» · WhatsApp: «Se abrió WhatsApp con el mensaje listo. Revisalo y enviálo.» · copiado: «Mensaje copiado. Pegalo donde prefieras.» · si falla el portapapeles: «No pudimos copiar el mensaje. Seleccionalo y copialo manualmente.»
- **Sin JavaScript:** se muestran solo los enlaces directos (correo y WhatsApp) y el texto «Para usar el armador de mensajes, activá JavaScript.» dentro de `<noscript>`.
- **Si no hay canales** (`site.contact.email` y `site.contact.whatsapp` nulos): en lugar del armador, aviso `.callout--warning`: «Estamos terminando de habilitar los canales de contacto. Volvé a visitar esta página en los próximos días.» (esto **bloquea la publicación estricta**).
- **H2 «Otras formas de contacto»:** líneas «Correo: {email}» y «WhatsApp: {número formateado}», solo las que no sean nulas. **No** mostrar horario de atención (P-6).

### 7.8 Elementos comunes

- **Skip link:** «Ir al contenido principal».
- **Menú móvil:** botón «Menú» (cerrado) / «Cerrar menú» (abierto), `aria-expanded`, `aria-controls="menu-principal"`.
- **Footer:** «{BRAND}» · «Horarios escolares con orden y claridad.» · «Una solución de ERA | Instituciones» · «© {año} {BRAND}. Todos los derechos reservados.» (el titular legal exacto es P-7) · enlaces según 6.2 · contacto solo con datos reales.
- **Aviso en enlaces externos:** texto accesible « (se abre en una pestaña nueva)» solo si `target="_blank"`; todo enlace externo lleva `rel="noopener noreferrer"`.
- **404:** H1 «No encontramos esa página» · «Puede que el enlace haya cambiado o tenga un error. Podés volver al inicio o ver los planes.» · botones «Ir al inicio» / «Ver planes».
- **Epígrafes de imagen:** «Ilustración esquemática. No es una captura del sistema.» / «Captura real de G-ERA.» / «Datos de ejemplo ficticios.»

### 7.9 Páginas legales (estructura; texto a validar por un profesional)

Banner superior en ambas páginas: «Borrador en revisión. Este texto todavía no fue validado.» (`.callout--warning`). Cada sección lleva el marcador visible `[Pendiente de validación legal]`, salvo las dos con texto fáctico indicado.

**Privacidad** — secciones: 1 Responsable del tratamiento (P-7) · 2 Qué datos se tratan en este sitio *(texto fáctico permitido: «Este sitio no tiene formularios que envíen datos a nuestros servidores. El armador de mensajes de la página de contacto funciona en tu dispositivo; el mensaje se envía solo si vos decidís hacerlo por correo o WhatsApp.»)* · 3 Finalidad · 4 Base legal · 5 Cookies y analítica *(texto fáctico permitido **solo mientras la analítica esté apagada**: «Este sitio no utiliza cookies ni herramientas de analítica.»)* · 6 Terceros (proveedor de alojamiento; correo y WhatsApp cuando el usuario los usa) · 7 Derechos y cómo ejercerlos · 8 Conservación · 9 Cambios en esta política · 10 Contacto. **No** declarar cumplimiento de ninguna normativa.

**Términos** — secciones: 1 Objeto del sitio · 2 Planes y precios (carácter referencial; contrato aparte) · 3 Propiedad intelectual · 4 Enlaces a terceros · 5 Limitación de responsabilidad · 6 Ley aplicable y jurisdicción · 7 Contacto.

---

## 8. Diseño de componentes y páginas (UX/UI y responsive)

### 8.1 Comportamiento por quiebre

| Quiebre | Ancho | Layout |
|---|---|---|
| Base (móvil) | < 480 | 1 columna; relleno lateral 1rem; botones del hero a ancho completo y apilados; tipografía fluida en su mínimo; menú hamburguesa |
| `sm` | ≥ 480 | Botones del hero en línea si caben; tarjetas de beneficios 1 columna |
| `md` | ≥ 768 | Grillas de 2 columnas (beneficios, funciones, incluidos); tabla comparativa visible, tarjetas de plan 2 por fila; formulario en 2 columnas para campos cortos |
| `lg` | ≥ 1024 | Header con navegación completa (sin hamburguesa); hero en 2 columnas (texto 55 % / visual 45 %); grillas de 3 columnas; planes 5 en fila en el resumen de Inicio |
| `xl` | ≥ 1280 | Contenedor a 72rem centrado; se muestra la leyenda «Una solución de ERA \| Instituciones» en el header |

Se diseña **primero para escritorio** (composición descripta en 8.3) y se implementa con CSS mobile-first. Tocables ≥ 44×44 px. Sin scroll horizontal en ningún quiebre (≥ 320 px); la tabla comparativa se reemplaza por tarjetas en < 768 px.

### 8.2 Componentes (`src/components/`)

| Componente | Props | Responsabilidad / estructura |
|---|---|---|
| `Logo.astro` | `variant: 'default' \| 'onDark'`, `showTagline: boolean` | Isotipo SVG + nombre (`site.brand.name`); es un enlace a `/` con `aria-label="{BRAND} – Inicio"` |
| `Header.astro` | `currentPath` | `<header>` sticky; `<nav aria-label="Principal">`; botón de menú móvil; `aria-current="page"` en el enlace activo |
| `Footer.astro` | — | Según 6.2/7.8 |
| `Button.astro` | `href?`, `variant`, `size`, `icon?`, `external?` | `<a>` si hay `href`, `<button>` si no |
| `Icon.astro` | `name`, `label?` | Inserta SVG desde `src/assets/icons/{name}.svg?raw`; `aria-hidden` salvo `label` |
| `Section.astro` | `tone: 'bg' \| 'alt' \| 'cream' \| 'dark'`, `id?`, `labelledby` | `<section>` con relleno vertical y contenedor |
| `SectionHeading.astro` | `eyebrow?`, `title`, `lead?`, `align` | H2 + párrafo lead (ancho `--measure`) |
| `Card.astro` | `variant` | Contenedor visual (slot) |
| `FeatureCard.astro` | `icon`, `title`, `text` | Tarjeta con icono circular, H3 y texto |
| `StepList.astro` | `steps[]` | `<ol>` con números grandes (Fraunces, `--terracotta`, decorativo) |
| `Callout.astro` | `tone: 'info' \| 'warning'`, `title?` | Aviso con icono (`info`/`triangle-alert`) y texto; `role="note"` |
| `FaqItem.astro` | `n`, `q`, `a` | `<details id="faq-n"><summary>…</summary><div>…</div></details>`; icono `chevron-down` que rota (desactivado con reduced-motion) |
| `FaqList.astro` | `ids[]` | Renderiza ítems de `FAQ` aplicando los tokens `{{…}}` |
| `PlanCard.astro` | `plan` | Tarjeta de plan (7.4); precio con `formatUsd`; promo tachada si corresponde |
| `PlanTable.astro` | — | Tabla comparativa (`<table>` con `<caption class="sr-only">`, `<th scope="col|row">`); columna recomendada resaltada con `--green-200` |
| `PlanCalculator.astro` | — | Formulario + región `aria-live="polite"`; carga `src/scripts/calculator.mjs` |
| `PromoBanner.astro` | — | Renderiza **solo** si `isPromoActive()` |
| `ContactBuilder.astro` | `defaultPlan?` | Formulario + botones (7.7); carga `src/scripts/contact-builder.mjs` |
| `HeroGrid.astro` | — | Ilustración esquemática de grilla (SVG/CSS) con epígrafe |
| `FlowDiagram.astro` | — | Diagrama SVG de 6 pasos (7.2) con `role="img"` y `aria-label` |
| `ScreenshotFigure.astro` | `image`, `alt`, `caption` | `<figure>` con `astro:assets` `<Image>`, `loading="lazy"`, `width/height` |
| `JsonLd.astro` | `data` | `<script type="application/ld+json" set:html={JSON.stringify(data)} />` |
| `SEO.astro` (en `BaseLayout`) | ver 10.1 | `<title>`, meta, canonical, OG, Twitter, JSON-LD |

### 8.3 Composición de las páginas (jerarquía y espaciado)
- **Hero (Inicio):** fondo degradado `linear-gradient(160deg, var(--green-800), var(--forest-900))` con patrón de hojas al 6 %; relleno vertical `clamp(3.5rem, 2rem + 6vw, 7rem)`; H1 en `--fs-display`, color `--paper`, `max-width: 20ch`; lead en `--on-dark-soft` hasta `--measure`; botones: primario `onDark` + secundario con borde `--paper` y texto `--paper`; columna derecha: `HeroGrid` dentro de `.card--cream` (sin rotaciones).
- **Beneficios:** franja `--bg`, grilla 4 columnas en `lg`, 2 en `md`, 1 en móvil; separación `--space-5`.
- **Problema:** franja `--bg-alt`, 2 columnas (texto + lista con iconos `triangle-alert` en `--terracotta-ink`).
- **Cómo funciona (resumen):** franja `--bg`, `StepList` horizontal en `lg` (4 columnas), vertical en el resto.
- **Funcionalidades:** franja `--cream`, grilla 3×2 en `lg`.
- **Planes (resumen):** franja `--bg`, 5 mini-tarjetas (scroll no horizontal: pasan a 2 columnas en `md` y 1 en móvil).
- **Confianza:** franja `--bg-alt`, 4 ítems con icono.
- **FAQ (resumen):** franja `--bg`, ancho `--container-narrow`.
- **CTA final:** franja `--green-800` con texto `--paper`.
- Páginas internas: cabecera de página (`.page-hero`: fondo `--bg-alt`, H1 en `--fs-h1`, lead) + secciones alternando `--bg` / `--bg-alt` / `--cream`.
- **Ritmo:** títulos de sección con `margin-bottom var(--space-6)`; entre tarjetas `--space-5`; párrafos con `margin-block 0 var(--space-4)`.

---

## 9. Arquitectura técnica y estructura completa de archivos

### 9.1 Decisiones

| Tema | Decisión | Motivo |
|---|---|---|
| Framework | **Astro 5.18.2 (fijo, sin SSR, sin adaptador)** | Genera HTML estático, casi sin JavaScript, SEO sólido, bajo mantenimiento. La última versión mayor exige Node ≥ 22.23 y el Node local es 20.9; 5.18.2 funciona con ambos. |
| Lenguaje | **JavaScript (módulos `.mjs`) + componentes `.astro`** | Sin TypeScript: evita dependencias (`typescript`, `@astrojs/check`) y permite probar la lógica con `node --test` sin transpilar. Los tipos se documentan con JSDoc. |
| Estilos | **CSS propio con variables** (sin Tailwind, sin Sass) | Fidelidad con los tokens de ERA, cero dependencias. Archivos: `tokens.css`, `base.css`, `layout.css`, `components.css`. |
| Interactividad | **JavaScript nativo mínimo**: menú móvil, calculadora, armador de mensajes. Sin frameworks. | < 6 kB en total. |
| Fuentes | Fontsource autoalojadas | Sin CDN, sin pedidos a terceros. |
| Iconos | Lucide (ISC) como SVG copiados al repo | Sin dependencia en runtime. |
| Contenido | Módulos `.mjs` en `src/content/` y `src/config/` | Sin CMS ni base de datos. |
| Sitemap/robots | Endpoints propios (`sitemap.xml.js`, `robots.txt.js`) | Evita `@astrojs/sitemap` (compatibilidad de versiones con Astro 5) y permite excluir las páginas `noindex`. |
| Imágenes | `astro:assets` (sharp, incluido con Astro) → WebP/AVIF | Optimización automática. |
| Node en Render | `.node-version` con `22.22.0` | Versión LTS documentada por Render; compatible con Astro 5.18.2. |
| Variables de entorno | **Ninguna obligatoria.** Solo `STRICT_PUBLISH=1` (opcional) para el modo estricto. | Los datos públicos se editan en `src/config/site.mjs`. Nada secreto. |

### 9.2 Dependencias cerradas
- `dependencies`: `astro` **5.18.2** (exacta), `@fontsource-variable/fraunces` ^5.3.2, `@fontsource-variable/nunito-sans` ^5.3.1.
- `devDependencies`: `lucide-static` ^1.94.0 (solo para copiar iconos; ISC), `sharp` ^0.34.0 (para `scripts/generate-assets.mjs`; ya lo usa Astro).
- **Nada más.** Pruebas con `node --test` (incluido en Node). Validaciones con scripts propios.
- Si `npm ci` falla por conflicto de versiones, **detenerse e informar** (regla 9).

### 9.3 Archivos de configuración (contenido exacto)

**`package.json`**
```json
{
  "name": "trama-escolar-web",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": { "node": ">=20.9.0 <23" },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build && node scripts/validate-site.mjs",
    "build:strict": "node scripts/build-strict.mjs",
    "preview": "astro preview",
    "test": "node --test tests/",
    "assets": "node scripts/generate-assets.mjs",
    "icons": "node scripts/copy-icons.mjs",
    "check:contrast": "node scripts/check-contrast.mjs"
  },
  "dependencies": {
    "@fontsource-variable/fraunces": "^5.3.2",
    "@fontsource-variable/nunito-sans": "^5.3.1",
    "astro": "5.18.2"
  },
  "devDependencies": {
    "lucide-static": "^1.94.0",
    "sharp": "^0.34.0"
  }
}
```
Notas: `scripts/build-strict.mjs` hace `process.env.STRICT_PUBLISH='1'` y ejecuta `astro build` + `validate-site.mjs` con `child_process.spawnSync` (sin `cross-env`; funciona en Windows y Linux). En Render **no** se usa el modo estricto hasta que los pendientes de datos estén resueltos (ver 12.3).

**`.node-version`:** `22.22.0`

**`.gitignore`:** `node_modules/`, `dist/`, `.astro/`, `.env`, `.env.*`, `!.env.example`, `*.log`, `.DS_Store`, `Thumbs.db`.

**`.env.example`:** solo comentarios: `# Sin variables obligatorias. Opcional: STRICT_PUBLISH=1 para exigir datos reales antes de publicar.`

**`astro.config.mjs`**
```js
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.mjs';

export default defineConfig({
  site: site.url ?? 'http://localhost:4321',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: false,
  devToolbar: { enabled: false },
  build: {
    format: 'directory',
    inlineStylesheets: 'never', // CSS externo: permite CSP sin 'unsafe-inline'
  },
  vite: {
    build: { assetsInlineLimit: 0 }, // scripts y assets siempre externos (CSP)
  },
});
```

### 9.4 `src/config/site.mjs` (contenido exacto)

```js
// Datos públicos y marcadores pendientes. null = pendiente: NO inventar valores.
export const site = {
  brand: {
    name: 'Trama Escolar',
    tagline: 'Horarios escolares con orden y claridad.',
    parentLine: 'Una solución de ERA | Instituciones',
    product: 'G-ERA',
  },
  url: null,          // P-1: dominio final, p. ej. 'https://dominio.ejemplo' (sin barra final)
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
```

### 9.5 Estructura completa de archivos

Orden = número de fase en el que se crea (sección 15). «Terminado» = criterio verificable.

```
Somos ERA/
├─ .gitignore · .node-version · .env.example · package.json · astro.config.mjs · render.yaml · README.md
├─ docs/PLAN_IMPLEMENTACION_WEB_COMERCIAL.md          (este documento)
├─ public/
│  ├─ favicon.svg · apple-touch-icon.png · og-default.png      (generados)
│  └─ js/init.js
├─ scripts/
│  ├─ copy-icons.mjs · generate-assets.mjs · check-contrast.mjs
│  ├─ build-strict.mjs · validate-site.mjs
├─ src/
│  ├─ assets/ brand/{isotipo.svg,patron-hojas.svg} · icons/*.svg · capturas/*.png
│  ├─ components/ (26 componentes de 8.2)
│  ├─ config/ site.mjs · pricing.mjs · seo.mjs · nav.mjs
│  ├─ content/ faq.mjs · home.mjs · how.mjs · features.mjs · institutions.mjs · legal.mjs
│  ├─ layouts/ BaseLayout.astro · PageHero.astro
│  ├─ lib/ plan-calculator.mjs · message.mjs · format.mjs · jsonld.mjs · tokens.mjs
│  ├─ pages/ index.astro · como-funciona.astro · funcionalidades.astro · planes.astro
│  │          instituciones.astro · preguntas-frecuentes.astro · contacto.astro
│  │          privacidad.astro · terminos.astro · 404.astro · sitemap.xml.js · robots.txt.js
│  ├─ scripts/ nav.mjs · calculator.mjs · contact-builder.mjs
│  └─ styles/ tokens.css · base.css · layout.css · components.css · print.css
└─ tests/ pricing.test.mjs · calculator.test.mjs · message.test.mjs · format.test.mjs · seo.test.mjs
```

| Archivo | Propósito y contenido | Depende de | Fase | Terminado cuando |
|---|---|---|---|---|
| `package.json`, `.node-version`, `.gitignore`, `.env.example`, `astro.config.mjs` | 9.3 | — | 1 | `npm ci` y `npx astro --version` funcionan |
| `src/config/site.mjs` | 9.4 | — | 2 | Importable desde `node -e` |
| `src/config/pricing.mjs` | 5.7 | — | 2 | `tests/pricing.test.mjs` pasa |
| `src/lib/plan-calculator.mjs`, `format.mjs` | 5.8 y 9.7 | pricing | 2 | `tests/calculator.test.mjs`, `format.test.mjs` pasan |
| `src/config/seo.mjs` | Objeto `ROUTES` con la tabla 6.3 (title, description, h1, ogTitle, ogDescription, path, indexable) | — | 2 | `tests/seo.test.mjs` valida longitudes |
| `src/config/nav.mjs` | `NAV_MAIN` y `NAV_FOOTER` según 6.2 | seo | 2 | Rutas existen en `seo.mjs` |
| `src/content/*.mjs` | Textos de la sección 7 organizados por página (arrays/objetos); `faq.mjs` exacto de 7.6 | — | 2 | Sin textos fuera de la sección 7 |
| `src/styles/tokens.css` | 4.6 | — | 3 | Contiene todas las variables |
| `src/styles/base.css` | Reset, `body`, tipografía, enlaces, `:focus-visible`, `.sr-only`, `.skip-link`, `prefers-reduced-motion` | tokens | 3 | Página en blanco con tipografías correctas |
| `src/styles/layout.css` | `.container`, `.section`, `.section--bg/alt/cream/dark`, `.grid`, `.stack`, header/footer/hero | tokens | 3 | — |
| `src/styles/components.css` | Botones, tarjetas, callout, FAQ, tabla de planes, formularios (4.8) | tokens | 3–9 | Cada componente en sus 5 estados |
| `src/styles/print.css` | Oculta header/footer/CTA; fondo blanco puro permitido para impresión; muestra URLs de enlaces | — | 13 | Vista previa de impresión legible |
| `src/layouts/BaseLayout.astro` | 10.1 | seo, site, jsonld | 4 | Cada página tiene metadatos |
| `src/layouts/PageHero.astro` | Cabecera interna (`H1`, lead) | components | 4 | — |
| `src/components/*` | 8.2 | estilos | 4–9 | Se usan en las páginas sin duplicar HTML |
| `src/scripts/nav.mjs` | Alterna `aria-expanded`, cierra con `Escape` y al elegir un enlace | — | 5 | Menú operable con teclado |
| `src/scripts/calculator.mjs` | 9.8 | plan-calculator | 8 | Ejemplos de 14.3 correctos |
| `src/scripts/contact-builder.mjs` | 9.9 | message, site | 10 | Pruebas 14.5 |
| `public/js/init.js` | `document.documentElement.classList.add('js');` (1 línea) | — | 5 | Existe y se referencia en `<head>` |
| `src/pages/*.astro` | Páginas de 6.1 con los textos de la sección 7 | todo lo anterior | 6–10 | 14.2 |
| `src/pages/sitemap.xml.js`, `robots.txt.js` | 10.3 | seo, site | 11 | 14.6 |
| `src/assets/icons/*.svg` | Copiados con `npm run icons` desde `lucide-static` (lista de 4.8) | devDependency | 4 | 31 archivos |
| `src/assets/capturas/*.png` | Capturas reales aprobadas (fase 11) | P-20 | 11 | Con `alt` y epígrafe |
| `scripts/generate-assets.mjs` | Genera `apple-touch-icon.png` (180), `og-default.png` (1200×630: fondo `#38594a`, isotipo + «Trama Escolar» + tagline en `#f4f0e3`) y copia `favicon.svg` | sharp | 11 | Tres archivos en `public/` |
| `scripts/check-contrast.mjs` | Calcula contraste de los pares de 4.2 y falla bajo el mínimo | tokens.mjs | 14 | `npm run check:contrast` en verde |
| `scripts/validate-site.mjs` | 14.1 | dist | 11 | `npm run build` termina en verde |
| `render.yaml` | 12.2 | — | 15 | Validado con `render blueprints validate` si el CLI está disponible |
| `README.md` | Cómo instalar, correr, probar, editar datos, activar la promoción, publicar | todo | 15 | Un tercero puede ejecutar los pasos |

### 9.6 Convenciones de código
- Componentes `.astro` con CSS global en `src/styles/` (no `<style>` en componentes, para que se emita CSS externo y se cumpla la CSP). **Prohibido** `style="..."` en HTML (CSP y validación).
- Clases BEM simples (`.card`, `.card--featured`, `.btn--primary`).
- Todo texto visible proviene de `src/content/`, `src/config/` o de los literales de la sección 7. Todo número de plan proviene de `pricing.mjs`.
- Un componente = un archivo = una responsabilidad.

### 9.7 `src/lib/format.mjs`
```js
const nf = new Intl.NumberFormat('es-AR');
export const formatNumber = (n) => nf.format(n);
export const formatUsd = (n) => `USD ${nf.format(n)}`;
```
(El test verifica `formatNumber(1400) === '1.400'` y `formatUsd(1490) === 'USD 1.490'`.)

### 9.8 `src/scripts/calculator.mjs` (comportamiento exacto)
1. Selecciona el formulario `#calc-form`, los inputs `#calc-cursos`, `#calc-materias`, `#calc-docentes`, `#calc-modulos` y la región `#calc-result` (`aria-live="polite"`).
2. Al enviar (`submit`, `preventDefault`): lee cada valor; si alguno está vacío o no es un entero ≥ 0 → muestra el mensaje de error (7.4), marca los campos inválidos con `aria-invalid="true"` y enfoca el primero.
3. Si son válidos, llama `recommendPlan`. Con `status:'ok'` renderiza el resultado de 7.4 con `textContent` (nunca `innerHTML` con datos del usuario). Con `'consultar'` muestra el mensaje de 7.4.
4. El enlace «Consultar por el plan {Plan}» apunta a `/contacto/?plan={id}`.
5. El precio mostrado se calcula con `getPricing` (muestra el promocional solo si corresponde).

### 9.9 `src/lib/message.mjs` y `src/scripts/contact-builder.mjs`
`message.mjs` (puro, probado por `tests/message.test.mjs`):
```js
export function buildMessage(f) {
  const lines = ['Hola, quisiera solicitar una demostración de G-ERA.', ''];
  const add = (label, value) => { if (value) lines.push(`${label}: ${value}`); };
  add('Institución', f.institucion); add('Nombre', f.nombre); add('Cargo', f.cargo); add('Plan de interés', f.plan);
  const parts = [['cursos', f.cursos], ['materias', f.materias], ['docentes', f.docentes], ['módulos semanales', f.modulos]]
    .filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${v} ${k}`);
  if (parts.length) lines.push(`Estructura aproximada: ${parts.join(', ')}.`);
  if (f.mensaje) { lines.push('', f.mensaje.trim()); }
  lines.push('', 'Gracias.');
  return lines.join('\n');
}
export const buildSubject = (institucion) => `Solicitud de demostración de G-ERA – ${institucion}`;
export const buildMailto = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const buildWhatsapp = (digits, body) => `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
export const isValidWhatsapp = (v) => /^\d{8,15}$/.test(v ?? '');
```
`contact-builder.mjs`: valida obligatorios (institución y nombre; si faltan, mensaje de error 7.7 en una región `role="alert"` y foco en el primer campo vacío); «Preparar correo» asigna `window.location.href = buildMailto(...)`; «Abrir WhatsApp» usa `window.open(url, '_blank', 'noopener')`; «Copiar mensaje» usa `navigator.clipboard.writeText` con mensaje de éxito/fallo de 7.7. El correo y el número llegan al script como atributos `data-email` y `data-whatsapp` del formulario (los pone el componente desde `site.mjs`; si son `null`, el botón correspondiente no se renderiza). Todos los textos de estado se escriben con `textContent`.

---

## 10. SEO técnico

### 10.1 `src/layouts/BaseLayout.astro` (estructura exacta del `<head>`)
Props: `routeKey` (clave de `seo.mjs`), `jsonLd?` (array), `noindex?`.
```astro
---
import '@fontsource-variable/fraunces/index.css';
import '@fontsource-variable/nunito-sans/index.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/components.css';
import { ROUTES } from '../config/seo.mjs';
import { site } from '../config/site.mjs';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import JsonLd from '../components/JsonLd.astro';

const { routeKey, jsonLd = [] } = Astro.props;
const r = ROUTES[routeKey];
const base = (site.url ?? 'http://localhost:4321').replace(/\/$/, '');
const canonical = `${base}${r.path}`;
const ogImage = `${base}/og-default.png`;
const robots = r.indexable ? 'index,follow' : 'noindex,nofollow';
---
<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{r.title}</title>
  <meta name="description" content={r.description} />
  <meta name="robots" content={robots} />
  <link rel="canonical" href={canonical} />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <meta name="theme-color" content="#38594a" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="es_AR" />
  <meta property="og:site_name" content={site.brand.name} />
  <meta property="og:title" content={r.ogTitle} />
  <meta property="og:description" content={r.ogDescription} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:alt" content={`${site.brand.name}: ${site.brand.tagline}`} />
  <meta name="twitter:card" content="summary_large_image" />
  <script src="/js/init.js"></script>
  {jsonLd.map((data) => <JsonLd data={data} />)}
</head>
<body>
  <a class="skip-link" href="#contenido">Ir al contenido principal</a>
  <Header currentPath={r.path} />
  <main id="contenido" tabindex="-1"><slot /></main>
  <Footer />
</body>
</html>
```
Reglas: un solo `<h1>` por página (lo pone la página); jerarquía H1→H2→H3 sin saltos; el `<title>` del 404 es «No encontramos esa página | {BRAND}» con `noindex`.

### 10.2 Datos estructurados (`src/lib/jsonld.mjs`)
- **Organization** (todas las páginas): `name` = marca, `url` = `site.url`, `logo` = `{site.url}/apple-touch-icon.png`, `description` = tagline. **Sin** `sameAs` mientras `site.social` esté vacío; **sin** `contactPoint` hasta tener datos reales.
- **WebSite** (solo `/`): `name`, `url`, `inLanguage: 'es-AR'`. Sin `SearchAction` (no hay buscador).
- **SoftwareApplication** (`/` y `/planes/`): `name: 'G-ERA'`, `applicationCategory: 'BusinessApplication'`, `operatingSystem: 'Web'`, `description` (texto de 6.3 de Inicio), `offers`: una `Offer` por plan: `{ '@type':'Offer', name, price, priceCurrency:'USD', description: 'Plan anual por institución y sede' }` con el precio **regular** (el promocional solo si `isPromoActive()`). **Prohibido** `aggregateRating`, `review`, `reviewCount`.
- **FAQPage** (solo `/preguntas-frecuentes/`): a partir de `FAQ` con los tokens ya reemplazados. Justificación: semántica correcta; no se espera rich result.
- **BreadcrumbList** (páginas internas): Inicio → página.
- Si `site.url` es `null`, **no** se emiten URLs absolutas en JSON-LD (se omiten `url` y `logo`) y la validación estricta falla.

### 10.3 Sitemap y robots
`src/pages/sitemap.xml.js`:
```js
import { ROUTES } from '../config/seo.mjs';
import { site } from '../config/site.mjs';

export function GET() {
  const base = (site.url ?? 'http://localhost:4321').replace(/\/$/, '');
  const urls = Object.values(ROUTES).filter((r) => r.indexable)
    .map((r) => `  <url><loc>${base}${r.path}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
```
`src/pages/robots.txt.js`:
```js
import { site } from '../config/site.mjs';

export function GET() {
  const base = (site.url ?? 'http://localhost:4321').replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
```
`ROUTES[...].indexable` es `false` para `privacidad`, `terminos` y `404`. Las rutas legales pasan a `true` solo si `site.legalValidated` (calcularlo en `seo.mjs`).

### 10.4 Enlaces, imágenes y estrategia externa
- Enlaces internos: ver 6.2. Texto de anclaje descriptivo (nunca «clic aquí»).
- Imágenes: `alt` descriptivo (capturas) o `alt=""` (decorativas); ancho/alto explícitos; WebP/AVIF por `astro:assets`; `loading="lazy"` salvo la primera imagen visible.
- Enlaces externos: únicamente los de contacto, producto (`site.productUrl`) y proveedores; `rel="noopener noreferrer"`; sin enlaces de afiliación. Estrategia de enlaces entrantes (fuera del alcance de esta web): fichas de directorios educativos y perfiles de redes cuando existan (P-1).
- Contenido: escrito para personas; no repetir palabras clave de forma forzada. Una sola URL por tema.

---

## 11. Rendimiento, accesibilidad y seguridad

### 11.1 Rendimiento (objetivos medibles, Lighthouse móvil sobre el sitio publicado o `astro preview`)
Performance ≥ 95 · Accessibility = 100 · Best Practices ≥ 95 · SEO = 100 · LCP ≤ 2,5 s · CLS ≤ 0,05 · TBT ≤ 150 ms. Presupuesto: HTML por página ≤ 40 kB sin comprimir; CSS total ≤ 40 kB; JS total ≤ 8 kB; una fuente variable por familia; imágenes ≤ 150 kB cada una tras optimizar.
Medidas: sin librerías de UI, sin animaciones JS, imágenes con tamaño declarado, `loading="lazy"`, scripts como módulos externos, sin recursos de terceros.

### 11.2 Accesibilidad (WCAG 2.2 AA como objetivo)
- Contraste según tabla 4.2 (verificado por script).
- Todo se opera con teclado; orden de foco lógico; `:focus-visible` con anillo de 3 px; el menú móvil se cierra con `Escape` y devuelve el foco al botón.
- `lang="es-AR"`; landmarks (`header`, `nav`, `main`, `footer`); skip link; un H1; encabezados jerárquicos.
- Formularios: `<label for>` visibles, ayudas con `aria-describedby`, errores con `role="alert"` y `aria-invalid`, `autocomplete` apropiado, `inputmode="numeric"`.
- Tamaño táctil ≥ 24×24 px (objetivo 44×44) — criterio 2.5.8.
- Foco no oculto por el header sticky: `html { scroll-padding-top: calc(var(--header-h) + 1rem); }` — criterio 2.4.11.
- Respeta `prefers-reduced-motion`. Sin contenido que parpadee. Sin texto en imágenes (salvo el logotipo).
- Tabla comparativa con `<caption>` y `scope`; en móvil se usa la versión en tarjetas (la tabla oculta con `display:none` no se lee dos veces).
- Enlaces externos con aviso para lectores de pantalla.

### 11.3 Seguridad
- Sin credenciales, claves ni secretos en el código; sin variables de entorno sensibles.
- Encabezados HTTP en Render (ver 12.2): CSP sin `unsafe-inline` ni `unsafe-eval`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy`, HSTS.
- Enlaces externos con `rel="noopener noreferrer"`.
- Entrada del usuario (armador de mensajes y calculadora): nunca se inserta con `innerHTML`; se usa `textContent` y `encodeURIComponent`.
- **Spam:** el armador no envía a ningún servidor, por lo que no existe superficie de spam. Si en el futuro se adopta un formulario externo (P-16): campo trampa (honeypot) y el mecanismo anti-bot del proveedor; probar con un envío real.
- `npm audit --omit=dev` se ejecuta en la fase 14 y se informa el resultado (no se corrige con `--force`).
- Sin trackers, sin cookies, sin `localStorage`.

---

## 12. Publicación en Render

> Verificado en la documentación oficial vigente de Render (static sites, redirects/rewrites, headers, custom domains, Blueprint spec, versión de Node): un **Static Site** se publica con *build command* + *publish directory*; HTTP→HTTPS y certificados TLS son automáticos; los encabezados y redirecciones se definen en el panel o en `render.yaml`; al agregar el dominio raíz, Render agrega `www` y lo redirige al raíz (y viceversa); las reglas no se aplican si existe un archivo en esa ruta; las reglas no admiten el dominio raíz sin al menos un componente de ruta.

### 12.1 Qué hace el código y qué se hace a mano

| Responsable | Tarea |
|---|---|
| **Código (IA ejecutora)** | `render.yaml`, `.node-version`, `package.json` (scripts), carpeta `dist/`, `404.html`, `sitemap.xml`, `robots.txt`, README con los pasos |
| **Persona responsable (panel de Render / GitHub / DNS)** | Crear el repositorio remoto (P-23), conectar Render, crear el servicio, agregar dominio, configurar DNS, verificar, activar el modo estricto, revisar el despliegue de prueba |

### 12.2 `render.yaml` (contenido exacto)
```yaml
services:
  - type: web
    name: trama-escolar-web
    runtime: static
    buildCommand: npm ci && npm run build
    staticPublishPath: ./dist
    headers:
      - path: /*
        name: X-Content-Type-Options
        value: nosniff
      - path: /*
        name: Referrer-Policy
        value: strict-origin-when-cross-origin
      - path: /*
        name: X-Frame-Options
        value: DENY
      - path: /*
        name: Permissions-Policy
        value: camera=(), microphone=(), geolocation=(), payment=()
      - path: /*
        name: Strict-Transport-Security
        value: max-age=31536000
      - path: /*
        name: Content-Security-Policy
        value: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
      - path: /_astro/*
        name: Cache-Control
        value: public, max-age=31536000, immutable
      - path: /js/*
        name: Cache-Control
        value: public, max-age=86400
```
- **Tipo de servicio:** *Static Site* (en Blueprint: `type: web` + `runtime: static`).
- **Comando de build:** `npm ci && npm run build`. **Directorio de publicación:** `dist`.
- **Variables de entorno:** ninguna. `NODE_VERSION` no hace falta (lo fija `.node-version`).
- **Rutas / redirecciones:** no hay SPA, por lo que **no** hay reglas de reescritura. No se definen redirecciones iniciales.
- **HTTPS:** automático (Render redirige HTTP→HTTPS y emite el certificado al verificar el dominio).
- **Caché:** `/_astro/*` (archivos con hash en el nombre) inmutable por un año; no se fuerza caché en el HTML (debe poder actualizarse en cada despliegue; Render invalida su CDN al desplegar).
- **Si Render rechaza un encabezado** (por ejemplo `Content-Security-Policy` por comas o comillas), cargarlo desde el panel y avisar; no relajar la CSP sin consultar.

### 12.3 Pasos manuales (checklist para la persona responsable)
1. Crear el repositorio remoto (privado) y subir el contenido de `Somos ERA` (**P-23**; la IA ejecutora **no** hace `git push`).
2. En Render: **New → Static Site** → conectar el repositorio → rama `main` → Build `npm ci && npm run build` → Publish `dist` (o crear el servicio desde el Blueprint `render.yaml`).
3. Esperar el primer despliegue en `https://<nombre>.onrender.com` y recorrer la lista de la sección 14.8.
4. **Completar los datos reales** en `src/config/site.mjs` (dominio, correo, WhatsApp, URL del producto, modo de las 72 h) y hacer el commit.
5. Activar el modo estricto: cambiar el comando de build a `npm ci && npm run build:strict`. Debe pasar sin errores.
6. Dominio (P-1): en el servicio → *Settings → Custom Domains → Add*: agregar el dominio **raíz** (Render agrega `www` y redirige a la raíz). En el proveedor DNS, crear los registros indicados por Render y **eliminar registros `AAAA`** (Render usa IPv4). Pulsar *Verify*.
7. Actualizar `site.url` con el dominio final, volver a desplegar y registrar el sitemap en Google Search Console.
8. Opcional: desactivar el subdominio `onrender.com` (`renderSubdomainPolicy: disabled`) una vez que el dominio propio funcione.
9. Estrategia de publicación: cada *push* a `main` despliega automáticamente; activar *Pull Request Previews* para revisar cambios.
10. Nunca cargar credenciales en Render para este sitio (no las necesita).

---

## 13. Analítica y conversión

**Decisión por defecto: sin analítica** (`site.analytics.provider = null`). La web no usa cookies ni almacenamiento local, por lo que no necesita banner. La IA ejecutora **no** instala ningún script de analítica (P-17).

**Propuesta para cuando se autorice:** una herramienta sin cookies y respetuosa con la privacidad (por ejemplo Plausible o Cloudflare Web Analytics), cargada desde un único script externo; habría que ampliar `script-src` y `connect-src` de la CSP y actualizar la política de privacidad. Alternativa sin terceros: medir solo desde los registros del hosting.

**Eventos propuestos** (nombre → disparador):
| Evento | Disparador | Tipo |
|---|---|---|
| `cta_demo_click` | Clic en cualquier botón «Solicitar demostración» (con `data-cta="ubicación"`) | Intención técnica |
| `calc_used` | Envío válido de la calculadora | Intención técnica |
| `plan_consult_click` | Clic en «Consultar por el plan X» | Intención técnica |
| `contact_mail_prepared` / `contact_whatsapp_opened` / `contact_copied` | Botones del armador de mensajes | Intención técnica |
| `faq_open` | Apertura de una pregunta | Interés |

**Atención:** estos eventos miden *clics*, no consultas recibidas. Como el armador abre el cliente de correo o WhatsApp del visitante, **no hay forma de saber si el mensaje se envió**. La conversión comercial real (consultas, demostraciones, contratos) debe registrarse manualmente en la bandeja de entrada y en el seguimiento de ventas. Indicadores sugeridos: clics en CTA / visitas, consultas recibidas / clics en contacto, demostraciones realizadas / consultas, contratos / demostraciones.

---

## 14. Pruebas y criterios de aceptación

### 14.1 `scripts/validate-site.mjs` (se ejecuta al final de `npm run build`)
Recorre `dist/` y **falla** (código de salida 1, mensajes en español con ruta del archivo) si:
1. Falta alguna ruta de 6.1 (`index.html` en su carpeta) o `404.html`, `sitemap.xml`, `robots.txt`, `favicon.svg`, `og-default.png`.
2. Alguna página indexable no tiene exactamente un `<title>`, una `meta description`, un `canonical`, un `<h1>`, `og:title`, `og:description`, `og:image`.
3. Títulos > 60 caracteres o descripciones fuera de 70–160 caracteres (límites de `seo.mjs`).
4. Hay enlaces internos (`href="/..."`) que no corresponden a un archivo de `dist/` (ignorando `#`, `mailto:`, `tel:`, `https:`).
5. Hay `id` duplicados en una página, o `<img>` sin atributo `alt`.
6. Se encuentra `style="`, `<script>` en línea, `onclick=`, `javascript:` o `http://` (salvo `http://localhost` en desarrollo).
7. Aparecen textos prohibidos: `lorem`, `TODO`, `TBD`, `[PENDIENTE`, `{{`, `undefined`, `NaN`, `[object Object]`.
8. Una página con `noindex` figura en el sitemap, o una indexable falta en él.
9. Un archivo en `dist/` supera 500 kB (aviso, no error) o el JS total supera 8 kB (error).
10. **Modo estricto** (`STRICT_PUBLISH=1`) además falla si: `site.url`, `contact.email` y `contact.whatsapp` (al menos uno de los dos últimos) o `support.hoursMode` son `null`; si `legalValidated` es `false` y las páginas legales están enlazadas; si aparece el texto «localhost» en cualquier salida.
En modo normal, los datos `null` generan **avisos** listados al final (no errores).

### 14.2 Matriz por página (manual o con `astro preview`)
| Página | Acción | Resultado esperado |
|---|---|---|
| Todas | Abrir a 360, 768, 1024, 1440 px | Sin scroll horizontal; menú móvil < 1024 px; contenido legible |
| Todas | Tabular desde el inicio | Primer foco = «Ir al contenido»; orden lógico; foco visible |
| Todas | Ver código fuente | Un `<h1>`, título y descripción de la sección 6.3, canonical correcto |
| Inicio | Mirar el hero | H1 exacto de 7.1; epígrafe de la ilustración presente |
| Planes | Ver la tabla | Precios idénticos a `pricing.mjs`; el plan Institucional resaltado; sin promoción si `PROMO.enabled=false` |
| Planes | Activar `PROMO.enabled` | Aparece USD 490 con la leyenda, el precio regular tachado y un único plan afectado |
| FAQ | Abrir y cerrar con teclado | `Enter`/`Space` funcionan; las 20 preguntas con su texto de 7.6 |
| Contacto | Ver sin datos reales | Sin botones de correo/WhatsApp; aparece el aviso de canal pendiente (7.7) |
| Legal | Ver con `legalValidated=false` | Borrador visible, `noindex`, ausente del footer y del sitemap |
| 404 | Abrir `/inexistente/` en producción | Se muestra la página 404 con enlaces útiles (ver 12.3 paso 3) |

### 14.3 Calculadora (`tests/calculator.test.mjs`, deben pasar todos)
| Cursos / Materias / Docentes / Módulos | Plan esperado |
|---|---|
| 10 / 15 / 25 / 350 | Inicial |
| 12 / 20 / 30 / 420 | Inicial (límites exactos) |
| 13 / 20 / 30 / 420 | Esencial (excede cursos) |
| 20 / 25 / 55 / 700 | Esencial |
| 30 / 40 / 90 / 1000 | Institucional |
| 40 / 45 / 100 / 1400 | Institucional (límites exactos) |
| 41 / 10 / 10 / 100 | Avanzado |
| 90 / 80 / 220 / 3150 | Superior (límites exactos) |
| 91 / 10 / 10 / 100 | «consultar» |
| 10 / 10 / 10 / 9999 | «consultar» |
| 0 / 0 / 0 / 0, vacío, negativo, decimal, texto | error de validación |
Además: se elige el plan más chico que cumple **todas** las dimensiones; el módulo es una dimensión más (mensaje de 7.4).

### 14.4 `tests/pricing.test.mjs`
5 planes con los valores de 5.1; precios estrictamente crecientes; módulos = 35 × cursos; `getPricing` devuelve regular si `PROMO.enabled=false`; con promoción activa solo cambia el plan `institucional` y solo hasta `PROMO.maxInstitutions`.

### 14.5 Contacto (`tests/message.test.mjs`)
Mensaje con todos los campos; con solo los obligatorios (sin líneas vacías de etiquetas); `buildMailto` codifica tildes, saltos de línea y `&`; `buildWhatsapp` con dígitos; `isValidWhatsapp('549...')` verdadero y `'+54 9'` falso.

### 14.6 SEO (`tests/seo.test.mjs` + validate-site)
Todas las rutas tienen título ≤ 60, descripción 70–160, `path` con barra final, `indexable` boolean; las legales dependen de `legalValidated`; el sitemap contiene solo URLs indexables con dominio absoluto; `robots.txt` contiene `Sitemap:`.

### 14.7 Accesibilidad y calidad
- `npm run check:contrast` en verde.
- Navegación solo con teclado de punta a punta; prueba con lector de pantalla (NVDA) del menú, el FAQ y la calculadora.
- Zoom 200 % y texto ampliado: sin pérdida de contenido.
- Lighthouse móvil: objetivos de 11.1 sobre `astro preview`.
- `npm audit --omit=dev` informado.

### 14.8 Después del despliegue en Render
Abrir cada ruta; confirmar HTTPS; confirmar los encabezados (`curl -I`); confirmar 404 personalizada (si Render muestra la suya, cargar la regla desde el panel y anotarlo); `/sitemap.xml` y `/robots.txt`; vista previa al compartir un enlace (Open Graph); enlace canónico con el dominio final; redirección `www` ↔ raíz; fuentes cargando desde el mismo dominio (pestaña Red).

### 14.9 Criterios de aceptación globales
El sitio está terminado cuando: (a) `npm ci && npm run build && npm test` pasan; (b) no hay datos inventados; (c) cada texto proviene de la sección 7; (d) 14.2–14.8 se cumplen; (e) los pendientes de la sección 16 están listados en el README con su estado.

---

## 15. Plan de ejecución por fases

**Regla de avance:** no empezar una fase sin cumplir la «puerta» de la anterior. Cada fase termina con `npm run build` en verde (desde la fase 1) y un resumen de lo hecho. Hacer commit local por fase solo si el usuario lo pidió.

### Fase 1 — Inicialización
- **Objetivo:** proyecto Astro vacío que compila.
- **Archivos:** `package.json`, `.node-version`, `.gitignore`, `.env.example`, `astro.config.mjs`, `src/pages/index.astro` (página mínima provisional), `scripts/validate-site.mjs` (versión mínima: no falla).
- **Instrucciones:** crear a mano los archivos de 9.3 (sin `npm create astro`); ejecutar `npm install` para generar el *lockfile* y verificar que `astro` queda en 5.18.2.
- **Verificación:** `npm run build` genera `dist/index.html`.
- **Puerta:** build verde.

### Fase 2 — Configuración, contenido y lógica
- **Archivos:** `src/config/*`, `src/content/*`, `src/lib/*`, `tests/*` correspondientes.
- **Instrucciones:** transcribir 5.7 (`pricing.mjs`), 5.8 (`plan-calculator.mjs`), 9.4, 9.7, 9.9 (`message.mjs`), `seo.mjs` (tabla 6.3), `nav.mjs` (6.2), `faq.mjs` (7.6) y el resto de textos de la sección 7 como objetos. Escribir las pruebas de 14.3–14.6.
- **Verificación:** `npm test` en verde.
- **Puerta:** todas las pruebas pasan.

### Fase 3 — Estilos
- **Archivos:** `src/styles/tokens.css`, `base.css`, `layout.css`, `components.css` (parte base), `src/lib/tokens.mjs` (mismos pares de color para el script de contraste).
- **Instrucciones:** transcribir 4.6; luego reset, tipografías, `.container`, `.section*`, botones, tarjetas, callouts, formularios (4.8).
- **Verificación:** página provisional con encabezados, botones y tarjetas se ve según 4.
- **Puerta:** ninguna regla usa blanco puro, colores fuera de tokens o `px` en tipografías.

### Fase 4 — Layout base, iconos y componentes
- **Archivos:** `BaseLayout.astro`, `PageHero.astro`, `JsonLd.astro`, `src/lib/jsonld.mjs`, `scripts/copy-icons.mjs`, `src/assets/icons/*`, componentes genéricos de 8.2 (`Button`, `Card`, `Section`, `Callout`, `Icon`, `Eyebrow`).
- **Instrucciones:** `npm run icons` (copia los 31 SVG de la lista 4.8 desde `lucide-static`); `public/js/init.js`; `BaseLayout` según 10.1.
- **Puerta:** cada página provisional tiene los metadatos de su ruta.

### Fase 5 — Navegación
- **Archivos:** `Header.astro`, `Footer.astro`, `MobileMenu`, `src/scripts/nav.mjs`, `Logo`/isotipo en `src/assets/brand/`.
- **Instrucciones:** 6.2 y 8; isotipo propio (cuadrícula 3×3 con una celda terracota; SVG simple, sin tipografía).
- **Verificación:** menú operable con teclado y con `Escape`; enlace activo con `aria-current="page"`; footer sin legales mientras `legalValidated=false`.
- **Puerta:** 14.2 filas «Todas».

### Fase 6 — Inicio
- **Archivos:** `src/pages/index.astro`, `HeroGrid.astro` y demás componentes de la home.
- **Instrucciones:** secciones y textos de 7.1 y 8.3; FAQ de Inicio = preguntas #1, #4, #9, #11, #16.
- **Puerta:** coincide textualmente con 7.1.

### Fase 7 — Cómo funciona y Funcionalidades
- **Archivos:** `como-funciona.astro`, `funcionalidades.astro`, `Steps`, `FeatureGrid`.
- **Instrucciones:** textos de 7.2 y 7.3.
- **Puerta:** coincide con 7.2 y 7.3.

### Fase 8 — Planes y calculadora
- **Archivos:** `planes.astro`, `PlanCard`, `PlanTable`, `Calculator.astro`, `src/scripts/calculator.mjs`.
- **Instrucciones:** 7.4, 5.x, 9.8. Los precios salen solo de `pricing.mjs`. FAQ de Planes = #4–#9, #15, #20.
- **Verificación:** ejemplos de 14.3 en el navegador; con y sin `PROMO.enabled`.
- **Puerta:** 14.2 filas «Planes».

### Fase 9 — Preguntas frecuentes e Instituciones
- **Archivos:** `preguntas-frecuentes.astro`, `instituciones.astro`, `FaqList`.
- **Instrucciones:** 7.5/7.6 con JSON-LD FAQPage. Usar `<details>/<summary>` nativo.
- **Puerta:** 20 preguntas; sin cifras ni clientes inventados.

### Fase 10 — Contacto, legales y 404
- **Archivos:** `contacto.astro`, `ContactBuilder.astro`, `src/scripts/contact-builder.mjs`, `privacidad.astro`, `terminos.astro`, `404.astro`.
- **Instrucciones:** 7.7–7.9. Las páginas legales muestran el aviso de borrador y `noindex` hasta que `legalValidated=true`.
- **Puerta:** 14.2 filas «Contacto», «Legal», «404».

### Fase 11 — Capturas, recursos generados y archivos SEO
- **Archivos:** `src/assets/capturas/*`, `sitemap.xml.js`, `robots.txt.js`, `scripts/generate-assets.mjs`, `public/favicon.svg`.
- **Instrucciones:** (1) **Solo copiar** (lectura en ERA) las capturas candidatas de la sección 1; **abrirlas y verificar** que no contengan datos personales reales. Si no se puede garantizar, **no usarlas** y dejar solo la ilustración (P-20). (2) `npm run assets`. (3) Escribir los endpoints de 10.3.
- **Puerta:** `dist/sitemap.xml` y `dist/robots.txt` válidos; `og-default.png` de 1200×630.

### Fase 12 — Pasada responsive
- **Instrucciones:** revisar cada página a 360, 480, 768, 1024, 1280 y 1440 px; ajustar solo CSS.
- **Puerta:** 14.2 filas «Todas» en todos los anchos.

### Fase 13 — Optimización
- **Instrucciones:** Lighthouse móvil sobre `astro preview`; preload de la fuente Nunito Sans *latin* solo si lo recomienda; `print.css`; revisar tamaños de imágenes y presupuesto de 11.1.
- **Puerta:** objetivos de 11.1 (o desvíos justificados por escrito).

### Fase 14 — Pruebas y auditoría
- **Instrucciones:** completar `validate-site.mjs` (14.1) y `check-contrast.mjs`; `npm test`; `npm run check:contrast`; `npm audit --omit=dev`; recorrido de 14.2 y 14.7.
- **Puerta:** todo en verde; lista de avisos documentada.

### Fase 15 — Preparación para Render y entrega
- **Archivos:** `render.yaml`, `README.md`, `scripts/build-strict.mjs`.
- **Instrucciones:** 12.2; README con instalación, comandos, cómo editar `site.mjs`, cómo activar la promoción, lista de pendientes de la sección 16 y pasos manuales de 12.3. **No** hacer `git push`, **no** crear servicios en Render.
- **Entrega:** informe final con el estado de cada pendiente y cualquier desvío respecto del plan.

---

## 16. Pendientes que requieren información o autorización humana

| ID | Pendiente | Impacto | Valor provisional en el plan |
|---|---|---|---|
| P-1 | Disponibilidad del dominio, marca registrable y usuarios en redes para «Trama Escolar» (no se verificó) | Nombre, URL, SEO | Marca en `site.brand.name`; `site.url = null` |
| P-2 | Las 72 h de respuesta, ¿corridas o hábiles? | Texto de soporte | Se muestra «72 horas» sin calificar |
| P-3 | Facturación, medios de pago y conversión a pesos | Planes, FAQ | Todo en USD; FAQ indica que se consulta |
| P-4 | Canales de soporte reales | Soporte | Solo «por los canales que se informen al contratar» |
| P-5 | Proceso de contratación (pasos, contrato, alta) | Instituciones, FAQ | Redacción genérica de 7.5 |
| P-6 | Horario de atención | Contacto | No se publica |
| P-7 | Titular legal / razón social / domicilio | Legales, footer | Marcador en borrador legal |
| P-8 | Afirmaciones sobre alojamiento y seguridad de datos | FAQ, legales | No se afirma nada técnico no verificado |
| P-9 | Retención y eliminación de datos | Privacidad | Pendiente en el borrador |
| P-10 | Si la grilla generada puede editarse manualmente | Funcionalidades | No se promete edición manual |
| P-11 | Equivalencia «módulo» = «bloque» del producto | Planes | Se usa «módulo» con nota explicativa (35 por curso) |
| P-12 | El producto no hace cumplir límites por plan | Operación | Los límites son comerciales; confirmar cómo se aplican |
| P-13 | Afirmación de que G-ERA no es sistema de notas, asistencia ni gestión de alumnos | Posicionamiento | Se mantiene, a confirmar |
| P-14 | Publicar o no un Excel de ejemplo | Cómo funciona | No se publica |
| P-15 | Volúmenes de búsqueda de palabras clave son hipótesis | SEO | Validar con Search Console |
| P-16 | Proveedor de formulario externo (si se desea formulario real) | Contacto | Armador de mensajes sin servidor |
| P-17 | Autorizar analítica y herramienta elegida | Sección 13 | Apagada |
| P-18 | Correo comercial y número de WhatsApp reales | Contacto | `null`; sin botones |
| P-19 | URL de acceso a ERA | Header/Footer | `null`; sin botón «Ingresar» |
| P-20 | Aprobar capturas reales (sin datos personales) | Home/Funcionalidades | Solo ilustración |
| P-21 | Validación legal de privacidad y términos | Legales | Borradores `noindex` |
| P-22 | Activar o no la promoción USD 490 (primeras 5 instituciones) | Planes | `PROMO.enabled=false` |
| P-23 | Crear repositorio remoto y servicio en Render; credenciales y dominio | Publicación | Nada se publica en esta etapa |

---

## 17. Autorrevisión del plan

| Pregunta | Respuesta |
|---|---|
| ¿Se auditó el proyecto actual y el producto? | Sí: sección 1 (repositorio vacío; ERA revisado solo en lectura: README, manual, CSS, solver, capturas). |
| ¿La IA ejecutora puede trabajar sin decidir nada importante? | Sí: marca, paleta, precios, rutas, textos, dependencias, código crítico y fases están definidos. Lo que depende de datos externos tiene valor provisional (sección 16). |
| ¿Hay datos inventados? | No. No hay testimonios, clientes, cifras de uso ni capturas falsas; lo no verificado figura como pendiente. |
| ¿Los precios y límites son los oficiales? | Sí, solo en `pricing.mjs`; el resto del texto los toma de ahí. |
| ¿Los textos están completos? | Sí, sección 7 (incluye las 20 preguntas). |
| ¿Es consistente con el producto real? | Sí; las limitaciones (tiempo de generación, posibilidad de no encontrar solución, edición manual no verificada) se comunican con honestidad. |
| ¿Se mantiene el mínimo de dependencias? | Sí: 3 en producción + 2 de desarrollo (9.2). |
| ¿SEO, accesibilidad, rendimiento y seguridad cubiertos? | Secciones 10, 11 y 14. |
| ¿Render verificado en documentación vigente? | Sí (sección 12); el comportamiento de la 404 personalizada **no** está confirmado y se prueba en 14.8. |
| ¿Qué queda sin hacer en esta etapa? | Código, instalación, commits y publicación: nada se ejecutó. |
| Riesgos principales | Nombre sin verificar (P-1); datos de contacto ausentes (P-18); páginas legales sin validar (P-21); límites no aplicados por el producto (P-12). |
