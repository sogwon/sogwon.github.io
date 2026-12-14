# راهنمای Myna

این راهنما برای کسانی است که نخستین بار از Myna استفاده می‌کنند. از بالا و به ترتیب پیش بروید.
اگر فقط می‌خواهید قاعده‌ها را سریع پیدا کنید، [مرجع دستور زبان](grammar.md) را ببینید.

## 1. Myna چه جور زبانی است

Myna یک زبان اسکریپت‌نویسی کوچک است که در آن **پرسیدن از یک عامل هوش مصنوعی یک خط کد است**.
پاسخ عامل نه به‌صورت متن آزاد، بلکه به‌صورت یک مقدار مانند عدد، لیست یا نگاشت می‌رسد و آمادهٔ استفاده در محاسبه‌ها و شرط‌هاست.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

عامل‌ها با اجرای برنامه‌های خط فرمانی که روی رایانهٔ شما نصب‌اند فراخوانی می‌شوند (Claude Code، Codex CLI، Gemini CLI و مانند آن‌ها).
Myna با کلیدهای API کاری ندارد؛ هر برنامه خودش ورود به حساب را انجام می‌دهد.

## 2. نصب و نخستین اجرا

فقط به یک کامپایلر C نیاز دارید.

```sh
cc -O2 -o myna myna.c -lm
```

فایلی به نام `hello.myn` بسازید:

```myna
print("Hello, Myna!")
```

و آن را اجرا کنید.

```sh
./myna hello.myn
```

سه قاعدهٔ پایه وجود دارد.

- در هر خط یک دستور بنویسید. نقطه‌ویرگول وجود ندارد.
- از `#` تا پایان خط توضیح است.
- نام‌ها (متغیرها، تابع‌ها) را می‌توان به هر زبانی نوشت، نه فقط با حروف انگلیسی.

## 3. مقدارها و متغیرها

متغیرها با `let` ساخته می‌شوند.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

برای تغییر گونهٔ یک مقدار، نام نوع را مثل یک تابع فراخوانی کنید.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — اگر نتوان آن را به‌صورت عدد خواند، nil می‌شود
```

## 4. رشته‌ها

رشته‌ها درون گیومهٔ دوتایی نوشته می‌شوند. عبارتی که درون `${ }` باشد مقدارش را در همان‌جا قرار می‌دهد.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

این‌ها ابزارهای رشته‌ای هستند که بیشتر از همه به کارتان می‌آیند.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 یعنی اولین از آخر)
print(fruits[9])               # nil — جایی که وجود ندارد nil است
fruits[0] = "grape"            # تغییر مقدار یک جای موجود
print(len(fruits), "pear" in fruits)
```

برای تغییر یک لیست از متدهایی به شکل `list.name(...)` استفاده کنید.

```myna
let queue = [3, 1, 2]
queue.push(5)              # افزودن به انتها               [3, 1, 2, 5]
queue.push([7, 1])         # افزودن عنصرهای یک لیست        [3, 1, 2, 5, 7, 1]
print(queue.pop())         # برداشتن از انتها → 1
print(queue.shift())       # برداشتن از ابتدا → 3
queue.remove(5)            # حذف هر عنصری که مقدارش 5 است
queue.sort()               # مرتب‌سازی از کوچک‌ترین مقدار
print(queue)               # [1, 2, 7]
```

نکته‌هایی که باید بدانید:

- لیست‌ها را نمی‌توان با `+` به هم چسباند. از `push` استفاده کنید.
- وقتی به `push` یک لیست داده شود، عنصرهای درون آن یکی‌یکی افزوده می‌شوند. برای اینکه کل لیست به‌صورت یک عنصر افزوده شود، آن را یک بار دیگر در لیست بپیچید: `table.push([[1, 2]])`.
- `pop()` یا `shift()` روی لیست خالی `nil` می‌دهد.

## 6. نگاشت‌ها

نگاشت کلیدها را همراه با مقدارهایشان نگه می‌دارد. کلیدهایی که متن صریح هستند در گیومه نوشته می‌شوند.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — کلیدی که وجود ندارد nil است
person["city"] = "Seoul"       # گذاشتن یک مقدار (اگر کلید وجود داشته باشد، مقدارش عوض می‌شود)
person["age"] += 1
print("age" in person, len(person))
```

**نامِ بدون گیومه یک متغیر است.** می‌توانید کلید را در یک متغیر نگه دارید و از آن استفاده کنید.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # مقدار متغیر 'subject'، یعنی "math"، کلید است
print(grades[subject], grades["math"])     # 85 85
```

متدهای نگاشت همان نام‌های متدهای لیست را دارند.

```myna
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

متنی که با یک کلمهٔ رزروشده مانند `if`، `list` یا `string` یکی باشد نمی‌تواند کلید باشد.

## 7. شرط‌ها و حلقه‌ها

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

`for` روی یک بازه، لیست، نگاشت یا رشته پیمایش می‌کند.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # در نگاشت، پیمایش روی کلیدهاست
```

`while` تا وقتی شرط درست باشد تکرار می‌کند. `break` از حلقه بیرون می‌رود و `continue` به دور بعدی می‌رود.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. تابع‌ها و نوع‌ها

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

اگر برای پارامترها و نتیجه نوع بنویسید، هنگام اجرا بررسی می‌شوند. جاهایی که نوع ننوشته‌اید بررسی نمی‌شوند.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int یا nil
print(average([90, 85.5]), name, age)
```

| تعیین نوع | معنی |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | نوع‌های پایه |
| `[string]` | لیستی از رشته‌ها |
| `{name: string, age: int}` | نگاشتی که این کلیدها را دارد (در نوع، کلیدها گیومه نمی‌گیرند) |
| `["positive", "negative"]` | یکی از این رشته‌ها |
| `int?` | `int` یا `nil` |

اگر نوعی جور نباشد، اجرا متوقف می‌شود و می‌گوید چه چیزی اشتباه بوده است.

## 9. پرسیدن از عامل

### اعلان

عامل‌هایی را که استفاده می‌کنید **در بالای فایل** اعلان کنید. اولین عاملی که اعلان می‌شود عامل پیش‌فرض است.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # هر برنامهٔ دیگر
```

گزینه‌ها عبارت‌اند از `cmd` (فایل اجرایی)، `args`، `model`، `system` (پرامپت سیستم) و `dir` (پوشهٔ کاری)،
و `claude` علاوه بر این‌ها `tools`، `permission` و `bare` هم دارد.

### فراخوانی

فراخوانی به شکل `ask(name) -> type /* prompt */` است.

```myna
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

- اگر نام را خالی بگذارید، مثل `ask()`، از عامل پیش‌فرض پرسیده می‌شود.
- اگر `-> type` بنویسید، مقداری به همان شکل می‌گیرید؛ اگر ننویسید، یک رشته می‌گیرید.
- آنچه درون `/* */` است توضیح نیست، بلکه متنی است که برای عامل فرستاده می‌شود. می‌تواند چند خط باشد.
- `${expr}` درون متن با مقدارش جایگزین می‌شود. لیست‌ها و نگاشت‌ها به‌صورت JSON وارد می‌شوند.
- `ask` را می‌توان هر جا که به مقداری نیاز است به کار برد: `if ask() -> bool /* ... */ { ... }`.

اگر فراخوانی را در یک تابع بپیچید، استفاده از آن راحت می‌شود.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # هر دو عامل هم‌زمان کار می‌کنند؛ اینجا منتظر هر دو بمانید
print(len(pros), len(cons))      # از اینجا به بعد لیست‌های معمولی هستند
```

- آنچه `async ask` به شما می‌دهد مقداری است که هنوز نرسیده است. می‌توانید آن را در متغیر نگه دارید، در لیست بگذارید یا به تابع خودتان بدهید، و هیچ‌کدام از این‌ها منتظر نمی‌ماند.
- همان لحظه‌ای که واقعاً از آن استفاده می‌کنید (با آن محاسبه می‌کنید، چاپش می‌کنید، در یک `if` آن را می‌سنجید)، Myna اول منتظر پاسخ می‌ماند. پس فراموش‌کردن `await` نتیجهٔ نادرست نمی‌دهد؛ `await` برای انتظار چند مقدار در یک جا است.
- `await` درون لیست‌ها و نگاشت‌ها را هم نگاه می‌کند. در حلقه، مقدارهای در انتظار را جمع کنید و منتظر لیست بمانید:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- برای استفادهٔ دوباره از یک متغیر، کافی است بدون `let` دوباره مقدار بدهید: `pros = async ask() -> [string] /* ... */`.
- اگر عاملی شکست بخورد، خطا در خطی ظاهر می‌شود که در آن برای مقدارش انتظار کشیده می‌شود.
- حداکثر 8 عامل هم‌زمان اجرا می‌شوند؛ `async ask` بعدی منتظر جای خالی می‌ماند. عامل‌هایی که هنگام پایان اسکریپت هنوز در حال اجرا هستند متوقف می‌شوند.
- عامل‌هایی که هم‌زمان فایل‌های یک پوشه را تغییر می‌دهند ممکن است کار یکدیگر را بازنویسی کنند. از `async` برای خواندن و فکرکردن استفاده کنید، یا با گزینهٔ `dir` به هر عامل پوشهٔ خودش را بدهید.

### امتحان‌کردن بدون نصب هیچ چیز

مخزن شامل عامل‌های ساختگی است. از آن‌ها استفاده کنید تا روند کار را بدون عامل واقعی امتحان کنید.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. ورودی، آرگومان‌ها و لاگ‌گیری

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # خواندن یک خط. همیشه رشته است
let age = int(input("Age: "))        # تبدیل برای استفاده به‌صورت عدد
log("received", name, age)           # نوشتن فقط در فایل لاگ، نه روی صفحه
sleep(0.5)                           # مکث به مدت 0.5 ثانیه
```

هر چیزی که هنگام اجرا روی صفحه ظاهر می‌شود **به‌طور خودکار در فایل لاگ هم نوشته می‌شود.**
فایل لاگ کنار اسکریپت و با همان نام ساخته می‌شود (`a.myn` → `a.log`) و می‌توانید آن را با `--log` تغییر دهید.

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

- خروجی `print`، متن اعلان و ورودیِ `input` و پیام‌های خطا دقیقاً همان‌طور که روی صفحه ظاهر شده‌اند ثبت می‌شوند.
- پرامپتی که برای عامل فرستاده می‌شود با `[ask]` و حداکثر تا 100 نویسه ثبت می‌شود و نتیجهٔ برگشتی با `[answer]`.
- فایل در هر اجرا پاک نمی‌شود؛ خروجی تازه به انتهای آن افزوده می‌شود.

## 11. آزادکردن متغیرها

وقتی کارتان با یک مقدار بزرگ تمام شد، می‌توانید متغیر را با `free` حذف کنید.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # از اینجا به بعد 'lines' دیگر متغیر نیست
gc()                     # وقتی می‌خواهید حافظه فوراً برگردد
print(count)
```

حتی بدون `free`، متغیرهایی که درون یک بلوک ساخته شده‌اند با پایان بلوک از بین می‌روند.

## 12. همچنین ببینید

- [`examples/sample.myn`](../examples/sample.myn) — نمونهٔ یک کارنامه که مطالب این راهنما را در یک برنامه گرد آورده است
- [`examples/features.myn`](../examples/features.myn) — نمونه‌های کوتاه برای هر قابلیت
- [مرجع دستور زبان](grammar.md) — همهٔ قاعده‌ها در قالب جدول
