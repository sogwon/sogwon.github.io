# Guía de Myna

Esta es una guía para quienes usan Myna por primera vez. Síguela en orden desde el principio.
Para consultar rápidamente solo las reglas, ve a la [referencia de la gramática](grammar.md).

## 1. Qué tipo de lenguaje es Myna

Myna es un pequeño lenguaje de scripts en el que **preguntar a un agente de IA ocupa una línea de código**.
La respuesta del agente no llega como prosa, sino como un valor (un número, una lista o un mapa), listo para usarse en cálculos y condiciones.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Los agentes se invocan ejecutando programas de línea de comandos instalados en tu equipo (Claude Code, Codex CLI, Gemini CLI, etc.).
Myna no gestiona claves de API; cada programa se encarga de su propio inicio de sesión.

## 2. Instalación y primera ejecución

Solo necesitas un compilador de C.

```sh
cc -O2 -o myna myna.c -lm
```

Crea un archivo llamado `hello.myn`:

```myna
print("Hello, Myna!")
```

Y ejecútalo.

```sh
./myna hello.myn
```

Hay tres reglas básicas.

- Escribe una sentencia por línea. No hay punto y coma.
- Desde `#` hasta el final de la línea es un comentario.
- Los nombres (variables, funciones) se pueden escribir en cualquier idioma, no solo con letras del alfabeto inglés.

## 3. Valores y variables

Las variables se crean con `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # cambia el valor
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

La aritmética y las comparaciones funcionan como cabría esperar.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Para cambiar la clase de un valor, llama al nombre del tipo como si fuera una función.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil cuando no se puede leer como número
```

## 4. Cadenas

Las cadenas se escriben entre comillas dobles. Una expresión dentro de `${ }` pone su valor en ese lugar.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Estas son las herramientas para cadenas que más vas a usar.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (número de caracteres)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listas

Una lista guarda valores en orden. Los índices empiezan en 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 es el primero desde el final)
print(fruits[9])               # nil — una posición que no existe es nil
fruits[0] = "grape"            # cambia el valor de una posición existente
print(len(fruits), "pear" in fruits)
```

Para modificar una lista, usa métodos de la forma `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # añade al final                     [3, 1, 2, 5]
queue.push([7, 1])         # añade los elementos de una lista   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # quita del final → 1
print(queue.shift())       # quita del principio → 3
queue.remove(5)            # quita todos los elementos cuyo valor es 5
queue.sort()               # ordena de menor a mayor
print(queue)               # [1, 2, 7]
```

Cosas que conviene saber:

- No se pueden unir listas con `+`. Usa `push`.
- Cuando `push` recibe una lista, sus elementos entran uno a uno. Para meter la lista entera como un único elemento, envuélvela una vez más: `table.push([[1, 2]])`.
- `pop()` o `shift()` sobre una lista vacía devuelve `nil`.

## 6. Mapas

Un mapa guarda claves emparejadas con valores. Las claves de texto literal llevan comillas.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — una clave que no existe es nil
person["city"] = "Seoul"       # guarda un valor (si la clave existe, cambia su valor)
person["age"] += 1
print("age" in person, len(person))
```

**Un nombre sin comillas es una variable.** Puedes guardar una clave en una variable y usarla.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # el valor de la variable 'subject', "math", es la clave
print(grades[subject], grades["math"])     # 85 85
```

Los métodos de los mapas se llaman igual que los de las listas.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # fusiona mapas. Con claves iguales, gana el valor posterior
settings.remove("bold")                    # quita por clave
settings.remove(["missing_key", "color"])  # quita varias claves. Las que no existen se ignoran
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # ordena por clave
print(scores)
scores.sort_by_value()         # ordena por valor
print(scores)
print(list(scores))            # la lista de claves
```

Un texto que coincide con una palabra reservada, como `if`, `list` o `string`, no se puede usar como clave.

## 7. Condiciones y bucles

```myna
let score = 82
if score >= 90 {
  print("excellent")
} else if score >= 80 {
  print("average")
} else {
  print("needs work")
}
```

`for` recorre un rango, una lista, un mapa o una cadena.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un mapa recorre sus claves
```

`while` repite mientras la condición sea verdadera. `break` sale del bucle y `continue` pasa a la siguiente vuelta.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funciones y tipos

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Si anotas tipos en los parámetros y en el resultado, se comprueban en tiempo de ejecución. Lo que no anotes no se comprueba.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int o nil
print(average([90, 85.5]), name, age)
```

| Anotación de tipo | Significado |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipos básicos |
| `[string]` | Una lista de cadenas |
| `{name: string, age: int}` | Un mapa que tiene esas claves (en un tipo, las claves no llevan comillas) |
| `["positive", "negative"]` | Una de estas cadenas |
| `int?` | `int` o `nil` |

Si un tipo no coincide, la ejecución se detiene y te indica qué ha fallado.

## 9. Preguntar a un agente

### Declaración

Declara los agentes que uses **al principio del archivo**. El primero que se declara es el agente predeterminado.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # cualquier otro programa
```

Las opciones son `cmd` (el ejecutable), `args`, `model`, `system` (prompt del sistema) y `dir` (carpeta de trabajo),
y `claude` tiene además `tools`, `permission` y `bare`.

### Llamada

Llama con la forma `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # se recibe como cadena
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # un número de verdad, así que puedes calcular enseguida

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Si dejas el nombre vacío, como en `ask()`, se pregunta al agente predeterminado.
- Si escribes `-> type`, recibes un valor con esa forma; si lo omites, recibes una cadena.
- Lo que hay dentro de `/* */` no es un comentario, sino el texto que se envía al agente. Puede ocupar varias líneas.
- `${expr}` dentro del texto se sustituye por su valor. Las listas y los mapas se insertan como JSON.
- `ask` se puede usar en cualquier lugar donde haga falta un valor: `if ask() -> bool /* ... */ { ... }`.

Envolver una llamada en una función la hace más cómoda de usar.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Preguntar a varios agentes a la vez

Una llamada a un agente puede tardar un rato. Si escribes `async` delante de `ask`, el agente arranca y tu script pasa a la línea siguiente sin esperar. Inicia varios y luego espéralos a todos con `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # los dos agentes trabajan a la vez; aquí se espera a ambos
print(len(pros), len(cons))      # a partir de aquí son listas normales
```

- Lo que te da `async ask` es un valor que todavía no ha llegado. Puedes guardarlo en una variable, ponerlo en una lista o pasarlo a una función tuya, y nada de eso espera.
- En el momento en que lo usas de verdad (calculas con él, lo imprimes, lo compruebas en un `if`), Myna espera primero la respuesta. Así que olvidar `await` no da un resultado incorrecto; `await` sirve para esperar a varios en un solo lugar.
- `await` también mira dentro de listas y mapas. En un bucle, reúne los valores pendientes y espera a la lista:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Para reutilizar una variable, basta con asignar de nuevo sin `let`: `pros = async ask() -> [string] /* ... */`.
- Si un agente falla, el error aparece en la línea donde se espera su valor.
- Como máximo se ejecutan 8 agentes a la vez; el siguiente `async ask` espera a que haya un sitio libre. Los agentes que sigan en ejecución cuando termina el script se detienen.
- Los agentes que modifican archivos de la misma carpeta al mismo tiempo pueden sobrescribirse entre sí. Usa `async` para leer y pensar, o dale a cada agente su propia carpeta con la opción `dir`.

### Probarlo sin instalar nada

El repositorio incluye agentes simulados. Úsalos para probar el flujo sin un agente real.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Entrada, argumentos y registro

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # lee una línea. Siempre es una cadena
let age = int(input("Age: "))        # conviértelo para usarlo como número
log("received", name, age)           # escribe solo en el archivo de registro, no en pantalla
sleep(0.5)                           # pausa de 0.5 segundos
```

Todo lo que aparece en pantalla durante una ejecución **también se escribe automáticamente en el archivo de registro.**
El archivo de registro se crea junto al script con el mismo nombre (`a.myn` → `a.log`), y puedes cambiarlo con `--log`.

```sh
./myna --log run.log script.myn arg1 arg2
```

```
# script.myn

(2026-01-02 03:04:05 start)

Name: Minji
received Minji 29
[ask] claude: Pull out the key points of the following text in at most three lines. …
[answer] claude: ["first", "second"]

(2026-01-02 03:04:12 end)
```

- La salida de `print`, el texto del prompt y la entrada de `input`, y los mensajes de error se registran tal como aparecieron en pantalla.
- Un prompt enviado a un agente se registra como `[ask]`, hasta 100 caracteres, y el resultado devuelto como `[answer]`.
- El archivo no se vacía en cada ejecución; la salida nueva se añade al final.

## 11. Liberar variables

Cuando termines de usar un valor grande, puedes eliminar la variable con `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # a partir de aquí, 'lines' ya no es una variable
gc()                     # cuando quieres recuperar la memoria de inmediato
print(count)
```

Incluso sin `free`, las variables creadas dentro de un bloque desaparecen cuando el bloque termina.

## 12. Véase también

- [`examples/sample.myn`](../examples/sample.myn) — un ejemplo de boletín de notas que reúne en un solo programa lo que cubre esta guía
- [`examples/features.myn`](../examples/features.myn) — ejemplos breves de cada característica
- [referencia de la gramática](grammar.md) — todas las reglas reunidas en tablas
