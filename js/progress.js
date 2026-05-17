// =============================================================================
// Progress — Estado del usuario, XP, niveles, racha, logros
// =============================================================================
(function () {
  const STORAGE_KEY = 'codeacademy_state_v1';

  const defaultState = {
    user: { name: 'Aprendiz' },
    completedLessons: {},   // { lessonId: true }
    xp: 0,
    quizzesCorrect: 0,
    streak: 0,
    lastStudyDate: null,    // 'YYYY-MM-DD'
    achievements: [],       // array de ids desbloqueados
    activity: {},           // { 'YYYY-MM-DD': xp_ganado }
    settings: { theme: 'dark', notifications: true, sound: true },
  };

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch (e) {
      console.warn('Estado corrupto, reseteando', e);
      return structuredClone(defaultState);
    }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { console.warn('No se pudo guardar', e); }
  }

  let state = load();

  // ----------------- API pública -----------------

  const Progress = {
    get state() { return state; },

    completeLesson(lessonId, xp = 10) {
      if (state.completedLessons[lessonId]) return { alreadyDone: true };
      state.completedLessons[lessonId] = true;
      state.xp += xp;

      const today = new Date().toISOString().slice(0, 10);
      state.activity[today] = (state.activity[today] || 0) + xp;

      this.updateStreak(today);
      const newAchievements = this.checkAchievements();

      save();
      return { xpGained: xp, level: this.currentLevel(), newAchievements };
    },

    isCompleted(lessonId) { return !!state.completedLessons[lessonId]; },

    updateStreak(today) {
      if (state.lastStudyDate === today) return;
      const last = state.lastStudyDate;
      if (!last) {
        state.streak = 1;
      } else {
        const lastDate = new Date(last);
        const todayDate = new Date(today);
        const diff = Math.round((todayDate - lastDate) / 86400000);
        if (diff === 1) state.streak += 1;
        else if (diff > 1) state.streak = 1;
      }
      state.lastStudyDate = today;
    },

    addQuizCorrect() {
      state.quizzesCorrect += 1;
      state.xp += 5;
      save();
    },

    currentLevel() {
      const levels = window.LEVELS || [];
      let current = levels[0];
      for (const l of levels) if (state.xp >= l.minXp) current = l;
      const next = levels.find(l => l.minXp > state.xp);
      const progress = next
        ? (state.xp - current.minXp) / (next.minXp - current.minXp)
        : 1;
      return { ...current, next, progress, nextXp: next ? next.minXp : current.minXp };
    },

    courseProgress(courseId) {
      const data = window[`LESSONS_${courseId.toUpperCase()}`];
      if (!data) return { done: 0, total: 0, pct: 0 };
      let total = 0, done = 0;
      data.modules.forEach(m => {
        m.lessons.forEach(l => {
          total++;
          if (state.completedLessons[l.id]) done++;
        });
      });
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    },

    totalLessonsCompleted() {
      return Object.keys(state.completedLessons).length;
    },

    checkAchievements() {
      const achievements = window.ACHIEVEMENTS || [];
      const unlocked = [];
      const now = new Date();
      const hour = now.getHours();

      achievements.forEach(a => {
        if (state.achievements.includes(a.id)) return;
        let ok = false;
        const c = a.condition;
        if (c.type === 'lessons') ok = this.totalLessonsCompleted() >= c.count;
        else if (c.type === 'xp') ok = state.xp >= c.count;
        else if (c.type === 'streak') ok = state.streak >= c.count;
        else if (c.type === 'quizzes') ok = state.quizzesCorrect >= c.count;
        else if (c.type === 'course') ok = this.courseProgress(c.courseId).pct === 100;
        else if (c.type === 'allCourses')
          ok = (window.COURSES || []).every(course => this.courseProgress(course.id).pct === 100);
        else if (c.type === 'time')
          ok = c.hour === 0 ? hour >= 0 && hour < 5 : hour < c.hour;

        if (ok) {
          state.achievements.push(a.id);
          unlocked.push(a);
        }
      });
      return unlocked;
    },

    setSetting(key, value) {
      state.settings[key] = value;
      save();
    },

    setUserName(name) {
      state.user.name = name || 'Aprendiz';
      save();
    },

    reset() {
      state = structuredClone(defaultState);
      save();
    },

    activityHeatmap(days = 90) {
      const result = [];
      const today = new Date();
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const xp = state.activity[key] || 0;
        let level = 0;
        if (xp > 0) level = 1;
        if (xp >= 50) level = 2;
        if (xp >= 100) level = 3;
        if (xp >= 200) level = 4;
        result.push({ date: key, xp, level });
      }
      return result;
    },
  };

  window.Progress = Progress;
})();
