# Myna गाइड

यह गाइड उन लोगों के लिए है जो Myna पहली बार इस्तेमाल कर रहे हैं। इसे ऊपर से क्रम में पढ़ते जाएँ।
सिर्फ़ नियम जल्दी से देखने हों, तो [ग्रामर रेफ़रेंस](grammar.md) देखें।

## 1. Myna किस तरह की भाषा है

Myna एक छोटी स्क्रिप्टिंग भाषा है जिसमें **AI एजेंट से पूछना कोड की बस एक लाइन का काम है**।
एजेंट का जवाब गद्य के रूप में नहीं, बल्कि नंबर, लिस्ट या मैप जैसी वैल्यू के रूप में आता है, जिसे सीधे कैलकुलेशन और कंडीशन में इस्तेमाल किया जा सकता है।

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

एजेंट को कॉल करने के लिए आपके कंप्यूटर पर इंस्टॉल कमांड-लाइन प्रोग्राम (Claude Code, Codex CLI, Gemini CLI वगैरह) चलाए जाते हैं।
Myna API कुंजियाँ नहीं सँभालता; लॉगिन का काम हर प्रोग्राम खुद करता है।

## 2. इंस्टॉल करना और पहली बार चलाना

आपको बस एक C कंपाइलर चाहिए।

```sh
cc -O2 -o myna myna.c -lm
```

`hello.myn` नाम की फ़ाइल बनाएँ:

```myna
print("Hello, Myna!")
```

और इसे चलाएँ।

```sh
./myna hello.myn
```

तीन बुनियादी नियम हैं।

- हर लाइन में एक स्टेटमेंट लिखें। सेमीकोलन नहीं होते।
- `#` से लाइन के अंत तक कमेंट होता है।
- नाम (वेरिएबल, फ़ंक्शन) किसी भी भाषा में लिखे जा सकते हैं, सिर्फ़ अंग्रेज़ी अक्षरों में नहीं।

## 3. वैल्यू और वेरिएबल

वेरिएबल `let` से बनते हैं।

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # वैल्यू बदलें
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

अंकगणित और तुलना वैसे ही काम करते हैं जैसी आप उम्मीद करते हैं।

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

किसी वैल्यू का प्रकार बदलने के लिए टाइप के नाम को फ़ंक्शन की तरह कॉल करें।

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — नंबर के रूप में न पढ़ा जा सके तो nil
```

## 4. स्ट्रिंग

स्ट्रिंग डबल कोट्स में लिखी जाती है। `${ }` के अंदर का एक्सप्रेशन अपनी वैल्यू उसी जगह रख देता है।

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

ये वे स्ट्रिंग टूल हैं जिनका आप सबसे ज़्यादा इस्तेमाल करेंगे।

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (कैरेक्टर की संख्या)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. लिस्ट

लिस्ट में वैल्यू क्रम से रखी जाती हैं। इंडेक्स 0 से शुरू होते हैं।

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 अंत से पहला है)
print(fruits[9])               # nil — जो स्लॉट मौजूद नहीं है वह nil है
fruits[0] = "grape"            # मौजूद स्लॉट की वैल्यू बदलें
print(len(fruits), "pear" in fruits)
```

लिस्ट को बदलने के लिए `list.name(...)` रूप वाले मेथड इस्तेमाल करें।

```myna
let queue = [3, 1, 2]
queue.push(5)              # अंत में जोड़ें                    [3, 1, 2, 5]
queue.push([7, 1])         # लिस्ट के एलिमेंट अंत में जोड़ें    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # अंत से हटाएँ → 1
print(queue.shift())       # शुरू से हटाएँ → 3
queue.remove(5)            # जिस भी एलिमेंट की वैल्यू 5 है, उसे हटाएँ
queue.sort()               # सबसे छोटी वैल्यू से सॉर्ट करें
print(queue)               # [1, 2, 7]
```

ध्यान रखने की बातें:

- लिस्ट को `+` से जोड़ा नहीं जा सकता। `push` इस्तेमाल करें।
- `push` को लिस्ट देने पर उसके अंदर के एलिमेंट एक-एक करके जुड़ते हैं। पूरी लिस्ट को एक ही एलिमेंट के रूप में डालना हो, तो उसे एक बार और लपेटें: `table.push([[1, 2]])`।
- खाली लिस्ट पर `pop()` या `shift()` से `nil` मिलता है।

## 6. मैप

मैप में कुंजियाँ वैल्यू के साथ जोड़ी बनाकर रखी जाती हैं। लिटरल टेक्स्ट वाली कुंजी कोट्स में लिखी जाती है।

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — जो कुंजी मौजूद नहीं है वह nil है
person["city"] = "Seoul"       # वैल्यू डालें (कुंजी पहले से हो तो उसकी वैल्यू बदल जाती है)
person["age"] += 1
print("age" in person, len(person))
```

**बिना कोट्स वाला नाम वेरिएबल होता है।** आप कुंजी को वेरिएबल में रखकर इस्तेमाल कर सकते हैं।

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # वेरिएबल 'subject' की वैल्यू "math" ही कुंजी है
print(grades[subject], grades["math"])     # 85 85
```

मैप के मेथड के नाम वही हैं जो लिस्ट के मेथड के हैं।

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # मैप मर्ज करें। कुंजी समान हो तो बाद वाली वैल्यू रहती है
settings.remove("bold")                    # कुंजी से हटाएँ
settings.remove(["missing_key", "color"])  # कई कुंजियाँ हटाएँ। जो कुंजियाँ मौजूद नहीं हैं, वे छोड़ दी जाती हैं
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # कुंजी के अनुसार सॉर्ट करें
print(scores)
scores.sort_by_value()         # वैल्यू के अनुसार सॉर्ट करें
print(scores)
print(list(scores))            # कुंजियों की लिस्ट
```

`if`, `list` या `string` जैसे रिज़र्व्ड वर्ड से मेल खाने वाला टेक्स्ट कुंजी के रूप में इस्तेमाल नहीं किया जा सकता।

## 7. कंडीशन और लूप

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

`for` किसी रेंज, लिस्ट, मैप या स्ट्रिंग पर चलता है।

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # मैप अपनी कुंजियों पर चलता है
```

`while` तब तक दोहराता है जब तक कंडीशन सच रहती है। `break` लूप से बाहर निकलता है और `continue` अगले चक्कर पर चला जाता है।

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. फ़ंक्शन और टाइप

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

पैरामीटर और रिज़ल्ट पर टाइप लिखने पर वे रन टाइम पर चेक होते हैं। जहाँ आप टाइप नहीं लिखते, वहाँ चेक नहीं होता।

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int या nil
print(average([90, 85.5]), name, age)
```

| टाइप एनोटेशन | मतलब |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | बेसिक टाइप |
| `[string]` | स्ट्रिंग की लिस्ट |
| `{name: string, age: int}` | वह मैप जिसमें ये कुंजियाँ हों (टाइप में कुंजियों पर कोट्स नहीं लगते) |
| `["positive", "negative"]` | इन स्ट्रिंग में से कोई एक |
| `int?` | `int` या `nil` |

टाइप मेल न खाए, तो रन रुक जाता है और बताता है कि क्या गलत था।

## 9. एजेंट से पूछना

### डिक्लेरेशन

जिन एजेंट का इस्तेमाल करना है, उन्हें **फ़ाइल में सबसे ऊपर** डिक्लेयर करें। सबसे पहले डिक्लेयर किया गया एजेंट डिफ़ॉल्ट एजेंट होता है।

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # कोई भी दूसरा प्रोग्राम
```

विकल्प हैं `cmd` (एक्ज़ीक्यूटेबल), `args`, `model`, `system` (सिस्टम प्रॉम्प्ट) और `dir` (वर्किंग फ़ोल्डर),
और `claude` में `tools`, `permission` और `bare` भी हैं।

### कॉल करना

`ask(name) -> type /* prompt */` के रूप में कॉल करें।

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # स्ट्रिंग के रूप में मिलता है
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # असली नंबर है, इसलिए तुरंत कैलकुलेट कर सकते हैं

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- `ask()` की तरह नाम खाली छोड़ने पर डिफ़ॉल्ट एजेंट से पूछा जाता है।
- `-> type` लिखने पर उसी आकार की वैल्यू मिलती है; न लिखने पर स्ट्रिंग मिलती है।
- `/* */` के अंदर जो है वह कमेंट नहीं, बल्कि एजेंट को भेजा जाने वाला टेक्स्ट है। यह कई लाइनों का हो सकता है।
- टेक्स्ट के अंदर का `${expr}` अपनी वैल्यू से बदल दिया जाता है। लिस्ट और मैप JSON के रूप में जाते हैं।
- `ask` को वहाँ कहीं भी इस्तेमाल किया जा सकता है जहाँ वैल्यू चाहिए: `if ask() -> bool /* ... */ { ... }`।

कॉल को फ़ंक्शन में लपेट देने से उसे इस्तेमाल करना आसान हो जाता है।

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### कई एजेंट से एक साथ पूछना

एक एजेंट कॉल में कुछ समय लग सकता है। `async` को `ask` के आगे लिखने पर एजेंट शुरू हो जाता है और आपकी स्क्रिप्ट बिना इंतज़ार किए अगली लाइन पर बढ़ जाती है। कई एजेंट शुरू करें, फिर `await` से उन सबका इंतज़ार करें।

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # दोनों एजेंट एक साथ काम करते हैं; यहाँ दोनों का इंतज़ार करें
print(len(pros), len(cons))      # यहाँ से आगे ये सामान्य लिस्ट हैं
```

- `async ask` से जो मिलता है, वह ऐसी वैल्यू है जो अभी आई नहीं है। आप उसे वेरिएबल में रख सकते हैं, लिस्ट में डाल सकते हैं या अपने फ़ंक्शन को दे सकते हैं, और इनमें से कोई भी काम इंतज़ार नहीं करता।
- जैसे ही आप उसे सच में इस्तेमाल करते हैं (उससे कैलकुलेट करना, उसे प्रिंट करना, `if` में जाँचना), Myna पहले जवाब का इंतज़ार करता है। इसलिए `await` भूल जाने से नतीजा गलत नहीं होता; `await` कई वैल्यू का एक ही जगह इंतज़ार करने के लिए है।
- `await` लिस्ट और मैप के अंदर भी देखता है। लूप के लिए, पेंडिंग वैल्यू इकट्ठा करें और फिर उस लिस्ट को await करें:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- वेरिएबल को दोबारा इस्तेमाल करने के लिए, बस `let` के बिना फिर से असाइन करें: `pros = async ask() -> [string] /* ... */`।
- अगर कोई एजेंट फ़ेल हो जाता है, तो एरर उस लाइन पर दिखता है जहाँ उसकी वैल्यू का इंतज़ार किया जाता है।
- एक साथ ज़्यादा से ज़्यादा 8 एजेंट चलते हैं; अगला `async ask` जगह खाली होने का इंतज़ार करता है। स्क्रिप्ट खत्म होने पर जो एजेंट अब भी चल रहे हों, वे रोक दिए जाते हैं।
- जो एजेंट एक ही फ़ोल्डर की फ़ाइलें एक ही समय पर बदलते हैं, वे एक-दूसरे का काम ओवरराइट कर सकते हैं। `async` को पढ़ने और सोचने के काम के लिए इस्तेमाल करें, या `dir` विकल्प से हर एजेंट को उसका अपना फ़ोल्डर दें।

### कुछ भी इंस्टॉल किए बिना आज़माना

रिपॉज़िटरी में मॉक एजेंट शामिल हैं। असली एजेंट के बिना पूरा फ़्लो आज़माने के लिए इन्हें इस्तेमाल करें।

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. इनपुट, आर्ग्युमेंट और लॉगिंग

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # एक लाइन पढ़ें। हमेशा स्ट्रिंग
let age = int(input("Age: "))        # नंबर की तरह इस्तेमाल करने के लिए कन्वर्ट करें
log("received", name, age)           # सिर्फ़ लॉग फ़ाइल में लिखें, स्क्रीन पर नहीं
sleep(0.5)                           # 0.5 सेकंड रुकें
```

रन के दौरान स्क्रीन पर जो कुछ भी दिखता है, वह **अपने आप लॉग फ़ाइल में भी लिखा जाता है।**
लॉग फ़ाइल स्क्रिप्ट के बगल में उसी नाम से बनती है (`a.myn` → `a.log`), और आप इसे `--log` से बदल सकते हैं।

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

- `print` का आउटपुट, `input` का प्रॉम्प्ट टेक्स्ट और इनपुट, और एरर मैसेज ठीक वैसे ही रिकॉर्ड होते हैं जैसे स्क्रीन पर दिखे थे।
- एजेंट को भेजा गया प्रॉम्प्ट `[ask]` के रूप में, अधिकतम 100 कैरेक्टर तक, और लौटा हुआ नतीजा `[answer]` के रूप में रिकॉर्ड होता है।
- हर रन पर फ़ाइल खाली नहीं की जाती; नया आउटपुट अंत में जोड़ दिया जाता है।

## 11. वेरिएबल को फ़्री करना

किसी बड़ी वैल्यू का काम पूरा हो जाने पर आप `free` से वेरिएबल हटा सकते हैं।

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # यहाँ से आगे 'lines' वेरिएबल नहीं रहा
gc()                     # जब मेमोरी तुरंत वापस चाहिए
print(count)
```

`free` के बिना भी, ब्लॉक के अंदर बने वेरिएबल ब्लॉक खत्म होते ही हट जाते हैं।

## 12. यह भी देखें

- [`examples/sample.myn`](../examples/sample.myn) — रिपोर्ट कार्ड का उदाहरण, जो इस गाइड की बातों को एक प्रोग्राम में समेटता है
- [`examples/features.myn`](../examples/features.myn) — हर फ़ीचर के छोटे उदाहरण
- [ग्रामर रेफ़रेंस](grammar.md) — सारे नियम टेबल में एक जगह
