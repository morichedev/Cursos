// =============================================================================
// PHP — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_PHP = {
  courseId: 'php',
  modules: [
    {
      id: 'php-intro',
      title: 'Introducción a PHP',
      desc: 'Sintaxis, variables y estructuras de control.',
      lessons: [
        {
          id: 'php-i-1', title: '¿Qué es PHP y por qué importa?', type: 'theory', duration: 8, xp: 10,
          content: `
            <p>PHP es un lenguaje del lado del servidor que impulsa WordPress, Wikipedia, Slack y miles de empresas. Es maduro, rápido (PHP 8+) y fácil de desplegar.</p>
            <h2>Cómo funciona</h2>
            <p>El servidor (Apache/Nginx) ejecuta PHP, genera HTML y lo envía al navegador. PHP se mezcla con HTML usando <code>&lt;?php ... ?&gt;</code>.</p>
          `,
          code: { lang: 'php', label: 'index.php', source: `<?php\n// Comentario de línea\n# También válido\n/* Bloque\n   multilínea */\n\necho "Hola, CodeAcademy<br>";\nprint("También funciona<br>");\n\n$nombre = "Alex";\necho "Hola, $nombre<br>";        // interpolación\necho 'Hola, $nombre<br>';        // literal (no interpola)\necho "Hola, {$nombre}<br>";      // interpolación segura\n?>\n\n<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hola, <?= $nombre ?></h1>\n  <!-- <?= es atajo de <?php echo -->\n</body>\n</html>` }
        },
        {
          id: 'php-i-2', title: 'Variables, tipos y arrays', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>PHP es de tipado dinámico. Desde PHP 7 puedes declarar tipos opcionalmente.</p>
          `,
          code: { lang: 'php', label: 'variables.php', source: `<?php\n// Tipos\n$nombre = "Alex";        // string\n$edad = 28;              // int\n$precio = 19.99;         // float\n$activo = true;          // bool\n$nada = null;            // null\n\n// Constantes\ndefine("APP_NAME", "CodeAcademy");\nconst MAX_USERS = 100;\n\n// Operadores\necho 10 + 5;       // 15\necho 10 / 3;       // 3.333\necho 10 % 3;       // 1\necho 2 ** 10;      // 1024\n\n// Concatenación: punto\n$saludo = "Hola, " . $nombre . "!";\n\n// Comparación: usa === siempre\nvar_dump(1 == "1");   // true\nvar_dump(1 === "1");  // false\n\n// Null coalescing\n$port = $_ENV['PORT'] ?? 8000;\n\n// Spaceship (PHP 7+): -1, 0, 1\necho 5 <=> 10; // -1\n\n// Arrays indexados\n$frutas = ["manzana", "pera", "uva"];\n$frutas[] = "kiwi";\necho $frutas[0];\necho count($frutas);\n\n// Arrays asociativos (como dicts)\n$user = [\n    "nombre" => "Alex",\n    "edad" => 28,\n    "skills" => ["PHP", "Python"]\n];\necho $user["nombre"];\n\n// Recorrer\nforeach ($frutas as $fruta) {\n    echo $fruta . "<br>";\n}\nforeach ($user as $clave => $valor) {\n    echo "$clave: " . print_r($valor, true) . "<br>";\n}\n\n// Funciones de array útiles\n$nums = [3, 1, 4, 1, 5, 9, 2];\nsort($nums);\n$pares = array_filter($nums, fn($n) => $n % 2 === 0);\n$dobles = array_map(fn($n) => $n * 2, $nums);\n$total = array_reduce($nums, fn($acc, $n) => $acc + $n, 0);` }
        },
      ]
    },
    {
      id: 'php-control',
      title: 'Control de flujo y funciones',
      desc: 'Condicionales, bucles y funciones modernas.',
      lessons: [
        {
          id: 'php-c-1', title: 'Condicionales y bucles', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>PHP soporta if/else, switch, match (8.0+), for, foreach, while, do-while.</p>
          `,
          code: { lang: 'php', label: 'control.php', source: `<?php\n// if / elseif / else\nif ($edad < 13) echo "Niño";\nelseif ($edad < 18) echo "Adolescente";\nelse echo "Adulto";\n\n// Ternario y operador Elvis\n$nombre = $input ?: "Anónimo"; // si $input es truthy, úsalo\n$role = $user["role"] ?? "guest"; // si null\n\n// match (PHP 8+)\n$status = match($code) {\n    200, 201 => "OK",\n    404 => "Not Found",\n    500 => "Server Error",\n    default => "Unknown"\n};\n\n// switch tradicional\nswitch ($rol) {\n    case "admin":\n    case "owner":\n        echo "Acceso total";\n        break;\n    default:\n        echo "Acceso limitado";\n}\n\n// for\nfor ($i = 0; $i < 5; $i++) {\n    echo $i;\n}\n\n// while\n$n = 0;\nwhile ($n < 3) {\n    echo $n++;\n}\n\n// foreach con índice\nforeach (["a", "b", "c"] as $i => $letra) {\n    echo "$i: $letra<br>";\n}` }
        },
        {
          id: 'php-c-2', title: 'Funciones modernas', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>PHP 7+ permite declarar tipos en parámetros y valor de retorno, mejorando la robustez.</p>
          `,
          code: { lang: 'php', label: 'funciones.php', source: `<?php\nfunction saludar(string $nombre, bool $formal = false): string {\n    return $formal\n        ? "Buenos días, $nombre"\n        : "Hola, $nombre";\n}\n\necho saludar("Alex");\necho saludar(nombre: "Alex", formal: true); // named args (8.0+)\n\n// Arrow function (7.4+)\n$cuadrado = fn($x) => $x * $x;\necho $cuadrado(5); // 25\n\n// Variadic\nfunction sumar(...$nums): int {\n    return array_sum($nums);\n}\necho sumar(1, 2, 3, 4); // 10\n\n// Spread\n$args = [1, 2, 3];\necho sumar(...$args);\n\n// Tipos nullable\nfunction buscarUser(?int $id): ?array {\n    if ($id === null) return null;\n    return ["id" => $id, "nombre" => "Alex"];\n}\n\n// Union types (PHP 8)\nfunction format(int|string $valor): string {\n    return (string) $valor;\n}\n\n// Closures con use\n$multiplicador = 10;\n$multiplicar = function($n) use ($multiplicador) {\n    return $n * $multiplicador;\n};\necho $multiplicar(5); // 50` }
        },
      ]
    },
    {
      id: 'php-web',
      title: 'Formularios y superglobales',
      desc: '$_GET, $_POST, $_SESSION, $_COOKIE y manejo de datos del usuario.',
      lessons: [
        {
          id: 'php-w-1', title: 'Recibir datos: GET y POST', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>PHP brilla en el procesamiento de formularios. Las superglobales <code>$_GET</code> y <code>$_POST</code> contienen los datos enviados.</p>
            <div class="callout callout-danger"><div class="callout-icon">!</div><div class="callout-body"><strong>Seguridad</strong>Nunca confíes en datos del usuario. Valida, sanitiza y escapa siempre.</div></div>
          `,
          code: { lang: 'php', label: 'contacto.php', source: `<?php\n$errors = [];\n$nombre = $email = $mensaje = "";\n\nif ($_SERVER["REQUEST_METHOD"] === "POST") {\n    // Sanitizar y validar\n    $nombre = trim($_POST["nombre"] ?? "");\n    $email = trim($_POST["email"] ?? "");\n    $mensaje = trim($_POST["mensaje"] ?? "");\n\n    if (strlen($nombre) < 2) {\n        $errors[] = "Nombre demasiado corto";\n    }\n    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {\n        $errors[] = "Email inválido";\n    }\n    if (strlen($mensaje) < 10) {\n        $errors[] = "Mensaje muy corto";\n    }\n\n    if (empty($errors)) {\n        // Guardar / enviar\n        file_put_contents(\n            "mensajes.log",\n            "$nombre|$email|$mensaje\\n",\n            FILE_APPEND\n        );\n        header("Location: gracias.php");\n        exit;\n    }\n}\n?>\n\n<form method="POST">\n  <?php if ($errors): ?>\n    <ul class="errors">\n      <?php foreach ($errors as $e): ?>\n        <li><?= htmlspecialchars($e) ?></li>\n      <?php endforeach; ?>\n    </ul>\n  <?php endif; ?>\n\n  <input type="text" name="nombre" value="<?= htmlspecialchars($nombre) ?>" required>\n  <input type="email" name="email" value="<?= htmlspecialchars($email) ?>" required>\n  <textarea name="mensaje"><?= htmlspecialchars($mensaje) ?></textarea>\n  <button type="submit">Enviar</button>\n</form>` }
        },
        {
          id: 'php-w-2', title: 'Sesiones y cookies', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Las sesiones mantienen estado entre peticiones (login, carrito). Las cookies viven en el navegador.</p>
          `,
          code: { lang: 'php', label: 'auth.php', source: `<?php\nsession_start();\n\n// Guardar en sesión\n$_SESSION["user_id"] = 42;\n$_SESSION["nombre"] = "Alex";\n\n// Leer\nif (isset($_SESSION["user_id"])) {\n    echo "Hola, " . $_SESSION["nombre"];\n}\n\n// Logout\nfunction logout(): void {\n    session_unset();\n    session_destroy();\n    setcookie("PHPSESSID", "", time() - 3600, "/");\n}\n\n// Cookies\nsetcookie(\n    "preferencia_tema",\n    "dark",\n    [\n        "expires" => time() + (86400 * 30), // 30 días\n        "path" => "/",\n        "secure" => true,\n        "httponly" => true,\n        "samesite" => "Lax"\n    ]\n);\n\n$tema = $_COOKIE["preferencia_tema"] ?? "light";\n\n// Middleware de autenticación\nfunction requiereLogin(): void {\n    if (!isset($_SESSION["user_id"])) {\n        header("Location: /login.php");\n        exit;\n    }\n}` }
        },
      ]
    },
    {
      id: 'php-db',
      title: 'Base de datos con PDO',
      desc: 'Conexión segura a MySQL, prepared statements y CRUD.',
      lessons: [
        {
          id: 'php-db-1', title: 'PDO: conexión y consultas seguras', type: 'theory', duration: 16, xp: 35,
          content: `
            <p>PDO (PHP Data Objects) es la API moderna para bases de datos. Soporta múltiples motores y previene SQL injection con prepared statements.</p>
          `,
          code: { lang: 'php', label: 'db.php', source: `<?php\n// Conexión\n$dsn = "mysql:host=localhost;dbname=miapp;charset=utf8mb4";\n$opciones = [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    PDO::ATTR_EMULATE_PREPARES => false\n];\n\ntry {\n    $pdo = new PDO($dsn, "user", "password", $opciones);\n} catch (PDOException $e) {\n    die("Error: " . $e->getMessage());\n}\n\n// SELECT con prepared statement\n$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");\n$stmt->execute(["email" => $email]);\n$user = $stmt->fetch();\n\n// Todos\n$stmt = $pdo->query("SELECT * FROM products ORDER BY price DESC");\n$products = $stmt->fetchAll();\n\n// INSERT\n$sql = "INSERT INTO users (nombre, email, password) VALUES (:n, :e, :p)";\n$stmt = $pdo->prepare($sql);\n$stmt->execute([\n    "n" => $nombre,\n    "e" => $email,\n    "p" => password_hash($password, PASSWORD_BCRYPT)\n]);\n$id = $pdo->lastInsertId();\n\n// UPDATE\n$stmt = $pdo->prepare("UPDATE users SET nombre = ? WHERE id = ?");\n$stmt->execute([$nuevoNombre, $id]);\n\n// DELETE\n$pdo->prepare("DELETE FROM users WHERE id = ?")->execute([$id]);\n\n// Transacción\ntry {\n    $pdo->beginTransaction();\n    $pdo->prepare("UPDATE accounts SET balance = balance - ? WHERE id = ?")\n        ->execute([100, $from]);\n    $pdo->prepare("UPDATE accounts SET balance = balance + ? WHERE id = ?")\n        ->execute([100, $to]);\n    $pdo->commit();\n} catch (Exception $e) {\n    $pdo->rollBack();\n    throw $e;\n}` }
        },
        {
          id: 'php-db-2', title: 'Sistema de login completo', type: 'practice', duration: 20, xp: 50,
          content: `
            <p>Un sistema de login real necesita: hashing seguro, validación, sesiones y protección CSRF.</p>
          `,
          code: { lang: 'php', label: 'login.php', source: `<?php\nsession_start();\nrequire 'db.php';\n\n// CSRF token\nif (empty($_SESSION['csrf'])) {\n    $_SESSION['csrf'] = bin2hex(random_bytes(32));\n}\n\nif ($_SERVER["REQUEST_METHOD"] === "POST") {\n    if (!hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '')) {\n        die("CSRF inválido");\n    }\n\n    $email = trim($_POST['email'] ?? '');\n    $password = $_POST['password'] ?? '';\n\n    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");\n    $stmt->execute([$email]);\n    $user = $stmt->fetch();\n\n    if ($user && password_verify($password, $user['password'])) {\n        // Regenerar ID para prevenir session fixation\n        session_regenerate_id(true);\n        $_SESSION['user_id'] = $user['id'];\n        $_SESSION['user_email'] = $user['email'];\n        header("Location: dashboard.php");\n        exit;\n    }\n\n    $error = "Credenciales inválidas";\n}\n?>\n\n<form method="POST">\n  <input type="hidden" name="csrf" value="<?= $_SESSION['csrf'] ?>">\n  <input type="email" name="email" required>\n  <input type="password" name="password" required>\n  <?php if (!empty($error)) echo "<p class='error'>$error</p>"; ?>\n  <button>Entrar</button>\n</form>` }
        },
      ]
    },
    {
      id: 'php-oop',
      title: 'POO y arquitectura',
      desc: 'Clases, interfaces, namespaces, autoload y patrón MVC.',
      lessons: [
        {
          id: 'php-oop-1', title: 'Clases, interfaces y traits', type: 'theory', duration: 16, xp: 35,
          content: `
            <p>PHP es totalmente orientado a objetos desde la versión 5. Soporta herencia, interfaces, traits, visibilidad y mucho más.</p>
          `,
          code: { lang: 'php', label: 'oop.php', source: `<?php\nnamespace App\\Models;\n\ninterface Authenticable {\n    public function authenticate(string $password): bool;\n}\n\ntrait Timestampable {\n    public ?\\DateTime $createdAt = null;\n    public ?\\DateTime $updatedAt = null;\n\n    public function touch(): void {\n        $this->updatedAt = new \\DateTime();\n    }\n}\n\nclass User implements Authenticable {\n    use Timestampable;\n\n    public function __construct(\n        public readonly int $id,\n        public string $nombre,\n        public string $email,\n        private string $passwordHash\n    ) {\n        $this->createdAt = new \\DateTime();\n    }\n\n    public function authenticate(string $password): bool {\n        return password_verify($password, $this->passwordHash);\n    }\n\n    public static function fromArray(array $data): self {\n        return new self(\n            $data['id'],\n            $data['nombre'],\n            $data['email'],\n            $data['password']\n        );\n    }\n}\n\n// Herencia\nclass Admin extends User {\n    public function __construct(\n        int $id, string $nombre, string $email, string $hash,\n        public array $permisos = []\n    ) {\n        parent::__construct($id, $nombre, $email, $hash);\n    }\n\n    public function can(string $accion): bool {\n        return in_array($accion, $this->permisos);\n    }\n}` }
        },
        {
          id: 'php-final', title: 'Proyecto: API REST CRUD', type: 'project', duration: 90, xp: 150,
          content: `
            <p>Construye una API REST en PHP puro con: endpoints CRUD, validación, autenticación JWT, respuestas JSON y manejo de errores.</p>
          `,
          exercise: { title: 'API REST', desc: 'Endpoints: GET /users, GET /users/{id}, POST /users, PUT /users/{id}, DELETE /users/{id}. Incluye auth por token.' }
        },
      ]
    },
  ]
};
