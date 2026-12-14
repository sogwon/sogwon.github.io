# คู่มือ Myna

นี่คือคู่มือสำหรับผู้ที่ใช้ Myna เป็นครั้งแรก ให้อ่านและทำตามไปทีละหัวข้อจากบนลงล่าง
หากต้องการค้นดูเฉพาะกฎอย่างรวดเร็ว ให้ดูที่[เอกสารอ้างอิงไวยากรณ์](grammar.md)

## 1. Myna เป็นภาษาแบบไหน

Myna เป็นภาษาสคริปต์ขนาดเล็กที่**ถามเอเจนต์ AI ได้ด้วยโค้ดบรรทัดเดียว**
คำตอบของเอเจนต์ไม่ได้กลับมาเป็นข้อความบรรยาย แต่เป็นค่า เช่น ตัวเลข ลิสต์ หรือแมป ซึ่งนำไปใช้ในการคำนวณและเงื่อนไขได้ทันที

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

การเรียกเอเจนต์ทำโดยรันโปรแกรมบรรทัดคำสั่งที่ติดตั้งอยู่ในคอมพิวเตอร์ของคุณ (Claude Code, Codex CLI, Gemini CLI และอื่น ๆ)
Myna ไม่ได้จัดการคีย์ API แต่ละโปรแกรมจะดูแลการเข้าสู่ระบบของตัวเอง

## 2. การติดตั้งและการรันครั้งแรก

สิ่งที่ต้องมีคือคอมไพเลอร์ C เท่านั้น

```sh
cc -O2 -o myna myna.c -lm
```

สร้างไฟล์ชื่อ `hello.myn`:

```myna
print("Hello, Myna!")
```

แล้วรันไฟล์นั้น

```sh
./myna hello.myn
```

มีกฎพื้นฐานสามข้อ

- เขียนหนึ่งคำสั่งต่อหนึ่งบรรทัด ไม่มีเซมิโคลอน
- ตั้งแต่ `#` จนถึงท้ายบรรทัดคือคอมเมนต์
- ชื่อ (ตัวแปร ฟังก์ชัน) เขียนเป็นภาษาใดก็ได้ ไม่จำกัดเฉพาะตัวอักษรภาษาอังกฤษ

## 3. ค่าและตัวแปร

สร้างตัวแปรด้วย `let`

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # เปลี่ยนค่า
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

การคำนวณและการเปรียบเทียบเขียนได้ตามที่คุณคาดไว้

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

หากต้องการเปลี่ยนประเภทของค่า ให้เรียกชื่อชนิดเหมือนเรียกฟังก์ชัน

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — เป็น nil เมื่ออ่านเป็นตัวเลขไม่ได้
```

## 4. สตริง

สตริงเขียนอยู่ในเครื่องหมายอัญประกาศคู่ นิพจน์ที่อยู่ใน `${ }` จะใส่ค่าของมันลงตรงตำแหน่งนั้น

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

ต่อไปนี้คือเครื่องมือสำหรับสตริงที่คุณจะใช้บ่อยที่สุด

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (จำนวนอักขระ)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. ลิสต์

ลิสต์เก็บค่าไว้ตามลำดับ ดัชนีเริ่มนับจาก 0

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 คือตัวแรกนับจากท้าย)
print(fruits[9])               # nil — ตำแหน่งที่ไม่มีอยู่จะเป็น nil
fruits[0] = "grape"            # เปลี่ยนค่าของตำแหน่งที่มีอยู่
print(len(fruits), "pear" in fruits)
```

หากต้องการเปลี่ยนแปลงลิสต์ ให้ใช้เมธอดในรูปแบบ `list.name(...)`

```myna
let queue = [3, 1, 2]
queue.push(5)              # เพิ่มต่อท้าย               [3, 1, 2, 5]
queue.push([7, 1])         # เพิ่มสมาชิกของลิสต์ต่อท้าย    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # นำออกจากท้าย → 1
print(queue.shift())       # นำออกจากหน้า → 3
queue.remove(5)            # ลบสมาชิกทุกตัวที่มีค่าเป็น 5
queue.sort()               # เรียงจากค่าน้อยที่สุด
print(queue)               # [1, 2, 7]
```

สิ่งที่ควรรู้:

- ไม่สามารถต่อลิสต์ด้วย `+` ได้ ให้ใช้ `push`
- เมื่อส่งลิสต์ให้ `push` สมาชิกข้างในจะถูกใส่เข้าไปทีละตัว หากต้องการใส่ทั้งลิสต์เป็นสมาชิกตัวเดียว ให้ครอบอีกชั้นหนึ่ง: `table.push([[1, 2]])`
- `pop()` หรือ `shift()` กับลิสต์ว่างจะได้ `nil`

## 6. แมป

แมปเก็บคีย์ที่จับคู่กับค่า คีย์ที่เป็นข้อความตามตัวอักษรต้องใส่เครื่องหมายอัญประกาศ

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — คีย์ที่ไม่มีจะเป็น nil
person["city"] = "Seoul"       # ใส่ค่าลงไป (ถ้ามีคีย์อยู่แล้ว ค่าของคีย์นั้นจะเปลี่ยน)
person["age"] += 1
print("age" in person, len(person))
```

**ชื่อที่ไม่มีเครื่องหมายอัญประกาศคือตัวแปร** คุณสามารถเก็บคีย์ไว้ในตัวแปรแล้วนำมาใช้ได้

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ค่าของตัวแปร 'subject' คือ "math" ซึ่งกลายเป็นคีย์
print(grades[subject], grades["math"])     # 85 85
```

เมธอดของแมปมีชื่อเดียวกับเมธอดของลิสต์

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # รวมแมป ถ้าคีย์ซ้ำกัน ค่าที่มาทีหลังจะถูกใช้
settings.remove("bold")                    # ลบด้วยคีย์
settings.remove(["missing_key", "color"])  # ลบหลายคีย์ คีย์ที่ไม่มีจะถูกข้ามไป
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # เรียงตามคีย์
print(scores)
scores.sort_by_value()         # เรียงตามค่า
print(scores)
print(list(scores))            # ลิสต์ของคีย์
```

ข้อความที่ตรงกับคำสงวน เช่น `if`, `list` หรือ `string` ไม่สามารถใช้เป็นคีย์ได้

## 7. เงื่อนไขและลูป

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

`for` วนไปตามช่วง ลิสต์ แมป หรือสตริง

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # แมปจะวนไปตามคีย์
```

`while` ทำซ้ำตราบเท่าที่เงื่อนไขเป็นจริง `break` ออกจากลูป และ `continue` ข้ามไปยังรอบถัดไป

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. ฟังก์ชันและชนิด

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

หากเขียนชนิดกำกับไว้ที่พารามิเตอร์และผลลัพธ์ ชนิดจะถูกตรวจขณะรัน ส่วนที่ไม่ได้กำกับไว้จะไม่ถูกตรวจ

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int หรือ nil
print(average([90, 85.5]), name, age)
```

| การกำกับชนิด | ความหมาย |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | ชนิดพื้นฐาน |
| `[string]` | ลิสต์ของสตริง |
| `{name: string, age: int}` | แมปที่มีคีย์เหล่านั้น (ในชนิด คีย์ไม่ต้องใส่เครื่องหมายอัญประกาศ) |
| `["positive", "negative"]` | หนึ่งในสตริงเหล่านี้ |
| `int?` | `int` หรือ `nil` |

หากชนิดไม่ตรงกัน การรันจะหยุดและแจ้งว่าผิดที่ใด

## 9. การถามเอเจนต์

### การประกาศ

ประกาศเอเจนต์ที่จะใช้ไว้**ที่ต้นไฟล์** เอเจนต์ตัวแรกที่ประกาศจะเป็นเอเจนต์เริ่มต้น

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # โปรแกรมอื่นใดก็ได้
```

ตัวเลือกมี `cmd` (ไฟล์ที่ใช้รัน), `args`, `model`, `system` (พรอมต์ระบบ) และ `dir` (โฟลเดอร์ทำงาน)
และ `claude` ยังมี `tools`, `permission` และ `bare` อีกด้วย

### การเรียก

เรียกในรูปแบบ `ask(name) -> type /* prompt */`

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # ได้รับเป็นสตริง
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # เป็นตัวเลขจริง จึงคำนวณได้ทันที

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- หากเว้นชื่อว่างไว้ เช่น `ask()` จะเป็นการถามเอเจนต์เริ่มต้น
- หากเขียน `-> type` คุณจะได้รับค่าที่มีรูปร่างตามนั้น หากละไว้จะได้รับเป็นสตริง
- สิ่งที่อยู่ใน `/* */` ไม่ใช่คอมเมนต์ แต่เป็นข้อความที่ส่งให้เอเจนต์ และเขียนได้หลายบรรทัด
- `${expr}` ในข้อความจะถูกแทนที่ด้วยค่าของมัน ลิสต์และแมปจะถูกใส่เป็น JSON
- `ask` ใช้ได้ทุกที่ที่ต้องการค่า: `if ask() -> bool /* ... */ { ... }`

การครอบการเรียกไว้ในฟังก์ชันช่วยให้ใช้งานสะดวกขึ้น

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### การถามเอเจนต์หลายตัวพร้อมกัน

การเรียกเอเจนต์หนึ่งครั้งอาจใช้เวลาพอสมควร หากเขียน `async` ไว้หน้า `ask` เอเจนต์จะเริ่มทำงาน และสคริปต์จะไปยังบรรทัดถัดไปโดยไม่รอ ให้เริ่มหลายตัวก่อน แล้วรอทั้งหมดด้วย `await`

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # เอเจนต์ทั้งสองทำงานพร้อมกัน รอทั้งคู่ตรงนี้
print(len(pros), len(cons))      # จากตรงนี้ไปเป็นลิสต์ธรรมดา
```

- สิ่งที่ `async ask` ให้มาคือค่าที่ยังมาไม่ถึง คุณเก็บไว้ในตัวแปร ใส่ในลิสต์ หรือส่งให้ฟังก์ชันของคุณเองได้ โดยทั้งหมดนี้ไม่มีการรอ
- ทันทีที่คุณใช้ค่านั้นจริง ๆ (นำไปคำนวณ พิมพ์ หรือทดสอบใน `if`) Myna จะรอคำตอบก่อน ดังนั้นการลืม `await` จึงไม่ทำให้ได้ผลลัพธ์ที่ผิด `await` มีไว้สำหรับรอหลายค่าในที่เดียว
- `await` ยังมองเข้าไปในลิสต์และแมปด้วย สำหรับลูป ให้รวบรวมค่าที่ยังรออยู่ไว้ แล้วรอทั้งลิสต์:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- หากต้องการใช้ตัวแปรซ้ำ เพียงกำหนดค่าใหม่โดยไม่ต้องมี `let`: `pros = async ask() -> [string] /* ... */`
- หากเอเจนต์ล้มเหลว ข้อผิดพลาดจะปรากฏที่บรรทัดที่รอค่าของเอเจนต์นั้น
- เอเจนต์ทำงานพร้อมกันได้สูงสุด 8 ตัว `async ask` ตัวถัดไปจะรอจนกว่าจะมีที่ว่าง เอเจนต์ที่ยังทำงานอยู่เมื่อสคริปต์จบจะถูกหยุด
- เอเจนต์ที่แก้ไขไฟล์ในโฟลเดอร์เดียวกันพร้อมกันอาจเขียนทับงานของกันและกัน ให้ใช้ `async` กับงานอ่านและงานคิด หรือกำหนดโฟลเดอร์ของตัวเองให้เอเจนต์แต่ละตัวด้วยตัวเลือก `dir`

### ลองใช้โดยไม่ต้องติดตั้งอะไร

ในรีโพซิทอรีมีเอเจนต์จำลองมาให้ ใช้เอเจนต์เหล่านี้เพื่อลองดูขั้นตอนการทำงานได้โดยไม่ต้องมีเอเจนต์จริง

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. อินพุต อาร์กิวเมนต์ และการบันทึกล็อก

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # อ่านหนึ่งบรรทัด เป็นสตริงเสมอ
let age = int(input("Age: "))        # แปลงเพื่อใช้เป็นตัวเลข
log("received", name, age)           # เขียนลงไฟล์ล็อกเท่านั้น ไม่แสดงบนหน้าจอ
sleep(0.5)                           # หยุดพัก 0.5 วินาที
```

ทุกอย่างที่ปรากฏบนหน้าจอระหว่างการรันจะ**ถูกเขียนลงไฟล์ล็อกโดยอัตโนมัติด้วย**
ไฟล์ล็อกจะถูกสร้างไว้ข้างสคริปต์โดยใช้ชื่อเดียวกัน (`a.myn` → `a.log`) และเปลี่ยนได้ด้วย `--log`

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

- เอาต์พุตของ `print` ข้อความพรอมต์และข้อมูลที่ป้อนของ `input` รวมถึงข้อความแสดงข้อผิดพลาด จะถูกบันทึกตรงตามที่ปรากฏบนหน้าจอ
- พรอมต์ที่ส่งให้เอเจนต์จะถูกบันทึกเป็น `[ask]` ไม่เกิน 100 อักขระ และผลลัพธ์ที่ส่งกลับมาจะถูกบันทึกเป็น `[answer]`
- ไฟล์จะไม่ถูกล้างทุกครั้งที่รัน เอาต์พุตใหม่จะถูกเขียนต่อท้าย

## 11. การปล่อยตัวแปร

เมื่อใช้ค่าขนาดใหญ่เสร็จแล้ว คุณสามารถลบตัวแปรออกได้ด้วย `free`

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # จากจุดนี้ไป 'lines' ไม่ใช่ตัวแปรอีกต่อไป
gc()                     # เมื่อต้องการคืนหน่วยความจำทันที
print(count)
```

แม้ไม่ใช้ `free` ตัวแปรที่สร้างภายในบล็อกก็จะหายไปเมื่อบล็อกจบลง

## 12. ดูเพิ่มเติม

- [`examples/sample.myn`](../examples/sample.myn) — ตัวอย่างสมุดรายงานผลการเรียนที่รวมสิ่งที่คู่มือนี้อธิบายไว้ในโปรแกรมเดียว
- [`examples/features.myn`](../examples/features.myn) — ตัวอย่างสั้น ๆ ของแต่ละฟีเจอร์
- [เอกสารอ้างอิงไวยากรณ์](grammar.md) — กฎทุกข้อที่รวบรวมไว้ในตาราง
