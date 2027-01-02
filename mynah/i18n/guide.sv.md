# Guide till Mynah

Den här guiden är till för dig som använder Mynah för första gången. Läs den i ordning uppifrån.
Vill du bara slå upp reglerna snabbt, se [grammatikreferensen](grammar.md).

## 1. Vad är Mynah för språk

Mynah är ett litet skriptspråk där **en fråga till en AI-agent tar en rad kod**.
Agentens svar kommer inte som löpande text utan som ett värde, till exempel ett tal, en lista eller en map, redo att användas i beräkningar och villkor.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenter anropas genom att köra kommandoradsprogram som är installerade på din dator (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI och så vidare).
Mynah hanterar inga API-nycklar; varje program sköter sin egen inloggning.

## 2. Installation och första körningen

Allt du behöver är en C-kompilator.

```sh
cc -O2 -o mynah mynah.c -lm
```

På Windows bygger du med GCC (MinGW) eller MSVC: `gcc -O2 -o mynah.exe mynah.c` eller `cl /O2 /std:c11 /utf-8 mynah.c`.

Eller ladda ner ett färdigbyggt program för Linux, macOS eller Windows från [releasesidan](https://github.com/sogwon/mynah/releases).

Skapa en fil med namnet `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Och kör den.

```sh
./mynah hello.myn
```

Det finns tre grundregler.

- Skriv en sats per rad. Semikolon används inte.
- Från `#` till radens slut är en kommentar.
- Namn (variabler, funktioner) kan skrivas på vilket språk som helst, inte bara med engelska bokstäver.

## 3. Värden och variabler

Variabler skapas med `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # ändra värdet
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetik och jämförelser ser ut som du väntar dig.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

För att ändra ett värdes sort anropar du typnamnet som en funktion.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil när texten inte kan läsas som ett tal
```

## 4. Strängar

Strängar skrivs inom dubbla citattecken. Ett uttryck inom `${ }` sätter in sitt värde på den platsen.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Det här är de strängverktyg du kommer att använda mest.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (antal tecken)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listor

En lista håller värden i ordning. Index räknas från 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 är det första från slutet)
print(fruits[9])               # nil — en plats som inte finns är nil
fruits[0] = "grape"            # ändra värdet på en befintlig plats
print(len(fruits), "pear" in fruits)
```

För att ändra en lista använder du metoder på formen `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # lägg till sist                           [3, 1, 2, 5]
queue.push([7, 1])         # lägg till elementen i en lista           [3, 1, 2, 5, 7, 1]
print(queue.pop())         # ta bort från slutet → 1
print(queue.shift())       # ta bort från början → 3
queue.remove(5)            # ta bort alla element vars värde är 5
queue.sort()               # sortera från det minsta värdet
print(queue)               # [1, 2, 7]
```

Alla metoder, och vad de returnerar, finns i [grammatikreferensen](grammar.md).

## 6. Map:ar

En map håller nycklar parade med värden. Nycklar som är bokstavlig text skrivs inom citattecken.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — en nyckel som saknas är nil
person["city"] = "Seoul"       # lägg in ett värde (finns nyckeln ändras dess värde)
person["age"] += 1
print("age" in person, len(person))
```

**Ett namn utan citattecken är en variabel.** Du kan spara en nyckel i en variabel och använda den.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # värdet på variabeln 'subject', "math", är nyckeln
print(grades[subject], grades["math"])     # 85 85
```

En maps metoder har samma namn som listans metoder.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # slå ihop map:ar. Vid lika nycklar vinner det senare värdet
settings.remove("bold")                    # ta bort via nyckel
settings.remove(["missing_key", "color"])  # ta bort flera nycklar. Nycklar som saknas hoppas över
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # sortera efter nyckel
print(scores)
scores.sort_by_value()         # sortera efter värde
print(scores)
print(list(scores))            # listan med nycklar
```

## 7. Villkor och loopar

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

`for` går igenom ett intervall, en lista, en map eller en sträng.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # en map gås igenom nyckel för nyckel
```

`while` upprepar så länge villkoret är sant. `break` lämnar loopen och `continue` går vidare till nästa varv.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funktioner och typer

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Om du skriver typer på parametrarna och resultatet kontrolleras de vid körning. Det du inte annoterar kontrolleras inte.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int eller nil
print(average([90, 85.5]), name, age)
```

De övriga typnotationerna finns i [grammatikreferensen](grammar.md).

## 9. Fråga en agent

### Deklaration

Deklarera agenterna du använder **överst i filen**. Den som deklareras först är standardagenten.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # vilket annat program som helst
```

### Anrop

Ett anrop har formen `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # tas emot som en sträng
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # ett riktigt tal, så du kan räkna med det direkt

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Det som står inom `/* */` är inte en kommentar utan texten som skickas till agenten. Den kan sträcka sig över flera rader.
- `${expr}` i texten ersätts med sitt värde. Listor och map:ar sätts in som JSON.

Ett anrop blir smidigt att använda om du lägger det i en funktion.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Fråga flera agenter samtidigt

Ett agentanrop kan ta en stund. Om du skriver `async` framför `ask` startar agenten och ditt skript går vidare till nästa rad utan att vänta. Starta flera och vänta sedan på alla med `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # båda agenterna arbetar samtidigt; vänta här på båda
print(len(pros), len(cons))      # härifrån är de vanliga listor
```

- Det `async ask` ger dig är ett värde som inte har kommit fram än. Du kan spara det i en variabel, lägga det i en lista eller skicka det till en egen funktion, och inget av det väntar.
- I samma stund som du faktiskt använder det (räknar med det, skriver ut det, testar det i en `if`) väntar Mynah först på svaret. Att glömma `await` ger alltså inte ett felaktigt resultat; `await` är till för att vänta på flera på ett och samma ställe.
- `await` tittar också inuti listor och map:ar. I en loop samlar du de väntande värdena och väntar sedan på listan:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agenter som ändrar filer i samma mapp samtidigt kan skriva över varandras ändringar. Använd `async` för att läsa och tänka, eller ge varje agent en egen mapp med alternativet `dir`.

### Prova utan att installera något

I repot finns mock-agenter. Använd dem för att prova flödet utan en riktig agent.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Inmatning, argument och loggning

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # läs en rad som sträng
let age = int(input("Age: "))        # konvertera för att använda det som ett tal
log("received", name, age)           # skriv bara till loggfilen, inte till skärmen
sleep(0.5)                           # pausa i 0.5 sekunder
print(date())                        # "2026-12-21 14:05:09", lokalt datum och lokal tid
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime-format)
let started = time()                 # sekunder sedan 1970, med decimaler
print("took", time() - started, "s") # räknar till skillnad från clock() även väntetiden
let due = parse_date("2026-12-31")   # sekunder, eller nil om det inte är ett datum
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 måndag ... 7 söndag
let dice = rand(1, 6)                # ett heltal från 1 till 6
let team = ["A", "B", "C"]
team.shuffle()                       # slumpmässig ordning, på plats
print(team.pick())                   # ett slumpmässigt element
```

När indata tar slut returnerar `input()` `nil`. För att läsa text som skickas via en pipe (`cat notes.txt | ./mynah count.myn`) läser du fram till dess:

```mynah
let count = 0
let line = input()
while line != nil {                  # en tom rad är "", så den stoppar inte loopen
  count = count + 1
  line = input()
}
print("${count} lines")
```

Allt som visas på skärmen under en körning **skrivs också automatiskt till loggfilen.**
Loggfilen skapas bredvid skriptet med samma namn (`a.myn` → `a.log`), och du kan ändra det med `--log`.

## 11. Frigöra variabler

När du är klar med ett stort värde kan du ta bort variabeln med `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # härifrån är 'lines' inte längre en variabel
gc()                     # när du vill ha tillbaka minnet direkt
print(count)
```

Även utan `free` försvinner variabler som skapats i ett block när blocket tar slut.

## 12. Köra skript från Node.js eller Python

För att använda ett Mynah-skript från ett program, till exempel en webbserver, använder du Node.js-paketet från npm eller Python-paketet från PyPI.
Varje skript körs i en egen `mynah`-process. Paketet skickar indata till det, samlar in utdata, gör om misslyckanden till fel och stoppar skriptet tillsammans med de agenter det har startat.

```sh
npm install mynah-node      # Node.js 18 eller senare
pip install mynah-python    # Python 3.8 eller senare
```

Skriptet läser sin indata med `from_json(input())` och skriver ut resultatet som JSON på sista raden.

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

`stream` lämnar över varje rad så fort den skrivs ut, och en `timeout` stoppar ett skript som tar för lång tid.
Skicka det användare skickar som indata, aldrig som kod. Se [Node.js-paketet](../node/README.md) och [Python-paketet](../python/README.md) för detaljer.

## 13. Se även

- [`examples/sample.myn`](../examples/sample.myn) — ett betygsexempel som samlar det guiden går igenom i ett enda program
- [`examples/features.myn`](../examples/features.myn) — korta exempel för varje funktion i språket
- [grammatikreferens](grammar.md) — alla regler samlade i tabeller
