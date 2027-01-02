# دليل Mynah

هذا دليل لمن يستخدم Mynah لأول مرة. اتبعه بالترتيب من أوله.
وللبحث السريع عن القواعد فقط، راجع [مرجع القواعد](grammar.md).

## 1. ما نوع لغة Mynah

Mynah لغة سكربتات صغيرة يكون فيها **سؤال وكيل ذكاء اصطناعي سطرًا واحدًا من الكود**.
لا يصل جواب الوكيل نصًّا حرًّا، بل قيمةً مثل رقم أو قائمة أو خريطة، جاهزة للاستخدام في الحسابات والشروط.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

تُستدعى الوكلاء بتشغيل برامج سطر الأوامر المثبتة على حاسوبك (Claude Code و Codex CLI و Gemini CLI و Antigravity CLI وغيرها).
لا تتعامل Mynah مع مفاتيح API؛ فكل برنامج يتولى تسجيل الدخول الخاص به.

## 2. التثبيت والتشغيل الأول

كل ما تحتاجه هو مصرّف C.

```sh
cc -O2 -o mynah mynah.c -lm
```

على Windows، ابنِ باستخدام GCC (MinGW) أو MSVC: `gcc -O2 -o mynah.exe mynah.c` أو `cl /O2 /std:c11 /utf-8 mynah.c`.

أو نزّل برنامجًا جاهزًا لـ Linux أو macOS أو Windows من [صفحة الإصدارات](https://github.com/sogwon/mynah/releases).

أنشئ ملفًا باسم `hello.myn`:

```mynah
print("Hello, Mynah!")
```

ثم شغّله.

```sh
./mynah hello.myn
```

هناك ثلاث قواعد أساسية.

- اكتب تعليمة واحدة في كل سطر. لا توجد فواصل منقوطة.
- ما يبدأ من `#` إلى نهاية السطر تعليق.
- يمكن كتابة الأسماء (المتغيرات والدوال) بأي لغة، لا بالحروف الإنجليزية فقط.

## 3. القيم والمتغيرات

تُنشأ المتغيرات باستخدام `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # تغيير القيمة
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

العمليات الحسابية والمقارنة تعمل كما تتوقع.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

لتغيير صنف القيمة، استدعِ اسم النوع كما تستدعي دالة.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — تكون النتيجة nil إذا تعذرت قراءتها رقمًا
```

## 4. السلاسل النصية

تُكتب السلاسل النصية بين علامتي اقتباس مزدوجتين. والتعبير داخل `${ }` يضع قيمته في ذلك الموضع.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

هذه أدوات السلاسل النصية التي ستستخدمها أكثر من غيرها.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (عدد المحارف)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. القوائم

القائمة تحفظ القيم بالترتيب. تبدأ الفهارس من 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 هو الأول من النهاية)
print(fruits[9])               # nil — الموضع غير الموجود قيمته nil
fruits[0] = "grape"            # تغيير قيمة موضع موجود
print(len(fruits), "pear" in fruits)
```

لتغيير قائمة، استخدم التوابع بالصيغة `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # إضافة إلى النهاية             [3, 1, 2, 5]
queue.push([7, 1])         # إضافة عناصر قائمة             [3, 1, 2, 5, 7, 1]
print(queue.pop())         # إزالة من النهاية → 1
print(queue.shift())       # إزالة من البداية → 3
queue.remove(5)            # إزالة كل عنصر قيمته 5
queue.sort()               # ترتيب من أصغر قيمة
print(queue)               # [1, 2, 7]
```

جميع التوابع، مع ما يعيده كل منها، مدرجة في [مرجع القواعد](grammar.md).

## 6. الخرائط

الخريطة تحفظ مفاتيح مقترنة بقيم. المفاتيح المكتوبة نصًّا حرفيًّا توضع بين علامتي اقتباس.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — المفتاح غير الموجود قيمته nil
person["city"] = "Seoul"       # وضع قيمة (إذا كان المفتاح موجودًا تتغير قيمته)
person["age"] += 1
print("age" in person, len(person))
```

**الاسم غير المحاط بعلامتي اقتباس متغير.** يمكنك حفظ مفتاح في متغير ثم استخدامه.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # قيمة المتغير 'subject'، وهي "math"، هي المفتاح
print(grades[subject], grades["math"])     # 85 85
```

توابع الخرائط لها الأسماء نفسها التي لتوابع القوائم.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # دمج الخرائط. عند تساوي المفاتيح تُعتمد القيمة الأحدث
settings.remove("bold")                    # إزالة بحسب المفتاح
settings.remove(["missing_key", "color"])  # إزالة عدة مفاتيح. المفاتيح غير الموجودة تُتجاوز
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # ترتيب بحسب المفتاح
print(scores)
scores.sort_by_value()         # ترتيب بحسب القيمة
print(scores)
print(list(scores))            # قائمة المفاتيح
```

## 7. الشروط والحلقات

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

`for` تمر على مجال أو قائمة أو خريطة أو سلسلة نصية.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # في الخريطة يكون المرور على المفاتيح
```

`while` تكرر ما دام الشرط صحيحًا. `break` تخرج من الحلقة و`continue` تنتقل إلى الدورة التالية.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. الدوال والأنواع

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

إذا كتبت أنواعًا للمعاملات وللنتيجة، فإنها تُفحص وقت التشغيل. والمواضع التي لا تحدد نوعها لا تُفحص.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int أو nil
print(average([90, 85.5]), name, age)
```

بقية صيغ كتابة الأنواع مدرجة في [مرجع القواعد](grammar.md).

## 9. سؤال وكيل

### التصريح

صرّح بالوكلاء الذين تستخدمهم **في أعلى الملف**. أول وكيل مصرَّح به هو الوكيل الافتراضي.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # أي برنامج آخر
```

### الاستدعاء

يكون الاستدعاء بالصيغة `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # يُستلم سلسلة نصية
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # رقم حقيقي، فيمكنك الحساب به مباشرة

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- ما بداخل `/* */` ليس تعليقًا، بل النص المرسل إلى الوكيل. ويمكن أن يمتد على عدة أسطر.
- `${expr}` داخل النص يُستبدل بقيمته. القوائم والخرائط تُدرج بصيغة JSON.

تغليف الاستدعاء في دالة يسهّل استخدامه.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### سؤال عدة وكلاء في وقت واحد

قد يستغرق استدعاء وكيل واحد بعض الوقت. إذا كتبت `async` قبل `ask`، يبدأ الوكيل عمله وينتقل السكربت إلى السطر التالي دون انتظار. شغّل عدة وكلاء، ثم انتظرهم جميعًا باستخدام `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # الوكيلان يعملان في الوقت نفسه؛ انتظرهما معًا هنا
print(len(pros), len(cons))      # من هنا فصاعدًا هما قائمتان عاديتان
```

- ما يعطيك إياه `async ask` قيمة لم تصل بعد. يمكنك حفظها في متغير، أو وضعها في قائمة، أو تمريرها إلى دالة كتبتها أنت، ولا شيء من ذلك ينتظر.
- في اللحظة التي تستخدمها فيها فعلًا (تحسب بها، أو تطبعها، أو تختبرها في `if`)، تنتظر Mynah الجواب أولًا. لذا فنسيان `await` لا يعطي نتيجة خاطئة؛ فالغرض من `await` هو انتظار عدة قيم في موضع واحد.
- `await` ينظر كذلك داخل القوائم والخرائط. في الحلقة، اجمع القيم المعلّقة ثم انتظر القائمة:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- الوكلاء الذين يغيّرون ملفات في المجلد نفسه في الوقت نفسه قد يكتب أحدهم فوق عمل الآخر. استخدم `async` للقراءة والتفكير، أو أعطِ كل وكيل مجلدًا خاصًا به بالخيار `dir`.

### التجربة دون تثبيت أي شيء

يتضمن المستودع وكلاء وهميين. استخدمهم لتجربة سير العمل دون وكيل حقيقي.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. الإدخال والوسائط والتسجيل

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # قراءة سطر واحد كسلسلة نصية
let age = int(input("Age: "))        # تحويله لاستخدامه رقمًا
log("received", name, age)           # الكتابة في ملف السجل فقط، لا على الشاشة
sleep(0.5)                           # توقف مؤقت مدة 0.5 ثانية
print(date())                        # "2026-12-21 14:05:09", التاريخ والوقت المحليان
print(date("%Y/%m/%d"))              # "2026/12/21" (صيغة strftime)
let started = time()                 # الثواني منذ 1970، مع الكسور
print("took", time() - started, "s") # بخلاف clock()، يحسب وقت الانتظار أيضًا
let due = parse_date("2026-12-31")   # بالثواني، أو nil إن لم يكن تاريخًا
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 الاثنين ... 7 الأحد
let dice = rand(1, 6)                # عدد صحيح من 1 إلى 6
let team = ["A", "B", "C"]
team.shuffle()                       # ترتيب عشوائي، في القائمة نفسها
print(team.pick())                   # عنصر واحد عشوائي
```

عندما ينتهي الإدخال، تعيد `input()` القيمة `nil`. لقراءة نص ممرَّر عبر أنبوب (`cat notes.txt | ./mynah count.myn`)، اقرأ حتى ذلك الحين:

```mynah
let count = 0
let line = input()
while line != nil {                  # السطر الفارغ هو ""، فلا يوقف الحلقة
  count = count + 1
  line = input()
}
print("${count} lines")
```

كل ما يظهر على الشاشة أثناء التشغيل **يُكتب تلقائيًّا في ملف السجل أيضًا.**
يُنشأ ملف السجل بجوار السكربت وبالاسم نفسه (`a.myn` → `a.log`)، ويمكنك تغييره باستخدام `--log`.

## 11. تحرير المتغيرات

عندما تنتهي من قيمة كبيرة، يمكنك إزالة المتغير باستخدام `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # من هنا فصاعدًا لم يعد 'lines' متغيرًا
gc()                     # عندما تريد استرجاع الذاكرة فورًا
print(count)
```

حتى دون `free`، تختفي المتغيرات المنشأة داخل كتلة عند انتهاء الكتلة.

## 12. تشغيل السكربتات من Node.js أو Python

لاستخدام سكربت Mynah من داخل برنامج، كخادم ويب مثلًا، استخدم حزمة Node.js من npm أو حزمة Python من PyPI.
يعمل كل سكربت في عملية `mynah` خاصة به. تمرّر الحزمة إليه الإدخال، وتجمع مخرجاته، وتحوّل الإخفاقات إلى أخطاء، وتوقف السكربت مع الوكلاء الذين شغّلهم.

```sh
npm install mynah-node      # Node.js 18 أو أحدث
pip install mynah-python    # Python 3.8 أو أحدث
```

يقرأ السكربت إدخاله بـ `from_json(input())` ويطبع نتيجته بصيغة JSON في السطر الأخير.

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

تسلّم `stream` كل سطر فور طباعته، ويوقف `timeout` السكربت الذي يطول تشغيله أكثر من اللازم.
مرّر ما يرسله المستخدمون كإدخال، لا كشيفرة أبدًا. للتفاصيل، انظر [حزمة Node.js](../node/README.md) و[حزمة Python](../python/README.md).

## 13. انظر أيضًا

- [`examples/sample.myn`](../examples/sample.myn) — مثال كشف درجات يجمع ما يتناوله هذا الدليل في برنامج واحد
- [`examples/features.myn`](../examples/features.myn) — أمثلة قصيرة لكل ميزة
- [مرجع القواعد](grammar.md) — كل القواعد مجموعة في جداول
