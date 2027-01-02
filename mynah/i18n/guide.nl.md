# Mynah-handleiding

Dit is een handleiding voor wie Mynah voor het eerst gebruikt. Loop hem van boven naar beneden door.
Wil je alleen snel de regels opzoeken, kijk dan in de [grammaticanaslag](grammar.md).

## 1. Wat voor taal is Mynah

Mynah is een kleine scripttaal waarin **een vraag stellen aan een AI-agent één regel code kost**.
Het antwoord van de agent komt niet als lopende tekst binnen, maar als waarde, zoals een getal, een lijst of een map, klaar voor gebruik in berekeningen en voorwaarden.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agents worden aangeroepen door opdrachtregelprogramma's te starten die op je computer zijn geïnstalleerd (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI enzovoort).
Mynah beheert geen API-sleutels; elk programma regelt zijn eigen aanmelding.

## 2. Installeren en voor het eerst uitvoeren

Je hebt alleen een C-compiler nodig.

```sh
cc -O2 -o mynah mynah.c -lm
```

Op Windows bouw je met GCC (MinGW) of MSVC: `gcc -O2 -o mynah.exe mynah.c` of `cl /O2 /std:c11 /utf-8 mynah.c`.

Of download een kant-en-klaar programma voor Linux, macOS of Windows van de [releasepagina](https://github.com/sogwon/mynah/releases).

Maak een bestand met de naam `hello.myn`:

```mynah
print("Hello, Mynah!")
```

En voer het uit.

```sh
./mynah hello.myn
```

Er zijn drie basisregels.

- Schrijf één statement per regel. Er zijn geen puntkomma's.
- Van `#` tot het einde van de regel staat commentaar.
- Namen (variabelen, functies) mogen in elke taal worden geschreven, niet alleen met Engelse letters.

## 3. Waarden en variabelen

Variabelen maak je met `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # de waarde wijzigen
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Rekenen en vergelijken werken zoals je verwacht.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Om het soort van een waarde te veranderen, roep je de typenaam aan als een functie.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil als de tekst niet als getal te lezen is
```

## 4. Strings

Strings staan tussen dubbele aanhalingstekens. Een expressie binnen `${ }` zet haar waarde op die plek.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Dit zijn de stringfuncties die je het vaakst gebruikt.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (aantal tekens)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Lijsten

Een lijst bevat waarden in een vaste volgorde. Indexen tellen vanaf 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 is het eerste element vanaf het einde)
print(fruits[9])               # nil — een plek die niet bestaat is nil
fruits[0] = "grape"            # de waarde van een bestaande plek wijzigen
print(len(fruits), "pear" in fruits)
```

Om een lijst te wijzigen gebruik je methoden van de vorm `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # aan het einde toevoegen                 [3, 1, 2, 5]
queue.push([7, 1])         # de elementen van een lijst toevoegen    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # van het einde verwijderen → 1
print(queue.shift())       # van het begin verwijderen → 3
queue.remove(5)            # elk element met de waarde 5 verwijderen
queue.sort()               # sorteren vanaf de kleinste waarde
print(queue)               # [1, 2, 7]
```

Alle methoden, met wat ze teruggeven, staan in de [grammaticanaslag](grammar.md).

## 6. Maps

Een map bevat sleutels met bijbehorende waarden. Sleutels die letterlijke tekst zijn, krijgen aanhalingstekens.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — een ontbrekende sleutel is nil
person["city"] = "Seoul"       # een waarde toevoegen (bestaat de sleutel al, dan verandert de waarde)
person["age"] += 1
print("age" in person, len(person))
```

**Een naam zonder aanhalingstekens is een variabele.** Je kunt een sleutel in een variabele bewaren en zo gebruiken.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # de waarde van de variabele 'subject', "math", is de sleutel
print(grades[subject], grades["math"])     # 85 85
```

De methoden van maps hebben dezelfde namen als die van lijsten.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # maps samenvoegen. Bij gelijke sleutels wint de latere waarde
settings.remove("bold")                    # verwijderen op sleutel
settings.remove(["missing_key", "color"])  # meerdere sleutels verwijderen. Ontbrekende sleutels worden overgeslagen
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # sorteren op sleutel
print(scores)
scores.sort_by_value()         # sorteren op waarde
print(scores)
print(list(scores))            # de lijst met sleutels
```

## 7. Voorwaarden en lussen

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

`for` doorloopt een bereik, een lijst, een map of een string.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # bij een map worden de sleutels doorlopen
```

`while` herhaalt zolang de voorwaarde waar is. `break` verlaat de lus en `continue` gaat door naar de volgende ronde.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Functies en types

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Als je types bij de parameters en het resultaat schrijft, worden ze tijdens het uitvoeren gecontroleerd. Plekken die je niet annoteert, worden niet gecontroleerd.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int of nil
print(average([90, 85.5]), name, age)
```

De overige typenotaties staan in de [grammaticanaslag](grammar.md).

## 9. Een agent iets vragen

### Declaratie

Declareer de agents die je gebruikt **bovenaan het bestand**. De eerst gedeclareerde is de standaardagent.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # elk ander programma
```

### Aanroepen

Een aanroep heeft de vorm `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # ontvangen als string
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # een echt getal, dus je kunt er meteen mee rekenen

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Wat binnen `/* */` staat, is geen commentaar maar de tekst die naar de agent gaat. Die mag meerdere regels beslaan.
- `${expr}` in de tekst wordt vervangen door de waarde ervan. Lijsten en maps worden als JSON ingevoegd.

Als je een aanroep in een functie verpakt, is hij handig in gebruik.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Meerdere agents tegelijk iets vragen

Eén agentaanroep kan even duren. Als je `async` voor `ask` zet, start de agent en gaat je script zonder te wachten door naar de volgende regel. Start er meerdere en wacht daarna met `await` op allemaal.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # beide agents werken tegelijk; hier wordt op beide gewacht
print(len(pros), len(cons))      # vanaf hier zijn het gewone lijsten
```

- Wat `async ask` je geeft, is een waarde die nog niet is aangekomen. Je kunt die in een variabele bewaren, in een lijst zetten of aan je eigen functie doorgeven, en bij niets daarvan wordt gewacht.
- Op het moment dat je de waarde echt gebruikt (ermee rekent, ze afdrukt, ze in een `if` test), wacht Mynah eerst op het antwoord. `await` vergeten geeft dus geen verkeerd resultaat; `await` is er om op één plek op meerdere waarden te wachten.
- `await` kijkt ook in lijsten en maps. Verzamel in een lus de openstaande waarden en wacht daarna op de lijst:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agents die tegelijk bestanden in dezelfde map wijzigen, kunnen elkaars werk overschrijven. Gebruik `async` voor lezen en nadenken, of geef elke agent een eigen map met de optie `dir`.

### Uitproberen zonder iets te installeren

De repository bevat mock-agents. Daarmee probeer je de werking uit zonder echte agent.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Invoer, argumenten en logging

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # één regel als string lezen
let age = int(input("Age: "))        # omzetten om het als getal te gebruiken
log("received", name, age)           # alleen naar het logbestand schrijven, niet naar het scherm
sleep(0.5)                           # 0.5 seconden pauzeren
print(date())                        # "2026-12-21 14:05:09", de lokale datum en tijd
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime-opmaak)
let started = time()                 # seconden sinds 1970, met decimalen
print("took", time() - started, "s") # telt anders dan clock() ook de wachttijd mee
let due = parse_date("2026-12-31")   # seconden, of nil als het geen datum is
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 maandag ... 7 zondag
let dice = rand(1, 6)                # een geheel getal van 1 tot en met 6
let team = ["A", "B", "C"]
team.shuffle()                       # willekeurige volgorde, in de lijst zelf
print(team.pick())                   # een willekeurig element
```

Als de invoer op is, geeft `input()` `nil` terug. Om tekst te lezen die via een pipe binnenkomt (`cat notes.txt | ./mynah count.myn`), lees je tot dan:

```mynah
let count = 0
let line = input()
while line != nil {                  # een lege regel is "" en stopt de lus dus niet
  count = count + 1
  line = input()
}
print("${count} lines")
```

Alles wat tijdens het uitvoeren op het scherm verschijnt, wordt **automatisch ook naar het logbestand geschreven.**
Het logbestand komt naast het script te staan, onder dezelfde naam (`a.myn` → `a.log`), en met `--log` kun je dat wijzigen.

## 11. Variabelen vrijgeven

Als je klaar bent met een grote waarde, kun je de variabele verwijderen met `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # vanaf hier is 'lines' geen variabele meer
gc()                     # als je het geheugen meteen terug wilt
print(count)
```

Ook zonder `free` verdwijnen variabelen die in een blok zijn gemaakt zodra het blok eindigt.

## 12. Scripts uitvoeren vanuit Node.js of Python

Om een Mynah-script vanuit een programma te gebruiken, bijvoorbeeld een webserver, gebruik je het Node.js-pakket van npm of het Python-pakket van PyPI.
Elk script draait in een eigen `mynah`-proces. Het pakket geeft het invoer, verzamelt de uitvoer, maakt van mislukkingen fouten en stopt het script samen met de agents die het heeft gestart.

```sh
npm install mynah-node      # Node.js 18 of nieuwer
pip install mynah-python    # Python 3.8 of nieuwer
```

Het script leest zijn invoer met `from_json(input())` en print zijn resultaat als JSON op de laatste regel.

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

`stream` geeft elke regel door zodra die geprint is, en een `timeout` stopt een script dat te lang duurt.
Geef wat gebruikers sturen door als invoer, nooit als code. Zie voor de details het [Node.js-pakket](../node/README.md) en het [Python-pakket](../python/README.md).

## 13. Zie ook

- [`examples/sample.myn`](../examples/sample.myn) — een rapportvoorbeeld dat alles uit deze handleiding in één programma samenbrengt
- [`examples/features.myn`](../examples/features.myn) — korte voorbeelden per taalonderdeel
- [grammaticanaslag](grammar.md) — alle regels in tabellen
