// =============================================================================
// HTML — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_HTML = {
  courseId: 'html',
  modules: [
    // ---------------------------------------------------------------------
    {
      id: 'html-intro',
      title: 'Introducción a HTML',
      desc: 'Qué es HTML, cómo funciona la web y tu primer archivo .html.',
      lessons: [
        {
          id: 'html-intro-1', title: '¿Qué es HTML?', type: 'theory', duration: 8, xp: 10,
          content: `
            <p>HTML (<strong>HyperText Markup Language</strong>) es el lenguaje de marcado estándar para crear páginas web. No es un lenguaje de programación: es un lenguaje de <em>estructura</em>. Describe qué hay en una página: títulos, párrafos, imágenes, enlaces, formularios, vídeos…</p>
            <h2>¿Cómo funciona la web?</h2>
            <p>Cuando escribes una URL en el navegador, este pide un archivo al servidor. El servidor responde con HTML, el navegador lo lee, lo combina con CSS (estilos) y JavaScript (interactividad), y dibuja la página.</p>
            <div class="callout callout-info"><div class="callout-icon">i</div><div class="callout-body"><strong>Analogía</strong>HTML es el esqueleto, CSS es la ropa, JavaScript es el sistema nervioso.</div></div>
            <h2>Anatomía de una etiqueta</h2>
            <p>Una etiqueta HTML tiene una <strong>apertura</strong>, un <strong>contenido</strong> y un <strong>cierre</strong>. Algunas etiquetas son auto-cerradas como <code>&lt;img&gt;</code>.</p>
          `,
          code: { lang: 'markup', label: 'tu-primera-pagina.html', source: `<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="UTF-8">\n    <title>Mi primera web</title>\n  </head>\n  <body>\n    <h1>Hola, mundo</h1>\n    <p>Esta es mi primera página HTML.</p>\n  </body>\n</html>` },
          quiz: { q: '¿HTML es un lenguaje de programación?', options: ['Sí, es un lenguaje completo', 'No, es un lenguaje de marcado', 'Es un framework de JavaScript'], correct: 1, exp: 'HTML define la estructura; no tiene lógica como condicionales o bucles.' }
        },
        {
          id: 'html-intro-2', title: 'Estructura mínima de un documento', type: 'theory', duration: 10, xp: 15,
          content: `
            <p>Todo documento HTML5 sigue una estructura mínima inviolable. Memorizarla es el primer paso.</p>
            <h2>Las partes esenciales</h2>
            <ul>
              <li><strong>&lt;!DOCTYPE html&gt;</strong>: declara que usamos HTML5.</li>
              <li><strong>&lt;html lang="es"&gt;</strong>: raíz del documento, con el idioma.</li>
              <li><strong>&lt;head&gt;</strong>: metadatos invisibles para el usuario (título, codificación, SEO, links a CSS).</li>
              <li><strong>&lt;body&gt;</strong>: contenido visible (texto, imágenes, vídeos…).</li>
            </ul>
            <h2>Meta tags imprescindibles</h2>
            <p>El <code>&lt;head&gt;</code> debe incluir charset y viewport para móviles. Sin viewport tu web no será responsive.</p>
          `,
          code: { lang: 'markup', label: 'estructura-base.html', source: `<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Página de ejemplo profesional">\n  <title>Mi sitio web</title>\n</head>\n<body>\n  <!-- contenido visible -->\n</body>\n</html>` },
          exercise: { title: 'Crea tu base', desc: 'Crea un archivo `index.html` con la estructura mínima y un título que diga "Hola CodeAcademy".' }
        },
        {
          id: 'html-intro-3', title: 'Comentarios y atributos', type: 'theory', duration: 6, xp: 10,
          content: `
            <h2>Comentarios</h2>
            <p>Los comentarios no se renderizan. Sirven para documentar tu código y para desactivar secciones temporalmente.</p>
            <h2>Atributos</h2>
            <p>Los atributos modifican el comportamiento de una etiqueta. Se escriben en la apertura, con valor entre comillas dobles.</p>
          `,
          code: { lang: 'markup', label: 'comentarios.html', source: `<!-- Esto es un comentario -->\n<a href="https://anthropic.com" target="_blank" rel="noopener">\n  Visita Anthropic\n</a>\n\n<img src="logo.svg" alt="Logo de la empresa" width="120">\n\n<button disabled type="button" class="primary">\n  Enviar\n</button>` },
          quiz: { q: '¿Cuál es el orden correcto de un atributo?', options: ['nombre="valor"', 'valor="nombre"', 'nombre=valor sin comillas'], correct: 0, exp: 'Siempre nombre="valor" con comillas dobles para evitar errores.' }
        },
      ]
    },
    // ---------------------------------------------------------------------
    {
      id: 'html-fund',
      title: 'Fundamentos: Texto, enlaces, listas',
      desc: 'Domina las etiquetas básicas que se usan en el 80% de cualquier página.',
      lessons: [
        {
          id: 'html-fund-1', title: 'Encabezados y párrafos', type: 'theory', duration: 7, xp: 10,
          content: `
            <p>HTML tiene 6 niveles de encabezados, de <code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code>. <strong>Usa solo un h1 por página</strong> (es vital para SEO) y respeta la jerarquía.</p>
            <h2>Buenas prácticas</h2>
            <ul>
              <li>El <code>&lt;h1&gt;</code> describe el tema principal.</li>
              <li>Los <code>&lt;h2&gt;</code> separan secciones.</li>
              <li>Los <code>&lt;h3&gt;</code> son sub-secciones dentro de un h2.</li>
              <li>Nunca uses encabezados solo para hacer texto grande, eso es trabajo del CSS.</li>
            </ul>
          `,
          code: { lang: 'markup', label: 'jerarquia.html', source: `<h1>Tutorial de fotografía</h1>\n<p>Aprenderás los conceptos clave de la fotografía digital.</p>\n\n<h2>Composición</h2>\n<p>La regla de los tercios divide la imagen en 9 partes iguales.</p>\n\n<h3>Punto focal</h3>\n<p>Coloca el elemento principal en una intersección.</p>\n\n<h2>Iluminación</h2>\n<p>La hora dorada produce luces cálidas.</p>` }
        },
        {
          id: 'html-fund-2', title: 'Enlaces e imágenes', type: 'theory', duration: 9, xp: 15,
          content: `
            <h2>Enlaces (&lt;a&gt;)</h2>
            <p>El atributo <code>href</code> indica el destino. Usa rutas relativas para enlazar archivos del proyecto y absolutas para sitios externos.</p>
            <div class="callout callout-warn"><div class="callout-icon">!</div><div class="callout-body"><strong>Seguridad</strong>Cuando uses <code>target="_blank"</code> añade <code>rel="noopener noreferrer"</code> para evitar ataques de tabnabbing.</div></div>
            <h2>Imágenes (&lt;img&gt;)</h2>
            <p>El atributo <code>alt</code> es obligatorio: describe la imagen para lectores de pantalla y se muestra si la imagen falla. Usa <code>width</code> y <code>height</code> para evitar saltos de layout (CLS).</p>
          `,
          code: { lang: 'markup', label: 'media.html', source: `<!-- Enlaces -->\n<a href="/sobre-mi">Sobre mí</a>\n<a href="https://example.com" target="_blank" rel="noopener noreferrer">\n  Ir a Example\n</a>\n<a href="mailto:hola@ejemplo.com">Escríbeme</a>\n<a href="tel:+34900000000">Llámame</a>\n\n<!-- Imágenes con optimización -->\n<img\n  src="cabecera.webp"\n  alt="Vista aérea de una montaña al atardecer"\n  width="1200"\n  height="600"\n  loading="lazy"\n  decoding="async"\n>` },
          quiz: { q: '¿Por qué es importante el atributo alt?', options: ['Por SEO y accesibilidad', 'Solo decora', 'Hace la imagen más nítida'], correct: 0 }
        },
        {
          id: 'html-fund-3', title: 'Listas: ordenadas, desordenadas y de definición', type: 'theory', duration: 6, xp: 10,
          content: `
            <p>Hay tres tipos de listas. Cada una tiene un propósito semántico claro.</p>
            <ul>
              <li><code>&lt;ul&gt;</code>: lista sin orden importante (ingredientes, características).</li>
              <li><code>&lt;ol&gt;</code>: lista con orden (pasos de una receta).</li>
              <li><code>&lt;dl&gt;</code>: lista de definiciones (glosario).</li>
            </ul>
          `,
          code: { lang: 'markup', label: 'listas.html', source: `<h2>Ingredientes</h2>\n<ul>\n  <li>Harina</li>\n  <li>Azúcar</li>\n  <li>Huevos</li>\n</ul>\n\n<h2>Preparación</h2>\n<ol>\n  <li>Precalienta el horno a 180°C.</li>\n  <li>Mezcla los ingredientes secos.</li>\n  <li>Añade los huevos batidos.</li>\n</ol>\n\n<h2>Glosario</h2>\n<dl>\n  <dt>HTML</dt>\n  <dd>Lenguaje de marcado para estructurar la web.</dd>\n  <dt>CSS</dt>\n  <dd>Lenguaje de estilos para presentar HTML.</dd>\n</dl>` }
        },
      ]
    },
    // ---------------------------------------------------------------------
    {
      id: 'html-semantic',
      title: 'HTML semántico y SEO',
      desc: 'Etiquetas semánticas, microdatos y estructura optimizada para buscadores.',
      lessons: [
        {
          id: 'html-sem-1', title: 'Etiquetas semánticas', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>HTML5 introdujo etiquetas que <strong>describen el significado</strong> del contenido, no su apariencia. Esto ayuda a buscadores, lectores de pantalla y a tu propio mantenimiento.</p>
            <h2>Las etiquetas clave</h2>
            <ul>
              <li><code>&lt;header&gt;</code>: cabecera de la página o de una sección.</li>
              <li><code>&lt;nav&gt;</code>: bloque de navegación principal.</li>
              <li><code>&lt;main&gt;</code>: contenido principal (uno por página).</li>
              <li><code>&lt;article&gt;</code>: contenido independiente (post, ficha de producto).</li>
              <li><code>&lt;section&gt;</code>: agrupación temática.</li>
              <li><code>&lt;aside&gt;</code>: contenido relacionado lateral.</li>
              <li><code>&lt;footer&gt;</code>: pie de página o de sección.</li>
            </ul>
          `,
          code: { lang: 'markup', label: 'layout-semantico.html', source: `<body>\n  <header>\n    <h1>Mi Blog</h1>\n    <nav>\n      <ul>\n        <li><a href="/">Inicio</a></li>\n        <li><a href="/posts">Posts</a></li>\n      </ul>\n    </nav>\n  </header>\n\n  <main>\n    <article>\n      <header>\n        <h2>Cómo escribir HTML semántico</h2>\n        <time datetime="2026-03-12">12 marzo 2026</time>\n      </header>\n      <section>\n        <h3>¿Por qué importa?</h3>\n        <p>Mejor SEO, mejor accesibilidad…</p>\n      </section>\n    </article>\n\n    <aside>\n      <h3>Posts relacionados</h3>\n      <ul><li>Accesibilidad</li></ul>\n    </aside>\n  </main>\n\n  <footer>\n    <p>© 2026 Mi Blog</p>\n  </footer>\n</body>` },
          quiz: { q: '¿Cuántos &lt;main&gt; debe tener una página?', options: ['Tantos como secciones', 'Ninguno, es opcional', 'Exactamente uno'], correct: 2 }
        },
        {
          id: 'html-sem-2', title: 'SEO con HTML', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>El SEO técnico empieza por un HTML correcto. Estas son las prácticas no negociables:</p>
            <h2>Meta tags esenciales</h2>
            <ul>
              <li><strong>title</strong>: entre 50-60 caracteres, único por página.</li>
              <li><strong>description</strong>: entre 140-160 caracteres, persuasiva.</li>
              <li><strong>canonical</strong>: evita contenido duplicado.</li>
              <li><strong>Open Graph</strong>: vista previa en redes sociales.</li>
            </ul>
            <h2>Datos estructurados</h2>
            <p>Schema.org permite que Google muestre tu contenido como rich snippets (estrellas, recetas, eventos…).</p>
          `,
          code: { lang: 'markup', label: 'seo-head.html', source: `<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n\n  <title>Tutorial completo de SEO — Mi Blog</title>\n  <meta name="description" content="Aprende SEO técnico desde cero con ejemplos reales paso a paso.">\n\n  <link rel="canonical" href="https://miblog.com/seo-tutorial">\n\n  <!-- Open Graph -->\n  <meta property="og:title" content="Tutorial SEO">\n  <meta property="og:description" content="Aprende SEO técnico desde cero.">\n  <meta property="og:image" content="https://miblog.com/og.png">\n  <meta property="og:type" content="article">\n\n  <!-- Twitter card -->\n  <meta name="twitter:card" content="summary_large_image">\n\n  <!-- Datos estructurados -->\n  <script type="application/ld+json">\n  {\n    "@context": "https://schema.org",\n    "@type": "Article",\n    "headline": "Tutorial completo de SEO",\n    "author": { "@type": "Person", "name": "Alex Moriche" },\n    "datePublished": "2026-04-01"\n  }\n  </script>\n</head>` }
        },
        {
          id: 'html-sem-3', title: 'Accesibilidad (a11y)', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>La accesibilidad no es opcional. 1 de cada 6 personas tiene alguna discapacidad. Una web accesible es una web mejor para todos.</p>
            <h2>Principios WCAG</h2>
            <ol>
              <li><strong>Perceptible</strong>: contraste suficiente, alt en imágenes.</li>
              <li><strong>Operable</strong>: navegable con teclado.</li>
              <li><strong>Comprensible</strong>: texto claro, errores explicativos.</li>
              <li><strong>Robusto</strong>: válido y compatible con tecnologías asistivas.</li>
            </ol>
            <h2>Atributos ARIA</h2>
            <p>Cuando una etiqueta semántica no basta, ARIA describe el rol y estado de un elemento.</p>
          `,
          code: { lang: 'markup', label: 'accesible.html', source: `<!-- Botón accesible -->\n<button\n  type="button"\n  aria-label="Cerrar diálogo"\n  aria-pressed="false">\n  <svg aria-hidden="true">…</svg>\n</button>\n\n<!-- Imagen decorativa -->\n<img src="ornamento.svg" alt="" role="presentation">\n\n<!-- Formulario etiquetado -->\n<label for="email">Correo</label>\n<input\n  id="email"\n  name="email"\n  type="email"\n  required\n  aria-describedby="email-help">\n<small id="email-help">Nunca compartiremos tu email.</small>\n\n<!-- Región con landmark -->\n<nav aria-label="Principal">…</nav>\n<nav aria-label="Migas de pan">…</nav>` },
          quiz: { q: '¿Qué hace el atributo aria-label?', options: ['Cambia el color', 'Proporciona una etiqueta accesible para tecnologías asistivas', 'Es un ID'], correct: 1 }
        },
      ]
    },
    // ---------------------------------------------------------------------
    {
      id: 'html-forms',
      title: 'Formularios profesionales',
      desc: 'Formularios validados, accesibles y con todos los tipos de input modernos.',
      lessons: [
        {
          id: 'html-form-1', title: 'Estructura de un formulario', type: 'theory', duration: 10, xp: 15,
          content: `
            <p>Un formulario es la herramienta de conversión más importante de la web: contacto, login, registro, checkout.</p>
            <h2>Atributos clave del &lt;form&gt;</h2>
            <ul>
              <li><strong>action</strong>: URL que procesará los datos.</li>
              <li><strong>method</strong>: GET (búsquedas) o POST (datos sensibles).</li>
              <li><strong>autocomplete</strong>: ayuda al usuario a rellenar.</li>
              <li><strong>novalidate</strong>: desactiva validación nativa (úsalo solo si validas con JS).</li>
            </ul>
          `,
          code: { lang: 'markup', label: 'contacto.html', source: `<form action="/contact" method="POST" autocomplete="on">\n  <fieldset>\n    <legend>Datos personales</legend>\n\n    <label for="name">Nombre completo</label>\n    <input id="name" name="name" type="text" required minlength="2" autocomplete="name">\n\n    <label for="email">Email</label>\n    <input id="email" name="email" type="email" required autocomplete="email">\n  </fieldset>\n\n  <fieldset>\n    <legend>Mensaje</legend>\n    <label for="msg">Cuéntanos</label>\n    <textarea id="msg" name="message" rows="5" required maxlength="500"></textarea>\n  </fieldset>\n\n  <button type="submit">Enviar</button>\n</form>` }
        },
        {
          id: 'html-form-2', title: 'Tipos de input modernos', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>HTML5 añadió tipos de input específicos. Cada uno activa un teclado óptimo en móvil y validación nativa.</p>
            <h2>Catálogo</h2>
            <ul>
              <li><code>email</code>, <code>tel</code>, <code>url</code></li>
              <li><code>number</code>, <code>range</code></li>
              <li><code>date</code>, <code>time</code>, <code>month</code>, <code>datetime-local</code></li>
              <li><code>color</code>, <code>file</code>, <code>password</code>, <code>search</code></li>
            </ul>
          `,
          code: { lang: 'markup', label: 'inputs.html', source: `<input type="email" placeholder="tu@email.com">\n<input type="tel" pattern="[0-9]{9}" placeholder="900000000">\n<input type="number" min="1" max="100" step="1">\n<input type="range" min="0" max="100" value="50">\n<input type="date" min="2020-01-01">\n<input type="color" value="#7c3aed">\n<input type="file" accept="image/*" multiple>\n<input type="search" placeholder="Buscar...">\n\n<select>\n  <optgroup label="Frontend">\n    <option value="react">React</option>\n    <option value="vue">Vue</option>\n  </optgroup>\n  <optgroup label="Backend">\n    <option value="node">Node</option>\n  </optgroup>\n</select>\n\n<datalist id="frameworks">\n  <option value="React">\n  <option value="Vue">\n</datalist>\n<input list="frameworks" placeholder="Tu framework favorito">` }
        },
        {
          id: 'html-form-3', title: 'Validación nativa y UX', type: 'practice', duration: 15, xp: 30,
          content: `
            <p>HTML ofrece validación gratis sin JavaScript: <code>required</code>, <code>minlength</code>, <code>pattern</code>, <code>min/max</code>, etc.</p>
            <h2>Pseudo-clases CSS para feedback</h2>
            <p><code>:valid</code>, <code>:invalid</code>, <code>:required</code>, <code>:user-invalid</code> permiten dar feedback visual sin JS.</p>
          `,
          code: { lang: 'markup', label: 'register.html', source: `<form>\n  <label for="user">Usuario</label>\n  <input id="user" name="user" type="text"\n    required minlength="3" maxlength="20"\n    pattern="[a-z0-9_]+"\n    title="Solo minúsculas, números y guion bajo">\n\n  <label for="pw">Contraseña</label>\n  <input id="pw" name="pw" type="password"\n    required minlength="8"\n    pattern="(?=.*\\d)(?=.*[A-Z]).{8,}"\n    title="Mín 8 chars, una mayúscula y un número">\n\n  <label>\n    <input type="checkbox" required>\n    Acepto los términos\n  </label>\n\n  <button type="submit">Crear cuenta</button>\n</form>` },
          exercise: { title: 'Tu formulario de registro', desc: 'Crea un formulario de registro con: nombre, email, contraseña fuerte, fecha de nacimiento (mayor de 18) y checkbox de términos.' }
        },
      ]
    },
    // ---------------------------------------------------------------------
    {
      id: 'html-tables',
      title: 'Tablas y multimedia',
      desc: 'Tablas profesionales accesibles y audio/vídeo nativo.',
      lessons: [
        {
          id: 'html-table-1', title: 'Tablas semánticas', type: 'theory', duration: 10, xp: 15,
          content: `
            <p>Las tablas son para <strong>datos tabulares</strong>, nunca para layout. Una tabla bien construida usa thead/tbody/tfoot y scope para accesibilidad.</p>
          `,
          code: { lang: 'markup', label: 'tabla-precios.html', source: `<table>\n  <caption>Comparativa de planes</caption>\n  <thead>\n    <tr>\n      <th scope="col">Plan</th>\n      <th scope="col">Precio</th>\n      <th scope="col">Storage</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">Free</th>\n      <td>0€</td>\n      <td>5 GB</td>\n    </tr>\n    <tr>\n      <th scope="row">Pro</th>\n      <td>9€/mes</td>\n      <td>100 GB</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="3">IVA incluido</td>\n    </tr>\n  </tfoot>\n</table>` }
        },
        {
          id: 'html-media-1', title: 'Vídeo, audio y picture', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>HTML5 soporta multimedia nativamente. Usa <code>&lt;picture&gt;</code> para servir imágenes responsive y <code>&lt;video&gt;</code> con varios formatos.</p>
          `,
          code: { lang: 'markup', label: 'media-avanzado.html', source: `<picture>\n  <source srcset="hero.avif" type="image/avif">\n  <source srcset="hero.webp" type="image/webp">\n  <img src="hero.jpg" alt="Hero" width="1200" height="600">\n</picture>\n\n<video controls preload="metadata" poster="thumb.jpg">\n  <source src="curso.mp4" type="video/mp4">\n  <source src="curso.webm" type="video/webm">\n  <track kind="captions" src="es.vtt" srclang="es" label="Español" default>\n  Tu navegador no soporta vídeo.\n</video>\n\n<audio controls>\n  <source src="podcast.mp3" type="audio/mpeg">\n</audio>\n\n<!-- Responsive sin picture -->\n<img\n  srcset="hero-480.jpg 480w, hero-800.jpg 800w, hero-1200.jpg 1200w"\n  sizes="(max-width: 600px) 100vw, 50vw"\n  src="hero-800.jpg"\n  alt="Paisaje">` }
        },
      ]
    },
    // ---------------------------------------------------------------------
    {
      id: 'html-expert',
      title: 'Nivel experto: Web Components y APIs',
      desc: 'Custom elements, slots, dialog, details y APIs declarativas modernas.',
      lessons: [
        {
          id: 'html-exp-1', title: 'Dialog, details y popover', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>El HTML moderno trae componentes interactivos sin JavaScript: modales, acordeones y popovers nativos.</p>
          `,
          code: { lang: 'markup', label: 'componentes-nativos.html', source: `<!-- Acordeón nativo -->\n<details>\n  <summary>¿Cómo cancelo mi suscripción?</summary>\n  <p>Puedes cancelarla desde Ajustes > Facturación.</p>\n</details>\n\n<!-- Modal nativo -->\n<dialog id="modal">\n  <h2>Confirmar acción</h2>\n  <p>¿Estás seguro?</p>\n  <form method="dialog">\n    <button value="cancel">Cancelar</button>\n    <button value="ok" autofocus>Aceptar</button>\n  </form>\n</dialog>\n<button onclick="modal.showModal()">Abrir modal</button>\n\n<!-- Popover -->\n<button popovertarget="tooltip">Más info</button>\n<div id="tooltip" popover>\n  Esta función actualiza el sistema.\n</div>` }
        },
        {
          id: 'html-exp-2', title: 'Custom Elements', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>Web Components permiten crear etiquetas HTML reutilizables encapsuladas. Funcionan en cualquier framework o sin ninguno.</p>
          `,
          code: { lang: 'javascript', label: 'badge-component.js', source: `class FancyBadge extends HTMLElement {\n  connectedCallback() {\n    const shadow = this.attachShadow({ mode: 'open' });\n    const variant = this.getAttribute('variant') || 'primary';\n    shadow.innerHTML = \`\n      <style>\n        :host { display: inline-block; }\n        .badge {\n          padding: 4px 10px;\n          border-radius: 999px;\n          background: var(--bg, #7c3aed);\n          color: white;\n          font-size: 12px;\n        }\n      </style>\n      <span class="badge"><slot></slot></span>\n    \`;\n  }\n}\ncustomElements.define('fancy-badge', FancyBadge);\n\n// Uso:\n// <fancy-badge variant="success">Nuevo</fancy-badge>` }
        },
        {
          id: 'html-final', title: 'Proyecto: Landing page completa', type: 'project', duration: 60, xp: 100,
          content: `
            <p>Reúne todo lo aprendido en una landing page profesional con header, hero, secciones, formulario, footer, SEO y accesibilidad completos.</p>
          `,
          exercise: { title: 'Landing premium', desc: 'Crea una landing para una startup ficticia. Debe incluir: estructura semántica, SEO completo, formulario validado, multimedia responsive y al menos un componente nativo (dialog o details).' }
        },
      ]
    },
  ]
};
