# Gabay sa Myna

Gabay ito para sa mga unang beses na gagamit ng Myna. Sundan ito nang sunod-sunod mula sa itaas.
Kung mga panuntunan lang ang gusto mong tingnan nang mabilis, pumunta sa [grammar reference](grammar.md).

## 1. Anong klaseng wika ang Myna

Ang Myna ay isang maliit na scripting language kung saan **isang linya ng code lang ang pagtatanong sa isang AI agent**.
Ang sagot ng agent ay hindi dumarating bilang karaniwang teksto kundi bilang value gaya ng numero, list, o map, na handa nang gamitin sa mga kalkulasyon at kondisyon.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Tinatawag ang mga agent sa pamamagitan ng pagpapatakbo ng mga command-line program na naka-install sa computer mo (Claude Code, Codex CLI, Gemini CLI, at iba pa).
Hindi humahawak ng mga API key ang Myna; ang bawat program ang bahala sa sarili nitong login.

## 2. Pag-install at unang pagpapatakbo

C compiler lang ang kailangan mo.

```sh
cc -O2 -o myna myna.c -lm
```

Gumawa ng file na may pangalang `hello.myn`:

```myna
print("Hello, Myna!")
```

At patakbuhin ito.

```sh
./myna hello.myn
```

May tatlong pangunahing panuntunan.

- Isang statement ang isulat sa bawat linya. Walang semicolon.
- Comment ang mula sa `#` hanggang sa dulo ng linya.
- Ang mga pangalan (variable, function) ay puwedeng isulat sa anumang wika, hindi lang sa mga letrang Ingles.

## 3. Mga value at variable

Ginagawa ang mga variable gamit ang `let`.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Para palitan ang uri ng isang value, tawagin ang pangalan ng type na parang function.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil kapag hindi mabasa bilang numero
```

## 4. Mga string

Isinusulat ang mga string sa loob ng double quotes. Ang expression sa loob ng `${ }` ay naglalagay ng value nito sa puwestong iyon.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Ito ang mga string tool na pinakamadalas mong gagamitin.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (ang -1 ay ang una mula sa dulo)
print(fruits[9])               # nil — nil ang slot na wala
fruits[0] = "grape"            # palitan ang value ng slot na mayroon na
print(len(fruits), "pear" in fruits)
```

Para baguhin ang isang list, gumamit ng mga method na may anyong `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # idagdag sa dulo                          [3, 1, 2, 5]
queue.push([7, 1])         # idagdag ang mga element ng isang list    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # alisin mula sa dulo → 1
print(queue.shift())       # alisin mula sa unahan → 3
queue.remove(5)            # alisin ang bawat element na 5 ang value
queue.sort()               # i-sort mula sa pinakamaliit na value
print(queue)               # [1, 2, 7]
```

Mga dapat tandaan:

- Hindi puwedeng pagdugtungin ang mga list gamit ang `+`. Gamitin ang `push`.
- Kapag list ang ibinigay sa `push`, isa-isang pumapasok ang mga element sa loob nito. Para ipasok ang buong list bilang iisang element, balutin pa ito nang isang beses: `table.push([[1, 2]])`.
- Ang `pop()` o `shift()` sa list na walang laman ay nagbibigay ng `nil`.

## 6. Mga map

Ang map ay naglalaman ng mga key na may katapat na value. Nilalagyan ng quotes ang mga key na literal na teksto.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — nil ang key na wala
person["city"] = "Seoul"       # maglagay ng value (kung mayroon nang key, mapapalitan ang value nito)
person["age"] += 1
print("age" in person, len(person))
```

**Variable ang pangalang walang quotes.** Puwede mong ilagay ang key sa isang variable at gamitin iyon.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # ang value ng variable na 'subject', na "math", ang magiging key
print(grades[subject], grades["math"])     # 85 85
```

Pareho ang mga pangalan ng mga method ng map at ng mga method ng list.

```myna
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

Ang tekstong kapareho ng reserved word, gaya ng `if`, `list`, o `string`, ay hindi puwedeng gamitin bilang key.

## 7. Mga kondisyon at loop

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

Dinadaanan ng `for` ang isang range, list, map, o string.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # dinadaanan ng map ang mga key nito
```

Umuulit ang `while` hangga't totoo ang kondisyon. Lumalabas sa loop ang `break` at lumilipat sa susunod na ikot ang `continue`.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Mga function at type

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Kapag nilagyan mo ng type ang mga parameter at ang resulta, tsine-check ang mga ito sa run time. Hindi tsine-check ang mga lugar na hindi mo nilagyan ng annotation.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int o nil
print(average([90, 85.5]), name, age)
```

| Type annotation | Kahulugan |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Mga pangunahing type |
| `[string]` | List ng mga string |
| `{name: string, age: int}` | Map na may ganoong mga key (sa type, walang quotes ang mga key) |
| `["positive", "negative"]` | Isa sa mga string na ito |
| `int?` | `int` o `nil` |

Kapag hindi tumugma ang type, hihinto ang pagtakbo at sasabihin sa iyo kung ano ang mali.

## 9. Pagtatanong sa agent

### Deklarasyon

I-declare ang mga agent na gagamitin mo **sa itaas ng file**. Ang unang na-declare ang default na agent.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # kahit anong ibang program
```

Ang mga option ay `cmd` (ang executable), `args`, `model`, `system` (system prompt), at `dir` (working folder),
at ang `claude` ay may `tools`, `permission`, at `bare` din.

### Pagtawag

Tumawag sa anyong `ask(name) -> type /* prompt */`.

```myna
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

- Kapag iniwan mong walang laman ang pangalan, gaya ng sa `ask()`, ang default na agent ang tatanungin.
- Kapag isinulat mo ang `-> type`, makakatanggap ka ng value na may ganoong hugis; kapag inalis mo ito, string ang matatanggap mo.
- Ang nasa loob ng `/* */` ay hindi comment kundi ang tekstong ipinapadala sa agent. Puwede itong umabot ng maraming linya.
- Ang `${expr}` sa loob ng teksto ay pinapalitan ng value nito. Pumapasok bilang JSON ang mga list at map.
- Magagamit ang `ask` kahit saan kailangan ng value: `if ask() -> bool /* ... */ { ... }`.

Mas madali itong gamitin kapag ibinalot ang tawag sa isang function.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # sabay na gumagana ang dalawang agent; dito hinihintay ang pareho
print(len(pros), len(cons))      # mula rito, ordinaryong list na ang mga ito
```

- Ang ibinibigay ng `async ask` ay value na hindi pa dumarating. Puwede mo itong itago sa variable, ilagay sa list, o ipasa sa sarili mong function, at wala sa mga iyon ang naghihintay.
- Sa sandaling talagang gamitin mo ito (i-compute, i-print, subukin sa `if`), hihintayin muna ng Myna ang sagot. Kaya hindi nagbibigay ng maling resulta ang pagkalimot sa `await`; ang `await` ay para hintayin ang ilan sa iisang lugar.
- Tinitingnan din ng `await` ang loob ng mga list at map. Para sa loop, ipunin ang mga pending na value at hintayin ang list:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Para magamit ulit ang isang variable, mag-assign lang ulit nang walang `let`: `pros = async ask() -> [string] /* ... */`.
- Kapag pumalya ang isang agent, lalabas ang error sa linya kung saan hinihintay ang value nito.
- Hanggang 8 agent lang ang sabay-sabay na tumatakbo; maghihintay ng bakanteng puwesto ang susunod na `async ask`. Ihinihinto ang mga agent na tumatakbo pa kapag natapos ang script.
- Puwedeng magkapatungan ang gawa ng mga agent na sabay na nagbabago ng mga file sa iisang folder. Gamitin ang `async` para sa pagbabasa at pag-iisip, o bigyan ang bawat agent ng sarili nitong folder gamit ang option na `dir`.

### Pagsubok nang walang ini-install

May kasamang mga mock agent ang repository. Gamitin ang mga ito para subukan ang daloy nang walang totoong agent.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Input, mga argument, at pag-log

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # magbasa ng isang linya. Laging string
let age = int(input("Age: "))        # i-convert para magamit bilang numero
log("received", name, age)           # isulat sa log file lang, hindi sa screen
sleep(0.5)                           # huminto nang 0.5 segundo
```

Lahat ng lumalabas sa screen habang tumatakbo ay **awtomatikong isinusulat din sa log file.**
Ginagawa ang log file sa tabi ng script na may kaparehong pangalan (`a.myn` → `a.log`), at mapapalitan mo ito gamit ang `--log`.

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

- Ang output ng `print`, ang prompt text at input ng `input`, at ang mga error message ay nire-record nang eksakto kung paano lumabas sa screen.
- Ang prompt na ipinadala sa agent ay nire-record bilang `[ask]`, hanggang 100 character, at ang ibinalik na resulta bilang `[answer]`.
- Hindi binubura ang laman ng file sa bawat pagtakbo; idinadagdag sa dulo ang bagong output.

## 11. Pag-free ng mga variable

Kapag tapos ka na sa isang malaking value, maaalis mo ang variable gamit ang `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # mula rito, hindi na variable ang 'lines'
gc()                     # kapag gusto mong mabawi agad ang memory
print(count)
```

Kahit walang `free`, nawawala ang mga variable na ginawa sa loob ng isang block kapag natapos ang block.

## 12. Tingnan din

- [`examples/sample.myn`](../examples/sample.myn) — halimbawang report card na pinagsasama sa iisang program ang mga tinalakay sa gabay na ito
- [`examples/features.myn`](../examples/features.myn) — maiikling halimbawa para sa bawat feature
- [grammar reference](grammar.md) — lahat ng panuntunan, nakatipon sa mga table
