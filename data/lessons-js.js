// =============================================================================
// JavaScript — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_JS = {
  courseId: 'js',
  modules: [
    {
      id: 'js-intro',
      title: 'Introducción a JavaScript',
      desc: 'Variables, tipos, operadores y la sintaxis moderna.',
      lessons: [
        {
          id: 'js-i-1', title: 'Variables: let, const, var', type: 'theory', duration: 10, xp: 15,
          content: `
            <p>JavaScript tiene tres formas de declarar variables. <strong>Olvida <code>var</code></strong> en código moderno.</p>
            <h2>Regla de oro</h2>
            <ul>
              <li><code>const</code> por defecto (no reasignable).</li>
              <li><code>let</code> cuando necesitas reasignar.</li>
              <li><code>var</code> nunca (scope confuso).</li>
            </ul>
            <h2>Tipos primitivos</h2>
            <p>String, Number, Boolean, null, undefined, BigInt, Symbol. Todo lo demás es Object.</p>
          `,
          code: { lang: 'javascript', label: 'variables.js', source: `// Constantes\nconst PI = 3.14159;\nconst nombre = 'Alex';\n\n// Variables reasignables\nlet contador = 0;\ncontador = contador + 1;\n\n// Tipos\nconst edad = 28;              // number\nconst activo = true;          // boolean\nconst hobbies = ['code'];     // object (array)\nconst user = { name: 'Alex' };// object\nconst nada = null;            // null\nlet x;                        // undefined\nconst id = Symbol('id');      // symbol\nconst big = 9007199254740993n;// bigint\n\n// typeof\nconsole.log(typeof edad);     // 'number'\nconsole.log(typeof hobbies);  // 'object'\nconsole.log(typeof undefined);// 'undefined'` },
          quiz: { q: '¿Cuál es la mejor práctica?', options: ['Usar var siempre', 'const por defecto, let si reasignas', 'let para todo'], correct: 1 }
        },
        {
          id: 'js-i-2', title: 'Operadores y expresiones', type: 'theory', duration: 10, xp: 15,
          content: `
            <p>JavaScript tiene operadores aritméticos, de comparación, lógicos y de asignación. Conoce las trampas: <code>==</code> hace coerción, <code>===</code> compara tipo y valor.</p>
          `,
          code: { lang: 'javascript', label: 'operadores.js', source: `// Aritméticos\nconst total = 10 + 5 * 2; // 20\nconst resto = 10 % 3;     // 1\nconst pot = 2 ** 8;       // 256\n\n// Comparación: usa SIEMPRE ===\nconsole.log(1 == '1');    // true (mal)\nconsole.log(1 === '1');   // false (bien)\nconsole.log(0 == false);  // true (mal)\nconsole.log(null == undefined); // true (curioso)\n\n// Lógicos\nconst esAdmin = user.role === 'admin' && user.active;\nconst nombre = input || 'Anónimo';   // OR (cualquier falsy)\nconst port = process.env.PORT ?? 3000; // Nullish: solo null/undefined\n\n// Asignación\nlet x = 5;\nx += 3;  // 8\nx *= 2;  // 16\nx ??= 0; // solo asigna si x es null/undefined\n\n// Operador ternario\nconst mensaje = edad >= 18 ? 'Adulto' : 'Menor';` }
        },
      ]
    },
    {
      id: 'js-control',
      title: 'Control de flujo y funciones',
      desc: 'if/else, switch, bucles, funciones flecha y closures.',
      lessons: [
        {
          id: 'js-c-1', title: 'Condicionales y bucles', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>Los condicionales (<code>if</code>, <code>switch</code>) ejecutan código según condiciones. Los bucles (<code>for</code>, <code>while</code>, <code>for...of</code>) repiten.</p>
          `,
          code: { lang: 'javascript', label: 'control.js', source: `// if/else if/else\nif (edad < 13) { console.log('Niño'); }\nelse if (edad < 18) { console.log('Adolescente'); }\nelse { console.log('Adulto'); }\n\n// switch\nswitch (rol) {\n  case 'admin':\n  case 'owner':\n    console.log('Acceso total');\n    break;\n  case 'editor':\n    console.log('Acceso parcial');\n    break;\n  default:\n    console.log('Solo lectura');\n}\n\n// for clásico\nfor (let i = 0; i < 5; i++) console.log(i);\n\n// for...of (arrays)\nfor (const item of ['a', 'b', 'c']) console.log(item);\n\n// for...in (claves de objeto)\nfor (const key in { a: 1, b: 2 }) console.log(key);\n\n// while / do...while\nlet n = 0;\nwhile (n < 3) { console.log(n); n++; }\n\n// break / continue\nfor (const num of [1, 2, 3, 4, 5]) {\n  if (num === 3) continue;\n  if (num === 5) break;\n  console.log(num); // 1, 2, 4\n}` }
        },
        {
          id: 'js-c-2', title: 'Funciones modernas', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>Las funciones son ciudadanos de primera clase: se pasan como argumentos, se asignan a variables y se retornan.</p>
            <h2>Funciones flecha</h2>
            <p>Sintaxis concisa, no tienen <code>this</code> propio. Perfectas para callbacks.</p>
          `,
          code: { lang: 'javascript', label: 'funciones.js', source: `// Función tradicional\nfunction sumar(a, b) {\n  return a + b;\n}\n\n// Función flecha\nconst sumar2 = (a, b) => a + b;\n\n// Con cuerpo\nconst saludar = (nombre) => {\n  const saludo = \`Hola, \${nombre}\`;\n  return saludo;\n};\n\n// Parámetros por defecto\nfunction crearUser(nombre, rol = 'user') { /* ... */ }\n\n// Rest parameters (resto)\nfunction sumarTodos(...nums) {\n  return nums.reduce((acc, n) => acc + n, 0);\n}\nsumarTodos(1, 2, 3, 4); // 10\n\n// Spread\nconst nums = [1, 2, 3];\nMath.max(...nums); // 3\n\n// Función de orden superior\nfunction crearMultiplicador(n) {\n  return (x) => x * n;\n}\nconst doble = crearMultiplicador(2);\nconst triple = crearMultiplicador(3);\nconsole.log(doble(5));  // 10\nconsole.log(triple(5)); // 15\n\n// Destructuring de parámetros\nfunction saludarUser({ nombre, edad = 0 }) {\n  return \`Hola \${nombre}, \${edad} años\`;\n}` },
          quiz: { q: 'Diferencia clave de las funciones flecha:', options: ['Son más rápidas', 'No tienen su propio this', 'No pueden retornar'], correct: 1 }
        },
        {
          id: 'js-c-3', title: 'Closures y scope', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Un closure es una función que recuerda las variables del scope donde fue creada. Es la base de muchos patrones en JavaScript.</p>
          `,
          code: { lang: 'javascript', label: 'closures.js', source: `// Closure: el contador "recuerda" count\nfunction crearContador() {\n  let count = 0;\n  return {\n    incrementar: () => ++count,\n    valor: () => count,\n    reset: () => { count = 0; }\n  };\n}\n\nconst contador = crearContador();\ncontador.incrementar();\ncontador.incrementar();\nconsole.log(contador.valor()); // 2\n// count es inaccesible desde fuera (encapsulación)\n\n// Closure en bucle: bug clásico con var\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100); // 3, 3, 3\n}\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100); // 0, 1, 2 (let crea scope)\n}\n\n// Memoización con closure\nfunction memoize(fn) {\n  const cache = new Map();\n  return (...args) => {\n    const key = JSON.stringify(args);\n    if (!cache.has(key)) cache.set(key, fn(...args));\n    return cache.get(key);\n  };\n}` }
        },
      ]
    },
    {
      id: 'js-data',
      title: 'Arrays, objetos y manipulación',
      desc: 'Métodos modernos: map, filter, reduce, destructuring.',
      lessons: [
        {
          id: 'js-d-1', title: 'Arrays y sus métodos', type: 'theory', duration: 18, xp: 35,
          content: `
            <p>Los arrays tienen decenas de métodos. Los esenciales para programación funcional: <strong>map, filter, reduce, find, some, every</strong>.</p>
          `,
          code: { lang: 'javascript', label: 'arrays.js', source: `const productos = [\n  { id: 1, nombre: 'Laptop', precio: 1200, stock: 5 },\n  { id: 2, nombre: 'Teclado', precio: 80, stock: 0 },\n  { id: 3, nombre: 'Monitor', precio: 350, stock: 12 },\n];\n\n// map: transforma cada elemento\nconst nombres = productos.map(p => p.nombre);\n// ['Laptop', 'Teclado', 'Monitor']\n\n// filter: filtra por condición\nconst enStock = productos.filter(p => p.stock > 0);\n\n// reduce: acumula\nconst total = productos.reduce((acc, p) => acc + p.precio * p.stock, 0);\n\n// find: primer elemento que cumple\nconst caro = productos.find(p => p.precio > 1000);\n\n// some / every\nconst hayStock = productos.some(p => p.stock > 0);     // true\nconst todoBarato = productos.every(p => p.precio < 50); // false\n\n// sort (cuidado: muta el array)\nconst ordenados = [...productos].sort((a, b) => a.precio - b.precio);\n\n// includes / indexOf\nconst nums = [10, 20, 30];\nnums.includes(20);  // true\nnums.indexOf(30);   // 2\n\n// flat / flatMap\n[[1, 2], [3, 4]].flat();              // [1, 2, 3, 4]\n[1, 2, 3].flatMap(n => [n, n * 2]);   // [1, 2, 2, 4, 3, 6]\n\n// Encadenamiento (chaining)\nconst resumen = productos\n  .filter(p => p.stock > 0)\n  .map(p => ({ ...p, totalValue: p.precio * p.stock }))\n  .sort((a, b) => b.totalValue - a.totalValue);` }
        },
        {
          id: 'js-d-2', title: 'Objetos y destructuring', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Los objetos son la estructura más común. El destructuring permite extraer propiedades en una línea.</p>
          `,
          code: { lang: 'javascript', label: 'objetos.js', source: `const user = {\n  nombre: 'Alex',\n  edad: 28,\n  email: 'alex@dev.com',\n  perfil: {\n    rol: 'admin',\n    pais: 'ES'\n  }\n};\n\n// Acceso\nuser.nombre;\nuser['nombre'];\nuser.perfil?.rol; // optional chaining: no rompe si perfil es null\n\n// Destructuring\nconst { nombre, edad } = user;\nconst { perfil: { rol } } = user;\nconst { nombre: name, edad: age = 18 } = user; // rename + default\n\n// Spread de objetos\nconst userActualizado = { ...user, edad: 29 };\nconst sinEmail = (({ email, ...rest }) => rest)(user);\n\n// Object.keys / values / entries\nObject.keys(user);    // ['nombre', 'edad', ...]\nObject.values(user);  // ['Alex', 28, ...]\nObject.entries(user); // [['nombre', 'Alex'], ...]\n\n// Crear desde entries\nconst obj = Object.fromEntries([['a', 1], ['b', 2]]);\n\n// Computed properties\nconst key = 'nombre';\nconst u = { [key]: 'Alex' };\n\n// Shorthand\nconst x = 10, y = 20;\nconst punto = { x, y }; // { x: 10, y: 20 }` }
        },
      ]
    },
    {
      id: 'js-dom',
      title: 'DOM y eventos',
      desc: 'Manipula la página, escucha eventos y construye UIs interactivas.',
      lessons: [
        {
          id: 'js-dom-1', title: 'Seleccionar y modificar elementos', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>El DOM es la representación en JavaScript del HTML. Puedes leerlo, modificarlo y reaccionar a cambios.</p>
          `,
          code: { lang: 'javascript', label: 'dom.js', source: `// Selección moderna\nconst titulo = document.querySelector('h1');\nconst items = document.querySelectorAll('.item');\nconst btn = document.getElementById('submit');\n\n// Modificar texto y HTML\ntitulo.textContent = 'Nuevo título'; // seguro\ntitulo.innerHTML = '<em>Cuidado XSS</em>'; // peligroso\n\n// Atributos\nbtn.setAttribute('disabled', '');\nbtn.removeAttribute('disabled');\nbtn.dataset.userId = 42; // data-user-id="42"\n\n// Clases\nbtn.classList.add('active');\nbtn.classList.remove('hidden');\nbtn.classList.toggle('dark');\nbtn.classList.contains('active');\n\n// Estilos inline\nbtn.style.background = '#7c3aed';\nbtn.style.setProperty('--gap', '20px');\n\n// Crear elementos\nconst nuevo = document.createElement('div');\nnuevo.className = 'card';\nnuevo.textContent = 'Hola';\ndocument.body.appendChild(nuevo);\n\n// Insertar relativo\nbtn.insertAdjacentHTML('beforeend', '<span>Más</span>');\n\n// Eliminar\nnuevo.remove();\n\n// Recorrer\nitems.forEach(item => item.classList.add('done'));` }
        },
        {
          id: 'js-dom-2', title: 'Eventos: clicks, formularios, teclado', type: 'theory', duration: 16, xp: 30,
          content: `
            <p>Los eventos hacen que tu página reaccione. Usa <code>addEventListener</code>, evita <code>onclick</code> inline.</p>
            <div class="callout callout-tip"><div class="callout-icon">★</div><div class="callout-body"><strong>Delegación</strong>Para muchos elementos similares, escucha en el padre y filtra por <code>e.target</code>. Más eficiente.</div></div>
          `,
          code: { lang: 'javascript', label: 'eventos.js', source: `// Click básico\nbutton.addEventListener('click', (e) => {\n  console.log('Click en', e.target);\n});\n\n// Eventos de teclado\ndocument.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') cerrarModal();\n  if ((e.metaKey || e.ctrlKey) && e.key === 'k') abrirBuscador();\n});\n\n// Formularios\nform.addEventListener('submit', (e) => {\n  e.preventDefault(); // evita recarga\n  const data = new FormData(e.target);\n  const obj = Object.fromEntries(data);\n  enviar(obj);\n});\n\n// Input en tiempo real\ninput.addEventListener('input', (e) => {\n  buscar(e.target.value);\n});\n\n// Delegación: una sola escucha para muchos botones\nlista.addEventListener('click', (e) => {\n  const item = e.target.closest('[data-action]');\n  if (!item) return;\n  const action = item.dataset.action;\n  if (action === 'delete') eliminar(item.dataset.id);\n});\n\n// Quitar listener\nconst handler = () => console.log('once');\nbtn.addEventListener('click', handler);\nbtn.removeEventListener('click', handler);\n\n// Una sola vez\nbtn.addEventListener('click', handler, { once: true });\n\n// Pasivo (mejor scroll performance)\nwindow.addEventListener('scroll', handler, { passive: true });` }
        },
      ]
    },
    {
      id: 'js-async',
      title: 'Programación asíncrona',
      desc: 'Promises, async/await, fetch y manejo de errores.',
      lessons: [
        {
          id: 'js-a-1', title: 'Promesas y async/await', type: 'theory', duration: 18, xp: 35,
          content: `
            <p>JavaScript es single-thread pero asíncrono gracias al event loop. Las promesas representan un valor futuro. <code>async/await</code> es azúcar sintáctica que hace el código asíncrono legible como síncrono.</p>
          `,
          code: { lang: 'javascript', label: 'async.js', source: `// Crear una promesa\nconst esperar = (ms) => new Promise(res => setTimeout(res, ms));\n\n// Con .then\nfetch('/api/users')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err))\n  .finally(() => console.log('Listo'));\n\n// Con async/await\nasync function cargarUsuarios() {\n  try {\n    const res = await fetch('/api/users');\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error('Error:', err.message);\n    return [];\n  }\n}\n\n// Paralelo: Promise.all\nconst [users, posts, comments] = await Promise.all([\n  fetch('/api/users').then(r => r.json()),\n  fetch('/api/posts').then(r => r.json()),\n  fetch('/api/comments').then(r => r.json())\n]);\n\n// El primero que termine\nconst rapido = await Promise.race([\n  fetch('/api/cdn1/data'),\n  fetch('/api/cdn2/data')\n]);\n\n// Sin fallar si algunas fallan\nconst results = await Promise.allSettled([\n  fetch('/a'), fetch('/b'), fetch('/c')\n]);\nresults.forEach(r => {\n  if (r.status === 'fulfilled') console.log(r.value);\n  else console.error(r.reason);\n});` }
        },
        {
          id: 'js-a-2', title: 'Fetch API y peticiones HTTP', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>Fetch es la API nativa para hacer peticiones HTTP. Soporta GET, POST, PUT, DELETE y headers personalizados.</p>
          `,
          code: { lang: 'javascript', label: 'fetch.js', source: `// GET\nconst res = await fetch('https://api.example.com/users');\nconst users = await res.json();\n\n// POST con JSON\nconst resp = await fetch('/api/users', {\n  method: 'POST',\n  headers: {\n    'Content-Type': 'application/json',\n    'Authorization': \`Bearer \${token}\`\n  },\n  body: JSON.stringify({ nombre: 'Alex', email: 'a@b.com' })\n});\n\n// PUT (actualizar)\nawait fetch(\`/api/users/\${id}\`, {\n  method: 'PUT',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(datos)\n});\n\n// DELETE\nawait fetch(\`/api/users/\${id}\`, { method: 'DELETE' });\n\n// FormData (archivos)\nconst form = new FormData();\nform.append('avatar', fileInput.files[0]);\nawait fetch('/upload', { method: 'POST', body: form });\n\n// Cancelación con AbortController\nconst controller = new AbortController();\nsetTimeout(() => controller.abort(), 5000);\n\ntry {\n  await fetch('/api/slow', { signal: controller.signal });\n} catch (err) {\n  if (err.name === 'AbortError') console.log('Timeout');\n}\n\n// Wrapper reutilizable\nasync function api(endpoint, options = {}) {\n  const res = await fetch(\`/api\${endpoint}\`, {\n    headers: { 'Content-Type': 'application/json', ...options.headers },\n    ...options\n  });\n  if (!res.ok) throw new Error(\`API \${res.status}\`);\n  return res.json();\n}` }
        },
      ]
    },
    {
      id: 'js-modern',
      title: 'JavaScript moderno (ES6+)',
      desc: 'Módulos, clases, iteradores, generadores y patrones avanzados.',
      lessons: [
        {
          id: 'js-m-1', title: 'Módulos ES6', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Los módulos permiten dividir el código en archivos y reutilizarlo. Usa <code>import/export</code>.</p>
          `,
          code: { lang: 'javascript', label: 'modules.js', source: `// utils.js — Export\nexport const PI = 3.14159;\nexport function area(r) { return PI * r * r; }\nexport default function App() { /* ... */ }\n\n// app.js — Import\nimport App, { PI, area } from './utils.js';\nimport * as Utils from './utils.js';\nimport { area as calcularArea } from './utils.js';\n\n// Dinámico (lazy load)\nconst { default: Chart } = await import('./chart.js');\n\n// En HTML\n// <script type="module" src="app.js"></script>` }
        },
        {
          id: 'js-m-2', title: 'Clases y POO', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>JavaScript tiene clases con sintaxis moderna, herencia, getters/setters y campos privados (#).</p>
          `,
          code: { lang: 'javascript', label: 'classes.js', source: `class User {\n  // Campo privado\n  #password;\n\n  constructor(nombre, email, password) {\n    this.nombre = nombre;\n    this.email = email;\n    this.#password = password;\n  }\n\n  // Método\n  saludar() {\n    return \`Hola, \${this.nombre}\`;\n  }\n\n  // Getter\n  get displayName() {\n    return this.nombre.toUpperCase();\n  }\n\n  // Setter\n  set displayName(value) {\n    this.nombre = value.toLowerCase();\n  }\n\n  // Método estático\n  static fromJSON(json) {\n    const { nombre, email, password } = JSON.parse(json);\n    return new User(nombre, email, password);\n  }\n}\n\n// Herencia\nclass Admin extends User {\n  constructor(nombre, email, password, permisos = []) {\n    super(nombre, email, password);\n    this.permisos = permisos;\n  }\n\n  saludar() {\n    return \`\${super.saludar()} (admin)\`;\n  }\n}\n\nconst u = new Admin('Alex', 'a@b.com', '1234', ['all']);\nconsole.log(u.saludar()); // Hola, Alex (admin)` }
        },
        {
          id: 'js-m-3', title: 'LocalStorage y persistencia', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>LocalStorage guarda datos en el navegador (5-10 MB), persiste entre sesiones. SessionStorage solo dura la pestaña.</p>
          `,
          code: { lang: 'javascript', label: 'storage.js', source: `// Guardar\nlocalStorage.setItem('theme', 'dark');\nlocalStorage.setItem('user', JSON.stringify({ nombre: 'Alex' }));\n\n// Leer\nconst theme = localStorage.getItem('theme');\nconst user = JSON.parse(localStorage.getItem('user') || 'null');\n\n// Eliminar\nlocalStorage.removeItem('theme');\nlocalStorage.clear(); // todo\n\n// Wrapper seguro\nconst store = {\n  get(key, fallback = null) {\n    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }\n    catch { return fallback; }\n  },\n  set(key, value) {\n    try { localStorage.setItem(key, JSON.stringify(value)); }\n    catch (e) { console.warn('Storage lleno', e); }\n  },\n  remove(key) { localStorage.removeItem(key); }\n};\n\n// Detectar cambios desde otra pestaña\nwindow.addEventListener('storage', (e) => {\n  console.log(\`\${e.key} cambió de \${e.oldValue} a \${e.newValue}\`);\n});` }
        },
        {
          id: 'js-final', title: 'Proyecto: To-do app con persistencia', type: 'project', duration: 60, xp: 100,
          content: `
            <p>Construye una to-do app completa con: añadir, editar, eliminar, marcar como completada, filtros, persistencia en localStorage y modo oscuro.</p>
          `,
          exercise: { title: 'To-do app pro', desc: 'Implementa todas las features con JavaScript vanilla. Bonus: drag & drop, búsqueda, atajos de teclado.' }
        },
      ]
    },
  ]
};
