# دليل Myna

هذا دليل لمن يستخدم Myna لأول مرة. اتبعه بالترتيب من أوله.
وللبحث السريع عن القواعد فقط، راجع [مرجع القواعد](grammar.md).

## 1. ما نوع لغة Myna

Myna لغة سكربتات صغيرة يكون فيها **سؤال وكيل ذكاء اصطناعي سطرًا واحدًا من الكود**.
لا يصل جواب الوكيل نصًّا حرًّا، بل قيمةً مثل رقم أو قائمة أو خريطة، جاهزة للاستخدام في الحسابات والشروط.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

تُستدعى الوكلاء بتشغيل برامج سطر الأوامر المثبتة على حاسوبك (Claude Code و Codex CLI و Gemini CLI وغيرها).
لا تتعامل Myna مع مفاتيح API؛ فكل برنامج يتولى تسجيل الدخول الخاص به.

## 2. التثبيت والتشغيل الأول

كل ما تحتاجه هو مصرّف C.

```sh
cc -O2 -o myna myna.c -lm
```

أنشئ ملفًا باسم `hello.myn`:

```myna
print("Hello, Myna!")
```

ثم شغّله.

```sh
./myna hello.myn
```

هناك ثلاث قواعد أساسية.

- اكتب تعليمة واحدة في كل سطر. لا توجد فواصل منقوطة.
- ما يبدأ من `#` إلى نهاية السطر تعليق.
- يمكن كتابة الأسماء (المتغيرات والدوال) بأي لغة، لا بالحروف الإنجليزية فقط.

## 3. القيم والمتغيرات

تُنشأ المتغيرات باستخدام `let`.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

لتغيير صنف القيمة، استدعِ اسم النوع كما تستدعي دالة.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — تكون النتيجة nil إذا تعذرت قراءتها رقمًا
```

## 4. السلاسل النصية

تُكتب السلاسل النصية بين علامتي اقتباس مزدوجتين. والتعبير داخل `${ }` يضع قيمته في ذلك الموضع.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

هذه أدوات السلاسل النصية التي ستستخدمها أكثر من غيرها.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 هو الأول من النهاية)
print(fruits[9])               # nil — الموضع غير الموجود قيمته nil
fruits[0] = "grape"            # تغيير قيمة موضع موجود
print(len(fruits), "pear" in fruits)
```

لتغيير قائمة، استخدم التوابع بالصيغة `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # إضافة إلى النهاية             [3, 1, 2, 5]
queue.push([7, 1])         # إضافة عناصر قائمة             [3, 1, 2, 5, 7, 1]
print(queue.pop())         # إزالة من النهاية → 1
print(queue.shift())       # إزالة من البداية → 3
queue.remove(5)            # إزالة كل عنصر قيمته 5
queue.sort()               # ترتيب من أصغر قيمة
print(queue)               # [1, 2, 7]
```

أمور ينبغي معرفتها:

- لا يمكن ضم القوائم باستخدام `+`. استخدم `push`.
- عندما يُعطى `push` قائمة، تدخل العناصر التي فيها واحدًا واحدًا. ولإدخال القائمة كلها عنصرًا واحدًا، غلّفها مرة أخرى: `table.push([[1, 2]])`.
- استدعاء `pop()` أو `shift()` على قائمة فارغة يعطي `nil`.

## 6. الخرائط

الخريطة تحفظ مفاتيح مقترنة بقيم. المفاتيح المكتوبة نصًّا حرفيًّا توضع بين علامتي اقتباس.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — المفتاح غير الموجود قيمته nil
person["city"] = "Seoul"       # وضع قيمة (إذا كان المفتاح موجودًا تتغير قيمته)
person["age"] += 1
print("age" in person, len(person))
```

**الاسم غير المحاط بعلامتي اقتباس متغير.** يمكنك حفظ مفتاح في متغير ثم استخدامه.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # قيمة المتغير 'subject'، وهي "math"، هي المفتاح
print(grades[subject], grades["math"])     # 85 85
```

توابع الخرائط لها الأسماء نفسها التي لتوابع القوائم.

```myna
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

النص المطابق لكلمة محجوزة، مثل `if` أو `list` أو `string`، لا يمكن استخدامه مفتاحًا.

## 7. الشروط والحلقات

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

`for` تمر على مجال أو قائمة أو خريطة أو سلسلة نصية.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # في الخريطة يكون المرور على المفاتيح
```

`while` تكرر ما دام الشرط صحيحًا. `break` تخرج من الحلقة و`continue` تنتقل إلى الدورة التالية.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. الدوال والأنواع

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

إذا كتبت أنواعًا للمعاملات وللنتيجة، فإنها تُفحص وقت التشغيل. والمواضع التي لا تحدد نوعها لا تُفحص.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int أو nil
print(average([90, 85.5]), name, age)
```

| تحديد النوع | المعنى |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | الأنواع الأساسية |
| `[string]` | قائمة من السلاسل النصية |
| `{name: string, age: int}` | خريطة فيها هذه المفاتيح (في النوع لا تأخذ المفاتيح علامات اقتباس) |
| `["positive", "negative"]` | إحدى هذه السلاسل النصية |
| `int?` | `int` أو `nil` |

إذا لم يتطابق النوع، يتوقف التشغيل ويخبرك بموضع الخطأ.

## 9. سؤال وكيل

### التصريح

صرّح بالوكلاء الذين تستخدمهم **في أعلى الملف**. أول وكيل مصرَّح به هو الوكيل الافتراضي.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # أي برنامج آخر
```

الخيارات هي `cmd` (الملف التنفيذي) و`args` و`model` و`system` (مطالبة النظام) و`dir` (مجلد العمل)،
ولدى `claude` كذلك `tools` و`permission` و`bare`.

### الاستدعاء

يكون الاستدعاء بالصيغة `ask(name) -> type /* prompt */`.

```myna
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

- إذا تركت الاسم فارغًا، كما في `ask()`، يُسأل الوكيل الافتراضي.
- إذا كتبت `-> type` تستلم قيمة بذلك الشكل؛ وإذا حذفته تستلم سلسلة نصية.
- ما بداخل `/* */` ليس تعليقًا، بل النص المرسل إلى الوكيل. ويمكن أن يمتد على عدة أسطر.
- `${expr}` داخل النص يُستبدل بقيمته. القوائم والخرائط تُدرج بصيغة JSON.
- يمكن استخدام `ask` في أي موضع يحتاج إلى قيمة: `if ask() -> bool /* ... */ { ... }`.

تغليف الاستدعاء في دالة يسهّل استخدامه.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # الوكيلان يعملان في الوقت نفسه؛ انتظرهما معًا هنا
print(len(pros), len(cons))      # من هنا فصاعدًا هما قائمتان عاديتان
```

- ما يعطيك إياه `async ask` قيمة لم تصل بعد. يمكنك حفظها في متغير، أو وضعها في قائمة، أو تمريرها إلى دالة كتبتها أنت، ولا شيء من ذلك ينتظر.
- في اللحظة التي تستخدمها فيها فعلًا (تحسب بها، أو تطبعها، أو تختبرها في `if`)، تنتظر Myna الجواب أولًا. لذا فنسيان `await` لا يعطي نتيجة خاطئة؛ فالغرض من `await` هو انتظار عدة قيم في موضع واحد.
- `await` ينظر كذلك داخل القوائم والخرائط. في الحلقة، اجمع القيم المعلّقة ثم انتظر القائمة:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- لإعادة استخدام متغير، أسند إليه من جديد دون `let`: `pros = async ask() -> [string] /* ... */`.
- إذا فشل وكيل، يظهر الخطأ عند السطر الذي تُنتظر فيه قيمته.
- يعمل 8 وكلاء على الأكثر في الوقت نفسه؛ و`async ask` التالي ينتظر حتى يشغر مكان. الوكلاء الذين ما زالوا يعملون عند انتهاء السكربت يُوقَفون.
- الوكلاء الذين يغيّرون ملفات في المجلد نفسه في الوقت نفسه قد يكتب أحدهم فوق عمل الآخر. استخدم `async` للقراءة والتفكير، أو أعطِ كل وكيل مجلدًا خاصًا به بالخيار `dir`.

### التجربة دون تثبيت أي شيء

يتضمن المستودع وكلاء وهميين. استخدمهم لتجربة سير العمل دون وكيل حقيقي.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. الإدخال والوسائط والتسجيل

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # قراءة سطر واحد. دائمًا سلسلة نصية
let age = int(input("Age: "))        # تحويله لاستخدامه رقمًا
log("received", name, age)           # الكتابة في ملف السجل فقط، لا على الشاشة
sleep(0.5)                           # توقف مؤقت مدة 0.5 ثانية
```

كل ما يظهر على الشاشة أثناء التشغيل **يُكتب تلقائيًّا في ملف السجل أيضًا.**
يُنشأ ملف السجل بجوار السكربت وبالاسم نفسه (`a.myn` → `a.log`)، ويمكنك تغييره باستخدام `--log`.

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

- مخرجات `print`، ونص الطلب والمدخلات في `input`، ورسائل الأخطاء تُسجَّل تمامًا كما ظهرت على الشاشة.
- المطالبة المرسلة إلى وكيل تُسجَّل باسم `[ask]`، بحد أقصى 100 محرف، والنتيجة العائدة باسم `[answer]`.
- لا يُمسح الملف عند كل تشغيل؛ بل تُضاف المخرجات الجديدة إلى نهايته.

## 11. تحرير المتغيرات

عندما تنتهي من قيمة كبيرة، يمكنك إزالة المتغير باستخدام `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # من هنا فصاعدًا لم يعد 'lines' متغيرًا
gc()                     # عندما تريد استرجاع الذاكرة فورًا
print(count)
```

حتى دون `free`، تختفي المتغيرات المنشأة داخل كتلة عند انتهاء الكتلة.

## 12. انظر أيضًا

- [`examples/sample.myn`](../examples/sample.myn) — مثال كشف درجات يجمع ما يتناوله هذا الدليل في برنامج واحد
- [`examples/features.myn`](../examples/features.myn) — أمثلة قصيرة لكل ميزة
- [مرجع القواعد](grammar.md) — كل القواعد مجموعة في جداول
