# راهنمای Mynah

این راهنما برای کسانی است که نخستین بار از Mynah استفاده می‌کنند. از بالا و به ترتیب پیش بروید.
اگر فقط می‌خواهید قاعده‌ها را سریع پیدا کنید، [مرجع دستور زبان](grammar.md) را ببینید.

## 1. Mynah چه جور زبانی است

Mynah یک زبان اسکریپت‌نویسی کوچک است که در آن **پرسیدن از یک عامل هوش مصنوعی یک خط کد است**.
پاسخ عامل نه به‌صورت متن آزاد، بلکه به‌صورت یک مقدار مانند عدد، لیست یا نگاشت می‌رسد و آمادهٔ استفاده در محاسبه‌ها و شرط‌هاست.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

عامل‌ها با اجرای برنامه‌های خط فرمانی که روی رایانهٔ شما نصب‌اند فراخوانی می‌شوند (Claude Code، Codex CLI، Gemini CLI، Antigravity CLI و مانند آن‌ها).
Mynah با کلیدهای API کاری ندارد؛ هر برنامه خودش ورود به حساب را انجام می‌دهد.

## 2. نصب و نخستین اجرا

فقط به یک کامپایلر C نیاز دارید.

```sh
cc -O2 -o mynah mynah.c -lm
```

در Windows با GCC (MinGW) یا MSVC بسازید: `gcc -O2 -o mynah.exe mynah.c` یا `cl /O2 /std:c11 /utf-8 mynah.c`.

یا برنامهٔ آماده را برای Linux، macOS یا Windows از [صفحهٔ انتشارها](https://github.com/sogwon/mynah/releases) دانلود کنید.

فایلی به نام `hello.myn` بسازید:

```mynah
print("Hello, Mynah!")
```

و آن را اجرا کنید.

```sh
./mynah hello.myn
```

سه قاعدهٔ پایه وجود دارد.

- در هر خط یک دستور بنویسید. نقطه‌ویرگول وجود ندارد.
- از `#` تا پایان خط توضیح است.
- نام‌ها (متغیرها، تابع‌ها) را می‌توان به هر زبانی نوشت، نه فقط با حروف انگلیسی.

## 3. مقدارها و متغیرها

متغیرها با `let` ساخته می‌شوند.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # تغییر مقدار
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

حساب و مقایسه همان‌طور کار می‌کنند که انتظار دارید.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

برای تغییر گونهٔ یک مقدار، نام نوع را مثل یک تابع فراخوانی کنید.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — اگر نتوان آن را به‌صورت عدد خواند، nil می‌شود
```

## 4. رشته‌ها

رشته‌ها درون گیومهٔ دوتایی نوشته می‌شوند. عبارتی که درون `${ }` باشد مقدارش را در همان‌جا قرار می‌دهد.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

این‌ها ابزارهای رشته‌ای هستند که بیشتر از همه به کارتان می‌آیند.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (تعداد نویسه‌ها)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. لیست‌ها

لیست مقدارها را به ترتیب نگه می‌دارد. اندیس‌ها از 0 شروع می‌شوند.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 یعنی اولین از آخر)
print(fruits[9])               # nil — جایی که وجود ندارد nil است
fruits[0] = "grape"            # تغییر مقدار یک جای موجود
print(len(fruits), "pear" in fruits)
```

برای تغییر یک لیست از متدهایی به شکل `list.name(...)` استفاده کنید.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # افزودن به انتها               [3, 1, 2, 5]
queue.push([7, 1])         # افزودن عنصرهای یک لیست        [3, 1, 2, 5, 7, 1]
print(queue.pop())         # برداشتن از انتها → 1
print(queue.shift())       # برداشتن از ابتدا → 3
queue.remove(5)            # حذف هر عنصری که مقدارش 5 است
queue.sort()               # مرتب‌سازی از کوچک‌ترین مقدار
print(queue)               # [1, 2, 7]
```

همهٔ متدها، همراه با آنچه برمی‌گردانند، در [مرجع دستور زبان](grammar.md) فهرست شده‌اند.

## 6. نگاشت‌ها

نگاشت کلیدها را همراه با مقدارهایشان نگه می‌دارد. کلیدهایی که متن صریح هستند در گیومه نوشته می‌شوند.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — کلیدی که وجود ندارد nil است
person["city"] = "Seoul"       # گذاشتن یک مقدار (اگر کلید وجود داشته باشد، مقدارش عوض می‌شود)
person["age"] += 1
print("age" in person, len(person))
```

**نامِ بدون گیومه یک متغیر است.** می‌توانید کلید را در یک متغیر نگه دارید و از آن استفاده کنید.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # مقدار متغیر 'subject'، یعنی "math"، کلید است
print(grades[subject], grades["math"])     # 85 85
```

متدهای نگاشت همان نام‌های متدهای لیست را دارند.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # ادغام نگاشت‌ها. برای کلیدهای یکسان، مقدار بعدی می‌ماند
settings.remove("bold")                    # حذف بر اساس کلید
settings.remove(["missing_key", "color"])  # حذف چند کلید. کلیدهای ناموجود نادیده گرفته می‌شوند
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # مرتب‌سازی بر اساس کلید
print(scores)
scores.sort_by_value()         # مرتب‌سازی بر اساس مقدار
print(scores)
print(list(scores))            # لیست کلیدها
```

## 7. شرط‌ها و حلقه‌ها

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

`for` روی یک بازه، لیست، نگاشت یا رشته پیمایش می‌کند.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # در نگاشت، پیمایش روی کلیدهاست
```

`while` تا وقتی شرط درست باشد تکرار می‌کند. `break` از حلقه بیرون می‌رود و `continue` به دور بعدی می‌رود.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. تابع‌ها و نوع‌ها

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

اگر برای پارامترها و نتیجه نوع بنویسید، هنگام اجرا بررسی می‌شوند. جاهایی که نوع ننوشته‌اید بررسی نمی‌شوند.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int یا nil
print(average([90, 85.5]), name, age)
```

بقیهٔ شکل‌های نوشتن نوع در [مرجع دستور زبان](grammar.md) فهرست شده‌اند.

## 9. پرسیدن از عامل

### اعلان

عامل‌هایی را که استفاده می‌کنید **در بالای فایل** اعلان کنید. اولین عاملی که اعلان می‌شود عامل پیش‌فرض است.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # هر برنامهٔ دیگر
```

### فراخوانی

فراخوانی به شکل `ask(name) -> type /* prompt */` است.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # به‌صورت رشته دریافت می‌شود
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # یک عدد واقعی است، پس می‌توانید بلافاصله با آن حساب کنید

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- آنچه درون `/* */` است توضیح نیست، بلکه متنی است که برای عامل فرستاده می‌شود. می‌تواند چند خط باشد.
- `${expr}` درون متن با مقدارش جایگزین می‌شود. لیست‌ها و نگاشت‌ها به‌صورت JSON وارد می‌شوند.

اگر فراخوانی را در یک تابع بپیچید، استفاده از آن راحت می‌شود.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### پرسیدن از چند عامل هم‌زمان

یک فراخوانی عامل ممکن است مدتی طول بکشد. اگر `async` را پیش از `ask` بنویسید، عامل شروع به کار می‌کند و اسکریپت شما بدون انتظار به خط بعد می‌رود. چند تا را شروع کنید، سپس با `await` منتظر همهٔ آن‌ها بمانید.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # هر دو عامل هم‌زمان کار می‌کنند؛ اینجا منتظر هر دو بمانید
print(len(pros), len(cons))      # از اینجا به بعد لیست‌های معمولی هستند
```

- آنچه `async ask` به شما می‌دهد مقداری است که هنوز نرسیده است. می‌توانید آن را در متغیر نگه دارید، در لیست بگذارید یا به تابع خودتان بدهید، و هیچ‌کدام از این‌ها منتظر نمی‌ماند.
- همان لحظه‌ای که واقعاً از آن استفاده می‌کنید (با آن محاسبه می‌کنید، چاپش می‌کنید، در یک `if` آن را می‌سنجید)، Mynah اول منتظر پاسخ می‌ماند. پس فراموش‌کردن `await` نتیجهٔ نادرست نمی‌دهد؛ `await` برای انتظار چند مقدار در یک جا است.
- `await` درون لیست‌ها و نگاشت‌ها را هم نگاه می‌کند. در حلقه، مقدارهای در انتظار را جمع کنید و منتظر لیست بمانید:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- عامل‌هایی که هم‌زمان فایل‌های یک پوشه را تغییر می‌دهند ممکن است کار یکدیگر را بازنویسی کنند. از `async` برای خواندن و فکرکردن استفاده کنید، یا با گزینهٔ `dir` به هر عامل پوشهٔ خودش را بدهید.

### امتحان‌کردن بدون نصب هیچ چیز

مخزن شامل عامل‌های ساختگی است. از آن‌ها استفاده کنید تا روند کار را بدون عامل واقعی امتحان کنید.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. ورودی، آرگومان‌ها و لاگ‌گیری

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # خواندن یک خط به‌صورت رشته
let age = int(input("Age: "))        # تبدیل برای استفاده به‌صورت عدد
log("received", name, age)           # نوشتن فقط در فایل لاگ، نه روی صفحه
sleep(0.5)                           # مکث به مدت 0.5 ثانیه
print(date())                        # "2026-12-21 14:05:09", تاریخ و ساعت محلی
print(date("%Y/%m/%d"))              # "2026/12/21" (قالب strftime)
let started = time()                 # ثانیه‌ها از 1970، همراه با کسر
print("took", time() - started, "s") # برخلاف clock()، زمان انتظار را هم می‌شمارد
let due = parse_date("2026-12-31")   # برحسب ثانیه، یا nil اگر تاریخ نباشد
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 دوشنبه ... 7 یکشنبه
let dice = rand(1, 6)                # عددی صحیح از 1 تا 6
let team = ["A", "B", "C"]
team.shuffle()                       # ترتیب تصادفی، درجا
print(team.pick())                   # یک عنصر تصادفی
```

وقتی ورودی تمام شود، `input()` مقدار `nil` را برمی‌گرداند. برای خواندن متنی که با لوله فرستاده شده (`cat notes.txt | ./mynah count.myn`)، تا آن لحظه بخوانید:

```mynah
let count = 0
let line = input()
while line != nil {                  # خط خالی "" است، پس حلقه را متوقف نمی‌کند
  count = count + 1
  line = input()
}
print("${count} lines")
```

هر چیزی که هنگام اجرا روی صفحه ظاهر می‌شود **به‌طور خودکار در فایل لاگ هم نوشته می‌شود.**
فایل لاگ کنار اسکریپت و با همان نام ساخته می‌شود (`a.myn` → `a.log`) و می‌توانید آن را با `--log` تغییر دهید.

## 11. آزادکردن متغیرها

وقتی کارتان با یک مقدار بزرگ تمام شد، می‌توانید متغیر را با `free` حذف کنید.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # از اینجا به بعد 'lines' دیگر متغیر نیست
gc()                     # وقتی می‌خواهید حافظه فوراً برگردد
print(count)
```

حتی بدون `free`، متغیرهایی که درون یک بلوک ساخته شده‌اند با پایان بلوک از بین می‌روند.

## 12. اجرای اسکریپت‌ها از Node.js یا Python

برای استفاده از یک اسکریپت Mynah در یک برنامه، مثلاً یک سرور وب، از بستهٔ Node.js در npm یا بستهٔ Python در PyPI استفاده کنید.
هر اسکریپت در فرایند `mynah` مخصوص خودش اجرا می‌شود. بسته ورودی را به آن می‌دهد، خروجی‌اش را جمع می‌کند، شکست‌ها را به خطا تبدیل می‌کند و اسکریپت را همراه با عامل‌هایی که راه انداخته متوقف می‌کند.

```sh
npm install mynah-node      # Node.js 18 یا جدیدتر
pip install mynah-python    # Python 3.8 یا جدیدتر
```

اسکریپت ورودی‌اش را با `from_json(input())` می‌خواند و نتیجه‌اش را در آخرین خط به صورت JSON چاپ می‌کند.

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

`stream` هر خط را به محض چاپ شدن تحویل می‌دهد، و `timeout` اسکریپتی را که بیش از حد طول بکشد متوقف می‌کند.
آنچه کاربران می‌فرستند را به عنوان ورودی بدهید، هرگز به عنوان کد. برای جزئیات، [بستهٔ Node.js](../node/README.md) و [بستهٔ Python](../python/README.md) را ببینید.

## 13. همچنین ببینید

- [`examples/sample.myn`](../examples/sample.myn) — نمونهٔ یک کارنامه که مطالب این راهنما را در یک برنامه گرد آورده است
- [`examples/features.myn`](../examples/features.myn) — نمونه‌های کوتاه برای هر قابلیت
- [مرجع دستور زبان](grammar.md) — همهٔ قاعده‌ها در قالب جدول
