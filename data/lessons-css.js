// =============================================================================
// CSS — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_CSS = {
  courseId: 'css',
  modules: [
    {
      id: 'css-intro',
      title: 'Introducción a CSS',
      desc: 'Sintaxis, selectores y cómo el navegador aplica los estilos.',
      lessons: [
        {
          id: 'css-i-1', title: '¿Qué es CSS y cómo se aplica?', type: 'theory', duration: 8, xp: 10,
          content: `
            <p>CSS (<strong>Cascading Style Sheets</strong>) es el lenguaje que da estilo al HTML: colores, tipografías, espaciado, animaciones, layouts complejos.</p>
            <h2>Tres formas de incluir CSS</h2>
            <ul>
              <li><strong>Externo</strong> (recomendado): un archivo .css enlazado con <code>&lt;link&gt;</code>.</li>
              <li><strong>Interno</strong>: dentro de <code>&lt;style&gt;</code> en el head.</li>
              <li><strong>Inline</strong>: en el atributo <code>style</code> de una etiqueta. Solo para casos puntuales.</li>
            </ul>
            <div class="callout callout-tip"><div class="callout-icon">★</div><div class="callout-body"><strong>Cascada</strong>La C de CSS es por la "cascada": los estilos se aplican según especificidad, orden y herencia.</div></div>
          `,
          code: { lang: 'css', label: 'styles.css', source: `/* Sintaxis básica */\nselector {\n  propiedad: valor;\n  otra-propiedad: valor;\n}\n\n/* Ejemplo */\nh1 {\n  color: #7c3aed;\n  font-size: 32px;\n  margin-bottom: 16px;\n}\n\n/* Comentario CSS */\n.btn {\n  padding: 12px 24px;\n  border-radius: 8px;\n}` }
        },
        {
          id: 'css-i-2', title: 'Selectores esenciales', type: 'theory', duration: 12, xp: 20,
          content: `
            <h2>Tipos de selectores</h2>
            <ul>
              <li><code>elemento</code> → todas las etiquetas (h1, p, button).</li>
              <li><code>.clase</code> → reutilizable (lo más común).</li>
              <li><code>#id</code> → único por página.</li>
              <li><code>[attr]</code> → por atributo.</li>
              <li><code>elem &gt; hijo</code> → hijos directos.</li>
              <li><code>elem + hermano</code> → hermano inmediato.</li>
              <li><code>:hover</code>, <code>:focus</code>, <code>:nth-child()</code> → pseudo-clases.</li>
            </ul>
          `,
          code: { lang: 'css', label: 'selectores.css', source: `/* Elemento */\np { color: #333; }\n\n/* Clase */\n.card { padding: 20px; }\n\n/* Combinador descendente */\n.card p { font-size: 14px; }\n\n/* Hijo directo */\n.menu > li { display: inline-block; }\n\n/* Atributo */\ninput[type="email"] { border-color: blue; }\n\n/* Pseudo-clase */\na:hover { text-decoration: underline; }\nli:nth-child(odd) { background: #f5f5f5; }\nli:first-of-type { font-weight: bold; }\n\n/* Pseudo-elemento */\n.card::before {\n  content: '✦';\n  color: #7c3aed;\n}\n\n/* Combinadores avanzados */\nh2 + p { margin-top: 8px; } /* p después de h2 */\nh2 ~ p { color: gray; }      /* todos los p hermanos */` },
          quiz: { q: '¿Qué selector tiene más especificidad?', options: ['.btn-primary', '#submit', 'button.primary'], correct: 1, exp: 'Los IDs tienen mayor especificidad que las clases.' }
        },
        {
          id: 'css-i-3', title: 'El modelo de caja', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>Cada elemento HTML es una caja con: <strong>content</strong> (contenido), <strong>padding</strong> (relleno interno), <strong>border</strong> (borde) y <strong>margin</strong> (margen externo).</p>
            <h2>box-sizing: la propiedad mágica</h2>
            <p>Por defecto, el ancho de un elemento no incluye padding ni border. Con <code>box-sizing: border-box</code>, el ancho que declaras es el ancho final. <strong>Aplícalo siempre globalmente</strong>.</p>
          `,
          code: { lang: 'css', label: 'box-model.css', source: `/* Reset universal recomendado */\n*, *::before, *::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\n.card {\n  width: 300px;       /* incluye padding + border */\n  padding: 20px;\n  border: 2px solid #e2e8f0;\n  margin: 16px;\n  border-radius: 12px;\n  background: white;\n}\n\n/* Margin: las 4 direcciones */\n.box {\n  margin: 10px;                  /* todos */\n  margin: 10px 20px;             /* vertical horizontal */\n  margin: 10px 20px 15px 5px;    /* top right bottom left */\n  margin-inline: auto;           /* centrar (CSS lógico) */\n}` }
        },
      ]
    },
    {
      id: 'css-layout',
      title: 'Flexbox y Grid',
      desc: 'Los dos sistemas de layout que dominan el frontend moderno.',
      lessons: [
        {
          id: 'css-flex-1', title: 'Flexbox: layouts en una dimensión', type: 'theory', duration: 18, xp: 30,
          content: `
            <p>Flexbox es perfecto para alinear elementos en una fila o columna: navbars, listas de tarjetas, centrar contenido.</p>
            <h2>Propiedades del contenedor (padre)</h2>
            <ul>
              <li><code>display: flex</code> activa flex.</li>
              <li><code>flex-direction</code>: row | column.</li>
              <li><code>justify-content</code>: eje principal (flex-start, center, space-between…).</li>
              <li><code>align-items</code>: eje cruzado.</li>
              <li><code>gap</code>: espacio entre items.</li>
            </ul>
            <h2>Propiedades de los hijos</h2>
            <ul>
              <li><code>flex: 1</code> → ocupa el espacio disponible.</li>
              <li><code>flex-shrink</code>, <code>flex-grow</code>, <code>flex-basis</code>.</li>
              <li><code>align-self</code> sobrescribe align-items en un hijo.</li>
            </ul>
          `,
          code: { lang: 'css', label: 'flexbox.css', source: `/* Navbar clásica */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  gap: 16px;\n}\n\n/* Centrado absoluto */\n.hero {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}\n\n/* Grid de tarjetas que se adapta */\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n.cards > .card {\n  flex: 1 1 280px; /* grow shrink basis */\n}\n\n/* Empujar un elemento al extremo */\n.toolbar > .spacer { margin-left: auto; }` }
        },
        {
          id: 'css-grid-1', title: 'CSS Grid: layouts en dos dimensiones', type: 'theory', duration: 20, xp: 40,
          content: `
            <p>Grid es el sistema más potente: maquetas filas y columnas a la vez, con áreas con nombre.</p>
            <h2>Propiedades clave</h2>
            <ul>
              <li><code>grid-template-columns</code>: define columnas.</li>
              <li><code>grid-template-rows</code>: filas.</li>
              <li><code>gap</code>: separación.</li>
              <li><code>fr</code>: unidad que reparte espacio restante.</li>
              <li><code>repeat()</code>, <code>minmax()</code>, <code>auto-fit</code>, <code>auto-fill</code>.</li>
            </ul>
          `,
          code: { lang: 'css', label: 'grid.css', source: `/* Grid básico */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n\n/* Grid responsive sin media queries */\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 24px;\n}\n\n/* Layout con áreas */\n.app {\n  display: grid;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  grid-template-columns: 240px 1fr;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n.header  { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main    { grid-area: main; }\n.footer  { grid-area: footer; }\n\n/* Items que ocupan varias celdas */\n.featured {\n  grid-column: span 2;\n  grid-row: span 2;\n}` }
        },
        {
          id: 'css-pos-1', title: 'Position, z-index y stacking', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>Position controla el flujo del documento. Hay 5 valores: <code>static</code> (default), <code>relative</code>, <code>absolute</code>, <code>fixed</code>, <code>sticky</code>.</p>
          `,
          code: { lang: 'css', label: 'position.css', source: `/* Sticky header */\n.header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  background: rgba(255,255,255,0.8);\n  backdrop-filter: blur(20px);\n}\n\n/* Badge sobre tarjeta */\n.card { position: relative; }\n.card .badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}\n\n/* Modal centrado */\n.modal {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: rgba(0,0,0,0.5);\n}` }
        },
      ]
    },
    {
      id: 'css-responsive',
      title: 'Diseño responsive',
      desc: 'Mobile-first, media queries, container queries y unidades modernas.',
      lessons: [
        {
          id: 'css-resp-1', title: 'Mobile-first y media queries', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>El enfoque mobile-first: escribe primero el CSS para móvil, luego añade media queries para pantallas grandes. Resultado: CSS más pequeño y mejor rendimiento.</p>
          `,
          code: { lang: 'css', label: 'responsive.css', source: `/* Base: móvil */\n.container {\n  padding: 16px;\n  width: 100%;\n}\n.grid { grid-template-columns: 1fr; }\n\n/* Tablet */\n@media (min-width: 768px) {\n  .container { padding: 24px; }\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .container { max-width: 1200px; margin-inline: auto; }\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}\n\n/* Preferencias del usuario */\n@media (prefers-color-scheme: dark) {\n  :root { --bg: #0a0a0f; --text: #fff; }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; transition: none !important; }\n}` }
        },
        {
          id: 'css-units-1', title: 'Unidades modernas: rem, em, vw, ch, clamp', type: 'theory', duration: 10, xp: 20,
          content: `
            <h2>Cuándo usar cada una</h2>
            <ul>
              <li><strong>rem</strong>: tamaños globales, espaciado, tipografía.</li>
              <li><strong>em</strong>: relativo al elemento (para componentes).</li>
              <li><strong>vw/vh/dvh</strong>: viewport (heros, fullscreen).</li>
              <li><strong>ch</strong>: ancho de un carácter (legibilidad).</li>
              <li><strong>%</strong>: relativo al contenedor.</li>
            </ul>
            <h2>clamp(): tipografía fluida</h2>
            <p><code>clamp(min, ideal, max)</code> permite tipografías y espacios que escalan según el viewport sin media queries.</p>
          `,
          code: { lang: 'css', label: 'fluid.css', source: `:root { font-size: 16px; } /* base */\n\nh1 {\n  /* Entre 32px y 64px, escala con el viewport */\n  font-size: clamp(2rem, 5vw + 1rem, 4rem);\n  line-height: 1.1;\n}\n\n.container {\n  width: min(100% - 32px, 1200px);\n  margin-inline: auto;\n}\n\n.lead {\n  max-width: 65ch; /* Línea legible */\n  line-height: 1.6;\n}\n\n.hero {\n  min-height: 100dvh; /* Dynamic viewport, evita bug del navbar móvil */\n}` }
        },
        {
          id: 'css-cq-1', title: 'Container Queries', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Las container queries permiten que un componente reaccione al tamaño de su contenedor, no del viewport. <strong>El futuro del responsive</strong>.</p>
          `,
          code: { lang: 'css', label: 'container-queries.css', source: `.card-wrapper {\n  container-type: inline-size;\n  container-name: card;\n}\n\n.card {\n  display: flex;\n  flex-direction: column;\n}\n\n/* Cuando el contenedor mide más de 400px */\n@container card (min-width: 400px) {\n  .card {\n    flex-direction: row;\n    align-items: center;\n  }\n  .card img { width: 40%; }\n}` }
        },
      ]
    },
    {
      id: 'css-vars',
      title: 'Variables, temas y arquitectura',
      desc: 'Custom properties, dark mode, BEM, ITCSS y CSS modules.',
      lessons: [
        {
          id: 'css-var-1', title: 'Variables CSS y theming', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>Las variables CSS (<strong>custom properties</strong>) se declaran con <code>--nombre</code> y se usan con <code>var(--nombre)</code>. Son dinámicas: cambian con el contexto y se pueden modificar con JS.</p>
          `,
          code: { lang: 'css', label: 'theming.css', source: `:root {\n  /* Paleta */\n  --primary: #7c3aed;\n  --bg: #ffffff;\n  --text: #0c0e1a;\n\n  /* Espaciado */\n  --space-1: 4px;\n  --space-2: 8px;\n  --space-3: 16px;\n  --space-4: 24px;\n\n  /* Tipografía */\n  --font-body: 'Inter', system-ui, sans-serif;\n}\n\n[data-theme="dark"] {\n  --bg: #0a0a0f;\n  --text: #f4f4f7;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n  font-family: var(--font-body);\n  padding: var(--space-4);\n}\n\n.btn {\n  background: var(--primary);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--space-2);\n}\n\n/* Fallback si la variable no existe */\n.card { background: var(--card-bg, #f5f5f5); }` }
        },
        {
          id: 'css-bem-1', title: 'Nomenclatura BEM y arquitectura', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>BEM (<strong>Block, Element, Modifier</strong>) evita conflictos de nombres y hace el CSS predecible.</p>
            <ul>
              <li><code>.card</code> → bloque.</li>
              <li><code>.card__title</code> → elemento.</li>
              <li><code>.card--featured</code> → modificador.</li>
            </ul>
          `,
          code: { lang: 'css', label: 'bem.css', source: `/* Bloque */\n.card {\n  border-radius: 12px;\n  padding: 20px;\n  background: white;\n}\n\n/* Elementos */\n.card__title {\n  font-size: 18px;\n  font-weight: 700;\n}\n.card__body {\n  color: #555;\n  margin-top: 8px;\n}\n.card__action {\n  margin-top: 16px;\n}\n\n/* Modificadores */\n.card--featured {\n  border: 2px solid #7c3aed;\n}\n.card--compact {\n  padding: 12px;\n}` }
        },
      ]
    },
    {
      id: 'css-animation',
      title: 'Animaciones y efectos modernos',
      desc: 'Transiciones, keyframes, glassmorphism y micro-interacciones.',
      lessons: [
        {
          id: 'css-anim-1', title: 'Transiciones y transformaciones', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Las transiciones animan cambios de propiedades. Las transformaciones (translate, rotate, scale) son más performantes porque usan la GPU.</p>
          `,
          code: { lang: 'css', label: 'transitions.css', source: `.btn {\n  background: #7c3aed;\n  color: white;\n  padding: 12px 24px;\n  border-radius: 10px;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;\n}\n.btn:hover {\n  transform: translateY(-2px);\n  background: #6d28d9;\n  box-shadow: 0 10px 30px rgba(124,58,237,0.4);\n}\n.btn:active {\n  transform: translateY(0);\n}\n\n/* Transformaciones avanzadas */\n.card-3d {\n  transform: perspective(800px) rotateY(15deg) rotateX(5deg);\n  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n.card-3d:hover {\n  transform: perspective(800px) rotateY(0) rotateX(0);\n}` }
        },
        {
          id: 'css-anim-2', title: 'Keyframes y animaciones complejas', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>Con <code>@keyframes</code> defines pasos exactos de una animación. Combina con <code>animation</code> para controlar duración, easing, iteraciones y delays.</p>
          `,
          code: { lang: 'css', label: 'keyframes.css', source: `@keyframes float {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-12px); }\n}\n\n@keyframes shimmer {\n  0% { background-position: -200% 0; }\n  100% { background-position: 200% 0; }\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n.icon-float {\n  animation: float 3s ease-in-out infinite;\n}\n\n.skeleton {\n  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.5s infinite;\n}\n\n.spinner {\n  width: 24px; height: 24px;\n  border: 3px solid #eee;\n  border-top-color: #7c3aed;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}` }
        },
        {
          id: 'css-glass-1', title: 'Glassmorphism y efectos premium', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>El estilo "glass" (vidrio esmerilado) combina transparencia, blur y bordes sutiles para un look premium.</p>
          `,
          code: { lang: 'css', label: 'glassmorphism.css', source: `.glass {\n  background: rgba(255, 255, 255, 0.1);\n  backdrop-filter: blur(20px) saturate(180%);\n  -webkit-backdrop-filter: blur(20px) saturate(180%);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 16px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);\n}\n\n/* Gradient text */\n.gradient-text {\n  background: linear-gradient(135deg, #7c3aed, #06b6d4);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n\n/* Mesh background */\n.mesh-bg {\n  background:\n    radial-gradient(at 20% 10%, #7c3aed 0px, transparent 50%),\n    radial-gradient(at 80% 0%, #06b6d4 0px, transparent 50%),\n    radial-gradient(at 0% 80%, #ec4899 0px, transparent 50%);\n}\n\n/* Glow */\n.glow {\n  box-shadow:\n    0 0 20px rgba(124, 58, 237, 0.5),\n    0 0 40px rgba(124, 58, 237, 0.3);\n}` }
        },
        {
          id: 'css-final', title: 'Proyecto: Sistema de diseño completo', type: 'project', duration: 90, xp: 150,
          content: `
            <p>Crea un mini design system con: paleta de colores con dark mode, tipografía escalonada, componentes (botones, cards, inputs), animaciones y micro-interacciones.</p>
          `,
          exercise: { title: 'Design System', desc: 'Aplica variables, BEM, dark mode, animaciones y glassmorphism a un componente Card con 3 variantes.' }
        },
      ]
    },
  ]
};
