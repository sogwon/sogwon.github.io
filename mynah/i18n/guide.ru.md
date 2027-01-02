# Руководство по Mynah

Это руководство для тех, кто впервые использует Mynah. Читайте его по порядку, с самого начала.
Если нужно быстро найти только правила, смотрите [справочник по грамматике](grammar.md).

## 1. Что за язык Mynah

Mynah — небольшой скриптовый язык, в котором **запрос к ИИ-агенту занимает одну строку кода**.
Ответ агента приходит не свободным текстом, а значением — числом, списком или словарём, — которое сразу можно использовать в вычислениях и условиях.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Агенты вызываются запуском программ командной строки, установленных на вашем компьютере (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI и другие).
Mynah не работает с ключами API: каждая программа сама отвечает за вход в учётную запись.

## 2. Установка и первый запуск

Нужен только компилятор C.

```sh
cc -O2 -o mynah mynah.c -lm
```

В Windows собирайте с помощью GCC (MinGW) или MSVC: `gcc -O2 -o mynah.exe mynah.c` или `cl /O2 /std:c11 /utf-8 mynah.c`.

Или скачайте готовую программу для Linux, macOS или Windows со [страницы релизов](https://github.com/sogwon/mynah/releases).

Создайте файл с именем `hello.myn`:

```mynah
print("Hello, Mynah!")
```

И запустите его.

```sh
./mynah hello.myn
```

Основных правил три.

- В каждой строке — одна инструкция. Точек с запятой нет.
- Всё от `#` до конца строки — комментарий.
- Имена (переменных, функций) можно писать на любом языке, не только английскими буквами.

## 3. Значения и переменные

Переменные создаются с помощью `let`.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Чтобы изменить вид значения, вызовите имя типа как функцию.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, если прочитать как число не удаётся
```

## 4. Строки

Строки записываются в двойных кавычках. Выражение внутри `${ }` подставляет своё значение в это место.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Вот средства для работы со строками, которые понадобятся чаще всего.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 — первый с конца)
print(fruits[9])               # nil — несуществующая ячейка даёт nil
fruits[0] = "grape"            # изменить значение существующей ячейки
print(len(fruits), "pear" in fruits)
```

Чтобы изменить список, используйте методы вида `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # добавить в конец            [3, 1, 2, 5]
queue.push([7, 1])         # добавить элементы списка    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # удалить с конца → 1
print(queue.shift())       # удалить с начала → 3
queue.remove(5)            # удалить все элементы со значением 5
queue.sort()               # отсортировать, начиная с наименьшего значения
print(queue)               # [1, 2, 7]
```

Все методы и то, что они возвращают, перечислены в [справочнике по грамматике](grammar.md).

## 6. Словари

Словарь хранит ключи в паре со значениями. Ключи, заданные буквальным текстом, берутся в кавычки.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — отсутствующий ключ даёт nil
person["city"] = "Seoul"       # записать значение (если ключ уже есть, его значение меняется)
person["age"] += 1
print("age" in person, len(person))
```

**Имя без кавычек — это переменная.** Ключ можно хранить в переменной и использовать её.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ключом становится значение переменной 'subject', то есть "math"
print(grades[subject], grades["math"])     # 85 85
```

Методы словарей называются так же, как методы списков.

```mynah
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

## 7. Условия и циклы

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

`for` проходит по диапазону, списку, словарю или строке.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # словарь обходится по ключам
```

`while` повторяется, пока условие истинно. `break` выходит из цикла, а `continue` переходит к следующей итерации.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Функции и типы

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Если указать типы параметров и результата, они проверяются во время выполнения. Места без аннотаций не проверяются.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int или nil
print(average([90, 85.5]), name, age)
```

Остальные обозначения типов перечислены в [справочнике по грамматике](grammar.md).

## 9. Запрос к агенту

### Объявление

Объявляйте используемых агентов **в начале файла**. Первый объявленный агент становится агентом по умолчанию.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # любая другая программа
```

### Вызов

Вызов имеет вид `ask(name) -> type /* prompt */`.

```mynah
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

- То, что находится внутри `/* */`, — не комментарий, а текст, отправляемый агенту. Он может занимать несколько строк.
- `${expr}` внутри текста заменяется своим значением. Списки и словари подставляются как JSON.

Вызов удобно обернуть в функцию.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # оба агента работают одновременно; здесь ждём обоих
print(len(pros), len(cons))      # с этого места это обычные списки
```

- `async ask` даёт значение, которое ещё не пришло. Его можно хранить в переменной, положить в список или передать в собственную функцию — ничто из этого не вызывает ожидания.
- В тот момент, когда вы действительно его используете (вычисляете с ним, выводите его, проверяете в `if`), Mynah сначала дожидается ответа. Поэтому, если забыть `await`, результат не станет неверным; `await` нужен, чтобы дождаться нескольких значений в одном месте.
- `await` заглядывает и внутрь списков и словарей. В цикле соберите отложенные значения и дождитесь списка:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Агенты, которые одновременно изменяют файлы в одной папке, могут затереть работу друг друга. Используйте `async` для чтения и размышлений или дайте каждому агенту свою папку через параметр `dir`.

### Как попробовать, ничего не устанавливая

В репозитории есть агенты-заглушки. С ними можно опробовать весь процесс без настоящего агента.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Ввод, аргументы и журнал

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # прочитать одну строку как строковое значение
let age = int(input("Age: "))        # преобразовать, чтобы использовать как число
log("received", name, age)           # записать только в файл журнала, не на экран
sleep(0.5)                           # пауза на 0.5 секунды
print(date())                        # "2026-12-21 14:05:09", местные дата и время
print(date("%Y/%m/%d"))              # "2026/12/21" (формат strftime)
let started = time()                 # секунды с 1970 года, с дробной частью
print("took", time() - started, "s") # в отличие от clock(), учитывает и время ожидания
let due = parse_date("2026-12-31")   # секунды или nil, если это не дата
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 понедельник ... 7 воскресенье
let dice = rand(1, 6)                # целое число от 1 до 6
let team = ["A", "B", "C"]
team.shuffle()                       # случайный порядок, в самом списке
print(team.pick())                   # один случайный элемент
```

Когда ввод заканчивается, `input()` возвращает `nil`. Чтобы прочитать текст, переданный через конвейер (`cat notes.txt | ./mynah count.myn`), читайте до этого момента:

```mynah
let count = 0
let line = input()
while line != nil {                  # пустая строка — это "", поэтому цикл не останавливается
  count = count + 1
  line = input()
}
print("${count} lines")
```

Всё, что появляется на экране во время выполнения, **автоматически записывается и в файл журнала.**
Файл журнала создаётся рядом со скриптом под тем же именем (`a.myn` → `a.log`); изменить его можно с помощью `--log`.

## 11. Освобождение переменных

Закончив работу с большим значением, можно удалить переменную с помощью `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # с этого места 'lines' больше не переменная
gc()                     # когда память нужно вернуть сразу
print(count)
```

Даже без `free` переменные, созданные внутри блока, исчезают, когда блок заканчивается.

## 12. Запуск скриптов из Node.js или Python

Чтобы использовать скрипт Mynah из программы, например из веб-сервера, используйте пакет для Node.js из npm или пакет для Python из PyPI.
Каждый скрипт работает в собственном процессе `mynah`. Пакет передаёт ему ввод, собирает его вывод, превращает сбои в ошибки и останавливает скрипт вместе с запущенными им агентами.

```sh
npm install mynah-node      # Node.js 18 или новее
pip install mynah-python    # Python 3.8 или новее
```

Скрипт читает ввод через `from_json(input())` и печатает результат в формате JSON в последней строке.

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

`stream` передаёт каждую строку сразу, как только она напечатана, а `timeout` останавливает скрипт, который работает слишком долго.
Передавайте то, что присылают пользователи, как ввод, но никогда как код. Подробности — в [пакете для Node.js](../node/README.md) и [пакете для Python](../python/README.md).

## 13. Смотрите также

- [`examples/sample.myn`](../examples/sample.myn) — пример табеля успеваемости, который собирает в одной программе всё, о чём рассказано в этом руководстве
- [`examples/features.myn`](../examples/features.myn) — короткие примеры по каждой возможности
- [справочник по грамматике](grammar.md) — все правила, собранные в таблицах
