# המדריך ל-Myna

זהו מדריך למי שמשתמש ב-Myna בפעם הראשונה. עברו עליו לפי הסדר, מההתחלה.
כדי לחפש במהירות רק את הכללים, ראו את [רפרנס התחביר](grammar.md).

## 1. איזו מין שפה היא Myna

Myna היא שפת סקריפטים קטנה שבה **שאלה לסוכן AI היא שורת קוד אחת**.
התשובה של הסוכן מגיעה לא כטקסט חופשי אלא כערך, כמו מספר, רשימה או מפה, מוכן לשימוש בחישובים ובתנאים.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

הקריאה לסוכנים נעשית על ידי הרצת תוכניות שורת פקודה שמותקנות במחשב (Claude Code, Codex CLI, Gemini CLI וכדומה).
Myna לא מטפלת במפתחות API; כל תוכנית דואגת להתחברות של עצמה.

## 2. התקנה והרצה ראשונה

כל מה שצריך הוא מהדר C.

```sh
cc -O2 -o myna myna.c -lm
```

צרו קובץ בשם `hello.myn`:

```myna
print("Hello, Myna!")
```

והריצו אותו.

```sh
./myna hello.myn
```

יש שלושה כללי יסוד.

- כותבים הוראה אחת בכל שורה. אין נקודה-פסיק.
- מ-`#` ועד סוף השורה זו הערה.
- שמות (של משתנים ושל פונקציות) אפשר לכתוב בכל שפה, לא רק באותיות אנגליות.

## 3. ערכים ומשתנים

משתנים יוצרים עם `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # שינוי הערך
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

חשבון והשוואה נראים בדיוק כפי שמצפים.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

כדי לשנות את הסוג של ערך, קוראים לשם הטיפוס כמו לפונקציה.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — כשאי אפשר לקרוא את הערך כמספר מתקבל nil
```

## 4. מחרוזות

מחרוזות נכתבות במירכאות כפולות. ביטוי בתוך `${ }` משבץ את הערך שלו באותו מקום.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

אלה כלי המחרוזות שתשתמשו בהם הכי הרבה.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (מספר התווים)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. רשימות

רשימה מחזיקה ערכים לפי סדר. האינדקסים מתחילים מ-0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 הוא הראשון מהסוף)
print(fruits[9])               # nil — מקום שלא קיים הוא nil
fruits[0] = "grape"            # שינוי הערך של מקום קיים
print(len(fruits), "pear" in fruits)
```

כדי לשנות רשימה משתמשים במתודות בצורה `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # הוספה לסוף                  [3, 1, 2, 5]
queue.push([7, 1])         # הוספת האיברים של רשימה      [3, 1, 2, 5, 7, 1]
print(queue.pop())         # הסרה מהסוף → 1
print(queue.shift())       # הסרה מההתחלה → 3
queue.remove(5)            # הסרת כל איבר שערכו 5
queue.sort()               # מיון מהערך הקטן ביותר
print(queue)               # [1, 2, 7]
```

דברים שכדאי לדעת:

- אי אפשר לחבר רשימות עם `+`. משתמשים ב-`push`.
- כש-`push` מקבלת רשימה, האיברים שבתוכה נכנסים אחד אחד. כדי להכניס את הרשימה כולה כאיבר יחיד, עוטפים אותה פעם נוספת: `table.push([[1, 2]])`.
- `pop()` או `shift()` על רשימה ריקה מחזירות `nil`.

## 6. מפות

מפה מחזיקה מפתחות שמוצמדים לערכים. מפתחות שהם טקסט מילולי נכתבים במירכאות.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — מפתח חסר הוא nil
person["city"] = "Seoul"       # הכנסת ערך (אם המפתח קיים, הערך שלו משתנה)
person["age"] += 1
print("age" in person, len(person))
```

**שם בלי מירכאות הוא משתנה.** אפשר לשמור מפתח במשתנה ולהשתמש בו.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # הערך של המשתנה 'subject', כלומר "math", הוא המפתח
print(grades[subject], grades["math"])     # 85 85
```

למתודות של מפה יש אותם שמות כמו למתודות של רשימה.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # מיזוג מפות. במפתחות זהים, הערך המאוחר גובר
settings.remove("bold")                    # הסרה לפי מפתח
settings.remove(["missing_key", "color"])  # הסרת כמה מפתחות. מדלגים על מפתחות חסרים
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # מיון לפי מפתח
print(scores)
scores.sort_by_value()         # מיון לפי ערך
print(scores)
print(list(scores))            # רשימת המפתחות
```

טקסט שזהה למילה שמורה, כמו `if`, `list` או `string`, אינו יכול לשמש מפתח.

## 7. תנאים ולולאות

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

`for` עוברת על טווח, על רשימה, על מפה או על מחרוזת.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # במפה עוברים על המפתחות
```

`while` חוזרת כל עוד התנאי מתקיים. `break` יוצאת מהלולאה ו-`continue` עוברת לסיבוב הבא.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. פונקציות וטיפוסים

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

אם כותבים טיפוסים לפרמטרים ולתוצאה, הם נבדקים בזמן ריצה. מקומות שלא ציינתם בהם טיפוס אינם נבדקים.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int או nil
print(average([90, 85.5]), name, age)
```

| ציון טיפוס | משמעות |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | טיפוסי יסוד |
| `[string]` | רשימה של מחרוזות |
| `{name: string, age: int}` | מפה שיש בה המפתחות האלה (בטיפוס, מפתחות נכתבים בלי מירכאות) |
| `["positive", "negative"]` | אחת מהמחרוזות האלה |
| `int?` | `int` או `nil` |

אם טיפוס לא מתאים, הריצה נעצרת ומודיעה מה היה שגוי.

## 9. שאלה לסוכן

### הצהרה

מצהירים על הסוכנים שבשימוש **בראש הקובץ**. הראשון שהוצהר הוא סוכן ברירת המחדל.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # כל תוכנית אחרת
```

האפשרויות הן `cmd` (קובץ ההרצה), `args`, `model`, `system` (פרומפט מערכת) ו-`dir` (תיקיית העבודה),
ול-`claude` יש גם `tools`, `permission` ו-`bare`.

### קריאה

קוראים בצורה `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # מתקבל כמחרוזת
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # מספר אמיתי, כך שאפשר לחשב איתו מיד

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- אם משאירים את השם ריק, כמו ב-`ask()`, השאלה מופנית לסוכן ברירת המחדל.
- אם כותבים `-> type`, מקבלים ערך בצורה הזאת; אם משמיטים, מקבלים מחרוזת.
- מה שבתוך `/* */` אינו הערה אלא הטקסט שנשלח לסוכן. הוא יכול להתפרס על כמה שורות.
- `${expr}` בתוך הטקסט מוחלף בערך שלו. רשימות ומפות נכנסות כ-JSON.
- אפשר להשתמש ב-`ask` בכל מקום שנדרש בו ערך: `if ask() -> bool /* ... */ { ... }`.

נוח לעטוף קריאה בפונקציה.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### לשאול כמה סוכנים בבת אחת

קריאה אחת לסוכן יכולה לקחת זמן. אם כותבים `async` לפני `ask`, הסוכן מתחיל לעבוד והסקריפט ממשיך לשורה הבאה בלי לחכות. מפעילים כמה, ואז מחכים לכולם עם `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # שני הסוכנים עובדים בו-זמנית; כאן מחכים לשניהם
print(len(pros), len(cons))      # מכאן והלאה אלה רשימות רגילות
```

- מה ש-`async ask` נותנת הוא ערך שעדיין לא הגיע. אפשר לשמור אותו במשתנה, להכניס אותו לרשימה או להעביר אותו לפונקציה משלכם, ושום דבר מזה אינו מחכה.
- ברגע שמשתמשים בו בפועל (מחשבים איתו, מדפיסים אותו, בודקים אותו ב-`if`), Myna מחכה קודם לתשובה. לכן אם שוכחים את `await` לא מתקבלת תוצאה שגויה; `await` נועדה להמתנה לכמה ערכים במקום אחד.
- `await` מסתכלת גם בתוך רשימות ומפות. בלולאה, אוספים את הערכים הממתינים ומחכים לרשימה:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- כדי להשתמש שוב במשתנה, פשוט מציבים בו שוב בלי `let`: `pros = async ask() -> [string] /* ... */`.
- אם סוכן נכשל, השגיאה מופיעה בשורה שבה מחכים לערך שלו.
- לכל היותר 8 סוכנים רצים בו-זמנית; ה-`async ask` הבאה מחכה למקום פנוי. סוכנים שעדיין רצים כשהסקריפט מסתיים נעצרים.
- סוכנים שמשנים קבצים באותה תיקייה בו-זמנית עלולים לדרוס זה את עבודתו של זה. משתמשים ב-`async` לקריאה ולחשיבה, או נותנים לכל סוכן תיקייה משלו עם האפשרות `dir`.

### לנסות בלי להתקין שום דבר

המאגר כולל סוכנים מדומים. השתמשו בהם כדי לנסות את התהליך בלי סוכן אמיתי.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. קלט, ארגומנטים ורישום ללוג

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # קריאת שורה אחת. תמיד מחרוזת
let age = int(input("Age: "))        # המרה כדי להשתמש בו כמספר
log("received", name, age)           # כתיבה לקובץ הלוג בלבד, לא למסך
sleep(0.5)                           # השהיה של 0.5 שניות
```

כל מה שמופיע על המסך במהלך ריצה **נכתב אוטומטית גם לקובץ הלוג.**
קובץ הלוג נוצר לצד הסקריפט באותו שם (`a.myn` → `a.log`), ואפשר לשנות אותו עם `--log`.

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

- הפלט של `print`, טקסט ההנחיה והקלט של `input` והודעות השגיאה נרשמים בדיוק כפי שהופיעו על המסך.
- פרומפט שנשלח לסוכן נרשם כ-`[ask]`, עד 100 תווים, והתוצאה שחזרה נרשמת כ-`[answer]`.
- הקובץ אינו מתרוקן בכל ריצה; פלט חדש מתווסף לסופו.

## 11. שחרור משתנים

כשמסיימים לעבוד עם ערך גדול, אפשר להסיר את המשתנה עם `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # מכאן והלאה 'lines' כבר אינו משתנה
gc()                     # כשרוצים לקבל את הזיכרון בחזרה מיד
print(count)
```

גם בלי `free`, משתנים שנוצרו בתוך בלוק נעלמים כשהבלוק מסתיים.

## 12. ראו גם

- [`examples/sample.myn`](../examples/sample.myn) — דוגמה של גיליון ציונים שמרכזת בתוכנית אחת את מה שהמדריך מכסה
- [`examples/features.myn`](../examples/features.myn) — דוגמאות קצרות לכל תכונה
- [רפרנס התחביר](grammar.md) — כל הכללים מרוכזים בטבלאות
