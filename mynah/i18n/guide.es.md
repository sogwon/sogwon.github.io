# Guía de Mynah

Esta es una guía para quienes usan Mynah por primera vez. Síguela en orden desde el principio.
Para consultar rápidamente solo las reglas, ve a la [referencia de la gramática](grammar.md).

## 1. Qué tipo de lenguaje es Mynah

Mynah es un pequeño lenguaje de scripts en el que **preguntar a un agente de IA ocupa una línea de código**.
La respuesta del agente no llega como prosa, sino como un valor (un número, una lista o un mapa), listo para usarse en cálculos y condiciones.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Los agentes se invocan ejecutando programas de línea de comandos instalados en tu equipo (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, etc.).
Mynah no gestiona claves de API; cada programa se encarga de su propio inicio de sesión.

## 2. Instalación y primera ejecución

Solo necesitas un compilador de C.

```sh
cc -O2 -o mynah mynah.c -lm
```

En Windows, compila con GCC (MinGW) o MSVC: `gcc -O2 -o mynah.exe mynah.c` o `cl /O2 /std:c11 /utf-8 mynah.c`.

O descarga un programa ya compilado para Linux, macOS o Windows desde la [página de versiones](https://github.com/sogwon/mynah/releases).

Crea un archivo llamado `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Y ejecútalo.

```sh
./mynah hello.myn
```

Hay tres reglas básicas.

- Escribe una sentencia por línea. No hay punto y coma.
- Desde `#` hasta el final de la línea es un comentario.
- Los nombres (variables, funciones) se pueden escribir en cualquier idioma, no solo con letras del alfabeto inglés.

## 3. Valores y variables

Las variables se crean con `let`.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Para cambiar la clase de un valor, llama al nombre del tipo como si fuera una función.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil cuando no se puede leer como número
```

## 4. Cadenas

Las cadenas se escriben entre comillas dobles. Una expresión dentro de `${ }` pone su valor en ese lugar.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Estas son las herramientas para cadenas que más vas a usar.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 es el primero desde el final)
print(fruits[9])               # nil — una posición que no existe es nil
fruits[0] = "grape"            # cambia el valor de una posición existente
print(len(fruits), "pear" in fruits)
```

Para modificar una lista, usa métodos de la forma `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # añade al final                     [3, 1, 2, 5]
queue.push([7, 1])         # añade los elementos de una lista   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # quita del final → 1
print(queue.shift())       # quita del principio → 3
queue.remove(5)            # quita todos los elementos cuyo valor es 5
queue.sort()               # ordena de menor a mayor
print(queue)               # [1, 2, 7]
```

Todos los métodos, con lo que devuelve cada uno, están en la [referencia de la gramática](grammar.md).

## 6. Mapas

Un mapa guarda claves emparejadas con valores. Las claves de texto literal llevan comillas.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — una clave que no existe es nil
person["city"] = "Seoul"       # guarda un valor (si la clave existe, cambia su valor)
person["age"] += 1
print("age" in person, len(person))
```

**Un nombre sin comillas es una variable.** Puedes guardar una clave en una variable y usarla.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # el valor de la variable 'subject', "math", es la clave
print(grades[subject], grades["math"])     # 85 85
```

Los métodos de los mapas se llaman igual que los de las listas.

```mynah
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

## 7. Condiciones y bucles

```mynah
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

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un mapa recorre sus claves
```

`while` repite mientras la condición sea verdadera. `break` sale del bucle y `continue` pasa a la siguiente vuelta.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funciones y tipos

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Si anotas tipos en los parámetros y en el resultado, se comprueban en tiempo de ejecución. Lo que no anotes no se comprueba.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int o nil
print(average([90, 85.5]), name, age)
```

Las demás notaciones de tipo están en la [referencia de la gramática](grammar.md).

## 9. Preguntar a un agente

### Declaración

Declara los agentes que uses **al principio del archivo**. El primero que se declara es el agente predeterminado.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # cualquier otro programa
```

### Llamada

Llama con la forma `ask(name) -> type /* prompt */`.

```mynah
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

- Lo que hay dentro de `/* */` no es un comentario, sino el texto que se envía al agente. Puede ocupar varias líneas.
- `${expr}` dentro del texto se sustituye por su valor. Las listas y los mapas se insertan como JSON.

Envolver una llamada en una función la hace más cómoda de usar.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # los dos agentes trabajan a la vez; aquí se espera a ambos
print(len(pros), len(cons))      # a partir de aquí son listas normales
```

- Lo que te da `async ask` es un valor que todavía no ha llegado. Puedes guardarlo en una variable, ponerlo en una lista o pasarlo a una función tuya, y nada de eso espera.
- En el momento en que lo usas de verdad (calculas con él, lo imprimes, lo compruebas en un `if`), Mynah espera primero la respuesta. Así que olvidar `await` no da un resultado incorrecto; `await` sirve para esperar a varios en un solo lugar.
- `await` también mira dentro de listas y mapas. En un bucle, reúne los valores pendientes y espera a la lista:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Los agentes que modifican archivos de la misma carpeta al mismo tiempo pueden sobrescribirse entre sí. Usa `async` para leer y pensar, o dale a cada agente su propia carpeta con la opción `dir`.

### Probarlo sin instalar nada

El repositorio incluye agentes simulados. Úsalos para probar el flujo sin un agente real.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Entrada, argumentos y registro

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # lee una línea como cadena
let age = int(input("Age: "))        # conviértelo para usarlo como número
log("received", name, age)           # escribe solo en el archivo de registro, no en pantalla
sleep(0.5)                           # pausa de 0.5 segundos
print(date())                        # "2026-12-21 14:05:09", la fecha y hora locales
print(date("%Y/%m/%d"))              # "2026/12/21" (formato strftime)
let started = time()                 # segundos desde 1970, con decimales
print("took", time() - started, "s") # a diferencia de clock(), cuenta también el tiempo de espera
let due = parse_date("2026-12-31")   # segundos, o nil si no es una fecha
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 lunes ... 7 domingo
let dice = rand(1, 6)                # un entero de 1 a 6
let team = ["A", "B", "C"]
team.shuffle()                       # orden aleatorio, en la propia lista
print(team.pick())                   # un elemento al azar
```

Cuando se acaba la entrada, `input()` devuelve `nil`. Para leer texto recibido por una tubería (`cat notes.txt | ./mynah count.myn`), lee hasta ese momento:

```mynah
let count = 0
let line = input()
while line != nil {                  # una línea vacía es "", así que no detiene el bucle
  count = count + 1
  line = input()
}
print("${count} lines")
```

Todo lo que aparece en pantalla durante una ejecución **también se escribe automáticamente en el archivo de registro.**
El archivo de registro se crea junto al script con el mismo nombre (`a.myn` → `a.log`), y puedes cambiarlo con `--log`.

## 11. Liberar variables

Cuando termines de usar un valor grande, puedes eliminar la variable con `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # a partir de aquí, 'lines' ya no es una variable
gc()                     # cuando quieres recuperar la memoria de inmediato
print(count)
```

Incluso sin `free`, las variables creadas dentro de un bloque desaparecen cuando el bloque termina.

## 12. Ejecutar scripts desde Node.js o Python

Para usar un script de Mynah desde un programa, por ejemplo un servidor web, usa el paquete de Node.js de npm o el paquete de Python de PyPI.
Cada script se ejecuta en su propio proceso `mynah`. El paquete le pasa la entrada, recoge su salida, convierte los fallos en errores y detiene el script junto con los agentes que haya iniciado.

```sh
npm install mynah-node      # Node.js 18 o posterior
pip install mynah-python    # Python 3.8 o posterior
```

El script lee su entrada con `from_json(input())` e imprime su resultado como JSON en la última línea.

```mynah
agent claude

let req = from_json(input())
print(to_json(ask(claude) -> {"summary": string, "tags": [string]} /* Summarize: ${req["text"]} */))
```

```js
const { run } = require('mynah-node');
const { summary, tags } = (await run('summarize.myn', { input: { text } })).json();
```

```python
import mynah
summary = mynah.run("summarize.myn", input={"text": text}).json()["summary"]
```

`stream` entrega cada línea en cuanto se imprime, y un `timeout` detiene un script que tarda demasiado.
Pasa lo que envían los usuarios como entrada, nunca como código. Para más detalles, consulta el [paquete de Node.js](../node/README.md) y el [paquete de Python](../python/README.md).

## 13. Véase también

- [`examples/sample.myn`](../examples/sample.myn) — un ejemplo de boletín de notas que reúne en un solo programa lo que cubre esta guía
- [`examples/features.myn`](../examples/features.myn) — ejemplos breves de cada característica
- [referencia de la gramática](grammar.md) — todas las reglas reunidas en tablas
