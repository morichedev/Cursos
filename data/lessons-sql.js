// =============================================================================
// SQL — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_SQL = {
  courseId: 'sql',
  modules: [
    {
      id: 'sql-intro',
      title: 'Introducción a SQL',
      desc: 'Qué es una base de datos relacional y por qué SQL es universal.',
      lessons: [
        {
          id: 'sql-i-1', title: 'Bases de datos relacionales', type: 'theory', duration: 8, xp: 10,
          content: `
            <p>Una base de datos relacional almacena información en <strong>tablas</strong> con filas y columnas. Las tablas se conectan entre sí mediante claves (relaciones).</p>
            <h2>Conceptos clave</h2>
            <ul>
              <li><strong>Tabla</strong>: entidad (usuarios, productos).</li>
              <li><strong>Columna</strong>: atributo (nombre, precio).</li>
              <li><strong>Fila</strong>: registro individual.</li>
              <li><strong>PRIMARY KEY</strong>: identifica únicamente cada fila.</li>
              <li><strong>FOREIGN KEY</strong>: referencia a otra tabla.</li>
            </ul>
          `,
          code: { lang: 'sql', label: 'crear-tabla.sql', source: `-- Crear base de datos\nCREATE DATABASE mi_app CHARACTER SET utf8mb4;\nUSE mi_app;\n\n-- Crear tabla\nCREATE TABLE users (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(100) NOT NULL,\n  email VARCHAR(150) UNIQUE NOT NULL,\n  edad INT CHECK (edad >= 0),\n  rol ENUM('admin', 'user', 'guest') DEFAULT 'user',\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP\n);\n\n-- Insertar datos\nINSERT INTO users (nombre, email, edad) VALUES\n  ('Alex', 'alex@dev.com', 28),\n  ('María', 'maria@dev.com', 31),\n  ('John', 'john@dev.com', 24);` }
        },
      ]
    },
    {
      id: 'sql-select',
      title: 'SELECT, WHERE y ORDER BY',
      desc: 'Lee y filtra datos como un profesional.',
      lessons: [
        {
          id: 'sql-s-1', title: 'SELECT básico', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>SELECT es la consulta más usada. Recupera datos de una o más tablas.</p>
          `,
          code: { lang: 'sql', label: 'select.sql', source: `-- Todas las columnas (evita en producción)\nSELECT * FROM users;\n\n-- Columnas específicas\nSELECT nombre, email FROM users;\n\n-- Con alias\nSELECT nombre AS name, email AS correo FROM users;\n\n-- Distinct (sin duplicados)\nSELECT DISTINCT rol FROM users;\n\n-- Limitar resultados\nSELECT * FROM users LIMIT 10;\nSELECT * FROM users LIMIT 10 OFFSET 20; -- pagina 3\n\n-- Calcular columnas\nSELECT \n  nombre,\n  edad,\n  edad * 12 AS edad_meses,\n  YEAR(NOW()) - edad AS anio_nacimiento\nFROM users;\n\n-- Concatenar\nSELECT CONCAT(nombre, ' <', email, '>') AS contacto FROM users;` }
        },
        {
          id: 'sql-s-2', title: 'WHERE: filtros poderosos', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>WHERE filtra filas. Combínalo con AND, OR, IN, BETWEEN, LIKE, IS NULL.</p>
          `,
          code: { lang: 'sql', label: 'where.sql', source: `-- Comparación\nSELECT * FROM users WHERE edad > 25;\nSELECT * FROM users WHERE rol = 'admin';\nSELECT * FROM users WHERE edad != 28;\n\n-- AND / OR\nSELECT * FROM users\nWHERE edad >= 18 AND rol = 'admin';\n\nSELECT * FROM users\nWHERE rol = 'admin' OR rol = 'owner';\n\n-- IN (atajo para múltiples OR)\nSELECT * FROM users WHERE rol IN ('admin', 'owner', 'editor');\nSELECT * FROM users WHERE id IN (1, 5, 8, 12);\n\n-- BETWEEN (incluyente)\nSELECT * FROM users WHERE edad BETWEEN 18 AND 30;\nSELECT * FROM orders WHERE created_at BETWEEN '2026-01-01' AND '2026-03-31';\n\n-- LIKE (patrones)\nSELECT * FROM users WHERE nombre LIKE 'A%';     -- empieza por A\nSELECT * FROM users WHERE email LIKE '%@gmail.com';\nSELECT * FROM users WHERE nombre LIKE '_aría';  -- _ = un carácter\n\n-- NULL\nSELECT * FROM users WHERE telefono IS NULL;\nSELECT * FROM users WHERE telefono IS NOT NULL;\n\n-- Negación\nSELECT * FROM users WHERE NOT (rol = 'admin');` }
        },
        {
          id: 'sql-s-3', title: 'ORDER BY y LIMIT', type: 'theory', duration: 8, xp: 15,
          content: `
            <p>ORDER BY ordena los resultados. ASC (default) o DESC.</p>
          `,
          code: { lang: 'sql', label: 'order.sql', source: `-- Ordenar por una columna\nSELECT * FROM users ORDER BY edad DESC;\n\n-- Por varias\nSELECT * FROM users\nORDER BY rol ASC, edad DESC, nombre ASC;\n\n-- Por columna calculada\nSELECT nombre, precio, stock,\n       precio * stock AS valor_total\nFROM products\nORDER BY valor_total DESC\nLIMIT 5;\n\n-- Random\nSELECT * FROM products ORDER BY RAND() LIMIT 3;` }
        },
      ]
    },
    {
      id: 'sql-aggregate',
      title: 'Agregaciones y GROUP BY',
      desc: 'COUNT, SUM, AVG, MIN, MAX y agrupaciones.',
      lessons: [
        {
          id: 'sql-a-1', title: 'Funciones de agregación', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Las agregaciones resumen datos: cuántos hay, cuánto suman, cuál es el promedio, etc.</p>
          `,
          code: { lang: 'sql', label: 'aggregations.sql', source: `-- Contar filas\nSELECT COUNT(*) AS total FROM users;\nSELECT COUNT(telefono) FROM users; -- ignora NULL\nSELECT COUNT(DISTINCT rol) FROM users;\n\n-- Suma, promedio, min, max\nSELECT \n  SUM(precio) AS total_inventario,\n  AVG(precio) AS precio_promedio,\n  MIN(precio) AS mas_barato,\n  MAX(precio) AS mas_caro\nFROM products;\n\n-- Combinado con WHERE\nSELECT AVG(edad) FROM users WHERE rol = 'admin';\n\n-- Funciones de texto\nSELECT UPPER(nombre), LENGTH(nombre) FROM users;\n\n-- Funciones de fecha\nSELECT NOW(), CURDATE(), CURTIME();\nSELECT \n  DATE_FORMAT(created_at, '%Y-%m-%d') AS fecha,\n  DATEDIFF(NOW(), created_at) AS dias_antiguedad\nFROM orders;` }
        },
        {
          id: 'sql-a-2', title: 'GROUP BY y HAVING', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>GROUP BY agrupa filas con un valor común. HAVING filtra grupos (es como WHERE pero para agregaciones).</p>
          `,
          code: { lang: 'sql', label: 'group-having.sql', source: `-- Contar usuarios por rol\nSELECT rol, COUNT(*) AS total\nFROM users\nGROUP BY rol;\n\n-- Ventas por categoría\nSELECT \n  categoria,\n  COUNT(*) AS num_productos,\n  SUM(stock) AS stock_total,\n  AVG(precio) AS precio_medio\nFROM products\nGROUP BY categoria\nORDER BY precio_medio DESC;\n\n-- HAVING: filtrar grupos\nSELECT categoria, COUNT(*) AS total\nFROM products\nGROUP BY categoria\nHAVING total > 5;\n\n-- Ventas por mes y año\nSELECT \n  YEAR(created_at) AS anio,\n  MONTH(created_at) AS mes,\n  SUM(total) AS ingresos\nFROM orders\nGROUP BY anio, mes\nORDER BY anio DESC, mes DESC;\n\n-- Top clientes\nSELECT \n  user_id,\n  COUNT(*) AS num_pedidos,\n  SUM(total) AS gasto_total\nFROM orders\nGROUP BY user_id\nHAVING gasto_total > 1000\nORDER BY gasto_total DESC\nLIMIT 10;` }
        },
      ]
    },
    {
      id: 'sql-joins',
      title: 'JOINs: combinar tablas',
      desc: 'INNER, LEFT, RIGHT, FULL JOIN y self-joins.',
      lessons: [
        {
          id: 'sql-j-1', title: 'INNER JOIN', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>INNER JOIN devuelve filas que existen en <strong>ambas</strong> tablas según la condición.</p>
          `,
          code: { lang: 'sql', label: 'inner-join.sql', source: `-- Esquema de ejemplo\n-- users (id, nombre, email)\n-- orders (id, user_id, total, created_at)\n-- order_items (id, order_id, product_id, qty, precio)\n-- products (id, nombre, categoria, precio)\n\n-- Usuarios con sus pedidos\nSELECT \n  u.nombre,\n  o.id AS pedido,\n  o.total,\n  o.created_at\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id;\n\n-- Equivalente con alias y JOIN sin INNER (es el default)\nSELECT u.nombre, o.total\nFROM users AS u\nJOIN orders AS o ON o.user_id = u.id\nWHERE o.total > 100;\n\n-- Múltiples JOINs\nSELECT \n  u.nombre AS cliente,\n  p.nombre AS producto,\n  oi.qty,\n  oi.precio,\n  oi.qty * oi.precio AS subtotal\nFROM users u\nJOIN orders o      ON o.user_id = u.id\nJOIN order_items oi ON oi.order_id = o.id\nJOIN products p    ON p.id = oi.product_id\nORDER BY u.nombre, o.id;` }
        },
        {
          id: 'sql-j-2', title: 'LEFT JOIN y otros', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>LEFT JOIN incluye todas las filas de la izquierda, aunque no haya match. Esencial para encontrar "qué falta".</p>
          `,
          code: { lang: 'sql', label: 'left-join.sql', source: `-- Todos los usuarios, con o sin pedidos\nSELECT \n  u.nombre,\n  COUNT(o.id) AS num_pedidos,\n  COALESCE(SUM(o.total), 0) AS total_gastado\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.nombre\nORDER BY total_gastado DESC;\n\n-- Encontrar usuarios SIN pedidos\nSELECT u.*\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.id IS NULL;\n\n-- RIGHT JOIN (inverso de LEFT)\nSELECT o.id, u.nombre\nFROM orders o\nRIGHT JOIN users u ON u.id = o.user_id;\n\n-- FULL OUTER JOIN (no en MySQL, simúlalo con UNION)\nSELECT u.nombre, o.total FROM users u LEFT JOIN orders o ON o.user_id = u.id\nUNION\nSELECT u.nombre, o.total FROM users u RIGHT JOIN orders o ON o.user_id = u.id;\n\n-- SELF JOIN: empleados y sus jefes\nSELECT \n  e.nombre AS empleado,\n  j.nombre AS jefe\nFROM employees e\nLEFT JOIN employees j ON j.id = e.manager_id;` }
        },
      ]
    },
    {
      id: 'sql-advanced',
      title: 'Subconsultas, vistas y funciones avanzadas',
      desc: 'Subqueries, CTEs, window functions y vistas.',
      lessons: [
        {
          id: 'sql-adv-1', title: 'Subconsultas y CTEs', type: 'theory', duration: 16, xp: 35,
          content: `
            <p>Una subconsulta es una consulta dentro de otra. Las CTEs (Common Table Expressions) son más legibles para consultas complejas.</p>
          `,
          code: { lang: 'sql', label: 'subqueries.sql', source: `-- Subconsulta en WHERE\nSELECT * FROM products\nWHERE precio > (SELECT AVG(precio) FROM products);\n\n-- Subconsulta en FROM\nSELECT categoria, total\nFROM (\n  SELECT categoria, SUM(stock) AS total\n  FROM products\n  GROUP BY categoria\n) AS sub\nWHERE total > 100;\n\n-- Subconsulta correlacionada\nSELECT u.nombre,\n  (SELECT COUNT(*) FROM orders WHERE user_id = u.id) AS pedidos\nFROM users u;\n\n-- EXISTS\nSELECT * FROM users u\nWHERE EXISTS (\n  SELECT 1 FROM orders WHERE user_id = u.id AND total > 500\n);\n\n-- CTE (mucho más legible)\nWITH ventas_por_mes AS (\n  SELECT \n    YEAR(created_at) AS anio,\n    MONTH(created_at) AS mes,\n    SUM(total) AS ingresos\n  FROM orders\n  GROUP BY anio, mes\n),\npromedio AS (\n  SELECT AVG(ingresos) AS media FROM ventas_por_mes\n)\nSELECT v.*, p.media,\n  v.ingresos - p.media AS diferencia\nFROM ventas_por_mes v\nCROSS JOIN promedio p\nORDER BY v.anio DESC, v.mes DESC;\n\n-- CTE recursiva: jerarquía de categorías\nWITH RECURSIVE cat_tree AS (\n  SELECT id, nombre, parent_id, 0 AS nivel\n  FROM categories WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.id, c.nombre, c.parent_id, ct.nivel + 1\n  FROM categories c\n  JOIN cat_tree ct ON ct.id = c.parent_id\n)\nSELECT * FROM cat_tree ORDER BY nivel, nombre;` }
        },
        {
          id: 'sql-adv-2', title: 'Window functions', type: 'theory', duration: 16, xp: 40,
          content: `
            <p>Las window functions calculan valores sobre un conjunto de filas relacionadas sin agruparlas. Son la herramienta más potente del SQL moderno.</p>
          `,
          code: { lang: 'sql', label: 'window.sql', source: `-- Ranking dentro de cada categoría\nSELECT \n  nombre, categoria, precio,\n  RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS rk,\n  DENSE_RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS drk,\n  ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY precio DESC) AS rn\nFROM products;\n\n-- Total acumulado\nSELECT \n  order_id, created_at, total,\n  SUM(total) OVER (ORDER BY created_at) AS acumulado\nFROM orders;\n\n-- Comparar con la fila anterior\nSELECT \n  mes, ingresos,\n  LAG(ingresos) OVER (ORDER BY mes) AS mes_anterior,\n  ingresos - LAG(ingresos) OVER (ORDER BY mes) AS variacion\nFROM ventas_mensuales;\n\n-- Promedio móvil (3 meses)\nSELECT \n  mes, ingresos,\n  AVG(ingresos) OVER (\n    ORDER BY mes\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n  ) AS promedio_movil\nFROM ventas_mensuales;\n\n-- Top 3 productos por categoría\nWITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY ventas DESC) AS rn\n  FROM products\n)\nSELECT * FROM ranked WHERE rn <= 3;` }
        },
        {
          id: 'sql-adv-3', title: 'Índices y optimización', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>Los índices son como el índice de un libro: aceleran las búsquedas, pero ralentizan INSERTs. Úsalos en columnas de WHERE, JOIN y ORDER BY frecuentes.</p>
          `,
          code: { lang: 'sql', label: 'indexes.sql', source: `-- Crear índice\nCREATE INDEX idx_users_email ON users(email);\nCREATE UNIQUE INDEX idx_users_email ON users(email);\n\n-- Índice compuesto (orden importa)\nCREATE INDEX idx_orders_user_date ON orders(user_id, created_at);\n\n-- Eliminar\nDROP INDEX idx_users_email ON users;\n\n-- Analizar el plan de ejecución\nEXPLAIN SELECT * FROM users WHERE email = 'a@b.com';\nEXPLAIN ANALYZE SELECT ...;\n\n-- Buenas prácticas\n-- ✅ Usa columnas indexadas en WHERE\n-- ✅ Evita SELECT * en producción\n-- ✅ Usa LIMIT cuando puedas\n-- ✅ Normaliza, pero desnormaliza si es necesario\n-- ❌ No uses funciones sobre columnas indexadas\n--    (WHERE YEAR(date) = 2026 → no usa índice)\n--    (WHERE date >= '2026-01-01' → sí usa índice)\n\n-- Transacciones\nSTART TRANSACTION;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;\n-- ROLLBACK; si algo va mal` }
        },
        {
          id: 'sql-final', title: 'Proyecto: Esquema completo de e-commerce', type: 'project', duration: 60, xp: 100,
          content: `
            <p>Diseña el esquema completo de un e-commerce: usuarios, productos, categorías, pedidos, items, reviews, descuentos. Incluye relaciones, índices y consultas analíticas.</p>
          `,
          exercise: { title: 'BD de e-commerce', desc: 'Crea las tablas con FKs, inserta datos de prueba y escribe 5 consultas analíticas usando JOINs, GROUP BY y window functions.' }
        },
      ]
    },
  ]
};
