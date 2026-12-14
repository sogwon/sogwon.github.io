# Руководство по Myna

Это руководство для тех, кто впервые использует Myna. Читайте его по порядку, с самого начала.
Если нужно быстро найти только правила, смотрите [справочник по грамматике](grammar.md).

## 1. Что за язык Myna

Myna — небольшой скриптовый язык, в котором **запрос к ИИ-агенту занимает одну строку кода**.
Ответ агента приходит не свободным текстом, а значением — числом, списком или словарём, — которое сразу можно использовать в вычислениях и условиях.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Агенты вызываются запуском программ командной строки, установленных на вашем компьютере (Claude Code, Codex CLI, Gemini CLI и другие).
Myna не работает с ключами API: каждая программа сама отвечает за вход в учётную запись.

## 2. Установка и первый запуск

Нужен только компилятор C.

```sh
cc -O2 -o myna myna.c -lm
```

Создайте файл с именем `hello.myn`:

```myna
print("Hello, Myna!")
```

И запустите его.

```sh
./myna hello.myn
```

Основных правил три.

- В каждой строке — одна инструкция. Точек с запятой нет.
- Всё от `#` до конца строки — комментарий.
- Имена (переменных, функций) можно писать на любом языке, не только английскими буквами.

## 3. Значения и переменные

Переменные создаются с помощью `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # изменить значение
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Арифметика и сравнения выглядят так, как вы ожидаете.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Чтобы изменить вид значения, вызовите имя типа как функцию.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, если прочитать как число не удаётся
```

## 4. Строки

Строки записываются в двойных кавычках. Выражение внутри `${ }` подставляет своё значение в это место.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Вот средства для работы со строками, которые понадобятся чаще всего.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (количество символов)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Списки

Список хранит значения по порядку. Индексы отсчитываются от 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 — первый с конца)
print(fruits[9])               # nil — несуществующая ячейка даёт nil
fruits[0] = "grape"            # изменить значение существующей ячейки
print(len(fruits), "pear" in fruits)
```

Чтобы изменить список, используйте методы вида `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # добавить в конец            [3, 1, 2, 5]
queue.push([7, 1])         # добавить элементы списка    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # удалить с конца → 1
print(queue.shift())       # удалить с начала → 3
queue.remove(5)            # удалить все элементы со значением 5
queue.sort()               # отсортировать, начиная с наименьшего значения
print(queue)               # [1, 2, 7]
```

Что нужно знать:

- Списки нельзя соединять через `+`. Используйте `push`.
- Когда в `push` передан список, его элементы добавляются по одному. Чтобы добавить весь список как один элемент, оберните его ещё раз: `table.push([[1, 2]])`.
- `pop()` или `shift()` на пустом списке дают `nil`.

## 6. Словари

Словарь хранит ключи в паре со значениями. Ключи, заданные буквальным текстом, берутся в кавычки.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — отсутствующий ключ даёт nil
person["city"] = "Seoul"       # записать значение (если ключ уже есть, его значение меняется)
person["age"] += 1
print("age" in person, len(person))
```

**Имя без кавычек — это переменная.** Ключ можно хранить в переменной и использовать её.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ключом становится значение переменной 'subject', то есть "math"
print(grades[subject], grades["math"])     # 85 85
```

Методы словарей называются так же, как методы списков.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # объединить словари. При одинаковых ключах побеждает более позднее значение
settings.remove("bold")                    # удалить по ключу
settings.remove(["missing_key", "color"])  # удалить несколько ключей. Отсутствующие ключи пропускаются
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # сортировка по ключу
print(scores)
scores.sort_by_value()         # сортировка по значению
print(scores)
print(list(scores))            # список ключей
```

Текст, совпадающий с зарезервированным словом, например `if`, `list` или `string`, нельзя использовать как ключ.

## 7. Условия и циклы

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

`for` проходит по диапазону, списку, словарю или строке.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # словарь обходится по ключам
```

`while` повторяется, пока условие истинно. `break` выходит из цикла, а `continue` переходит к следующей итерации.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Функции и типы

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Если указать типы параметров и результата, они проверяются во время выполнения. Места без аннотаций не проверяются.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int или nil
print(average([90, 85.5]), name, age)
```

| Аннотация типа | Значение |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Базовые типы |
| `[string]` | Список строк |
| `{name: string, age: int}` | Словарь с такими ключами (в типе ключи пишутся без кавычек) |
| `["positive", "negative"]` | Одна из этих строк |
| `int?` | `int` или `nil` |

Если тип не совпадает, выполнение останавливается с сообщением о том, что именно не так.

## 9. Запрос к агенту

### Объявление

Объявляйте используемых агентов **в начале файла**. Первый объявленный агент становится агентом по умолчанию.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # любая другая программа
```

Параметры: `cmd` (исполняемый файл), `args`, `model`, `system` (системный промпт) и `dir` (рабочая папка),
а у `claude` есть ещё `tools`, `permission` и `bare`.

### Вызов

Вызов имеет вид `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # получено как строка
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # настоящее число, так что можно сразу вычислять

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Если оставить имя пустым, как в `ask()`, запрос идёт агенту по умолчанию.
- Если написать `-> type`, вы получите значение такой формы; если опустить — строку.
- То, что находится внутри `/* */`, — не комментарий, а текст, отправляемый агенту. Он может занимать несколько строк.
- `${expr}` внутри текста заменяется своим значением. Списки и словари подставляются как JSON.
- `ask` можно использовать везде, где нужно значение: `if ask() -> bool /* ... */ { ... }`.

Вызов удобно обернуть в функцию.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Запрос к нескольким агентам сразу

Один вызов агента может занять немало времени. Если написать `async` перед `ask`, агент запускается, а скрипт, не дожидаясь, переходит к следующей строке. Запустите несколько, а затем дождитесь всех через `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # оба агента работают одновременно; здесь ждём обоих
print(len(pros), len(cons))      # с этого места это обычные списки
```

- `async ask` даёт значение, которое ещё не пришло. Его можно хранить в переменной, положить в список или передать в собственную функцию — ничто из этого не вызывает ожидания.
- В тот момент, когда вы действительно его используете (вычисляете с ним, выводите его, проверяете в `if`), Myna сначала дожидается ответа. Поэтому, если забыть `await`, результат не станет неверным; `await` нужен, чтобы дождаться нескольких значений в одном месте.
- `await` заглядывает и внутрь списков и словарей. В цикле соберите отложенные значения и дождитесь списка:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Чтобы использовать переменную повторно, просто присвойте снова без `let`: `pros = async ask() -> [string] /* ... */`.
- Если агент завершается с ошибкой, она появляется в той строке, где ожидается его значение.
- Одновременно работает не более 8 агентов; следующий `async ask` ждёт свободного места. Агенты, которые ещё работают, когда скрипт заканчивается, останавливаются.
- Агенты, которые одновременно изменяют файлы в одной папке, могут затереть работу друг друга. Используйте `async` для чтения и размышлений или дайте каждому агенту свою папку через параметр `dir`.

### Как попробовать, ничего не устанавливая

В репозитории есть агенты-заглушки. С ними можно опробовать весь процесс без настоящего агента.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Ввод, аргументы и журнал

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # прочитать одну строку. Всегда строка
let age = int(input("Age: "))        # преобразовать, чтобы использовать как число
log("received", name, age)           # записать только в файл журнала, не на экран
sleep(0.5)                           # пауза на 0.5 секунды
```

Всё, что появляется на экране во время выполнения, **автоматически записывается и в файл журнала.**
Файл журнала создаётся рядом со скриптом под тем же именем (`a.myn` → `a.log`); изменить его можно с помощью `--log`.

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

- Вывод `print`, текст приглашения и ввод `input`, а также сообщения об ошибках записываются точно так, как они выглядели на экране.
- Промпт, отправленный агенту, записывается как `[ask]` (до 100 символов), а возвращённый результат — как `[answer]`.
- Файл не очищается при каждом запуске: новый вывод дописывается в конец.

## 11. Освобождение переменных

Закончив работу с большим значением, можно удалить переменную с помощью `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # с этого места 'lines' больше не переменная
gc()                     # когда память нужно вернуть сразу
print(count)
```

Даже без `free` переменные, созданные внутри блока, исчезают, когда блок заканчивается.

## 12. Смотрите также

- [`examples/sample.myn`](../examples/sample.myn) — пример табеля успеваемости, который собирает в одной программе всё, о чём рассказано в этом руководстве
- [`examples/features.myn`](../examples/features.myn) — короткие примеры по каждой возможности
- [справочник по грамматике](grammar.md) — все правила, собранные в таблицах
