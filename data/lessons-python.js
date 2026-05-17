// =============================================================================
// Python — Lecciones completas: Principiante → Experto
// =============================================================================
window.LESSONS_PYTHON = {
  courseId: 'python',
  modules: [
    {
      id: 'py-intro',
      title: 'Introducción a Python',
      desc: 'Filosofía, sintaxis y estructuras básicas.',
      lessons: [
        {
          id: 'py-i-1', title: '¿Por qué Python?', type: 'theory', duration: 8, xp: 10,
          content: `
            <p>Python es legible, expresivo y multipropósito: web, data science, IA, automatización, scripts, scraping. Su filosofía: <em>"There should be one obvious way to do it"</em> (PEP 20, The Zen of Python).</p>
            <h2>Características clave</h2>
            <ul>
              <li>Tipado dinámico (no declaras tipos, son inferidos).</li>
              <li>Indentación como sintaxis (4 espacios, no llaves).</li>
              <li>Multiplataforma y de código abierto.</li>
              <li>Enorme ecosistema: PyPI tiene +400k paquetes.</li>
            </ul>
          `,
          code: { lang: 'python', label: 'hola.py', source: `# Tu primer programa\nprint("Hola, CodeAcademy")\n\n# Variables (sin declarar tipo)\nnombre = "Alex"\nedad = 28\nactivo = True\n\n# F-strings (formato moderno)\nprint(f"Hola {nombre}, tienes {edad} años")\n\n# Input del usuario\n# nombre = input("¿Cómo te llamas? ")` }
        },
        {
          id: 'py-i-2', title: 'Variables, tipos y operadores', type: 'theory', duration: 12, xp: 20,
          content: `
            <h2>Tipos primitivos</h2>
            <ul>
              <li><code>int</code>, <code>float</code>: números.</li>
              <li><code>str</code>: cadenas.</li>
              <li><code>bool</code>: True/False.</li>
              <li><code>None</code>: ausencia de valor.</li>
            </ul>
          `,
          code: { lang: 'python', label: 'tipos.py', source: `# Números\nx = 10           # int\npi = 3.14159     # float\nc = 2 + 3j       # complex\n\n# Operadores\nprint(10 / 3)    # 3.333... (float division)\nprint(10 // 3)   # 3 (integer division)\nprint(10 % 3)    # 1 (módulo)\nprint(2 ** 10)   # 1024 (potencia)\n\n# Strings\nnombre = "Alex"\napellido = 'Moriche'  # comillas simples o dobles\nfullname = f"{nombre} {apellido}"\nmulti = """Texto\nmultilínea"""\n\n# Métodos de string\nprint(nombre.upper())          # ALEX\nprint(nombre.lower())          # alex\nprint(nombre.replace('A', 'E'))# Elex\nprint(len(nombre))             # 4\nprint("hola".capitalize())     # Hola\nprint("  espacio  ".strip())   # 'espacio'\nprint(",".join(['a','b','c'])) # 'a,b,c'\nprint("a,b,c".split(','))      # ['a','b','c']\n\n# Booleans\nactivo = True\ninactivo = False\n\n# Conversión\nedad_str = "28"\nedad = int(edad_str)\nprecio = float("19.99")\ntexto = str(42)` }
        },
      ]
    },
    {
      id: 'py-control',
      title: 'Control de flujo y colecciones',
      desc: 'if/elif/else, bucles, listas, tuplas, diccionarios y sets.',
      lessons: [
        {
          id: 'py-c-1', title: 'Condicionales y bucles', type: 'theory', duration: 12, xp: 20,
          content: `
            <p>Python usa <strong>indentación</strong> en lugar de llaves. 4 espacios es el estándar (PEP 8).</p>
          `,
          code: { lang: 'python', label: 'control.py', source: `# if / elif / else\nedad = 18\nif edad < 13:\n    print("Niño")\nelif edad < 18:\n    print("Adolescente")\nelse:\n    print("Adulto")\n\n# Operador ternario\nestado = "Adulto" if edad >= 18 else "Menor"\n\n# match (Python 3.10+)\nrol = "admin"\nmatch rol:\n    case "admin" | "owner":\n        print("Acceso total")\n    case "editor":\n        print("Acceso parcial")\n    case _:\n        print("Solo lectura")\n\n# for con range\nfor i in range(5):       # 0..4\n    print(i)\n\nfor i in range(1, 11):   # 1..10\n    print(i)\n\nfor i in range(0, 20, 2):# pares\n    print(i)\n\n# for con lista\nfor color in ["rojo", "verde", "azul"]:\n    print(color)\n\n# enumerate (índice + valor)\nfor i, color in enumerate(["rojo", "verde"], start=1):\n    print(f"{i}. {color}")\n\n# while\ncontador = 0\nwhile contador < 3:\n    contador += 1\n    print(contador)\n\n# break y continue funcionan igual que en JS` }
        },
        {
          id: 'py-c-2', title: 'Listas, tuplas y comprehensions', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>Las <strong>list comprehensions</strong> son una de las features más amadas de Python.</p>
          `,
          code: { lang: 'python', label: 'colecciones.py', source: `# Lista (mutable, ordenada)\nfrutas = ["manzana", "pera", "uva"]\nfrutas.append("plátano")\nfrutas.insert(0, "fresa")\nfrutas.remove("pera")\nfrutas.pop()           # quita la última\nfrutas[0] = "kiwi"\nprint(frutas[0])       # primero\nprint(frutas[-1])      # último\nprint(frutas[1:3])     # slice\nprint(len(frutas))\nprint("kiwi" in frutas)\n\n# Tupla (inmutable)\npunto = (10, 20)\nx, y = punto           # unpacking\n\n# List comprehensions\ncuadrados = [n ** 2 for n in range(10)]\npares = [n for n in range(20) if n % 2 == 0]\nmatriz = [[i * j for j in range(5)] for i in range(5)]\n\n# Set (sin duplicados)\nunicos = {1, 2, 3, 2, 1}  # {1, 2, 3}\nunicos.add(4)\na = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)  # intersección\nprint(a | b)  # unión\nprint(a - b)  # diferencia\n\n# Útil: quitar duplicados\nsin_dup = list(set([1, 2, 2, 3, 3]))` }
        },
        {
          id: 'py-c-3', title: 'Diccionarios', type: 'theory', duration: 12, xp: 25,
          content: `
            <p>Los diccionarios son la estructura más usada: pares clave-valor, equivalentes a objetos JSON.</p>
          `,
          code: { lang: 'python', label: 'dicts.py', source: `user = {\n    "nombre": "Alex",\n    "edad": 28,\n    "skills": ["Python", "JS"],\n    "activo": True\n}\n\n# Acceso\nprint(user["nombre"])\nprint(user.get("telefono", "N/A"))  # seguro\n\n# Modificar / añadir\nuser["edad"] = 29\nuser["pais"] = "ES"\n\n# Eliminar\ndel user["activo"]\nuser.pop("pais")\n\n# Recorrer\nfor clave in user:\n    print(clave, user[clave])\n\nfor clave, valor in user.items():\n    print(f"{clave}: {valor}")\n\nfor valor in user.values():\n    print(valor)\n\n# Dict comprehension\ncuadrados = {n: n ** 2 for n in range(5)}\n# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}\n\n# Merge (Python 3.9+)\na = {"x": 1, "y": 2}\nb = {"y": 3, "z": 4}\nc = a | b  # {"x": 1, "y": 3, "z": 4}\n\n# Defaults útiles\nfrom collections import defaultdict, Counter\n\ngrupos = defaultdict(list)\ngrupos["frutas"].append("manzana")  # no falla si no existe\n\ncontador = Counter("abracadabra")\n# Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})` }
        },
      ]
    },
    {
      id: 'py-functions',
      title: 'Funciones y módulos',
      desc: 'Funciones, lambdas, decoradores y organización del código.',
      lessons: [
        {
          id: 'py-f-1', title: 'Funciones modernas', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>Las funciones en Python pueden tener parámetros posicionales, con nombre, valores por defecto, *args y **kwargs.</p>
          `,
          code: { lang: 'python', label: 'funciones.py', source: `def saludar(nombre: str, formal: bool = False) -> str:\n    """Saluda al usuario.\n    \n    Args:\n        nombre: Nombre del usuario\n        formal: Si True, usa saludo formal\n    """\n    if formal:\n        return f"Buenos días, {nombre}"\n    return f"Hola {nombre}"\n\n# Llamadas\nsaludar("Alex")\nsaludar("Alex", formal=True)\nsaludar(nombre="Alex", formal=True)\n\n# *args y **kwargs\ndef registrar(*args, **kwargs):\n    print("args:", args)        # tupla\n    print("kwargs:", kwargs)    # dict\n\nregistrar(1, 2, 3, nombre="Alex", edad=28)\n\n# Unpacking al llamar\nnums = [1, 2, 3]\nprint(max(*nums))\n\nopciones = {"sep": "-", "end": "!\\n"}\nprint("a", "b", "c", **opciones)\n\n# Lambda\ncuadrado = lambda x: x ** 2\nsumar = lambda a, b: a + b\n\n# map / filter / reduce\nfrom functools import reduce\n\nnums = [1, 2, 3, 4, 5]\ndobles = list(map(lambda n: n * 2, nums))\npares = list(filter(lambda n: n % 2 == 0, nums))\ntotal = reduce(lambda acc, n: acc + n, nums, 0)\n\n# Funciones internas y closures\ndef contador():\n    count = 0\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc\n\nc = contador()\nprint(c(), c(), c())  # 1 2 3` }
        },
        {
          id: 'py-f-2', title: 'Decoradores', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>Los decoradores envuelven funciones para añadir comportamiento sin modificarlas. Muy usados en Flask, FastAPI, Django.</p>
          `,
          code: { lang: 'python', label: 'decoradores.py', source: `import functools\nimport time\n\ndef cronometrar(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        inicio = time.perf_counter()\n        resultado = func(*args, **kwargs)\n        elapsed = time.perf_counter() - inicio\n        print(f"{func.__name__} tardó {elapsed:.4f}s")\n        return resultado\n    return wrapper\n\n@cronometrar\ndef calcular_pesado():\n    sum(i ** 2 for i in range(1_000_000))\n\ncalcular_pesado()\n\n# Decorador con parámetros\ndef reintentar(max_intentos=3):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for intento in range(max_intentos):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    print(f"Intento {intento + 1} falló: {e}")\n            raise RuntimeError("Todos los intentos fallaron")\n        return wrapper\n    return decorator\n\n@reintentar(max_intentos=5)\ndef pedir_api():\n    # ... \n    pass` }
        },
        {
          id: 'py-f-3', title: 'Módulos y paquetes', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>Un módulo es un archivo .py. Un paquete es una carpeta con __init__.py. Usa <code>import</code> para reutilizar código.</p>
          `,
          code: { lang: 'python', label: 'modulos.py', source: `# math_utils.py\ndef sumar(a, b):\n    return a + b\n\nPI = 3.14159\n\n# main.py\nimport math_utils\nfrom math_utils import sumar, PI\nfrom math_utils import sumar as add\nimport math_utils as mu\n\nprint(math_utils.sumar(1, 2))\nprint(sumar(3, 4))\nprint(PI)\n\n# Módulos estándar útiles\nimport os               # sistema operativo\nimport sys              # argumentos del programa\nimport json             # JSON\nimport datetime         # fechas\nimport random           # aleatorios\nimport re               # regex\nfrom pathlib import Path # paths modernos\n\n# Ejemplo: leer archivo\np = Path("data.txt")\ncontent = p.read_text(encoding="utf-8")\np.write_text("Hola", encoding="utf-8")\n\n# Listar archivos\nfor f in Path(".").glob("*.py"):\n    print(f.name)\n\n# Argumentos del programa\nif __name__ == "__main__":\n    nombre = sys.argv[1] if len(sys.argv) > 1 else "mundo"\n    print(f"Hola {nombre}")` }
        },
      ]
    },
    {
      id: 'py-oop',
      title: 'Programación orientada a objetos',
      desc: 'Clases, herencia, dataclasses, propiedades y métodos especiales.',
      lessons: [
        {
          id: 'py-o-1', title: 'Clases y objetos', type: 'theory', duration: 16, xp: 30,
          content: `
            <p>Una clase es una plantilla. Una instancia es un objeto creado de esa plantilla. Python soporta herencia, polimorfismo y encapsulación.</p>
          `,
          code: { lang: 'python', label: 'clases.py', source: `class User:\n    # Atributo de clase (compartido)\n    total_users = 0\n\n    def __init__(self, nombre: str, email: str):\n        # Atributos de instancia\n        self.nombre = nombre\n        self.email = email\n        self._password = None  # convención: privado\n        User.total_users += 1\n\n    def __str__(self):\n        return f"User({self.nombre})"\n\n    def __repr__(self):\n        return f"User(nombre={self.nombre!r}, email={self.email!r})"\n\n    def __eq__(self, other):\n        return isinstance(other, User) and self.email == other.email\n\n    def saludar(self) -> str:\n        return f"Hola, soy {self.nombre}"\n\n    @property\n    def display_name(self) -> str:\n        return self.nombre.title()\n\n    @display_name.setter\n    def display_name(self, value: str):\n        self.nombre = value.lower()\n\n    @classmethod\n    def from_dict(cls, data: dict):\n        return cls(data["nombre"], data["email"])\n\n    @staticmethod\n    def validar_email(email: str) -> bool:\n        return "@" in email\n\n# Herencia\nclass Admin(User):\n    def __init__(self, nombre, email, permisos=None):\n        super().__init__(nombre, email)\n        self.permisos = permisos or []\n\n    def saludar(self):\n        return f"{super().saludar()} (admin)"\n\nu = Admin("Alex", "a@b.com", ["all"])\nprint(u.saludar())\nprint(User.total_users)` }
        },
        {
          id: 'py-o-2', title: 'Dataclasses', type: 'theory', duration: 10, xp: 20,
          content: `
            <p>Las dataclasses (Python 3.7+) generan __init__, __repr__, __eq__ automáticamente. Perfectas para clases de datos.</p>
          `,
          code: { lang: 'python', label: 'dataclasses.py', source: `from dataclasses import dataclass, field\nfrom typing import List\n\n@dataclass\nclass Producto:\n    nombre: str\n    precio: float\n    stock: int = 0\n    tags: List[str] = field(default_factory=list)\n\n    @property\n    def disponible(self) -> bool:\n        return self.stock > 0\n\np = Producto("Laptop", 1200, 5, tags=["tech", "premium"])\nprint(p)  # Producto(nombre='Laptop', precio=1200, ...)\nprint(p.disponible)\n\n# Frozen (inmutable, hashable)\n@dataclass(frozen=True)\nclass Punto:\n    x: float\n    y: float\n\np1 = Punto(1.0, 2.0)\n# p1.x = 10  # ERROR (inmutable)\nset_puntos = {Punto(0, 0), Punto(1, 1)}` }
        },
      ]
    },
    {
      id: 'py-files',
      title: 'Archivos, errores y testing',
      desc: 'Lectura/escritura, manejo de excepciones y unit testing con pytest.',
      lessons: [
        {
          id: 'py-files-1', title: 'Manejo de archivos y errores', type: 'theory', duration: 14, xp: 25,
          content: `
            <p>Siempre usa <code>with</code> para abrir archivos: cierra automáticamente, incluso si hay errores.</p>
          `,
          code: { lang: 'python', label: 'archivos.py', source: `# Leer archivo de texto\nwith open("data.txt", "r", encoding="utf-8") as f:\n    contenido = f.read()\n    # f.readlines() -> lista\n    # f.readline() -> primera línea\n\n# Escribir\nwith open("salida.txt", "w", encoding="utf-8") as f:\n    f.write("Hola\\n")\n    f.writelines(["línea 1\\n", "línea 2\\n"])\n\n# Append\nwith open("log.txt", "a") as f:\n    f.write("nueva entrada\\n")\n\n# JSON\nimport json\n\ndata = {"nombre": "Alex", "edad": 28}\nwith open("user.json", "w") as f:\n    json.dump(data, f, indent=2, ensure_ascii=False)\n\nwith open("user.json") as f:\n    user = json.load(f)\n\n# CSV\nimport csv\nwith open("usuarios.csv", "w", newline="") as f:\n    writer = csv.DictWriter(f, fieldnames=["nombre", "edad"])\n    writer.writeheader()\n    writer.writerow({"nombre": "Alex", "edad": 28})\n\n# Manejo de excepciones\ntry:\n    n = int(input("Número: "))\n    resultado = 100 / n\nexcept ValueError:\n    print("No es un número")\nexcept ZeroDivisionError:\n    print("No puedes dividir entre 0")\nexcept Exception as e:\n    print(f"Error: {e}")\nelse:\n    print(f"Resultado: {resultado}")\nfinally:\n    print("Hecho")\n\n# Excepciones personalizadas\nclass UserNotFoundError(Exception):\n    pass\n\nraise UserNotFoundError(f"Usuario {id} no encontrado")` }
        },
      ]
    },
    {
      id: 'py-web',
      title: 'APIs, web scraping y FastAPI',
      desc: 'Consume APIs, extrae datos web y crea tu propia API REST.',
      lessons: [
        {
          id: 'py-web-1', title: 'Consumir APIs con requests', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>La librería <code>requests</code> hace HTTP elegante. Es estándar de facto en Python.</p>
          `,
          code: { lang: 'python', label: 'apis.py', source: `import requests\n\n# GET simple\nres = requests.get("https://api.github.com/users/octocat")\nres.raise_for_status()  # lanza error si !200\ndata = res.json()\nprint(data["name"])\n\n# Con parámetros\nres = requests.get(\n    "https://api.github.com/search/repositories",\n    params={"q": "python stars:>10000", "sort": "stars"}\n)\nrepos = res.json()["items"][:5]\nfor r in repos:\n    print(r["full_name"], r["stargazers_count"])\n\n# POST con JSON\nres = requests.post(\n    "https://api.ejemplo.com/users",\n    json={"nombre": "Alex", "email": "a@b.com"},\n    headers={"Authorization": f"Bearer {token}"},\n    timeout=10\n)\n\n# Session (reutiliza conexión, mantiene cookies)\nwith requests.Session() as s:\n    s.headers.update({"User-Agent": "MyApp/1.0"})\n    s.get("https://api.example.com/login")\n    s.get("https://api.example.com/dashboard")` }
        },
        {
          id: 'py-web-2', title: 'Web scraping con BeautifulSoup', type: 'theory', duration: 14, xp: 30,
          content: `
            <p>BeautifulSoup extrae datos de HTML. Combinado con requests, es la base del scraping en Python.</p>
            <div class="callout callout-warn"><div class="callout-icon">!</div><div class="callout-body"><strong>Ético</strong>Respeta robots.txt, no satures servidores y usa APIs cuando estén disponibles.</div></div>
          `,
          code: { lang: 'python', label: 'scraping.py', source: `import requests\nfrom bs4 import BeautifulSoup\n\nres = requests.get("https://news.ycombinator.com", \n                   headers={"User-Agent": "Mozilla/5.0"})\nsoup = BeautifulSoup(res.text, "html.parser")\n\n# Selectores CSS\ntitulares = soup.select(".titleline > a")\nfor t in titulares[:10]:\n    print(t.text, "→", t["href"])\n\n# find / find_all\nlinks = soup.find_all("a", class_="storylink")\ntitulo = soup.find("h1").text\n\n# Recorrer hijos / hermanos\nfor row in soup.select("tr.athing"):\n    titulo = row.select_one(".titleline a").text\n    siguiente = row.find_next_sibling("tr")\n    puntos = siguiente.select_one(".score")\n    print(titulo, puntos.text if puntos else "0")` }
        },
        {
          id: 'py-web-3', title: 'API REST con FastAPI', type: 'theory', duration: 18, xp: 40,
          content: `
            <p>FastAPI es el framework moderno: rápido, con tipos automáticos, validación y docs Swagger gratis.</p>
          `,
          code: { lang: 'python', label: 'api.py', source: `# pip install fastapi uvicorn\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, EmailStr\nfrom typing import List\nfrom uuid import uuid4\n\napp = FastAPI(title="Users API", version="1.0")\n\nclass UserIn(BaseModel):\n    nombre: str\n    email: EmailStr\n    edad: int\n\nclass User(UserIn):\n    id: str\n\ndb: dict[str, User] = {}\n\n@app.get("/users", response_model=List[User])\ndef listar_users():\n    return list(db.values())\n\n@app.get("/users/{user_id}", response_model=User)\ndef obtener_user(user_id: str):\n    if user_id not in db:\n        raise HTTPException(404, "Usuario no encontrado")\n    return db[user_id]\n\n@app.post("/users", response_model=User, status_code=201)\ndef crear_user(data: UserIn):\n    user = User(id=str(uuid4()), **data.dict())\n    db[user.id] = user\n    return user\n\n@app.delete("/users/{user_id}")\ndef eliminar_user(user_id: str):\n    db.pop(user_id, None)\n    return {"ok": True}\n\n# Ejecutar:\n# uvicorn api:app --reload\n# Docs en http://localhost:8000/docs` }
        },
        {
          id: 'py-final', title: 'Proyecto: Bot de automatización', type: 'project', duration: 60, xp: 100,
          content: `
            <p>Crea un script que: scrape una web de noticias, filtre titulares con palabras clave, los guarde en un CSV y envíe los nuevos a tu email.</p>
          `,
          exercise: { title: 'Bot completo', desc: 'Combina requests + BeautifulSoup + smtplib + schedule para automatizar tareas diarias.' }
        },
      ]
    },
  ]
};
