// =============================================================================
// UI — Renderizado de todas las vistas
// =============================================================================
(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // -------------------- Helpers --------------------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function pluralize(n, s, p) { return n === 1 ? `${n} ${s}` : `${n} ${p}`; }

  function svg(d, w = 18, h = 18, stroke = 2) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  }

  const ICONS = {
    check: '<polyline points="20 6 9 17 4 12"/>',
    chevDown: '<polyline points="6 9 12 15 18 9"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    chevLeft: '<polyline points="15 18 9 12 15 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    flame: '<path d="M13.5 0c0.7 2.2 1.5 3.6 1.5 5.5 0 2.5-1.5 4-3.5 4-2 0-3.5-1.5-3.5-4 0-1.9 0.8-3.3 1.5-5.5z" fill="currentColor" stroke="none"/><path d="M12 22a8 8 0 0 0 8-8c0-3.5-1.5-6-4-9.5C16 5 16 8 12 8c-4 0-4-3-4-3.5C5.5 8 4 10.5 4 14a8 8 0 0 0 8 8z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    sparkle: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 17l0.5 2L21 19.5l-2 0.5L18.5 22l-0.5-2L16 19.5l2-0.5z"/>',
    locked: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  };

  const langDot = id => {
    const map = { html: '#e34c26', css: '#1572b6', js: '#f7df1e', python: '#3776ab', php: '#777bb4', sql: '#00758f' };
    return `<span class="lang-dot" style="background:${map[id] || '#888'}"></span>`;
  };

  function codeBlock(lang, label, source) {
    const safe = escapeHtml(source);
    return `
      <div class="code-block">
        <div class="code-block-header">
          <span class="code-block-lang">${escapeHtml(label || lang)}</span>
          <button class="code-block-copy" data-copy="${escapeHtml(source)}">Copiar</button>
        </div>
        <pre><code class="language-${lang}">${safe}</code></pre>
      </div>
    `;
  }

  // -------------------- Sidebar dinámico --------------------
  function renderSidebarLangs() {
    const el = $('#languageNav');
    if (!el) return;
    el.innerHTML = window.COURSES.map(c => {
      const prog = Progress.courseProgress(c.id);
      return `
        <a class="lang-pill" href="#/course/${c.id}">
          ${langDot(c.id)}
          <span style="flex:1">${c.title}</span>
          <span style="font-size:11px;color:var(--text-mute)">${prog.pct}%</span>
        </a>
      `;
    }).join('');
  }

  function updateUserCard() {
    const lvl = Progress.currentLevel();
    $('#userName').textContent = Progress.state.user.name;
    $('#userLevel').textContent = `Nivel ${lvl.lvl} · ${lvl.title}`;
    $('#userAvatar').textContent = Progress.state.user.name.charAt(0).toUpperCase();
    $('#xpMiniFill').style.width = `${Math.min(100, lvl.progress * 100)}%`;
    $('#xpMiniText').textContent = `${Progress.state.xp} XP`;
    $('#streakCount').textContent = Progress.state.streak;
  }

  // -------------------- VIEWS --------------------

  function renderDashboard() {
    const lvl = Progress.currentLevel();
    const totalLessons = Progress.totalLessonsCompleted();
    const totalAll = window.COURSES.reduce((acc, c) => acc + Progress.courseProgress(c.id).total, 0);
    const overallPct = totalAll ? Math.round((totalLessons / totalAll) * 100) : 0;

    return `
      <div class="hero">
        <div class="hero-content">
          <div class="hero-text">
            <h2>¡Hola, ${escapeHtml(Progress.state.user.name)}! <span class="wave">👋</span></h2>
            <p>Estás a un paso de convertirte en un desarrollador profesional. Hoy es un gran día para seguir aprendiendo.</p>
            <div class="hero-cta">
              <a class="btn btn-primary btn-lg" href="#/courses">${svg(ICONS.play)} Continuar aprendiendo</a>
              <a class="btn btn-lg" href="#/playground">${svg(ICONS.code)} Abrir Playground</a>
            </div>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-label">Nivel</div>
              <div class="hero-stat-value">${lvl.lvl}</div>
              <div class="hero-stat-meta">${lvl.title}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-label">XP total</div>
              <div class="hero-stat-value">${Progress.state.xp}</div>
              <div class="hero-stat-meta">${lvl.next ? `${lvl.nextXp - Progress.state.xp} para nivel ${lvl.lvl + 1}` : 'Máximo nivel'}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-label">Racha</div>
              <div class="hero-stat-value">${Progress.state.streak}</div>
              <div class="hero-stat-meta">días seguidos</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-label">Progreso</div>
              <div class="hero-stat-value">${overallPct}%</div>
              <div class="hero-stat-meta">${totalLessons}/${totalAll} lecciones</div>
            </div>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Tus cursos</h2>
            <p class="section-sub">Aprende a tu ritmo, sin presión.</p>
          </div>
          <a class="btn btn-ghost" href="#/courses">Ver todos →</a>
        </div>
        <div class="grid grid-3">
          ${window.COURSES.map(c => renderCourseCard(c)).join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Proyectos destacados</h2>
            <p class="section-sub">Aplica lo aprendido construyendo apps reales.</p>
          </div>
          <a class="btn btn-ghost" href="#/projects">Ver todos →</a>
        </div>
        <div class="grid grid-3">
          ${window.PROJECTS.slice(0, 3).map(p => renderProjectCard(p)).join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Logros recientes</h2>
            <p class="section-sub">Has desbloqueado ${Progress.state.achievements.length} de ${window.ACHIEVEMENTS.length}.</p>
          </div>
          <a class="btn btn-ghost" href="#/achievements">Ver todos →</a>
        </div>
        <div class="achievements-grid">
          ${window.ACHIEVEMENTS.slice(0, 4).map(a => renderAchievement(a)).join('')}
        </div>
      </section>
    `;
  }

  function renderCourseCard(c) {
    const prog = Progress.courseProgress(c.id);
    return `
      <article class="card course-card" data-href="#/course/${c.id}">
        <div class="course-card-top">
          <div class="course-icon" style="background:${c.gradient}">${c.icon}</div>
          <div class="course-meta">
            <div class="course-meta-row"><strong>${prog.done}</strong>/${prog.total} lecciones</div>
            <div class="course-meta-row">${c.duration}</div>
          </div>
        </div>
        <h3 class="course-title">${c.title}</h3>
        <p class="course-desc">${c.short}</p>
        <div class="course-progress">
          <div class="progress-bar"><div class="progress-fill" style="width:${prog.pct}%; background:${c.gradient}"></div></div>
          <div class="progress-meta"><span>${prog.pct}% completado</span><span>${c.level}</span></div>
        </div>
        <div class="tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </article>
    `;
  }

  function renderCourses() {
    return `
      <header class="page-header">
        <span class="page-eyebrow">Catálogo</span>
        <h1 class="page-title gradient">Cursos completos</h1>
        <p class="page-sub">Seis caminos hacia el dominio: desde tu primer "Hola, mundo" hasta arquitecturas profesionales.</p>
      </header>
      <div class="grid grid-3">
        ${window.COURSES.map(renderCourseCard).join('')}
      </div>
    `;
  }

  function renderCourseDetail(courseId) {
    const course = window.COURSES.find(c => c.id === courseId);
    const data = window[`LESSONS_${courseId.toUpperCase()}`];
    if (!course || !data) return renderNotFound();
    const prog = Progress.courseProgress(courseId);

    return `
      <div class="lesson-breadcrumb">
        <a href="#/courses">Cursos</a> / ${escapeHtml(course.title)}
      </div>
      <div class="course-hero">
        <div class="course-hero-icon" style="background:${course.gradient}">${course.icon}</div>
        <div>
          <h1>${escapeHtml(course.name)}</h1>
          <p>${escapeHtml(course.description)}</p>
          <div class="tags" style="margin-top:14px">
            ${course.skills.map(s => `<span class="tag tag-primary">${s}</span>`).join('')}
          </div>
        </div>
        <div class="course-hero-actions">
          <div style="text-align:right">
            <div style="font-size:28px; font-weight:800; line-height:1; font-variant-numeric:tabular-nums">${prog.pct}%</div>
            <div style="font-size:12px; color:var(--text-mute)">${prog.done} / ${prog.total} lecciones</div>
          </div>
          <a class="btn btn-primary" href="#/lesson/${courseId}/${firstUncompletedLesson(courseId)}">
            ${svg(ICONS.play)} ${prog.done > 0 ? 'Continuar' : 'Empezar curso'}
          </a>
        </div>
      </div>

      <div class="section">
        ${data.modules.map((m, i) => renderModule(courseId, m, i)).join('')}
      </div>
    `;
  }

  function firstUncompletedLesson(courseId) {
    const data = window[`LESSONS_${courseId.toUpperCase()}`];
    for (const m of data.modules) {
      for (const l of m.lessons) {
        if (!Progress.isCompleted(l.id)) return l.id;
      }
    }
    return data.modules[0].lessons[0].id;
  }

  function renderModule(courseId, m, idx) {
    const total = m.lessons.length;
    const done = m.lessons.filter(l => Progress.isCompleted(l.id)).length;
    const totalDur = m.lessons.reduce((acc, l) => acc + (l.duration || 0), 0);
    return `
      <div class="module ${done > 0 ? 'open' : (idx === 0 ? 'open' : '')}" data-module="${m.id}">
        <div class="module-header" data-toggle="module">
          <div class="module-num">${String(idx + 1).padStart(2, '0')}</div>
          <div class="module-info">
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.desc)}</p>
          </div>
          <div class="module-stat">
            <span>${done}/${total} · ${totalDur} min</span>
            <span class="module-chev">${svg(ICONS.chevDown)}</span>
          </div>
        </div>
        <div class="module-lessons">
          ${m.lessons.map(l => renderLessonRow(courseId, l)).join('')}
        </div>
      </div>
    `;
  }

  function renderLessonRow(courseId, l) {
    const done = Progress.isCompleted(l.id);
    return `
      <div class="lesson-row ${done ? 'done' : ''}" data-href="#/lesson/${courseId}/${l.id}">
        <div class="lesson-check">${done ? svg(ICONS.check, 14, 14, 3) : ''}</div>
        <div class="lesson-title">${escapeHtml(l.title)}</div>
        <span class="lesson-time">${l.duration || 5} min</span>
        <span class="lesson-type">${l.type || 'Lección'}</span>
      </div>
    `;
  }

  function renderLessonView(courseId, lessonId) {
    const course = window.COURSES.find(c => c.id === courseId);
    const data = window[`LESSONS_${courseId.toUpperCase()}`];
    if (!course || !data) return renderNotFound();
    let lesson = null, moduleObj = null, idx = -1, allLessons = [];
    data.modules.forEach(m => m.lessons.forEach(l => {
      allLessons.push({ ...l, _module: m });
      if (l.id === lessonId) { lesson = l; moduleObj = m; }
    }));
    if (!lesson) return renderNotFound();

    idx = allLessons.findIndex(l => l.id === lessonId);
    const prev = idx > 0 ? allLessons[idx - 1] : null;
    const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const done = Progress.isCompleted(lessonId);

    return `
      <div class="lesson-layout">
        <article class="lesson-main">
          <div class="lesson-breadcrumb">
            <a href="#/courses">Cursos</a> /
            <a href="#/course/${courseId}">${escapeHtml(course.title)}</a> /
            ${escapeHtml(moduleObj.title)}
          </div>
          <h1 class="lesson-title-h1">${escapeHtml(lesson.title)}</h1>
          <div class="lesson-meta-row">
            <span>${svg(ICONS.clock, 14, 14)} ${lesson.duration || 5} min</span>
            <span>${svg(ICONS.bolt, 14, 14)} ${lesson.xp || 10} XP</span>
            <span class="tag">${lesson.type || 'Lección'}</span>
          </div>

          <div class="prose">
            ${lesson.content || ''}
            ${lesson.code ? codeBlock(lesson.code.lang, lesson.code.label, lesson.code.source) : ''}
            ${renderExerciseOrQuiz(lesson)}
          </div>

          <div class="lesson-actions">
            ${prev ? `<a class="btn" href="#/lesson/${courseId}/${prev.id}">${svg(ICONS.chevLeft)} Anterior</a>` : '<div></div>'}
            <button class="btn btn-primary" id="completeLessonBtn" data-lesson-id="${lessonId}" data-xp="${lesson.xp || 10}" data-next="${next ? `#/lesson/${courseId}/${next.id}` : `#/course/${courseId}`}">
              ${done ? svg(ICONS.check) + ' Lección completada' : 'Marcar como completada ' + svg(ICONS.chevRight)}
            </button>
          </div>
        </article>

        <aside class="lesson-aside">
          <div class="card toc-card">
            <h4 class="toc-title">En este módulo</h4>
            <div class="toc-list">
              ${moduleObj.lessons.map(l => `
                <a class="toc-item ${l.id === lessonId ? 'active' : ''}" href="#/lesson/${courseId}/${l.id}">
                  ${Progress.isCompleted(l.id) ? '✓ ' : ''}${escapeHtml(l.title)}
                </a>
              `).join('')}
            </div>
          </div>
          <div class="card toc-card" style="margin-top:16px">
            <h4 class="toc-title">Tu progreso</h4>
            <div style="font-size:14px; color:var(--text-soft); line-height:1.6">
              <strong>${idx + 1}</strong> de <strong>${allLessons.length}</strong> lecciones del curso<br>
              <div class="progress-bar" style="margin-top:10px"><div class="progress-fill" style="width:${Math.round((idx + 1) / allLessons.length * 100)}%"></div></div>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  function renderExerciseOrQuiz(lesson) {
    let html = '';
    if (lesson.exercise) {
      html += `
        <div class="exercise">
          <div class="exercise-tag">${svg(ICONS.target, 12, 12)} Ejercicio</div>
          <h4>${escapeHtml(lesson.exercise.title)}</h4>
          <p>${escapeHtml(lesson.exercise.desc)}</p>
        </div>
      `;
    }
    if (lesson.quiz) {
      html += `
        <div class="exercise" data-quiz>
          <div class="exercise-tag">${svg(ICONS.sparkle, 12, 12)} Pon a prueba lo aprendido</div>
          <h4>${escapeHtml(lesson.quiz.q)}</h4>
          <div class="quiz-options">
            ${lesson.quiz.options.map((opt, i) => `
              <div class="quiz-option" data-quiz-option data-correct="${i === lesson.quiz.correct ? '1' : '0'}">
                <div class="quiz-option-dot"></div>
                <span>${escapeHtml(opt)}</span>
              </div>
            `).join('')}
          </div>
          <p class="quiz-feedback" style="font-size:13px;color:var(--text-mute);min-height:18px"></p>
          ${lesson.quiz.exp ? `<p style="font-size:13px;color:var(--text-soft);font-style:italic">${escapeHtml(lesson.quiz.exp)}</p>` : ''}
        </div>
      `;
    }
    return html;
  }

  function renderProjectCard(p) {
    return `
      <article class="project-card" data-href="#/projects">
        <div class="project-thumb" style="background:${p.gradient}">${p.icon}</div>
        <div>
          <h3 style="margin:0 0 6px;font-size:17px;font-weight:700">${escapeHtml(p.title)}</h3>
          <p style="margin:0;color:var(--text-soft);font-size:13px;line-height:1.5">${escapeHtml(p.desc)}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${p.stack.map(s => `<span class="tag">${s}</span>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;color:var(--text-mute);font-size:12px">
          <span>${svg(ICONS.clock, 12, 12)} ${p.duration} · ${p.level}</span>
          <span>${p.xp} XP</span>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    const mini = window.PROJECTS.filter(p => p.tier === 'mini');
    const finals = window.PROJECTS.filter(p => p.tier === 'final');
    return `
      <header class="page-header">
        <span class="page-eyebrow">Proyectos</span>
        <h1 class="page-title gradient">Aprende construyendo</h1>
        <p class="page-sub">La mejor forma de aprender a programar es construir cosas. Estos proyectos van de mini retos a productos completos listos para portfolio.</p>
      </header>

      <section class="section">
        <div class="section-header"><h2 class="section-title">Mini proyectos</h2></div>
        <div class="grid grid-3">${mini.map(renderProjectCard).join('')}</div>
      </section>

      <section class="section">
        <div class="section-header"><h2 class="section-title">Proyectos profesionales</h2></div>
        <div class="grid grid-3">${finals.map(renderProjectCard).join('')}</div>
      </section>
    `;
  }

  function renderAchievement(a) {
    const unlocked = Progress.state.achievements.includes(a.id);
    return `
      <div class="achievement ${unlocked ? '' : 'locked'}">
        ${unlocked ? '<span class="achievement-badge">Desbloqueado</span>' : ''}
        <div class="achievement-icon">${unlocked ? a.icon : svg(ICONS.locked, 22, 22)}</div>
        <h4>${escapeHtml(a.title)}</h4>
        <p>${escapeHtml(a.desc)}</p>
      </div>
    `;
  }

  function renderAchievements() {
    const unlocked = window.ACHIEVEMENTS.filter(a => Progress.state.achievements.includes(a.id));
    const locked = window.ACHIEVEMENTS.filter(a => !Progress.state.achievements.includes(a.id));
    return `
      <header class="page-header">
        <span class="page-eyebrow">Tu colección</span>
        <h1 class="page-title gradient">Logros</h1>
        <p class="page-sub">Cada hito que alcanzas es una insignia más en tu colección. Has desbloqueado ${unlocked.length} de ${window.ACHIEVEMENTS.length}.</p>
      </header>
      ${unlocked.length ? `
        <section class="section">
          <div class="section-header"><h2 class="section-title">Desbloqueados (${unlocked.length})</h2></div>
          <div class="achievements-grid">${unlocked.map(renderAchievement).join('')}</div>
        </section>` : ''}
      <section class="section">
        <div class="section-header"><h2 class="section-title">Por desbloquear (${locked.length})</h2></div>
        <div class="achievements-grid">${locked.map(renderAchievement).join('')}</div>
      </section>
    `;
  }

  function renderProgress() {
    const heat = Progress.activityHeatmap(90);
    const totalXp = Progress.state.xp;
    const totalLessons = Progress.totalLessonsCompleted();
    const lvl = Progress.currentLevel();
    const activeDays = heat.filter(d => d.xp > 0).length;

    return `
      <header class="page-header">
        <span class="page-eyebrow">Estadísticas</span>
        <h1 class="page-title gradient">Tu progreso</h1>
        <p class="page-sub">Una mirada a tu evolución como desarrollador.</p>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-card-icon" style="background:var(--gradient-primary);color:white">${svg(ICONS.bolt, 20, 20)}</div>
          <div class="stat-card-label">XP total</div>
          <div class="stat-card-value">${totalXp}</div>
          <div class="stat-card-delta up">Nivel ${lvl.lvl} · ${lvl.title}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon" style="background:var(--gradient-cool);color:white">${svg(ICONS.book, 20, 20)}</div>
          <div class="stat-card-label">Lecciones</div>
          <div class="stat-card-value">${totalLessons}</div>
          <div class="stat-card-delta">completadas</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon" style="background:var(--gradient-warm);color:white">${svg(ICONS.flame, 20, 20)}</div>
          <div class="stat-card-label">Racha</div>
          <div class="stat-card-value">${Progress.state.streak}</div>
          <div class="stat-card-delta">días seguidos</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon" style="background:var(--gradient-success);color:white">${svg(ICONS.award, 20, 20)}</div>
          <div class="stat-card-label">Logros</div>
          <div class="stat-card-value">${Progress.state.achievements.length}</div>
          <div class="stat-card-delta">de ${window.ACHIEVEMENTS.length}</div>
        </div>
      </div>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Actividad reciente</h2>
            <p class="section-sub">${activeDays} días activos en los últimos 90 días.</p>
          </div>
        </div>
        <div class="card">
          <div class="activity-grid">
            ${heat.map(d => `<div class="activity-cell ${d.level ? 'l' + d.level : ''}" title="${d.date}: ${d.xp} XP"></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-header"><h2 class="section-title">Progreso por curso</h2></div>
        <div class="grid grid-2">
          ${window.COURSES.map(c => {
            const p = Progress.courseProgress(c.id);
            return `
              <div class="card">
                <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px">
                  <div class="course-icon" style="background:${c.gradient};width:44px;height:44px;font-size:14px;border-radius:12px">${c.icon}</div>
                  <div style="flex:1">
                    <h3 style="margin:0;font-size:16px;font-weight:700">${c.title}</h3>
                    <small style="color:var(--text-mute)">${p.done} / ${p.total} lecciones</small>
                  </div>
                  <div style="font-size:22px;font-weight:700;font-variant-numeric:tabular-nums">${p.pct}%</div>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width:${p.pct}%;background:${c.gradient}"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function renderPlayground() {
    Editor.init();
    return `
      <header class="page-header">
        <span class="page-eyebrow">Editor</span>
        <h1 class="page-title gradient">Playground</h1>
        <p class="page-sub">Experimenta con HTML, CSS y JavaScript. El resultado se actualiza en vivo.</p>
      </header>
      <div class="playground-layout">
        <div class="editor-pane">
          <div class="editor-tabs">
            <button class="editor-tab active" data-tab="html">HTML</button>
            <button class="editor-tab" data-tab="css">CSS</button>
            <button class="editor-tab" data-tab="js">JS</button>
            <div style="margin-left:auto;padding:8px 12px;display:flex;gap:8px">
              <button class="btn btn-sm" id="resetEditor">Reset</button>
              <button class="btn btn-sm btn-primary" id="runEditor">${svg(ICONS.play, 12, 12)} Ejecutar</button>
            </div>
          </div>
          <textarea class="editor-textarea" id="editorArea" spellcheck="false"></textarea>
        </div>
        <div class="preview-pane">
          <div class="preview-header">
            <span>Vista previa en vivo</span>
            <span id="previewStatus" style="color:var(--success)">● Listo</span>
          </div>
          <iframe class="preview-frame" id="previewFrame" sandbox="allow-scripts allow-modals allow-forms"></iframe>
          <div class="preview-console" id="previewConsole">
            <div class="log-line" style="color:#888">// La consola aparecerá aquí</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    const s = Progress.state.settings;
    return `
      <header class="page-header">
        <span class="page-eyebrow">Configuración</span>
        <h1 class="page-title gradient">Ajustes</h1>
        <p class="page-sub">Personaliza tu experiencia de aprendizaje.</p>
      </header>

      <div class="card" style="padding:0 24px">
        <div class="settings-row">
          <div>
            <div class="settings-row-label">Nombre de usuario</div>
            <div class="settings-row-desc">Cómo te llamamos en la plataforma.</div>
          </div>
          <input id="userNameInput" class="search-box" style="width:220px;padding:8px 12px;background:var(--bg-elev-2);border:1px solid var(--border);border-radius:8px;color:var(--text)" value="${escapeHtml(Progress.state.user.name)}">
        </div>
        <div class="settings-row">
          <div>
            <div class="settings-row-label">Tema oscuro</div>
            <div class="settings-row-desc">Aplica un esquema de colores oscuro.</div>
          </div>
          <div class="switch ${document.documentElement.dataset.theme === 'dark' ? 'on' : ''}" data-setting="theme"></div>
        </div>
        <div class="settings-row">
          <div>
            <div class="settings-row-label">Notificaciones</div>
            <div class="settings-row-desc">Muestra avisos al completar lecciones y desbloquear logros.</div>
          </div>
          <div class="switch ${s.notifications ? 'on' : ''}" data-setting="notifications"></div>
        </div>
        <div class="settings-row">
          <div>
            <div class="settings-row-label">Sonidos</div>
            <div class="settings-row-desc">Activa sonidos al ganar XP o completar quizzes.</div>
          </div>
          <div class="switch ${s.sound ? 'on' : ''}" data-setting="sound"></div>
        </div>
        <div class="settings-row">
          <div>
            <div class="settings-row-label" style="color:var(--danger)">Reiniciar progreso</div>
            <div class="settings-row-desc">Borra todo tu progreso, XP y logros. No se puede deshacer.</div>
          </div>
          <button class="btn" id="resetProgress" style="color:var(--danger);border-color:rgba(239,68,68,0.3)">Reiniciar</button>
        </div>
      </div>
    `;
  }

  function renderNotFound() {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">${svg(ICONS.book, 28, 28)}</div>
        <h2 style="margin:0 0 6px">No encontrado</h2>
        <p style="margin:0 0 16px">La página que buscas no existe.</p>
        <a class="btn btn-primary" href="#/dashboard">Volver al dashboard</a>
      </div>
    `;
  }

  // -------------------- Toast --------------------
  function toast(message, type = 'info') {
    const el = $('#toast');
    if (!el) return;
    const icons = { success: '✓', info: 'i', warn: '!' };
    el.className = `toast ${type}`;
    el.innerHTML = `<div class="toast-icon">${icons[type] || 'i'}</div><span>${escapeHtml(message)}</span>`;
    el.classList.add('show');
    clearTimeout(window._toastT);
    window._toastT = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // -------------------- Command palette --------------------
  function paletteResults(query) {
    const q = query.toLowerCase().trim();
    const results = [];
    window.COURSES.forEach(c => {
      if (!q || c.name.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) {
        results.push({
          icon: c.icon,
          color: c.gradient,
          title: c.name,
          sub: 'Curso · ' + c.tags.join(', '),
          href: '#/course/' + c.id,
        });
      }
    });
    if (results.length > 8) return results.slice(0, 8);
    window.COURSES.forEach(c => {
      const data = window['LESSONS_' + c.id.toUpperCase()];
      if (!data) return;
      data.modules.forEach(m => m.lessons.forEach(l => {
        if (results.length > 12) return;
        if (q && l.title.toLowerCase().includes(q)) {
          results.push({
            icon: c.icon,
            color: c.gradient,
            title: l.title,
            sub: c.title + ' · ' + m.title,
            href: '#/lesson/' + c.id + '/' + l.id,
          });
        }
      }));
    });
    return results;
  }

  function renderPalette(query) {
    const results = paletteResults(query);
    return results.length
      ? results.map((r, i) => `
        <div class="palette-result ${i === 0 ? 'active' : ''}" data-href="${r.href}">
          <div class="palette-result-icon" style="background:${r.color}">${r.icon}</div>
          <div>
            <div>${escapeHtml(r.title)}</div>
            <div style="font-size:11px;color:var(--text-mute)">${escapeHtml(r.sub)}</div>
          </div>
        </div>
      `).join('')
      : '<div style="padding:20px;text-align:center;color:var(--text-mute);font-size:14px">Sin resultados</div>';
  }

  // -------------------- Export --------------------
  window.UI = {
    $: $, $$: $$, escapeHtml,
    renderSidebarLangs, updateUserCard,
    renderDashboard, renderCourses, renderCourseDetail, renderLessonView,
    renderProjects, renderAchievements, renderProgress, renderPlayground,
    renderSettings, renderNotFound,
    renderPalette,
    toast,
    highlight() { if (window.Prism) window.Prism.highlightAll(); },
  };
})();
