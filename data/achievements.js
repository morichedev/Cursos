// =============================================================================
// Logros / Achievements
// =============================================================================
window.ACHIEVEMENTS = [
  { id: 'first-step', icon: '🚀', title: 'Primer paso', desc: 'Completa tu primera lección', condition: { type: 'lessons', count: 1 } },
  { id: 'getting-started', icon: '🌱', title: 'En marcha', desc: 'Completa 5 lecciones', condition: { type: 'lessons', count: 5 } },
  { id: 'committed', icon: '💪', title: 'Comprometido', desc: 'Completa 25 lecciones', condition: { type: 'lessons', count: 25 } },
  { id: 'centurion', icon: '🏛', title: 'Centurión', desc: 'Completa 100 lecciones', condition: { type: 'lessons', count: 100 } },
  { id: 'xp-100', icon: '⭐', title: 'Estrella en ascenso', desc: 'Acumula 100 XP', condition: { type: 'xp', count: 100 } },
  { id: 'xp-500', icon: '🌟', title: 'Brillante', desc: 'Acumula 500 XP', condition: { type: 'xp', count: 500 } },
  { id: 'xp-1500', icon: '💫', title: 'Maestro XP', desc: 'Acumula 1500 XP', condition: { type: 'xp', count: 1500 } },
  { id: 'streak-3', icon: '🔥', title: 'En racha', desc: 'Aprende 3 días seguidos', condition: { type: 'streak', count: 3 } },
  { id: 'streak-7', icon: '🔥', title: 'Semana perfecta', desc: 'Aprende 7 días seguidos', condition: { type: 'streak', count: 7 } },
  { id: 'streak-30', icon: '🔥', title: 'Imparable', desc: 'Aprende 30 días seguidos', condition: { type: 'streak', count: 30 } },
  { id: 'html-master', icon: 'H', title: 'HTML Master', desc: 'Completa todo el curso de HTML', condition: { type: 'course', courseId: 'html' } },
  { id: 'css-master', icon: 'C', title: 'CSS Wizard', desc: 'Completa todo el curso de CSS', condition: { type: 'course', courseId: 'css' } },
  { id: 'js-master', icon: 'JS', title: 'JS Ninja', desc: 'Completa todo el curso de JavaScript', condition: { type: 'course', courseId: 'js' } },
  { id: 'py-master', icon: 'Py', title: 'Pythonista', desc: 'Completa todo el curso de Python', condition: { type: 'course', courseId: 'python' } },
  { id: 'php-master', icon: 'PHP', title: 'PHP Pro', desc: 'Completa todo el curso de PHP', condition: { type: 'course', courseId: 'php' } },
  { id: 'sql-master', icon: 'SQL', title: 'SQL Architect', desc: 'Completa todo el curso de SQL', condition: { type: 'course', courseId: 'sql' } },
  { id: 'fullstack', icon: '🎯', title: 'Fullstack', desc: 'Completa los 6 cursos', condition: { type: 'allCourses' } },
  { id: 'night-owl', icon: '🌙', title: 'Búho nocturno', desc: 'Estudia después de medianoche', condition: { type: 'time', hour: 0 } },
  { id: 'early-bird', icon: '🌅', title: 'Madrugador', desc: 'Estudia antes de las 7 AM', condition: { type: 'time', hour: 7 } },
  { id: 'quiz-king', icon: '🧠', title: 'Genio de los quizzes', desc: 'Acierta 20 quizzes', condition: { type: 'quizzes', count: 20 } },
];

// Niveles del usuario
window.LEVELS = [
  { lvl: 1, title: 'Novato', minXp: 0 },
  { lvl: 2, title: 'Aprendiz', minXp: 100 },
  { lvl: 3, title: 'Estudiante', minXp: 250 },
  { lvl: 4, title: 'Codificador', minXp: 500 },
  { lvl: 5, title: 'Desarrollador', minXp: 800 },
  { lvl: 6, title: 'Pro', minXp: 1200 },
  { lvl: 7, title: 'Senior', minXp: 1800 },
  { lvl: 8, title: 'Arquitecto', minXp: 2500 },
  { lvl: 9, title: 'Mentor', minXp: 3500 },
  { lvl: 10, title: 'Leyenda', minXp: 5000 },
];
