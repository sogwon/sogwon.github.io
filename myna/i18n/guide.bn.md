# Myna গাইড

যাঁরা প্রথমবার Myna ব্যবহার করছেন, এই গাইড তাঁদের জন্য। ওপর থেকে ক্রমানুসারে পড়ে যান।
শুধু নিয়মগুলো চটজলদি দেখতে চাইলে [গ্রামার রেফারেন্স](grammar.md) দেখুন।

## 1. Myna কেমন ল্যাঙ্গুয়েজ

Myna একটি ছোট স্ক্রিপ্টিং ল্যাঙ্গুয়েজ, যেখানে **AI এজেন্টকে প্রশ্ন করতে লাগে মাত্র এক লাইন কোড**।
এজেন্টের উত্তর গদ্য হিসেবে নয়, আসে নাম্বার, লিস্ট বা ম্যাপের মতো ভ্যালু হিসেবে, যা সরাসরি হিসাব আর কন্ডিশনে ব্যবহার করা যায়।

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

এজেন্ট কল করা হয় আপনার কম্পিউটারে ইনস্টল থাকা কমান্ড-লাইন প্রোগ্রাম (Claude Code, Codex CLI, Gemini CLI ইত্যাদি) চালিয়ে।
Myna কোনো API কি নিয়ে কাজ করে না; লগইনের ব্যাপারটা প্রতিটি প্রোগ্রাম নিজেই সামলায়।

## 2. ইনস্টল ও প্রথমবার চালানো

শুধু একটি C কম্পাইলার থাকলেই চলবে।

```sh
cc -O2 -o myna myna.c -lm
```

`hello.myn` নামে একটি ফাইল তৈরি করুন:

```myna
print("Hello, Myna!")
```

তারপর এটি চালান।

```sh
./myna hello.myn
```

মৌলিক নিয়ম তিনটি।

- প্রতি লাইনে একটি স্টেটমেন্ট লিখুন। সেমিকোলন নেই।
- `#` থেকে লাইনের শেষ পর্যন্ত কমেন্ট।
- নাম (ভেরিয়েবল, ফাংশন) যেকোনো ভাষায় লেখা যায়, শুধু ইংরেজি অক্ষরে নয়।

## 3. ভ্যালু ও ভেরিয়েবল

ভেরিয়েবল তৈরি হয় `let` দিয়ে।

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # ভ্যালু বদলানো
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

গাণিতিক হিসাব আর তুলনা যেমনটা আশা করেন তেমনই কাজ করে।

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

কোনো ভ্যালুর ধরন বদলাতে টাইপের নামটিকে ফাংশনের মতো কল করুন।

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — নাম্বার হিসেবে পড়া না গেলে nil
```

## 4. স্ট্রিং

স্ট্রিং লেখা হয় ডাবল কোটের মধ্যে। `${ }`-এর ভেতরের এক্সপ্রেশন তার ভ্যালু ওই জায়গায় বসিয়ে দেয়।

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

যে স্ট্রিং টুলগুলো সবচেয়ে বেশি কাজে লাগবে, সেগুলো এই।

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (ক্যারেক্টারের সংখ্যা)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. লিস্ট

লিস্ট ভ্যালুগুলোকে ক্রমানুসারে রাখে। ইনডেক্স গোনা শুরু হয় 0 থেকে।

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 মানে শেষ থেকে প্রথমটি)
print(fruits[9])               # nil — যে স্লট নেই সেটি nil
fruits[0] = "grape"            # আগে থেকে থাকা স্লটের ভ্যালু বদলানো
print(len(fruits), "pear" in fruits)
```

লিস্ট বদলাতে `list.name(...)` আকারের মেথড ব্যবহার করুন।

```myna
let queue = [3, 1, 2]
queue.push(5)              # শেষে যোগ করা                      [3, 1, 2, 5]
queue.push([7, 1])         # লিস্টের এলিমেন্টগুলো শেষে যোগ করা    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # শেষ থেকে সরানো → 1
print(queue.shift())       # শুরু থেকে সরানো → 3
queue.remove(5)            # যেসব এলিমেন্টের ভ্যালু 5, সব সরানো
queue.sort()               # সবচেয়ে ছোট ভ্যালু থেকে সর্ট করা
print(queue)               # [1, 2, 7]
```

যা জেনে রাখা দরকার:

- `+` দিয়ে লিস্ট জোড়া লাগানো যায় না। `push` ব্যবহার করুন।
- `push`-কে লিস্ট দিলে ভেতরের এলিমেন্টগুলো একটি একটি করে যোগ হয়। পুরো লিস্টকে একটিমাত্র এলিমেন্ট হিসেবে ঢোকাতে চাইলে আরেকবার মুড়ে দিন: `table.push([[1, 2]])`।
- খালি লিস্টে `pop()` বা `shift()` করলে `nil` পাওয়া যায়।

## 6. ম্যাপ

ম্যাপে থাকে কি-ভ্যালু জোড়া। লিটারেল টেক্সটের কি কোটের মধ্যে লিখতে হয়।

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — যে কি নেই সেটি nil
person["city"] = "Seoul"       # ভ্যালু বসানো (কি আগে থেকে থাকলে তার ভ্যালু বদলে যায়)
person["age"] += 1
print("age" in person, len(person))
```

**কোট ছাড়া নাম মানেই ভেরিয়েবল।** কোনো কি ভেরিয়েবলে রেখে সেটি ব্যবহার করতে পারেন।

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ভেরিয়েবল 'subject'-এর ভ্যালু "math"-ই হলো কি
print(grades[subject], grades["math"])     # 85 85
```

ম্যাপের মেথডের নাম লিস্টের মেথডের মতোই।

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # ম্যাপ মার্জ করা। একই কি থাকলে পরের ভ্যালুটি থাকে
settings.remove("bold")                    # কি দিয়ে সরানো
settings.remove(["missing_key", "color"])  # একাধিক কি সরানো। যে কি নেই তা বাদ পড়ে
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # কি অনুযায়ী সর্ট করা
print(scores)
scores.sort_by_value()         # ভ্যালু অনুযায়ী সর্ট করা
print(scores)
print(list(scores))            # কিগুলোর লিস্ট
```

`if`, `list` বা `string`-এর মতো রিজার্ভড ওয়ার্ডের সঙ্গে মিলে যায় এমন টেক্সট কি হিসেবে ব্যবহার করা যায় না।

## 7. কন্ডিশন ও লুপ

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

`for` কোনো রেঞ্জ, লিস্ট, ম্যাপ বা স্ট্রিংয়ের ওপর দিয়ে ঘোরে।

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # ম্যাপ তার কিগুলোর ওপর দিয়ে ঘোরে
```

`while` ততক্ষণ চলতে থাকে যতক্ষণ কন্ডিশন সত্য। `break` লুপ থেকে বেরিয়ে যায় আর `continue` পরের ধাপে চলে যায়।

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. ফাংশন ও টাইপ

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

প্যারামিটার আর রিটার্ন ভ্যালুতে টাইপ লিখলে সেগুলো রান টাইমে চেক হয়। যেখানে টাইপ লেখেননি, সেখানে চেক হয় না।

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int অথবা nil
print(average([90, 85.5]), name, age)
```

| টাইপ অ্যানোটেশন | অর্থ |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | বেসিক টাইপ |
| `[string]` | স্ট্রিংয়ের লিস্ট |
| `{name: string, age: int}` | যে ম্যাপে এই কিগুলো আছে (টাইপের ভেতরে কি-তে কোট লাগে না) |
| `["positive", "negative"]` | এই স্ট্রিংগুলোর যেকোনো একটি |
| `int?` | `int` অথবা `nil` |

টাইপ না মিললে রান থেমে যায় এবং কোথায় ভুল হয়েছে তা জানিয়ে দেয়।

## 9. এজেন্টকে প্রশ্ন করা

### ডিক্লারেশন

যে এজেন্টগুলো ব্যবহার করবেন, সেগুলো **ফাইলের একদম শুরুতে** ডিক্লেয়ার করুন। প্রথমে যেটি ডিক্লেয়ার করা হয়, সেটিই ডিফল্ট এজেন্ট।

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # অন্য যেকোনো প্রোগ্রাম
```

অপশনগুলো হলো `cmd` (এক্সিকিউটেবল), `args`, `model`, `system` (সিস্টেম প্রম্পট) ও `dir` (ওয়ার্কিং ফোল্ডার),
আর `claude`-এ বাড়তি আছে `tools`, `permission` ও `bare`।

### কল করা

কল করুন `ask(name) -> type /* prompt */` আকারে।

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # স্ট্রিং হিসেবে পাওয়া যায়
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # আসল নাম্বার, তাই সঙ্গে সঙ্গে হিসাব করা যায়

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- `ask()`-এর মতো নাম ফাঁকা রাখলে ডিফল্ট এজেন্টকে প্রশ্ন করা হয়।
- `-> type` লিখলে ওই আকারের ভ্যালু পাবেন; বাদ দিলে পাবেন স্ট্রিং।
- `/* */`-এর ভেতরে যা থাকে তা কমেন্ট নয়, এজেন্টকে পাঠানো টেক্সট। এটি একাধিক লাইনের হতে পারে।
- টেক্সটের ভেতরের `${expr}` তার ভ্যালু দিয়ে বদলে যায়। লিস্ট ও ম্যাপ যায় JSON হিসেবে।
- যেখানেই ভ্যালু দরকার, সেখানেই `ask` ব্যবহার করা যায়: `if ask() -> bool /* ... */ { ... }`।

কলটিকে ফাংশনে মুড়ে নিলে ব্যবহার করা সহজ হয়।

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### একসঙ্গে কয়েকটি এজেন্টকে প্রশ্ন করা

একটি এজেন্ট কলে কিছুটা সময় লাগতে পারে। `async` যদি `ask`-এর আগে লেখেন, তাহলে এজেন্ট চালু হয়ে যায় আর আপনার স্ক্রিপ্ট অপেক্ষা না করে পরের লাইনে চলে যায়। কয়েকটি চালু করুন, তারপর `await` দিয়ে সবগুলোর জন্য অপেক্ষা করুন।

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # দুটি এজেন্ট একই সময়ে কাজ করে; এখানে দুটির জন্যই অপেক্ষা করুন
print(len(pros), len(cons))      # এখান থেকে এগুলো সাধারণ লিস্ট
```

- `async ask` যা দেয় তা এমন একটি ভ্যালু, যা এখনো এসে পৌঁছায়নি। এটি ভেরিয়েবলে রাখা যায়, লিস্টে বসানো যায় বা নিজের ফাংশনে পাঠানো যায়, আর এর কোনোটিই অপেক্ষা করে না।
- যে মুহূর্তে আপনি এটি সত্যিই ব্যবহার করেন (এটি দিয়ে হিসাব করা, প্রিন্ট করা, `if`-এ পরীক্ষা করা), Myna আগে উত্তরের জন্য অপেক্ষা করে। তাই `await` ভুলে গেলে ভুল ফলাফল আসে না; `await` হলো কয়েকটির জন্য এক জায়গায় অপেক্ষা করার উপায়।
- `await` লিস্ট ও ম্যাপের ভেতরেও দেখে। লুপের ক্ষেত্রে পেন্ডিং ভ্যালুগুলো জড়ো করুন, তারপর লিস্টটিকে await করুন:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- কোনো ভেরিয়েবল আবার ব্যবহার করতে চাইলে `let` ছাড়াই আবার অ্যাসাইন করুন: `pros = async ask() -> [string] /* ... */`।
- কোনো এজেন্ট ব্যর্থ হলে এররটি দেখা দেয় সেই লাইনে, যেখানে তার ভ্যালুর জন্য অপেক্ষা করা হয়।
- একই সময়ে সর্বোচ্চ 8টি এজেন্ট চলে; পরের `async ask` জায়গা খালি হওয়ার অপেক্ষায় থাকে। স্ক্রিপ্ট শেষ হওয়ার সময় যে এজেন্টগুলো তখনো চলছে, সেগুলো থামিয়ে দেওয়া হয়।
- যে এজেন্টগুলো একই সময়ে একই ফোল্ডারের ফাইল বদলায়, তারা একে অন্যের কাজ ওভাররাইট করে ফেলতে পারে। `async` ব্যবহার করুন পড়া ও চিন্তার কাজে, অথবা `dir` অপশন দিয়ে প্রতিটি এজেন্টকে আলাদা ফোল্ডার দিন।

### কিছু ইনস্টল না করেই চেষ্টা করা

রিপোজিটরিতে মক এজেন্ট দেওয়া আছে। আসল এজেন্ট ছাড়াই পুরো ফ্লো পরখ করে দেখতে এগুলো ব্যবহার করুন।

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. ইনপুট, আর্গুমেন্ট ও লগিং

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # এক লাইন পড়া। সবসময় স্ট্রিং
let age = int(input("Age: "))        # নাম্বার হিসেবে ব্যবহার করতে কনভার্ট করা
log("received", name, age)           # শুধু লগ ফাইলে লেখা, স্ক্রিনে নয়
sleep(0.5)                           # 0.5 সেকেন্ড থামা
```

রান চলাকালে স্ক্রিনে যা কিছু দেখা যায়, তার সবই **নিজে থেকেই লগ ফাইলেও লেখা হয়।**
লগ ফাইল তৈরি হয় স্ক্রিপ্টের পাশেই, একই নামে (`a.myn` → `a.log`), আর `--log` দিয়ে এটি বদলানো যায়।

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

- `print`-এর আউটপুট, `input`-এর প্রম্পট টেক্সট ও ইনপুট, আর এরর মেসেজ স্ক্রিনে যেমন দেখা গিয়েছিল হুবহু তেমনই রেকর্ড হয়।
- এজেন্টকে পাঠানো প্রম্পট রেকর্ড হয় `[ask]` হিসেবে, সর্বোচ্চ 100 ক্যারেক্টার পর্যন্ত, আর ফিরে আসা ফলাফল `[answer]` হিসেবে।
- প্রতিবার রানে ফাইলটি খালি করা হয় না; নতুন আউটপুট শেষে যোগ হয়।

## 11. ভেরিয়েবল ফ্রি করা

বড় কোনো ভ্যালুর কাজ শেষ হলে `free` দিয়ে ভেরিয়েবলটি সরিয়ে ফেলতে পারেন।

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # এখান থেকে 'lines' আর ভেরিয়েবল নয়
gc()                     # মেমোরি এখনই ফেরত চাইলে
print(count)
```

`free` ছাড়াও, ব্লকের ভেতরে তৈরি ভেরিয়েবল ব্লক শেষ হলেই মুছে যায়।

## 12. আরও দেখুন

- [`examples/sample.myn`](../examples/sample.myn) — রিপোর্ট কার্ডের উদাহরণ, যেখানে এই গাইডের বিষয়গুলো এক প্রোগ্রামে গোছানো আছে
- [`examples/features.myn`](../examples/features.myn) — প্রতিটি ফিচারের ছোট ছোট উদাহরণ
- [গ্রামার রেফারেন্স](grammar.md) — সব নিয়ম টেবিলে সাজানো
