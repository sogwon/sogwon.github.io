# Посібник з Myna

Це посібник для тих, хто користується Myna вперше. Читайте його по порядку, від початку.
Якщо треба швидко знайти лише правила, дивіться [довідник з граматики](grammar.md).

## 1. Що за мова Myna

Myna — невелика скриптова мова, у якій **запит до ШІ-агента займає один рядок коду**.
Відповідь агента надходить не довільним текстом, а значенням — числом, списком чи словником, — яке одразу можна використовувати в обчисленнях та умовах.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Агенти викликаються запуском програм командного рядка, встановлених на вашому комп'ютері (Claude Code, Codex CLI, Gemini CLI тощо).
Myna не працює з ключами API: кожна програма сама відповідає за вхід в обліковий запис.

## 2. Встановлення і перший запуск

Потрібен лише компілятор C.

```sh
cc -O2 -o myna myna.c -lm
```

У Windows збирайте за допомогою GCC (MinGW) або MSVC: `gcc -O2 -o myna.exe myna.c` або `cl /O2 /std:c11 /utf-8 myna.c`.

Або завантажте готову програму для Linux, macOS чи Windows зі [сторінки релізів](https://github.com/sogwon/myna/releases).

Створіть файл з назвою `hello.myn`:

```myna
print("Hello, Myna!")
```

І запустіть його.

```sh
./myna hello.myn
```

Основних правил три.

- У кожному рядку — одна інструкція. Крапок з комою немає.
- Усе від `#` до кінця рядка — коментар.
- Імена (змінних, функцій) можна писати будь-якою мовою, не лише англійськими літерами.

## 3. Значення і змінні

Змінні створюються за допомогою `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # змінити значення
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Арифметика і порівняння виглядають так, як ви очікуєте.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Щоб змінити вид значення, викличте назву типу як функцію.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, якщо прочитати як число не вдається
```

## 4. Рядки

Рядки записуються в подвійних лапках. Вираз усередині `${ }` підставляє своє значення в це місце.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Ось засоби для роботи з рядками, які знадобляться найчастіше.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (кількість символів)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Списки

Список зберігає значення по порядку. Індекси відлічуються від 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 — перший з кінця)
print(fruits[9])               # nil — комірка, якої немає, дає nil
fruits[0] = "grape"            # змінити значення наявної комірки
print(len(fruits), "pear" in fruits)
```

Щоб змінити список, використовуйте методи виду `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # додати в кінець           [3, 1, 2, 5]
queue.push([7, 1])         # додати елементи списку    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # вилучити з кінця → 1
print(queue.shift())       # вилучити з початку → 3
queue.remove(5)            # вилучити всі елементи зі значенням 5
queue.sort()               # відсортувати, починаючи з найменшого значення
print(queue)               # [1, 2, 7]
```

Усі методи й те, що вони повертають, наведено в [довіднику з граматики](grammar.md).

## 6. Словники

Словник зберігає ключі в парі зі значеннями. Ключі, задані буквальним текстом, беруться в лапки.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — відсутній ключ дає nil
person["city"] = "Seoul"       # записати значення (якщо ключ уже є, його значення змінюється)
person["age"] += 1
print("age" in person, len(person))
```

**Ім'я без лапок — це змінна.** Ключ можна зберегти у змінній і використовувати її.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ключем стає значення змінної 'subject', тобто "math"
print(grades[subject], grades["math"])     # 85 85
```

Методи словників називаються так само, як методи списків.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # об'єднати словники. За однакових ключів перемагає пізніше значення
settings.remove("bold")                    # вилучити за ключем
settings.remove(["missing_key", "color"])  # вилучити кілька ключів. Відсутні ключі пропускаються
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # сортування за ключем
print(scores)
scores.sort_by_value()         # сортування за значенням
print(scores)
print(list(scores))            # список ключів
```

## 7. Умови і цикли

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

`for` проходить по діапазону, списку, словнику або рядку.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # словник обходиться за ключами
```

`while` повторюється, доки умова істинна. `break` виходить із циклу, а `continue` переходить до наступної ітерації.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Функції і типи

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Якщо вказати типи параметрів і результату, вони перевіряються під час виконання. Місця без анотацій не перевіряються.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int або nil
print(average([90, 85.5]), name, age)
```

Решту позначень типів наведено в [довіднику з граматики](grammar.md).

## 9. Запит до агента

### Оголошення

Оголошуйте агентів, якими користуєтеся, **на початку файлу**. Перший оголошений агент стає агентом за замовчуванням.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # будь-яка інша програма
```

### Виклик

Виклик має вигляд `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # отримано як рядок
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # справжнє число, тож можна одразу обчислювати

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Те, що всередині `/* */`, — не коментар, а текст, який надсилається агенту. Він може займати кілька рядків.
- `${expr}` усередині тексту замінюється своїм значенням. Списки і словники підставляються як JSON.

Виклик зручно загорнути у функцію.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Запит до кількох агентів одночасно

Один виклик агента може тривати чимало часу. Якщо написати `async` перед `ask`, агент запускається, а скрипт, не чекаючи, переходить до наступного рядка. Запустіть кілька, а потім дочекайтеся всіх через `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # обидва агенти працюють одночасно; тут чекаємо на обох
print(len(pros), len(cons))      # відтепер це звичайні списки
```

- `async ask` дає значення, яке ще не надійшло. Його можна зберігати у змінній, покласти у список або передати у власну функцію — ніщо з цього не спричиняє очікування.
- Тієї миті, коли ви справді його використовуєте (обчислюєте з ним, виводите його, перевіряєте в `if`), Myna спершу чекає на відповідь. Тому, якщо забути `await`, результат не стане хибним; `await` потрібен, щоб дочекатися кількох значень в одному місці.
- `await` зазирає і всередину списків та словників. У циклі зберіть відкладені значення і дочекайтеся списку:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Агенти, які одночасно змінюють файли в одній папці, можуть затерти роботу один одного. Використовуйте `async` для читання і роздумів або дайте кожному агентові власну папку через параметр `dir`.

### Як спробувати, нічого не встановлюючи

У репозиторії є агенти-заглушки. З ними можна випробувати весь процес без справжнього агента.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Введення, аргументи і журнал

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # прочитати один рядок тексту як рядок
let age = int(input("Age: "))        # перетворити, щоб використовувати як число
log("received", name, age)           # записати лише у файл журналу, не на екран
sleep(0.5)                           # пауза на 0.5 секунди
```

Коли введення закінчується, `input()` повертає `nil`. Щоб прочитати текст, переданий через конвеєр (`cat notes.txt | ./myna count.myn`), читайте до цього моменту:

```myna
let count = 0
let line = input()
while line != nil {                  # порожній рядок — це "", тож цикл не зупиняється
  count = count + 1
  line = input()
}
print("${count} lines")
```

Усе, що з'являється на екрані під час виконання, **автоматично записується і у файл журналу.**
Файл журналу створюється поруч зі скриптом під тим самим іменем (`a.myn` → `a.log`); змінити його можна за допомогою `--log`.

## 11. Звільнення змінних

Закінчивши роботу з великим значенням, можна вилучити змінну за допомогою `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # звідси 'lines' більше не змінна
gc()                     # коли пам'ять треба повернути одразу
print(count)
```

Навіть без `free` змінні, створені всередині блоку, зникають, коли блок закінчується.

## 12. Запуск скриптів із Node.js або Python

Щоб використати скрипт Myna з програми, наприклад із вебсервера, скористайтеся пакетом для Node.js або Python з репозиторію.
Кожен скрипт працює у власному процесі `myna`. Пакет передає йому введення, збирає його виведення, перетворює збої на помилки й зупиняє скрипт разом із запущеними ним агентами.

```sh
npm install /path/to/myna/node       # Node.js 18 або новіший
pip install /path/to/myna/python     # Python 3.8 або новіший
```

Скрипт читає введення через `from_json(input())` і друкує результат у форматі JSON в останньому рядку.

```myna
agent claude

let req = from_json(input())
print(to_json(ask(claude) -> {"summary": string, "tags": [string]} /* Summarize: ${req["text"]} */))
```

```js
const { run } = require('myna-node');
const { summary, tags } = (await run('summarize.myn', { input: { text } })).json();
```

```python
import myna
summary = myna.run("summarize.myn", input={"text": text}).json()["summary"]
```

`stream` передає кожен рядок одразу, щойно його надруковано, а `timeout` зупиняє скрипт, який працює надто довго.
Передавайте те, що надсилають користувачі, як введення, але ніколи як код. Подробиці — у [пакеті для Node.js](../node/README.md) і [пакеті для Python](../python/README.md).

## 13. Дивіться також

- [`examples/sample.myn`](../examples/sample.myn) — приклад табеля успішності, який збирає в одній програмі все, про що йдеться в цьому посібнику
- [`examples/features.myn`](../examples/features.myn) — короткі приклади для кожної можливості
- [довідник з граматики](grammar.md) — усі правила, зібрані в таблицях
