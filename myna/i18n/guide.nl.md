# Myna-handleiding

Dit is een handleiding voor wie Myna voor het eerst gebruikt. Loop hem van boven naar beneden door.
Wil je alleen snel de regels opzoeken, kijk dan in de [grammaticanaslag](grammar.md).

## 1. Wat voor taal is Myna

Myna is een kleine scripttaal waarin **een vraag stellen aan een AI-agent één regel code kost**.
Het antwoord van de agent komt niet als lopende tekst binnen, maar als waarde, zoals een getal, een lijst of een map, klaar voor gebruik in berekeningen en voorwaarden.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agents worden aangeroepen door opdrachtregelprogramma's te starten die op je computer zijn geïnstalleerd (Claude Code, Codex CLI, Gemini CLI enzovoort).
Myna beheert geen API-sleutels; elk programma regelt zijn eigen aanmelding.

## 2. Installeren en voor het eerst uitvoeren

Je hebt alleen een C-compiler nodig.

```sh
cc -O2 -o myna myna.c -lm
```

Maak een bestand met de naam `hello.myn`:

```myna
print("Hello, Myna!")
```

En voer het uit.

```sh
./myna hello.myn
```

Er zijn drie basisregels.

- Schrijf één statement per regel. Er zijn geen puntkomma's.
- Van `#` tot het einde van de regel staat commentaar.
- Namen (variabelen, functies) mogen in elke taal worden geschreven, niet alleen met Engelse letters.

## 3. Waarden en variabelen

Variabelen maak je met `let`.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Om het soort van een waarde te veranderen, roep je de typenaam aan als een functie.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil als de tekst niet als getal te lezen is
```

## 4. Strings

Strings staan tussen dubbele aanhalingstekens. Een expressie binnen `${ }` zet haar waarde op die plek.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Dit zijn de stringfuncties die je het vaakst gebruikt.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 is het eerste element vanaf het einde)
print(fruits[9])               # nil — een plek die niet bestaat is nil
fruits[0] = "grape"            # de waarde van een bestaande plek wijzigen
print(len(fruits), "pear" in fruits)
```

Om een lijst te wijzigen gebruik je methoden van de vorm `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # aan het einde toevoegen                 [3, 1, 2, 5]
queue.push([7, 1])         # de elementen van een lijst toevoegen    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # van het einde verwijderen → 1
print(queue.shift())       # van het begin verwijderen → 3
queue.remove(5)            # elk element met de waarde 5 verwijderen
queue.sort()               # sorteren vanaf de kleinste waarde
print(queue)               # [1, 2, 7]
```

Goed om te weten:

- Je kunt lijsten niet samenvoegen met `+`. Gebruik `push`.
- Als `push` een lijst krijgt, worden de elementen daarin een voor een toegevoegd. Om de hele lijst als één element toe te voegen, zet je er nog een paar haken omheen: `table.push([[1, 2]])`.
- `pop()` of `shift()` op een lege lijst geeft `nil`.

## 6. Maps

Een map bevat sleutels met bijbehorende waarden. Sleutels die letterlijke tekst zijn, krijgen aanhalingstekens.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — een ontbrekende sleutel is nil
person["city"] = "Seoul"       # een waarde toevoegen (bestaat de sleutel al, dan verandert de waarde)
person["age"] += 1
print("age" in person, len(person))
```

**Een naam zonder aanhalingstekens is een variabele.** Je kunt een sleutel in een variabele bewaren en zo gebruiken.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # de waarde van de variabele 'subject', "math", is de sleutel
print(grades[subject], grades["math"])     # 85 85
```

De methoden van maps hebben dezelfde namen als die van lijsten.

```myna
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

Tekst die gelijk is aan een gereserveerd woord, zoals `if`, `list` of `string`, kan niet als sleutel worden gebruikt.

## 7. Voorwaarden en lussen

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

`for` doorloopt een bereik, een lijst, een map of een string.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # bij een map worden de sleutels doorlopen
```

`while` herhaalt zolang de voorwaarde waar is. `break` verlaat de lus en `continue` gaat door naar de volgende ronde.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Functies en types

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Als je types bij de parameters en het resultaat schrijft, worden ze tijdens het uitvoeren gecontroleerd. Plekken die je niet annoteert, worden niet gecontroleerd.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int of nil
print(average([90, 85.5]), name, age)
```

| Typeannotatie | Betekenis |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Basistypes |
| `[string]` | Een lijst van strings |
| `{name: string, age: int}` | Een map met die sleutels (in een type krijgen sleutels geen aanhalingstekens) |
| `["positive", "negative"]` | Een van deze strings |
| `int?` | `int` of `nil` |

Als een type niet klopt, stopt de uitvoering en krijg je te zien wat er mis was.

## 9. Een agent iets vragen

### Declaratie

Declareer de agents die je gebruikt **bovenaan het bestand**. De eerst gedeclareerde is de standaardagent.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # elk ander programma
```

De opties zijn `cmd` (het uitvoerbare programma), `args`, `model`, `system` (systeemprompt) en `dir` (werkmap),
en `claude` heeft daarnaast `tools`, `permission` en `bare`.

### Aanroepen

Een aanroep heeft de vorm `ask(name) -> type /* prompt */`.

```myna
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

- Als je de naam leeg laat, zoals in `ask()`, gaat de vraag naar de standaardagent.
- Als je `-> type` schrijft, krijg je een waarde van die vorm; laat je het weg, dan krijg je een string.
- Wat binnen `/* */` staat, is geen commentaar maar de tekst die naar de agent gaat. Die mag meerdere regels beslaan.
- `${expr}` in de tekst wordt vervangen door de waarde ervan. Lijsten en maps worden als JSON ingevoegd.
- `ask` kan overal staan waar een waarde nodig is: `if ask() -> bool /* ... */ { ... }`.

Als je een aanroep in een functie verpakt, is hij handig in gebruik.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # beide agents werken tegelijk; hier wordt op beide gewacht
print(len(pros), len(cons))      # vanaf hier zijn het gewone lijsten
```

- Wat `async ask` je geeft, is een waarde die nog niet is aangekomen. Je kunt die in een variabele bewaren, in een lijst zetten of aan je eigen functie doorgeven, en bij niets daarvan wordt gewacht.
- Op het moment dat je de waarde echt gebruikt (ermee rekent, ze afdrukt, ze in een `if` test), wacht Myna eerst op het antwoord. `await` vergeten geeft dus geen verkeerd resultaat; `await` is er om op één plek op meerdere waarden te wachten.
- `await` kijkt ook in lijsten en maps. Verzamel in een lus de openstaande waarden en wacht daarna op de lijst:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Wil je een variabele hergebruiken, wijs dan gewoon opnieuw toe zonder `let`: `pros = async ask() -> [string] /* ... */`.
- Als een agent mislukt, verschijnt de fout op de regel waar op zijn waarde wordt gewacht.
- Er draaien hoogstens 8 agents tegelijk; de volgende `async ask` wacht op een vrije plek. Agents die nog draaien wanneer het script eindigt, worden gestopt.
- Agents die tegelijk bestanden in dezelfde map wijzigen, kunnen elkaars werk overschrijven. Gebruik `async` voor lezen en nadenken, of geef elke agent een eigen map met de optie `dir`.

### Uitproberen zonder iets te installeren

De repository bevat mock-agents. Daarmee probeer je de werking uit zonder echte agent.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Invoer, argumenten en logging

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # één regel lezen. Altijd een string
let age = int(input("Age: "))        # omzetten om het als getal te gebruiken
log("received", name, age)           # alleen naar het logbestand schrijven, niet naar het scherm
sleep(0.5)                           # 0.5 seconden pauzeren
```

Alles wat tijdens het uitvoeren op het scherm verschijnt, wordt **automatisch ook naar het logbestand geschreven.**
Het logbestand komt naast het script te staan, onder dezelfde naam (`a.myn` → `a.log`), en met `--log` kun je dat wijzigen.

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

- De uitvoer van `print`, de prompttekst en de invoer van `input` en foutmeldingen worden precies zo vastgelegd als ze op het scherm verschenen.
- Een prompt die naar een agent gaat, wordt vastgelegd als `[ask]`, tot 100 tekens, en het teruggegeven resultaat als `[answer]`.
- Het bestand wordt niet bij elke uitvoering geleegd; nieuwe uitvoer wordt aan het einde toegevoegd.

## 11. Variabelen vrijgeven

Als je klaar bent met een grote waarde, kun je de variabele verwijderen met `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # vanaf hier is 'lines' geen variabele meer
gc()                     # als je het geheugen meteen terug wilt
print(count)
```

Ook zonder `free` verdwijnen variabelen die in een blok zijn gemaakt zodra het blok eindigt.

## 12. Zie ook

- [`examples/sample.myn`](../examples/sample.myn) — een rapportvoorbeeld dat alles uit deze handleiding in één programma samenbrengt
- [`examples/features.myn`](../examples/features.myn) — korte voorbeelden per taalonderdeel
- [grammaticanaslag](grammar.md) — alle regels in tabellen
