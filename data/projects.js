// =============================================================================
// Proyectos — Mini y completos
// =============================================================================
window.PROJECTS = [
  // ---------- MINI ----------
  { id: 'p-landing', tier: 'mini', stack: ['HTML', 'CSS'], title: 'Landing page premium',
    desc: 'Hero, características, testimonios y CTA. Responsive con dark mode.',
    duration: '4h', xp: 80, level: 'Intermedio',
    icon: 'LP', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    skills: ['Flexbox', 'Grid', 'Variables', 'Responsive']
  },
  { id: 'p-portfolio', tier: 'mini', stack: ['HTML', 'CSS', 'JS'], title: 'Portfolio personal',
    desc: 'Tarjeta de presentación, proyectos, formulario de contacto, modo oscuro.',
    duration: '6h', xp: 120, level: 'Intermedio',
    icon: 'P', gradient: 'linear-gradient(135deg, #f97316, #ec4899)',
    skills: ['Animaciones', 'DOM', 'LocalStorage']
  },
  { id: 'p-todo', tier: 'mini', stack: ['JS'], title: 'To-do app',
    desc: 'Añade, edita, completa y filtra tareas con persistencia.',
    duration: '3h', xp: 60, level: 'Principiante',
    icon: '✓', gradient: 'linear-gradient(135deg, #10b981, #059669)',
    skills: ['DOM', 'Eventos', 'LocalStorage']
  },
  { id: 'p-weather', tier: 'mini', stack: ['JS'], title: 'Weather app',
    desc: 'Consume la API de OpenWeather, muestra clima por ciudad.',
    duration: '4h', xp: 90, level: 'Intermedio',
    icon: '☀', gradient: 'linear-gradient(135deg, #fbbf24, #f97316)',
    skills: ['Fetch API', 'Async/Await', 'UI dinámica']
  },
  { id: 'p-calc', tier: 'mini', stack: ['JS'], title: 'Calculadora científica',
    desc: 'Calculadora con operaciones avanzadas, historial y atajos.',
    duration: '5h', xp: 100, level: 'Intermedio',
    icon: '∑', gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    skills: ['Eventos', 'Estado', 'Math']
  },
  { id: 'p-blog', tier: 'mini', stack: ['HTML', 'CSS', 'JS'], title: 'Blog estático',
    desc: 'Listado de posts, vista de detalle, búsqueda y tags.',
    duration: '6h', xp: 120, level: 'Intermedio',
    icon: '✎', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    skills: ['Routing', 'Markdown', 'SEO']
  },
  { id: 'p-scraper', tier: 'mini', stack: ['Python'], title: 'Web scraper de noticias',
    desc: 'Extrae titulares de un sitio y los guarda en CSV con filtros.',
    duration: '4h', xp: 100, level: 'Intermedio',
    icon: 'Py', gradient: 'linear-gradient(135deg, #3776ab, #ffd43b)',
    skills: ['Requests', 'BeautifulSoup', 'CSV']
  },
  { id: 'p-bot', tier: 'mini', stack: ['Python'], title: 'Bot de automatización',
    desc: 'Script que renombra archivos, redimensiona imágenes y envía emails.',
    duration: '5h', xp: 120, level: 'Intermedio',
    icon: 'Py', gradient: 'linear-gradient(135deg, #6366f1, #06b6d4)',
    skills: ['os/pathlib', 'PIL', 'SMTP']
  },
  { id: 'p-login', tier: 'mini', stack: ['PHP', 'SQL'], title: 'Sistema de login',
    desc: 'Registro, login, recuperar contraseña, sesiones y CSRF.',
    duration: '7h', xp: 150, level: 'Avanzado',
    icon: '🔐', gradient: 'linear-gradient(135deg, #1f2937, #4b5563)',
    skills: ['PDO', 'Sesiones', 'Seguridad']
  },
  { id: 'p-crud', tier: 'mini', stack: ['PHP', 'SQL'], title: 'CRUD de productos',
    desc: 'Listar, crear, editar y eliminar productos con paginación.',
    duration: '6h', xp: 130, level: 'Intermedio',
    icon: 'CRUD', gradient: 'linear-gradient(135deg, #777bb4, #4f5b93)',
    skills: ['PDO', 'Forms', 'MVC']
  },

  // ---------- COMPLETOS ----------
  { id: 'p-ecommerce', tier: 'final', stack: ['HTML', 'CSS', 'JS', 'PHP', 'SQL'], title: 'E-commerce fullstack',
    desc: 'Catálogo, carrito, checkout, panel admin, pasarela de pago y emails.',
    duration: '40h', xp: 600, level: 'Experto',
    icon: '🛒', gradient: 'linear-gradient(135deg, #f97316, #dc2626)',
    skills: ['Auth', 'Stripe', 'Email', 'Admin', 'SEO']
  },
  { id: 'p-social', tier: 'final', stack: ['JS', 'Python', 'SQL'], title: 'Red social mini',
    desc: 'Perfiles, posts, likes, comentarios, follow, feed personalizado.',
    duration: '50h', xp: 800, level: 'Experto',
    icon: '👥', gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    skills: ['REST API', 'Feed', 'Auth JWT', 'Real-time']
  },
  { id: 'p-saas', tier: 'final', stack: ['JS', 'Python', 'SQL'], title: 'SaaS de gestión',
    desc: 'Plataforma multi-tenant: dashboard, suscripciones, equipos y permisos.',
    duration: '60h', xp: 1000, level: 'Experto',
    icon: 'SaaS', gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
    skills: ['Multi-tenant', 'Stripe Billing', 'RBAC', 'Webhooks']
  },
  { id: 'p-dashboard', tier: 'final', stack: ['HTML', 'CSS', 'JS'], title: 'Dashboard analítico',
    desc: 'Métricas en tiempo real, gráficas, filtros y exportar reportes.',
    duration: '25h', xp: 400, level: 'Avanzado',
    icon: '📊', gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    skills: ['Charts', 'Filtros', 'WebSockets', 'PDF']
  },
  { id: 'p-cms', tier: 'final', stack: ['PHP', 'SQL', 'JS'], title: 'Mini CMS',
    desc: 'Panel para crear, editar y publicar contenido con editor rico.',
    duration: '30h', xp: 500, level: 'Avanzado',
    icon: 'CMS', gradient: 'linear-gradient(135deg, #1e40af, #7c3aed)',
    skills: ['WYSIWYG', 'Media', 'Roles', 'API']
  },
  { id: 'p-platform', tier: 'final', stack: ['HTML', 'CSS', 'JS', 'Python', 'SQL'], title: 'Plataforma educativa',
    desc: 'Como esta misma: cursos, lecciones, progreso, gamificación.',
    duration: '80h', xp: 1500, level: 'Experto',
    icon: '🎓', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    skills: ['Gamificación', 'Tracking', 'Comunidad', 'Pagos']
  },
];
