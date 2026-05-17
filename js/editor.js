// =============================================================================
// Editor — Mini code editor con live preview HTML/CSS/JS
// =============================================================================
(function () {
  const Editor = {
    state: { html: '', css: '', js: '', active: 'html' },

    defaultTemplate: {
      html: `<!DOCTYPE html>
<html>
<head>
  <title>Mi web</title>
</head>
<body>
  <main>
    <h1>¡Hola, CodeAcademy! 👋</h1>
    <p>Edita el HTML, CSS o JS y verás el resultado en vivo.</p>
    <button id="btn">Púlsame</button>
  </main>
</body>
</html>`,
      css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Inter', system-ui, sans-serif;
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
  color: white;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
}
main {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  max-width: 480px;
}
h1 { font-size: 28px; margin-bottom: 12px; }
p { opacity: 0.9; margin-bottom: 24px; }
button {
  background: white;
  color: #7c3aed;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}
button:hover { transform: translateY(-2px); }`,
      js: `const btn = document.getElementById('btn');
let count = 0;
btn.addEventListener('click', () => {
  count++;
  btn.textContent = \`Has pulsado \${count} veces\`;
  console.log('Click', count);
});`,
    },

    init() {
      this.state = { ...this.state, ...this.defaultTemplate };
    },

    setActive(tab) { this.state.active = tab; },

    update(tab, value) {
      this.state[tab] = value;
    },

    buildDoc() {
      return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${this.state.css}</style></head><body>${this.extractBody(this.state.html)}<script>(function(){const _l=console.log,_e=console.error,_w=console.warn;function _s(t,a){window.parent.postMessage({type:'console',level:t,args:Array.from(a).map(x=>{try{return typeof x==='object'?JSON.stringify(x):String(x);}catch{return String(x);}})},'*');}console.log=function(){_s('log',arguments);_l.apply(console,arguments);};console.error=function(){_s('error',arguments);_e.apply(console,arguments);};console.warn=function(){_s('warn',arguments);_w.apply(console,arguments);};window.onerror=function(m,s,l,c,e){_s('error',[m+' (line '+l+')']);};try{${this.state.js}}catch(e){_s('error',[e.message]);}})();<\/script></body></html>`;
    },

    extractBody(html) {
      const match = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
      return match ? match[1] : html;
    },
  };

  Editor.init();
  window.Editor = Editor;
})();
