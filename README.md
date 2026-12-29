# Portfolio de Melina Gigena

Portfolio personal en español e inglés, con recorrido principal y cinco casos de estudio: Glowside, Sol Fanara, invitación XV, automatización de libros de IVA y reportes de soporte TI en Power BI. React 19.3.1, Vite 8.3.4, JavaScript, CSS y GSAP 3.15.0 con ScrollTrigger y `@gsap/react` 2.1.2.

## Iniciar en local

Requiere Node 24.x. El entorno utilizado fue Node 24.18.0 y npm 12.0.1. Las versiones de dependencias están fijadas en `package.json` y `package-lock.json`.

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:5173. No requiere variables de entorno ni servicios externos.

## Verificar

Para preparar Chromium la primera vez:

```sh
npx playwright install chromium
```

Para verificar la aplicación:

```sh
npm run build
npm run lint
node --test --test-isolation=none tests/unit/projectGalleryGeometry.test.js
npm run test:e2e
```

Los E2E públicos usan el build de producción: ejecutar `build` antes de `test:e2e`. Playwright inicia `vite preview` en 4173 y un servidor de desarrollo en 4174 para `tests/fixtures`. Los montajes aislados prueban cero, uno y cuatro proyectos bajo StrictMode y no forman parte del build público. Se cubren 1440 × 900, 768 × 1024 y 390 × 844, además de 1366 × 720, 1024 × 768 y 320 × 740; teclado, swipe, filtros, enlaces, certificados, movimiento reducido y cambios de viewport. Los casos exclusivos de desktop se omiten en tablet y mobile. Las capturas quedan en `output/playwright/updated-*.png`.

El build comprueba los hashes de los PDF: solo publica los certificados originales autorizados y rechaza cualquier CV. `assets/cvs` y `.agents` también están bloqueados en el servidor de desarrollo.

## Contenido y estructura

- `src/content/profile.js`: presentación, disponibilidad, habilidades (acordeón por área), recorrido y enlaces de contacto.
- `src/content/projects.js`: proyectos de la galería (Glowside, libros de IVA, reporte de tickets, Sol Fanara, invitación digital y Pretty Odd) y `upcomingProjects` (hoy vacío), que solo aparecen bajo su filtro.
- `src/content/glowsideCaseStudy.js`, `solCaseStudy.js`, `invitationCaseStudy.js`, `ivaCaseStudy.js`, `prettyOddCaseStudy.js` y `ticketsCaseStudy.js`: textos y capturas de cada caso de estudio.
- `src/pages`: páginas de detalle y `NotFound.jsx`.
- `src/i18n`: contexto de idioma (`language.js`) y proveedor (`LanguageProvider.jsx`).
- `src/content/certificates.js`: certificados locales, títulos, emisores, fechas y vistas previas.
- `src/components`: contenido semántico e interfaz.
- `src/animations`: integración con `useGSAP`, entrada coordinada y galería con ScrollTrigger.
- `src/styles/tokens.css`: paleta rosa, blanco y negro; fuentes y variables visuales.
- `src/styles/portfolio.css`: composición y adaptaciones responsive.
- `src/assets`: imágenes WebP optimizadas y miniaturas de los PDF.
- `public/fonts`: Syne, Instrument Sans, Pinyon Script y Manrope, servidas localmente con sus licencias OFL.
- `tests/e2e`: pruebas de interacción con Playwright Test.
- `tests/unit`: geometría verificada con el runner de Node, sin paquetes adicionales.

Para agregar un proyecto, incorporar un objeto a `projects.js` e indicar sus categorías con `categories: ['software']`, `categories: ['data']` o ambas cuando corresponda. El campo `category` conserva la descripción visible. El recorrido se calcula con las posiciones reales de las tarjetas. Solo los objetos con URL generan un enlace; los proyectos futuros muestran su estado. El filtro inicial es Todos.

## Idiomas

Todo el texto visible usa la forma `{ es, en }` y se lee con `t()` desde `useLanguage()`. Los valores sin traducción (nombres propios, tecnologías) pueden ser cadenas simples. El idioma elegido se guarda en `localStorage` con la clave `portfolio-language` y actualiza `<html lang>`; sin preferencia guardada, el sitio arranca en español. Para agregar un texto nuevo basta con escribir ambas versiones en el contenido o en el componente.

## Navegación

Los enlaces internos (`href="#seccion"`) recorren la página con un scroll animado en lugar de saltar: `src/smoothScroll.js` intercepta los clics, ajusta la duración a la distancia y recalcula el destino en cada cuadro para no fallar con la galería fija ni con imágenes diferidas. La rueda, el tacto o el teclado cancelan el recorrido. Los enlaces para saltar contenido (`.skip-link`, `.gallery-skip`) y el movimiento reducido van directo.

Las rutas `/proyectos/glowside`, `/proyectos/sol-fanara`, `/proyectos/invitacion-xv`, `/proyectos/libros-iva`, `/proyectos/pretty-odd` y `/proyectos/tickets-ti` se resuelven en `src/App.jsx`; cualquier otra ruta muestra la página 404 propia. El build copia `dist/index.html` a `dist/404.html` para que Vercel la sirva en direcciones inexistentes. Entre la tarjeta y el detalle hay una transición de página (View Transitions) que conecta la portada; en `/portfolio` es un fundido, porque la lista no tiene portadas.

## Dos versiones del sitio

- `/` es la página principal, que funciona como CV: perfil, recorrido, todos los proyectos, certificados y contacto.
- `/portfolio` es la versión para clientes: solo los proyectos de software y el contacto. No muestra estudios, experiencia, certificados ni el proyecto de Power BI, y ninguna de las dos enlaza a la otra.

No confundir `/portfolio` con la sección Proyectos de la página principal (`ProjectGallery.jsx`), que es independiente. La versión para clientes está en `src/pages/ClientsHome.jsx`, `src/components/clients`, `src/content/clients.js` (textos) y `src/styles/clients.css`. El fondo del inicio (`DevBackdrop.jsx`) está dibujado con HTML y CSS, y el personaje gira solo una vez al aparecer y la leyenda («Pasá el cursor» o «Deslizá el dedo») se va cuando alguien lo mueve. Para eso el sprite se descarga siempre, después de cargar la página. Toma de `projects.js` los proyectos con la categoría `software` y les cambia el título y la descripción.

Los proyectos de `/portfolio` se muestran en 3D (`src/proyectos3d`, con three.js 0.170.0): cada uno abre con su objeto y el título a pantalla completa y, al bajar, se acomoda en un recuadro con la información. El botón del recuadro acciona el objeto.

- `SeccionProyectos3D.jsx` es la sección y `escenario.js`, el recorrido con el scroll. `maquinas.js` tiene un objeto por proyecto, con el `id` de `projects.js` como clave (el de Pretty Odd está en `vitrina.js`), `piezas.js` lo que comparten y `kit.js` los materiales y el renderizador, que es uno solo.
- "Proyectos", en el encabezado de `/portfolio`, despliega la lista (`ProjectsMenu.jsx`) y cada enlace (`#proyecto-<id>`) lleva al recuadro ya armado, sin pasar por las animaciones de los demás. Se abre al pasar el mouse; en pantallas táctiles, al tocarlo.
- Los objetos se dibujan con más puntos que la pantalla. Si el equipo no llega, `kit.js` primero hace menos cuadros por segundo y recién después baja los puntos.
- `SistemaEnCapas.jsx` y `capas.js` abren cada proyecto en interfaz, lógica y datos. `ProjectLayers.jsx` lo suma a las páginas de proyectos, solo dentro de `/portfolio`.
- `texturas/` son recortes de las capturas de `src/assets/projects`, con el `id` del proyecto como prefijo: se descargan solo los del proyecto que está por verse. three.js también se descarga recién cerca de la sección.
- Los textos de los botones y las capas están en `datos3d.js`; los que se dibujan dentro del 3D se traducen en `textos3d.js`. Las pantallas que son capturas quedan en español.
- Al agregar un proyecto de software hay que sumar su objeto en `maquinas.js`, sus relieves, objetos y viajeros en `capas.js` y sus textos en `datos3d.js`.
- Con movimiento reducido o en pantallas de menos de 600 px de alto (por ejemplo, un celular acostado) los recuadros aparecen ya armados. Ningún contenedor de la sección puede tener `overflow: hidden`, porque rompe el `position: sticky`.

Las ventanas del inicio se separan y el bloque de contacto se abre con el scroll, salvo con movimiento reducido.

Las páginas de proyectos son las mismas en `/proyectos/...` y en `/portfolio/proyectos/...`; `src/site.js` detecta la versión y hace que el encabezado y los enlaces vuelvan siempre a la misma. Al agregar un proyecto de software hay que sumar también sus dos rutas de `/portfolio` en `vercel.json`.

## Vista previa al compartir

`/portfolio` tiene su propia vista previa: `public/og-portfolio.jpg` y los textos de `src/content/clientsMeta.js`. El build copia `dist/index.html` a `dist/portfolio.html` con esos datos, porque las redes leen el HTML sin ejecutar la aplicación.

`public/og-image.jpg` (1200 × 630) es la imagen que muestran LinkedIn, WhatsApp y otras redes al pegar el enlace; las etiquetas Open Graph y Twitter están en `index.html`. Se generó a partir de la foto y las fuentes del sitio. Si cambian la foto o la disponibilidad, conviene regenerarla.

## Capturas de los casos de estudio

- Personaje del inicio (`src/assets/character`, `src/components/HeroCharacter.jsx`): generado a partir de un video con IA. `idle.webp` es la pose de frente y `turn-sprite.webp`, una grilla de 11 columnas con 74 cuadros de 480×582 px que van de un perfil al otro (`src/animations/characterFrames.js`). Sigue al mouse, nunca se detiene en un cuadro con los ojos cerrados y vuelve al frente cuando el mouse sale. El sprite se descarga recién con la primera interacción; con tacto solo responde al tocarlo y con movimiento reducido queda fijo.
- Foto real (`src/assets/melina.webp`): está en Contacto.
- Portadas de las tarjetas (`src/assets/covers`, formato 6:5): composiciones hechas con capturas de cada proyecto, salvo la de libros de IVA, que es una ilustración con comprobantes ficticios. La tarjeta recorta los bordes, así que lo importante va en la franja central. La de Glowside muestra la agenda en una notebook y la reserva en un celular: la reserva es una captura real de la demo y la agenda, una recreación del panel con turnos de ejemplo. Para que los equipos se vean enteros tiene dos versiones, `glowside.jpg` (ancha) y `glowside-tall.jpg` (alta, campo `coverTall`, para pantallas de escritorio de 700 a 850 px de alto).
- Glowside (`src/assets/projects/glowside`): capturas reales de la demo pública `https://glowside-demo.vercel.app`, del sitio, la reserva en cuatro pasos y el panel `/admin`, en escritorio y celular. Pacientes, turnos y pedidos son ficticios; las credenciales de prueba se publican a propósito.
- Sol Fanara (`src/assets/projects/sol`): capturas reales de `https://solfanara.com` (inicio, trabajos, catálogos, ediciones, versión móvil y acceso al panel). Las piezas de diseño son de Sol; no se muestran datos del panel.
- Pretty Odd (`src/assets/projects/prettyodd`): capturas reales de `https://prettyoddaccesorios.com` tomadas el 29 de diciembre de 2026 con `deviceScaleFactor: 2`. El carrito es de ejemplo: no se envió ningún pedido. Las del panel (`admin-*.webp`) las tomó Melina, sin datos de clientes y recortadas para no mostrar la barra del navegador; la pantalla de ingreso no se publica. La portada usa la textura y el logo de la tienda y, como la de Glowside, tiene una versión ancha y otra alta.
- Libros de IVA (`src/assets/projects/iva`): capturas reales de la demo pública `https://estudio-contable-ten.vercel.app/demo` con `deviceScaleFactor: 2`, con empresas y comprobantes ficticios y el ARCA simulado de la demo. No se mencionan el estudio ni sus clientes; el código del proyecto es privado y no se muestra. No se ejecutó «Procesar» ni se descargó ningún archivo.
- Reportes de soporte TI (`src/assets/projects/tickets`): `screen-history.webp` y `screen-ranking.webp` son capturas de la versión web (todos los datos en tema claro y octubre de 2020). `ReportScreens.jsx` las usa en la tarjeta y en el detalle: no es una imagen fija, sino que acomoda las dos pantallas según la forma del recuadro.
- Invitación XV (`src/assets/projects/invitation`): ver la sección de procedencia más abajo.

## Reportes de soporte TI

`src/components/tickets` reproduce en React y SVG el reporte `Tracktchun Reporte.pbix`, hecho en Power BI Desktop con datos de un curso. Conserva el lienzo de 1920 × 1080, las páginas Light y Dark con sus botones, los filtros, la selección cruzada entre gráficos y las animaciones; en pantallas angostas el contenido pasa a columnas. Abre con la vista guardada en el archivo (abril, Alberto Casillas). «Total Tickets por Día» sigue el estilo de una segunda versión del reporte: un punto por día y, si se filtra un mes de varios años, un tramo por año.

`scripts/build-tickets-data.py` genera `tickets.bin` y `agents.json` desde los Excel originales, que no están en el repositorio. No exporta identificadores de tickets ni datos de empleados. Las medidas están en `ticketData.js`; «Tickets por Agente» es el total dividido por los agentes con tickets en la selección.

`AgentRanking.jsx` reproduce la página «Ranking Agentes» de `Tractchun Reporte.pbix` (lienzo de 1280 × 720) y su tooltip «Detalle Ranking». Abre en octubre de 2020. Las tarjetas muestran los puestos 1 a 3 o, con «Últimos Lugares», 50 a 48; la tabla muestra el resto. Como en el original, año y mes admiten un solo valor, el filtro de agente afecta solo a la tabla y elegir una fila no filtra nada. «Ranking Agentes» y «Regresar» (o el logo) conectan los dos reportes; al regresar se vuelve al tema y a los filtros que había. `rankAgents.js` sigue las medidas con RANKX: el puesto final ordena la suma de los puestos por tickets, satisfacción y días abierto. Se comparó con el modelo de Power BI en los 60 meses. Si hay empate, la tarjeta permite alternar entre los agentes y los puestos salteados quedan vacíos.

Las fotos de `src/assets/projects/tickets/agents` son las del curso, reducidas a 320 px. El nombre de archivo es el del agente en minúsculas, sin acentos y con guiones.

## Galería

En desktop de al menos 1024 px de ancho y 700 px de alto, sin movimiento reducido y con dos o más proyectos, la sección queda fija y el scroll vertical mueve la pista hacia la derecha. Sol Fanara comienza centrado; la invitación está físicamente a su izquierda y termina centrada. El orden del DOM se conserva. La pista y las tarjetas se transforman por separado. La escala depende de la distancia al centro, sin abrir enlaces automáticamente. El recorrido incluye 72 px iniciales de lectura y 180 px finales con el último proyecto centrado. Hasta 800 px de alto se utiliza una tarjeta con portada lateral para mantener todo su contenido visible.

En celulares y tablets en vertical (menos de 1024 px de ancho) pasa lo mismo: la galería queda fija con `position: sticky` (`data-mode="sticky"`), el scroll vertical recorre los proyectos y recién después del último sigue la página. Cada proyecto tiene una pausa al quedar centrado y, si el gesto termina a mitad de un cambio, se completa solo. También se puede deslizar de costado. En celular el título se va con el scroll y los filtros quedan a la vista debajo del encabezado; la portada se adapta al alto disponible para que la tarjeta entre completa. Si aun así no entra (pantallas muy chicas), o con el teléfono en horizontal y en ventanas de menos de 700 px de alto, se usa el carrusel horizontal nativo con scroll snap. Al girar la pantalla o cambiar de modo se conserva la sección y el proyecto que se estaba viendo. Las flechas del teclado, Inicio y Fin permiten recorrer la galería. Con `prefers-reduced-motion`, los proyectos se muestran sin pinning ni perspectiva. Con cero o un proyecto no se genera recorrido ni pinning; los filtros permanecen disponibles. Los contextos, observadores y listeners se limpian al filtrar, cambiar de modo o desmontar componentes.

## Presentación y movimiento

El encabezado mantiene el rosa empolvado `#E9A4BF` y el logo utiliza Manrope SemiBold. La presentación equilibra desarrollo de software y análisis de datos, conservando los antecedentes y conocimientos existentes.

Las tres especialidades del Home alternan con 3,2 segundos de lectura y transiciones de 0,5 segundos, dentro de un espacio estable. El botón permite pausar y reanudar; el lector de pantalla dispone de una descripción estática de las tres áreas. La foto conserva su entrada original con una duración de 2,3 segundos.

Perfil, habilidades, experiencia, proyectos, certificados y contacto tienen entradas coordinadas mediante GSAP. La estrella original emite un destello aproximadamente cada siete segundos. La rotación y los destellos se pausan fuera de pantalla y con la pestaña oculta. Todas las animaciones respetan `prefers-reduced-motion`.

## Procedencia de assets

- Foto: derivada de `assets/foto_cv/foto_cv.JPEG`, orientada, recortada (786 × 1067, sin la franja del borde derecho) y comprimida a WebP.
- Portada de Sol Fanara: captura real del título Portfolio del home, tomada con Playwright el 19 de octubre de 2026. El sitio y sus servicios no se modificaron.
- Invitación XV Mía Jazmín: capturas reales de la demo pública `https://invitacion-15s-mia-jazmin.vercel.app/demo`, obtenidas con Playwright el 27 de octubre de 2026. El detalle utiliza nuevas capturas PNG con `deviceScaleFactor: 2`: apertura desktop (2880×1800), apertura mobile (780×1688), calendario (752×1644), reproductor (2850×1182) y formulario vacío (1240×1738). Sus archivos terminan en `@2x.png`; se recomprimieron sin pérdida, conservando los mismos píxeles. Solo se abrieron el sobre y el formulario; se bloquearon solicitudes distintas de GET y conexiones con Google Apps Script. La portada de la galería conserva el JPEG anterior. El proyecto externo no se modificó.
- Certificados: los cuatro PDF de `assets/certificados`, importados individualmente. Las miniaturas WebP provienen de sus primeras páginas, renderizadas con herramientas ya disponibles en el entorno; no requieren un visor PDF en la aplicación.
- Fuentes: Google Fonts. Manrope se obtiene de `fonts.gstatic.com` y su licencia de `google/fonts`, directorio `ofl/manrope`. Sus licencias están junto a los WOFF2. No se solicitan fuentes externas durante la navegación.

El archivo de Cambridge es una constancia de resultados (Statement of Results), por lo que se identifica así. AWS Essentials se presenta como curso finalizado. Power BI sigue identificado como estudio en curso. Codex está finalizado en octubre de 2026.

Los CV y las skills se conservan como fuentes de solo lectura. Los CV no se copian a `public`, no se ofrecen para descarga y no se incluyen en `dist`.

## Alcance actual y siguiente iteración

### Caso de estudio de XV Mía Jazmín

La ruta `/proyectos/invitacion-xv` (también con barra final) carga la página de detalle mediante un import diferido. El recorrido principal sigue en `/`. Para esta única ruta se usa `window.location.pathname`, sin incorporar una dependencia de routing. `vercel.json` reescribe exclusivamente ambas variantes hacia `index.html`. El acceso directo y la recarga se verificaron tanto en Vite como en el dominio público de producción de Vercel.

La tarjeta distingue “Demo disponible” de un proyecto publicado y abre tanto la demo como el detalle en otras pestañas. El encabezado reutiliza el componente existente con enlaces de regreso al portfolio. Las explicaciones cubren el diseño, el formulario, la administración en Sheets y la generación de Slides; el diagrama interactivo muestra el flujo de herramientas con GSAP, selección por teclado y soporte para movimiento reducido. La animación se ejecuta una vez y puede repetirse; no tiene pinning. Las imágenes se amplían en un diálogo nativo con Escape y restitución del foco.

Archivos específicos: `src/pages/InvitationCaseStudy.jsx`, `src/content/invitationCaseStudy.js`, `src/components/IntegrationFlow.jsx`, `src/components/CaseStudyFigure.jsx`, `src/components/CaseStudySequence.jsx`, `src/animations/useCaseStudyAnimation.js` y `src/styles/project-detail.css`. El contenido de la tarjeta y la página comparte título, tecnologías y URL.

Las capturas de Google Workspace fueron autorizadas con sus datos ficticios intactos. Los originales están en `assets/projects/invitation/`, junto con `LEEME.txt`; las copias utilizadas por la web están en `src/assets/projects/invitation/`. Los PNG se conservaron byte por byte, sin anonimizar, sustituir nombres o mensajes, ni alterar cifras. `menu1.png` (1163×102) reemplaza en la página a la captura completa `04_generar_presentacion.png`, que se conserva en el repositorio. `menu2.png` (982×167) documenta las bajas, recuperación y organización por grupo. Las otras cuatro capturas de Sheets y Slides siguen intactas. No hay fuentes de Google de mayor resolución disponibles: la mejora consiste en evitar ampliaciones CSS y rotaciones que suavicen el texto, mantener la proporción y ofrecer lectura a tamaño de origen. No se ha recreado ni inventado información para añadir nitidez.

`CaseStudySequence` presenta tres pasos de automatización y dos acciones de gestión mediante pestañas accesibles, con flechas de teclado, Inicio/Fin y entrada táctil. Las transiciones GSAP animan el texto y el marcador seleccionado; las imágenes permanecen quietas. Las interacciones son demostrativas y no hacen solicitudes a Google. Los conectores del diagrama usan línea y punta dentro del mismo SVG, que gira al pasar a orientación vertical, conservando la animación y su repetición. Todo respeta movimiento reducido y limpia sus contextos GSAP.

La secuencia de automatización se identifica como **Seleccionar → Generar → Presentar**. Cada pestaña muestra una explicación breve y su captura real; el segundo paso utiliza el menú de generación y el tercero, el resultado en Google Slides.

`CaseStudyFigure` limita cada captura a su ancho lógico original, conserva su relación de aspecto y ofrece “Ajustar a pantalla” y “Ver detalles”. Los PNG de la demo utilizan sus píxeles adicionales a escala 2×; las interfaces de Google se leen a tamaño original. En mobile, el modo de detalle de los menús empieza por la opción relevante y permite desplazarse; Escape cierra el diálogo y devuelve el foco. La página identifica discretamente los datos ficticios.

Verificación de las mejoras: `npm run build` y `npm run lint` correctos. La ejecución final `npm run test:e2e -- tests/e2e/project-detail.spec.js --workers=1 --timeout=90000` aprobó 30 casos en 2,5 minutos, en desktop, tablet y mobile. Incluye alineación y centrado de conectores con tolerancia de 1 px en anchos 1440, 1000, 999, 768, 390 y 320; repetición del recorrido; movimiento reducido; pestañas por teclado, mouse y tacto; seis capturas de Google servidas byte por byte; proporciones y resolución 2× de la demo; zoom, desplazamiento, Escape y restitución del foco; navegación y conservación de la posición de la galería. Las siete copias originales de Google en `src` conservan su SHA-256, incluida la imagen anterior de generación que ya no se muestra. Las revisiones visuales quedan en `output/playwright/improved-*.png`, `sequence-*.png`, `workspace-*.png` y `case-study-*.png`. No se realizó ningún despliegue ni se modificaron documentos externos.

`tests/e2e/project-detail.spec.js` comprueba acceso directo y recarga, enlaces, conservación de la posición de la galería al abrir pestañas, flujo interactivo, movimiento reducido, ampliación con teclado y tamaños desktop/tablet/mobile, incluyendo 320 px. Las capturas de revisión se guardan en `output/playwright/case-study-*.png`. El contenido de Sheets y Slides se basa en la descripción y las imágenes aportadas; no se accedió a los documentos originales ni se probaron sus automatizaciones.

Verificación del 27 de octubre de 2026: `npm run build`, `npm run lint` y las seis pruebas unitarias de geometría finalizaron correctamente. La ejecución completa de Playwright con cuatro workers tuvo 71 casos aprobados, 12 omitidos por tamaño de pantalla y un timeout en la descarga de un certificado en mobile. Después se agregó la comprobación de finalización/repetición de la animación y cambio de movimiento reducido. La repetición de certificados y detalle con dos workers aprobó los 21 casos en desktop, tablet y mobile, incluida la descarga que había fallado; no se cambió el código de certificados. La verificación visual cubrió las capturas completas de la página y el flujo en ambas orientaciones. No se realizó un despliegue.

Los certificados se visualizan y descargan desde archivos locales incluidos en el build. Agregar o cambiar certificados requiere actualizar sus datos y volver a generar el build. Supabase, autenticación, subida desde la web y panel privado quedan para una iteración posterior.

La configuración utiliza Vercel con Node 24.x y salida `dist`. El contacto ofrece botones de Email (abre la redacción de Gmail en una pestaña nueva), WhatsApp con un mensaje precargado, LinkedIn y GitHub, además de copiar el email; no hay formulario ni backend.

### Publicación en el portfolio existente

El repositorio es `meligigena/portfolio_melina_gigena`, con rama principal `main` e integración de GitHub con el proyecto existente `meli-gigena/portfolio-melina-gigena` en Vercel. El dominio público es `https://portfolio-melina-gigena.vercel.app`. La publicación se realiza por commit y push a `main`; no requiere crear otro proyecto ni desplegar los sitios externos enlazados.

Antes de publicar se ejecutan build, lint, las pruebas unitarias de geometría y la suite completa de Playwright. Tras la publicación, `npm run test:e2e -- --config=playwright.production.config.js` verifica el dominio público en desktop y mobile: ruta directa y recarga del caso de estudio, navegación, galería, certificados, imágenes originales, secuencia de tres pasos, gestión de invitados, visor y movimiento reducido. Esta configuración no inicia servidores locales. Las pruebas de enlaces externos usan respuestas simuladas y no envían formularios ni modifican las herramientas de Google.

Validación previa a esta publicación (27 de octubre de 2026): build y lint correctos, 6 pruebas unitarias aprobadas y suite completa de Playwright con 87 casos aprobados y 12 omitidos por tamaño de pantalla, sin fallos (6,5 minutos). Se ejecutó con `npm run test:e2e -- --workers=1 --timeout=90000` sobre el build definitivo.

Vercel incluye `Content-Disposition` con el nombre del archivo PDF en sus respuestas. La prueba de certificados comprueba tanto el atributo HTML `download` como el nombre efectivo indicado por ese encabezado, además del contenido PDF y la finalización de la descarga. No se cambió la sección ni sus documentos.

Verificación pública del 27 de octubre de 2026: 38 pruebas aprobadas y 4 omitidas por ser exclusivas de desktop, sin fallos, con `npm run test:e2e -- --config=playwright.production.config.js --workers=2` (2,7 minutos). La prueba de descargas corregida también aprobó sus tres tamaños locales. Las rutas `/`, `/proyectos/invitacion-xv` y `/proyectos/invitacion-xv/` respondieron HTTP 200 sin autenticación; los 15 archivos JS, CSS y PNG del despliegue coincidieron por SHA-256 con el build validado. El reporte de comparación se conserva en `output/playwright/production-release.json`. Las capturas públicas de revisión están en `output/playwright/production-*.png`. La publicación se realizó únicamente en el portfolio de Melina Gigena, mediante la integración existente de GitHub con Vercel.
