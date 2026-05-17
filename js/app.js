// =============================================================================
// App — Router, eventos globales, inicialización
// =============================================================================
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // ----------------- Theme -----------------
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    Progress.setSetting('theme', theme);
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    UI.toast(`Tema ${next === 'dark' ? 'oscuro' : 'claro'} activado`, 'info');
  }

  // ----------------- Sidebar mobile -----------------
  function openSidebar() {
    $('#sidebar').classList.add('open');
    if (!$('.sidebar-backdrop')) {
      const b = document.createElement('div');
      b.className = 'sidebar-backdrop show';
      b.addEventListener('click', closeSidebar);
      document.body.appendChild(b);
    } else {
      $('.sidebar-backdrop').classList.add('show');
    }
  }
  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    const b = $('.sidebar-backdrop');
    if (b) b.classList.remove('show');
  }

  // ----------------- Router -----------------
  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, '') || 'dashboard';
    const [route, ...params] = hash.split('/');
    return { route, params };
  }

  function setActiveNav(route) {
    $$('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.route === route);
    });
  }

  async function render() {
    const view = $('#view');
    const { route, params } = parseRoute();
    setActiveNav(route);
    closeSidebar();

    let html = '';
    switch (route) {
      case 'dashboard': html = UI.renderDashboard(); break;
      case 'courses': html = UI.renderCourses(); break;
      case 'course': html = UI.renderCourseDetail(params[0]); break;
      case 'lesson': html = UI.renderLessonView(params[0], params[1]); break;
      case 'projects': html = UI.renderProjects(); break;
      case 'playground': html = UI.renderPlayground(); break;
      case 'achievements': html = UI.renderAchievements(); break;
      case 'progress': html = UI.renderProgress(); break;
      case 'settings': html = UI.renderSettings(); break;
      default: html = UI.renderNotFound();
    }

    view.innerHTML = html;
    UI.highlight();
    UI.renderSidebarLangs();
    UI.updateUserCard();

    // Reattach contextual handlers
    if (route === 'playground') initPlayground();
    if (route === 'settings') initSettings();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ----------------- Global event delegation -----------------
  function bindGlobal() {
    document.addEventListener('click', (e) => {
      // Navigation by data-href
      const navEl = e.target.closest('[data-href]');
      if (navEl) {
        location.hash = navEl.dataset.href;
        return;
      }

      // Module toggle
      const modHeader = e.target.closest('[data-toggle="module"]');
      if (modHeader) {
        modHeader.closest('.module').classList.toggle('open');
        return;
      }

      // Copy code
      const copyBtn = e.target.closest('.code-block-copy');
      if (copyBtn) {
        const txt = copyBtn.getAttribute('data-copy');
        navigator.clipboard.writeText(txt).then(() => {
          const old = copyBtn.textContent;
          copyBtn.textContent = '¡Copiado!';
          setTimeout(() => (copyBtn.textContent = old), 1500);
        }).catch(() => UI.toast('No se pudo copiar', 'warn'));
        return;
      }

      // Quiz options
      const opt = e.target.closest('[data-quiz-option]');
      if (opt) {
        const container = opt.closest('[data-quiz]');
        if (container.dataset.answered) return;
        container.dataset.answered = '1';
        const correct = opt.dataset.correct === '1';
        opt.classList.add(correct ? 'correct' : 'wrong');
        if (!correct) {
          const right = container.querySelector('[data-correct="1"]');
          if (right) right.classList.add('correct');
        }
        const fb = container.querySelector('.quiz-feedback');
        if (fb) fb.textContent = correct ? '¡Correcto! +5 XP' : 'Casi… La respuesta correcta está marcada en verde.';
        if (correct) {
          Progress.addQuizCorrect();
          UI.updateUserCard();
          UI.toast('+5 XP por acertar el quiz', 'success');
        }
        return;
      }

      // Complete lesson
      const completeBtn = e.target.closest('#completeLessonBtn');
      if (completeBtn) {
        const id = completeBtn.dataset.lessonId;
        const xp = parseInt(completeBtn.dataset.xp || '10', 10);
        const next = completeBtn.dataset.next;
        const result = Progress.completeLesson(id, xp);
        if (result.alreadyDone) {
          UI.toast('Ya completaste esta lección', 'info');
        } else {
          UI.toast(`+${result.xpGained} XP — ¡Bien hecho!`, 'success');
          if (result.newAchievements && result.newAchievements.length) {
            setTimeout(() => {
              result.newAchievements.forEach((a, i) =>
                setTimeout(() => UI.toast(`🏆 Logro: ${a.title}`, 'success'), i * 900)
              );
            }, 700);
          }
        }
        UI.updateUserCard();
        UI.renderSidebarLangs();
        if (next) setTimeout(() => (location.hash = next), 600);
        return;
      }

      // Theme toggle
      if (e.target.closest('#themeToggle')) {
        toggleTheme();
        return;
      }

      // Sidebar mobile
      if (e.target.closest('#sidebarToggle')) openSidebar();
      if (e.target.closest('#sidebarClose')) closeSidebar();

      // Palette open via search
      if (e.target.closest('.search-box')) openPalette();

      // Palette result
      const pr = e.target.closest('.palette-result');
      if (pr) {
        location.hash = pr.dataset.href;
        closePalette();
      }
      if (e.target.classList && e.target.classList.contains('palette-backdrop')) closePalette();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
      if (e.key === 'Escape') closePalette();
      if (e.key === '/') {
        if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
          e.preventDefault();
          openPalette();
        }
      }
    });

    // Hashchange
    window.addEventListener('hashchange', render);
  }

  // ----------------- Command palette -----------------
  function openPalette() {
    const p = $('#palette');
    p.classList.remove('hidden');
    const input = $('#paletteInput');
    input.value = '';
    refreshPalette('');
    setTimeout(() => input.focus(), 30);
    input.oninput = (e) => refreshPalette(e.target.value);
    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        const active = $('.palette-result.active');
        if (active) location.hash = active.dataset.href;
        closePalette();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const items = $$('.palette-result');
        if (!items.length) return;
        const idx = items.findIndex(i => i.classList.contains('active'));
        items.forEach(i => i.classList.remove('active'));
        const next = e.key === 'ArrowDown'
          ? items[(idx + 1) % items.length]
          : items[(idx - 1 + items.length) % items.length];
        next.classList.add('active');
        next.scrollIntoView({ block: 'nearest' });
      }
    };
  }
  function closePalette() { $('#palette').classList.add('hidden'); }
  function refreshPalette(query) {
    $('#paletteResults').innerHTML = UI.renderPalette(query);
  }

  // ----------------- Playground init -----------------
  function initPlayground() {
    const area = $('#editorArea');
    const tabs = $$('.editor-tab');
    const frame = $('#previewFrame');
    const consoleEl = $('#previewConsole');
    if (!area) return;

    function loadTab(t) {
      Editor.setActive(t);
      area.value = Editor.state[t];
      tabs.forEach(tb => tb.classList.toggle('active', tb.dataset.tab === t));
    }
    loadTab('html');

    tabs.forEach(tb => tb.addEventListener('click', () => {
      Editor.update(Editor.state.active, area.value);
      loadTab(tb.dataset.tab);
    }));

    area.addEventListener('input', () => {
      Editor.update(Editor.state.active, area.value);
      debounceRun();
    });

    let runTimer;
    function debounceRun() {
      clearTimeout(runTimer);
      runTimer = setTimeout(run, 600);
    }

    function run() {
      Editor.update(Editor.state.active, area.value);
      consoleEl.innerHTML = '<div class="log-line" style="color:#888">// Ejecutando...</div>';
      const doc = Editor.buildDoc();
      const blob = new Blob([doc], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      frame.src = url;
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }

    window.addEventListener('message', (ev) => {
      if (ev.data && ev.data.type === 'console') {
        const line = document.createElement('div');
        line.className = 'log-line log-' + ev.data.level;
        const prefix = { log: '›', error: '✗', warn: '!' }[ev.data.level] || '›';
        line.textContent = prefix + ' ' + ev.data.args.join(' ');
        if (consoleEl.firstElementChild && consoleEl.firstElementChild.textContent.startsWith('//')) {
          consoleEl.innerHTML = '';
        }
        consoleEl.appendChild(line);
        consoleEl.scrollTop = consoleEl.scrollHeight;
      }
    });

    $('#runEditor').addEventListener('click', run);
    $('#resetEditor').addEventListener('click', () => {
      Editor.init();
      loadTab(Editor.state.active);
      run();
    });

    setTimeout(run, 200);
  }

  // ----------------- Settings init -----------------
  function initSettings() {
    $$('.switch[data-setting]').forEach(sw => {
      sw.addEventListener('click', () => {
        const key = sw.dataset.setting;
        const on = !sw.classList.contains('on');
        sw.classList.toggle('on', on);
        if (key === 'theme') applyTheme(on ? 'dark' : 'light');
        else Progress.setSetting(key, on);
      });
    });

    const input = $('#userNameInput');
    if (input) {
      input.addEventListener('change', () => {
        Progress.setUserName(input.value.trim());
        UI.updateUserCard();
        UI.toast('Nombre actualizado', 'success');
      });
    }

    const reset = $('#resetProgress');
    if (reset) {
      reset.addEventListener('click', () => {
        if (confirm('¿Seguro que quieres borrar todo tu progreso?')) {
          Progress.reset();
          UI.toast('Progreso reiniciado', 'info');
          location.hash = '#/dashboard';
          setTimeout(render, 100);
        }
      });
    }
  }

  // ----------------- Boot -----------------
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(Progress.state.settings.theme || 'dark');
    bindGlobal();
    render();

    // Hide splash, show app
    setTimeout(() => {
      $('#splash').style.display = 'none';
      $('#app').classList.remove('hidden');
    }, 1800);

    // Welcome toast (once)
    setTimeout(() => {
      if (!localStorage.getItem('welcomed')) {
        localStorage.setItem('welcomed', '1');
        UI.toast('Bienvenido a CodeAcademy Pro 🎉', 'success');
      }
    }, 2400);
  });
})();
