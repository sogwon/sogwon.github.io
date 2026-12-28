# Gabay sa Mynah

Gabay ito para sa mga unang beses na gagamit ng Mynah. Sundan ito nang sunod-sunod mula sa itaas.
Kung mga panuntunan lang ang gusto mong tingnan nang mabilis, pumunta sa [grammar reference](grammar.md).

## 1. Anong klaseng wika ang Mynah

Ang Mynah ay isang maliit na scripting language kung saan **isang linya ng code lang ang pagtatanong sa isang AI agent**.
Ang sagot ng agent ay hindi dumarating bilang karaniwang teksto kundi bilang value gaya ng numero, list, o map, na handa nang gamitin sa mga kalkulasyon at kondisyon.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Tinatawag ang mga agent sa pamamagitan ng pagpapatakbo ng mga command-line program na naka-install sa computer mo (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, at iba pa).
Hindi humahawak ng mga API key ang Mynah; ang bawat program ang bahala sa sarili nitong login.

## 2. Pag-install at unang pagpapatakbo

C compiler lang ang kailangan mo.

```sh
cc -O2 -o mynah mynah.c -lm
```

Sa Windows, mag-build gamit ang GCC (MinGW) o MSVC: `gcc -O2 -o mynah.exe mynah.c` o `cl /O2 /std:c11 /utf-8 mynah.c`.

O mag-download ng program na naka-build na para sa Linux, macOS, o Windows mula sa [pahina ng mga release](https://github.com/sogwon/mynah/releases).

Gumawa ng file na may pangalang `hello.myn`:

```mynah
print("Hello, Mynah!")
```

At patakbuhin ito.

```sh
./mynah hello.myn
```

May tatlong pangunahing panuntunan.

- Isang statement ang isulat sa bawat linya. Walang semicolon.
- Comment ang mula sa `#` hanggang sa dulo ng linya.
- Ang mga pangalan (variable, function) ay puwedeng isulat sa anumang wika, hindi lang sa mga letrang Ingles.

## 3. Mga value at variable

Ginagawa ang mga variable gamit ang `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # palitan ang value
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Gumagana ang arithmetic at paghahambing gaya ng inaasahan mo.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Para palitan ang uri ng isang value, tawagin ang pangalan ng type na parang function.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil kapag hindi mabasa bilang numero
```

## 4. Mga string

Isinusulat ang mga string sa loob ng double quotes. Ang expression sa loob ng `${ }` ay naglalagay ng value nito sa puwestong iyon.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Ito ang mga string tool na pinakamadalas mong gagamitin.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (bilang ng mga character)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Mga list

Ang list ay naglalaman ng mga value nang may pagkakasunod-sunod. Nagsisimula sa 0 ang bilang ng mga index.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (ang -1 ay ang una mula sa dulo)
print(fruits[9])               # nil — nil ang slot na wala
fruits[0] = "grape"            # palitan ang value ng slot na mayroon na
print(len(fruits), "pear" in fruits)
```

Para baguhin ang isang list, gumamit ng mga method na may anyong `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # idagdag sa dulo                          [3, 1, 2, 5]
queue.push([7, 1])         # idagdag ang mga element ng isang list    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # alisin mula sa dulo → 1
print(queue.shift())       # alisin mula sa unahan → 3
queue.remove(5)            # alisin ang bawat element na 5 ang value
queue.sort()               # i-sort mula sa pinakamaliit na value
print(queue)               # [1, 2, 7]
```

Nakalista sa [grammar reference](grammar.md) ang bawat method, kasama ang ibinabalik nito.

## 6. Mga map

Ang map ay naglalaman ng mga key na may katapat na value. Nilalagyan ng quotes ang mga key na literal na teksto.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — nil ang key na wala
person["city"] = "Seoul"       # maglagay ng value (kung mayroon nang key, mapapalitan ang value nito)
person["age"] += 1
print("age" in person, len(person))
```

**Variable ang pangalang walang quotes.** Puwede mong ilagay ang key sa isang variable at gamitin iyon.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ang value ng variable na 'subject', na "math", ang magiging key
print(grades[subject], grades["math"])     # 85 85
```

Pareho ang mga pangalan ng mga method ng map at ng mga method ng list.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # pagsamahin ang mga map. Sa magkaparehong key, ang mas huling value ang mananaig
settings.remove("bold")                    # alisin ayon sa key
settings.remove(["missing_key", "color"])  # alisin ang ilang key. Nilalaktawan ang mga key na wala
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # i-sort ayon sa key
print(scores)
scores.sort_by_value()         # i-sort ayon sa value
print(scores)
print(list(scores))            # ang list ng mga key
```

## 7. Mga kondisyon at loop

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

Dinadaanan ng `for` ang isang range, list, map, o string.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # dinadaanan ng map ang mga key nito
```

Umuulit ang `while` hangga't totoo ang kondisyon. Lumalabas sa loop ang `break` at lumilipat sa susunod na ikot ang `continue`.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Mga function at type

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Kapag nilagyan mo ng type ang mga parameter at ang resulta, tsine-check ang mga ito sa run time. Hindi tsine-check ang mga lugar na hindi mo nilagyan ng annotation.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int o nil
print(average([90, 85.5]), name, age)
```

Nakalista sa [grammar reference](grammar.md) ang iba pang type notation.

## 9. Pagtatanong sa agent

### Deklarasyon

I-declare ang mga agent na gagamitin mo **sa itaas ng file**. Ang unang na-declare ang default na agent.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # kahit anong ibang program
```

### Pagtawag

Tumawag sa anyong `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # natatanggap bilang string
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # totoong numero ito, kaya makakapag-compute ka agad

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Ang nasa loob ng `/* */` ay hindi comment kundi ang tekstong ipinapadala sa agent. Puwede itong umabot ng maraming linya.
- Ang `${expr}` sa loob ng teksto ay pinapalitan ng value nito. Pumapasok bilang JSON ang mga list at map.

Mas madali itong gamitin kapag ibinalot ang tawag sa isang function.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Pagtatanong sa ilang agent nang sabay-sabay

Puwedeng magtagal ang isang tawag sa agent. Kapag isinulat mo ang `async` sa unahan ng `ask`, magsisimula ang agent at tutuloy ang script mo sa susunod na linya nang hindi naghihintay. Magsimula ng ilan, saka hintayin silang lahat gamit ang `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # sabay na gumagana ang dalawang agent; dito hinihintay ang pareho
print(len(pros), len(cons))      # mula rito, ordinaryong list na ang mga ito
```

- Ang ibinibigay ng `async ask` ay value na hindi pa dumarating. Puwede mo itong itago sa variable, ilagay sa list, o ipasa sa sarili mong function, at wala sa mga iyon ang naghihintay.
- Sa sandaling talagang gamitin mo ito (i-compute, i-print, subukin sa `if`), hihintayin muna ng Mynah ang sagot. Kaya hindi nagbibigay ng maling resulta ang pagkalimot sa `await`; ang `await` ay para hintayin ang ilan sa iisang lugar.
- Tinitingnan din ng `await` ang loob ng mga list at map. Para sa loop, ipunin ang mga pending na value at hintayin ang list:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Puwedeng magkapatungan ang gawa ng mga agent na sabay na nagbabago ng mga file sa iisang folder. Gamitin ang `async` para sa pagbabasa at pag-iisip, o bigyan ang bawat agent ng sarili nitong folder gamit ang option na `dir`.

### Pagsubok nang walang ini-install

May kasamang mga mock agent ang repository. Gamitin ang mga ito para subukan ang daloy nang walang totoong agent.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Input, mga argument, at pag-log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # magbasa ng isang linya bilang string
let age = int(input("Age: "))        # i-convert para magamit bilang numero
log("received", name, age)           # isulat sa log file lang, hindi sa screen
sleep(0.5)                           # huminto nang 0.5 segundo
print(date())                        # "2026-12-21 14:05:09", ang lokal na petsa at oras
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime format)
let started = time()                 # segundo mula 1970, may fraction
print("took", time() - started, "s") # di tulad ng clock(), kasama sa bilang ang paghihintay
let due = parse_date("2026-12-31")   # segundo, o nil kung hindi ito petsa
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 Lunes ... 7 Linggo
let dice = rand(1, 6)                # integer mula 1 hanggang 6
let team = ["A", "B", "C"]
team.shuffle()                       # random na ayos, sa mismong list
print(team.pick())                   # isang random na element
```

Kapag naubos na ang input, ibinabalik ng `input()` ang `nil`. Para basahin ang tekstong ipinasa sa pipe (`cat notes.txt | ./mynah count.myn`), magbasa hanggang doon:

```mynah
let count = 0
let line = input()
while line != nil {                  # ang walang-lamang linya ay "", kaya hindi nito ititigil ang loop
  count = count + 1
  line = input()
}
print("${count} lines")
```

Lahat ng lumalabas sa screen habang tumatakbo ay **awtomatikong isinusulat din sa log file.**
Ginagawa ang log file sa tabi ng script na may kaparehong pangalan (`a.myn` → `a.log`), at mapapalitan mo ito gamit ang `--log`.

## 11. Pag-free ng mga variable

Kapag tapos ka na sa isang malaking value, maaalis mo ang variable gamit ang `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # mula rito, hindi na variable ang 'lines'
gc()                     # kapag gusto mong mabawi agad ang memory
print(count)
```

Kahit walang `free`, nawawala ang mga variable na ginawa sa loob ng isang block kapag natapos ang block.

## 12. Pagpapatakbo ng mga script mula sa Node.js o Python

Para gamitin ang isang Mynah script mula sa isang programa, halimbawa sa isang web server, gamitin ang Node.js package mula sa npm o ang Python package mula sa PyPI.
Tumatakbo ang bawat script sa sarili nitong `mynah` process. Ipinapasa ng package ang input, kinokolekta ang output, ginagawang error ang mga pagkabigo, at pinahihinto ang script kasama ang mga agent na sinimulan nito.

```sh
npm install mynah-node      # Node.js 18 o mas bago
pip install mynah-python    # Python 3.8 o mas bago
```

Binabasa ng script ang input nito gamit ang `from_json(input())` at ipinapakita ang resulta bilang JSON sa huling linya.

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

Iniaabot ng `stream` ang bawat linya sa sandaling maipakita ito, at pinahihinto ng `timeout` ang script na masyadong matagal tumakbo.
Ipasa bilang input ang ipinapadala ng mga user, huwag kailanman bilang code. Para sa mga detalye, tingnan ang [Node.js package](../node/README.md) at ang [Python package](../python/README.md).

## 13. Tingnan din

- [`examples/sample.myn`](../examples/sample.myn) — halimbawang report card na pinagsasama sa iisang program ang mga tinalakay sa gabay na ito
- [`examples/features.myn`](../examples/features.myn) — maiikling halimbawa para sa bawat feature
- [grammar reference](grammar.md) — lahat ng panuntunan, nakatipon sa mga table
