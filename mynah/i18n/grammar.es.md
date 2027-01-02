# Gramática de Mynah

Esta es la gramática completa del lenguaje Mynah. Si es tu primera vez, empieza por la [guía](guide.md). La instalación, la forma de ejecutarlo y las notas sobre la implementación están en el [README](../README.md).

## 1. Reglas básicas

- Una sentencia por línea, sin punto y coma. Los bloques usan `{ }`.
- Un comentario va desde `#` hasta el final de la línea.
- Los identificadores se pueden escribir en cualquier idioma, no solo con letras del alfabeto inglés.
- Las llamadas siempre llevan paréntesis: `f(x)`, `print(a, b)`, `ask()`.
- Los paréntesis y corchetes, los bloques, las anotaciones de tipo y las cadenas dentro de `${expr}` se pueden anidar hasta 256 niveles; un anidamiento más profundo es un error de compilación.

## 2. Palabras reservadas

| Grupo | Palabras reservadas |
|---|---|
| Declaración y liberación | `agent` `let` `fn` `free` |
| Flujo | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Llamadas | `ask` `async` `print` |
| Valores | `true` `false` `nil` |
| Lógica | `and` `or` `not` |
| Tipos | `int` `number` `string` `bool` `any` `list` `map` |

Una palabra reservada no se puede usar como nombre de variable o de función, ni como clave de un mapa.

## 3. Valores

| Clase | Notación |
|---|---|
| Número | `42`, `3.5`, `-1` |
| Cadena | `"text"` — `${expr}` inserta un valor; un `${` literal se escribe `\$` |
| Booleano, nada | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Mapa | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Función | Una función de primera clase declarada con `fn` (sin clausuras) |

Las claves de un mapa son expresiones normales. Las claves de texto literal llevan comillas, y un nombre sin comillas se lee como variable: en `{subject: 85}` la clave es el valor de la variable `subject`. Los valores que pueden ser claves son cadenas, números y booleanos.

## 4. Variables

```mynah
let x = 1
let name: string = "Minji"     # la anotación de tipo es opcional
x = 2
x += 1                         # += -= *= /=
free x                         # la libera. free a, b también funciona
```

- `free` rompe el vínculo entre una variable y su valor. La memoria se recupera en el siguiente GC si nada más hace referencia al valor.
- Usar una variable liberada es un error (de compilación para las variables locales, en tiempo de ejecución para las globales). Al declararla de nuevo con `let` se puede volver a usar.
- Una variable local solo se puede liberar dentro del bloque donde se declaró. Las variables globales se pueden liberar en cualquier lugar.
- Las funciones no se pueden liberar.
- Incluso sin `free`, las variables locales desaparecen cuando termina su bloque.

## 5. Operadores

| Grupo | Operadores |
|---|---|
| Aritmética | `+` `-` `*` `/` `%`, `-` unario |
| Concatenación de cadenas | `"a" + value` |
| Comparación | `==` `!=` `<` `<=` `>` `>=` |
| Lógica | `and` `or` `not` |
| Pertenencia | `value in list`, `key in map`, `character in string` |

- `==` y `!=` comparan el contenido de listas y mapas (en los mapas no importa el orden de las claves).
- `+` y `-` no se pueden usar con listas ni mapas. Estos solo se modifican mediante métodos.

## 6. Acceso con corchetes

Lo que va dentro de los corchetes es una expresión normal. En una lista se escribe el índice (empezando en 0); en un mapa, la clave.

```mynah
m["name"]                      # el texto "name" es la clave
xs[0]   xs[-1]                 # números tal cual
m[key_var]   xs[i]   xs[i + 1] # el valor de una variable o de una expresión
m["name"] = "value"            # escritura. += y similares también funcionan
```

- `m[name]` usa el valor de la variable `name` como clave. Las claves de texto literal llevan comillas.
- No existe la notación `m.name`. `${ }` no se usa en posición de clave (`${ }` solo se usa dentro de cadenas y prompts).
- Leer una posición que no existe da `nil` tanto en listas como en mapas: `xs[99]`, `m["missing_key"]`. Poner un valor en una posición de lista que no existe (`xs[99] = 1`) es un error; para añadir, usa `xs.push(value)`.
- No se puede extraer un carácter de una cadena con corchetes. Usa `for character in string` o `list(string)`.

## 7. Control de flujo

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # un rango
for x in a_list { ... }
for k in a_map { ... }         # recorre las claves
for c in "string" { ... }      # recorre los caracteres
break
continue
```

## 8. Funciones

```mynah
fn add(a: int, b: int) -> int {        # las anotaciones de tipo son opcionales
  return a + b
}
print(add(1, 2))
```

## 9. Anotaciones de tipo

| Notación | Significado |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipos básicos |
| `[T]` | Una lista de T |
| `{key: T, ...}` | Un mapa que tiene esas claves. Las claves se escriben como nombres sin comillas: `{name: string}`. Solo llevan comillas las claves que no se pueden escribir como nombre: `{"final score": int}` |
| `["a", "b"]` | Una de estas cadenas (escribe al menos dos) |
| `T?` | T o `nil` |

- Los tipos se escriben en `let name: type`, en los parámetros de función y en `-> return type`, y en `ask(...) -> type`.
- Solo se comprueban en tiempo de ejecución los lugares que anotas.
- No existe la notación `"a"|"b"`.

## 10. Conversión de tipos

Llamar al nombre de un tipo como si fuera una función convierte un valor a ese tipo.

| Llamada | Resultado |
|---|---|
| `string(value)` | El valor como texto. `string(29)` → `"29"` |
| `string(list, separator)` | Los elementos unidos con el separador. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Como número. Una cadena que no se puede leer da `nil`; `true`/`false` dan `1`/`0` |
| `int(value)` | Como entero, descartando la parte fraccionaria. `int("-2.9")` → `-2` |
| `bool(value)` | Solo `nil` y `false` son `false`; todo lo demás es `true` (`0` y `""` también son `true`) |
| `list(value)` | Una lista se copia, una cadena se convierte en sus caracteres, un mapa en sus claves |
| `map(value)` | Un mapa se copia, una lista `[[key, value], ...]` se convierte en un mapa |

- Los valores de una clase que no se puede convertir (`number([1])`, `list(3)`, etc.) son un error en tiempo de ejecución.
- Las copias son superficiales.
- `any` no tiene función de conversión. Escribir un nombre de tipo solo, sin paréntesis, es un error de compilación.

## 11. Métodos de listas y mapas

Solo se llaman con la forma `target.name(args)`. Todos excepto `pick` modifican el objetivo directamente, sin crear una copia.

| Llamada | Qué hace | Devuelve |
|---|---|---|
| `xs.push(value)` | Añade al final | `xs` |
| `xs.push(list)` | Añade los elementos al final | `xs` |
| `m.push(map)` | Fusiona el mapa. Con claves iguales, gana el valor del mapa posterior | `m` |
| `xs.remove(value)` | Quita todos los elementos iguales a ese valor | `xs` |
| `xs.remove([value, ...])` | Quita todos los valores de la lista | `xs` |
| `m.remove(key)` | Elimina el par clave:valor por su clave | `m` |
| `m.remove([key, ...])` | Elimina las claves de la lista | `m` |
| `xs.sort()` | Ordena por valor | `xs` |
| `m.sort()` | Ordena por clave | `m` |
| `m.sort_by_value()` | Ordena por valor (igual que `sort()` en una lista) | `m` |
| `xs.shift()` | Quita del principio (solo listas) | El valor quitado (`nil` si está vacía) |
| `xs.pop()` | Quita del final (solo listas) | El valor quitado (`nil` si está vacía) |
| `xs.shuffle()` | Pone los elementos en orden aleatorio (solo listas) | `xs` |
| `xs.pick()` | Un elemento al azar. La lista no cambia (solo listas) | El elemento (`nil` si está vacía) |

- El mismo nombre hace lo mismo en listas y mapas: `push` añade, `remove` quita, `sort` ordena.
- La única forma de poner un solo par clave:valor en un mapa es `m["key"] = value`. No existen `m.set` ni `m.add`.
- Todos excepto `shift`, `pop` y `pick` devuelven el objetivo, así que las llamadas se pueden encadenar: `m.push({"a": 1}).remove("b")`.
- Cuando `push` o `remove` reciben una lista, siempre tratan sus elementos uno a uno. Para tratar la lista en sí como un único elemento, envuélvela una vez más: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` simplemente ignora los valores que no existen, las claves que no existen y los valores que no pueden ser claves (`nil`, etc.). En el argumento de un método una clave es un valor, así que escríbela como cadena: `m.remove("name")`.
- El orden de clasificación es booleanos < números < cadenas < todo lo demás, y los valores iguales conservan su orden original. `nil`, las listas, los mapas y las funciones quedan al final en su orden original.
- Solo estos métodos pueden ir después de un punto. Los nombres de los métodos no son palabras reservadas, así que se pueden usar como nombres de variable.
- Obtén la lista de claves de un mapa con `list(m)`.

Casos que son un error en tiempo de ejecución:

| Llamada | Error en tiempo de ejecución |
|---|---|
| `push` | El objetivo no es ni una lista ni un mapa; un mapa recibió un valor que no es un mapa |
| `remove` `sort` `sort_by_value` | El objetivo no es ni una lista ni un mapa |
| `shift` `pop` `shuffle` `pick` | El objetivo no es una lista |

Un nombre de método desconocido, un número incorrecto de argumentos y `xs.shift` sin paréntesis son errores de compilación.

## 12. Funciones integradas

| Función | Qué hace |
|---|---|
| `print(value, ...)` | Imprime los valores en una línea |
| `len(value)` | El número de caracteres de una cadena, el número de elementos de una lista o un mapa |
| `type(value)` | El nombre del tipo como cadena |
| `split(string, separator)` | Una lista con los trozos de la cadena |
| `args()` | Los argumentos escritos tras el nombre del script al iniciarlo (una lista de cadenas) |
| `input()`, `input(prompt text)` | Lee una línea durante la ejecución, como cadena sin el salto de línea. Una línea vacía es `""`; al final de la entrada, `nil` |
| `log(value, ...)` | Escribe una línea solo en el archivo de registro, sin mostrarla en pantalla |
| `sleep(seconds)` | Hace una pausa de esa duración. Se admiten fracciones |
| `await(value, ...)` | Espera a todos los `async ask` pendientes que haya entre los valores, incluidos los que están dentro de listas y mapas. Devuelve `nil` |
| `to_json(value)`, `from_json(string)` | Convierte a JSON, lee JSON |
| `gc()` | Ejecuta el GC de inmediato |
| `time()` | La hora actual en segundos desde 1970-01-01 UTC, con decimales. Sigue avanzando durante `sleep` y `ask`, así que sirve para medir cuánto ha tardado algo |
| `date()`, `date(format)`, `date(format, time)` | Fecha y hora locales como cadena, la actual o la de ese momento (en segundos, como los de `time()`): `"2026-12-21 14:05:09"`. El formato usa las conversiones de strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (no se permite `%Z`) |
| `datetime()`, `datetime(time)` | Fecha y hora locales separadas en un mapa: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` va de 1 (lunes) a 7 (domingo); `yearday` es 1 el 1 de enero |
| `timestamp(map)` | Lo inverso de `datetime`: de un mapa a segundos. `year` es obligatorio; `month` y `day` valen 1 por defecto y el resto, 0. Los valores fuera de rango pasan a la unidad siguiente: `"month": 13` es enero del año siguiente. `weekday` y `yearday` se ignoran; cualquier otra clave es un error |
| `parse_date(string)` | Lee `"2026-12-22"`, `"2026-12-22 14:05"` o `"2026-12-22 14:05:09"` (también vale `T` en lugar del espacio) como hora local y devuelve los segundos. `nil` si el texto tiene otra forma o indica un día que no existe |
| `rand()`, `rand(a, b)` | Un número aleatorio desde 0 hasta 1 (sin incluir el 1); un entero aleatorio de `a` a `b`, ambos incluidos. No sirve para contraseñas ni claves |
| `seed(n)` | Fija la secuencia aleatoria con un entero para poder repetir una ejecución. La misma semilla da los mismos números en todos los sistemas operativos. Sin ella, cada ejecución es distinta |
| `clock()` `sqrt(x)` `floor(x)` | Tiempo de CPU usado por el programa (segundos), raíz cuadrada, redondeo hacia abajo |

Las horas son números: segundos desde 1970-01-01 UTC. Suma segundos para mover una hora (`time() + 86400` es un día después); para conservar la misma hora del reloj al cruzar un cambio de horario de verano, pasa por un mapa: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Funcionan las horas de 1970 a 3000; las demás son un error en tiempo de ejecución (`parse_date` devuelve `nil`).

### Archivo de registro

Todo lo que pasa por la pantalla durante una ejecución también se escribe tal cual en el archivo de registro. La fecha y la hora solo aparecen en las líneas de inicio y de fin.

```
# report_card.myn

(2026-01-02 03:04:05 start)

== Term 1 report card ==
Name: Minji
start Minji
[ask] helper: Look at the following report card and give one line of encouragement. …
[answer] helper: Everyone did well!
Runtime error: ...
  [line 12] <script>

(2026-01-02 03:04:12 end)
```

| Qué se registra | Cómo aparece en el registro |
|---|---|
| Salida de `print()` | Igual que en pantalla |
| `input()` | Como en pantalla, el texto introducido justo después del prompt: `Name: Minji` |
| Errores de compilación, errores en tiempo de ejecución | Igual que en pantalla (incluida la traza de llamadas) |
| `log(value, ...)` | Los valores en una línea. No se muestra en pantalla, solo se registra |
| Prompt enviado a un agente | `[ask] agent-name: prompt` — solo los primeros 100 caracteres, seguidos de `…` si es más largo (los saltos de línea se convierten en espacios) |
| Resultado devuelto por un agente | `[answer] agent-name: result` (completo) |
| `async ask` | Las mismas dos líneas con un número de serie: `[ask #3] agent-name: prompt` cuando empieza, `[answer #3] agent-name: result` cuando se espera su valor |

- Cada ejecución empieza con `# script-file-name` y `(yyyy-mm-dd hh:mm:ss start)` y termina con `(yyyy-mm-dd hh:mm:ss end)`, con líneas en blanco entre medias. La línea de fin se escribe incluso cuando la ejecución termina con un error.
- El archivo de registro se indica con `--log path` al iniciar. Si no lo haces, es el nombre del script con `.myn` sustituido por `.log` (`a.myn` → `a.log`).
- El archivo no se vacía en cada ejecución; la salida nueva se añade al final.
- Un archivo de registro nuevo solo lo puede leer su propietario, porque contiene prompts y respuestas. El registro predeterminado no se abre a través de un enlace simbólico (de lo contrario, un enlace colocado junto al script podría desviar la salida a otro archivo); una ruta indicada con `--log` se sigue aunque sea un enlace, así que `--log /dev/stderr` funciona.
- Si no se puede abrir el archivo de registro, Mynah lo avisa una vez y sigue ejecutándose sin registrar (llamar a `log()` directamente es entonces un error en tiempo de ejecución).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' termina las opciones: el siguiente argumento es el script aunque empiece por '-'
```

## 13. Agentes

Declara los agentes que uses con `agent` al principio del archivo y llámalos con `ask`.

```mynah
agent claude                                      # el primero que se declara es el agente predeterminado
agent reviewer = claude {model: "sonnet", tools: ["Read"], dir: "."}
agent coder = codex
agent gem = gemini
agent agy = antigravity
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}

let sum = ask(claude) -> int /*
  What is the sum of the multiples of 3 from 1 to 100?
*/
let answer = ask() /* Ask the default agent and receive a string */
```

| Clase | Comando que ejecuta | Cómo se recibe el resultado |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Salida JSON; el tipo se pasa con `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Salida estándar |
| `gemini` | Gemini CLI: `gemini -p prompt` | Salida estándar |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Salida estándar |
| `cli` | Cualquier otro programa: `cmd [args...] prompt` | Salida estándar |

- Los agentes se declaran antes de cualquier otra sentencia. Todas las clases funcionan ejecutando un programa de línea de comandos, sin pasar por un shell, así que un prompt es seguro contenga los caracteres que contenga.
- En Windows, un programa instalado con npm (un archivo `.cmd`) se inicia directamente, sin el símbolo del sistema. Cualquier otro archivo por lotes lo ejecuta el símbolo del sistema, con el prompt entrecomillado para que ningún carácter actúe como comando; un prompt con saltos de línea no se puede pasar a un archivo así.
- Las opciones se escriben como literales (una cadena, `true`/`false` o una lista de cadenas). Comunes: `cmd` (el ejecutable; obligatorio para `cli`), `args` (argumentos adicionales de la línea de comandos), `model`, `system` (prompt de sistema), `dir` (carpeta de trabajo). Solo para `claude`: `tools` (herramientas permitidas), `permission`. `cli` no tiene la opción `model`.
- En las clases que responden por la salida estándar, `-> type` añade al final del prompt una instrucción con el JSON Schema, y el JSON se extrae del texto devuelto. `system` se antepone al prompt.
- Si dejas vacío el nombre en `ask(name)`, se usa el agente predeterminado. Los paréntesis no se pueden omitir.
- Si omites `-> type`, la respuesta llega como cadena. El valor devuelto se comprueba con el tipo.
- Lo que hay dentro de `/* */` no es un comentario, sino el prompt. Puede ocupar varias líneas; se eliminan las líneas en blanco iniciales y finales y la sangría común.
- `${expr}` dentro de un prompt inserta el valor en ese lugar (las listas y los mapas, como JSON). Un `${` literal se escribe `\$`, y un `*/` que no cierra el bloque, `\*/`.
- `ask` es una expresión, así que se puede usar en cualquier lugar: en `let`, `if`, `return` o en un argumento de función. Usar `agent` donde se espera una expresión es un error de compilación.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regla | Detalles |
|---|---|
| `async ask(...)` | Inicia el agente y devuelve de inmediato un valor pendiente. Después de `async` solo puede ir una llamada a `ask` |
| `await(value, ...)` | Espera a todos los valores pendientes que haya entre los argumentos, incluidos los que están dentro de listas y mapas |
| Usar un valor pendiente | La aritmética, las comparaciones, `print`, `if`, la indexación y las funciones integradas y los métodos lo esperan y continúan con el resultado |
| Mover un valor pendiente | La asignación, los literales de lista y de mapa, los argumentos de tus propias funciones, `return`, `push`, `pop` y `shift` no esperan. `len(xs)` solo espera si el propio `xs` está pendiente |
| Errores | Un agente que falla o una respuesta que no coincide con `-> type` produce el error en tiempo de ejecución allí donde se espera el valor |
| Anotaciones de tipo | Un valor pendiente pasa la anotación de una variable o de un parámetro; la respuesta se comprueba con el `-> type` del propio ask cuando llega |
| Límite | Como máximo se ejecutan 8 agentes a la vez; un `async ask` más espera a que termine uno |
| Asks sin usar | Un ask al que ya nada hace referencia se detiene cuando el GC lo libera, y los asks que sigan en ejecución al final del script se detienen |
