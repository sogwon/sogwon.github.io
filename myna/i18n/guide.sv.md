# Guide till Myna

Den här guiden är till för dig som använder Myna för första gången. Läs den i ordning uppifrån.
Vill du bara slå upp reglerna snabbt, se [grammatikreferensen](grammar.md).

## 1. Vad är Myna för språk

Myna är ett litet skriptspråk där **en fråga till en AI-agent tar en rad kod**.
Agentens svar kommer inte som löpande text utan som ett värde, till exempel ett tal, en lista eller en map, redo att användas i beräkningar och villkor.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenter anropas genom att köra kommandoradsprogram som är installerade på din dator (Claude Code, Codex CLI, Gemini CLI och så vidare).
Myna hanterar inga API-nycklar; varje program sköter sin egen inloggning.

## 2. Installation och första körningen

Allt du behöver är en C-kompilator.

```sh
cc -O2 -o myna myna.c -lm
```

Skapa en fil med namnet `hello.myn`:

```myna
print("Hello, Myna!")
```

Och kör den.

```sh
./myna hello.myn
```

Det finns tre grundregler.

- Skriv en sats per rad. Semikolon används inte.
- Från `#` till radens slut är en kommentar.
- Namn (variabler, funktioner) kan skrivas på vilket språk som helst, inte bara med engelska bokstäver.

## 3. Värden och variabler

Variabler skapas med `let`.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

För att ändra ett värdes sort anropar du typnamnet som en funktion.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil när texten inte kan läsas som ett tal
```

## 4. Strängar

Strängar skrivs inom dubbla citattecken. Ett uttryck inom `${ }` sätter in sitt värde på den platsen.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Det här är de strängverktyg du kommer att använda mest.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 är det första från slutet)
print(fruits[9])               # nil — en plats som inte finns är nil
fruits[0] = "grape"            # ändra värdet på en befintlig plats
print(len(fruits), "pear" in fruits)
```

För att ändra en lista använder du metoder på formen `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # lägg till sist                           [3, 1, 2, 5]
queue.push([7, 1])         # lägg till elementen i en lista           [3, 1, 2, 5, 7, 1]
print(queue.pop())         # ta bort från slutet → 1
print(queue.shift())       # ta bort från början → 3
queue.remove(5)            # ta bort alla element vars värde är 5
queue.sort()               # sortera från det minsta värdet
print(queue)               # [1, 2, 7]
```

Bra att veta:

- Du kan inte slå ihop listor med `+`. Använd `push`.
- När `push` får en lista läggs elementen i den till ett i taget. Vill du lägga till hela listan som ett enda element omsluter du den en gång till: `table.push([[1, 2]])`.
- `pop()` eller `shift()` på en tom lista ger `nil`.

## 6. Map:ar

En map håller nycklar parade med värden. Nycklar som är bokstavlig text skrivs inom citattecken.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — en nyckel som saknas är nil
person["city"] = "Seoul"       # lägg in ett värde (finns nyckeln ändras dess värde)
person["age"] += 1
print("age" in person, len(person))
```

**Ett namn utan citattecken är en variabel.** Du kan spara en nyckel i en variabel och använda den.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # värdet på variabeln 'subject', "math", är nyckeln
print(grades[subject], grades["math"])     # 85 85
```

En maps metoder har samma namn som listans metoder.

```myna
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

Text som sammanfaller med ett reserverat ord, till exempel `if`, `list` eller `string`, kan inte användas som nyckel.

## 7. Villkor och loopar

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

`for` går igenom ett intervall, en lista, en map eller en sträng.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # en map gås igenom nyckel för nyckel
```

`while` upprepar så länge villkoret är sant. `break` lämnar loopen och `continue` går vidare till nästa varv.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funktioner och typer

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Om du skriver typer på parametrarna och resultatet kontrolleras de vid körning. Det du inte annoterar kontrolleras inte.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int eller nil
print(average([90, 85.5]), name, age)
```

| Typannotering | Betydelse |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Grundtyper |
| `[string]` | En lista av strängar |
| `{name: string, age: int}` | En map som har de nycklarna (i en typ skrivs nycklar utan citattecken) |
| `["positive", "negative"]` | En av de här strängarna |
| `int?` | `int` eller `nil` |

Om en typ inte stämmer avbryts körningen och du får veta vad som var fel.

## 9. Fråga en agent

### Deklaration

Deklarera agenterna du använder **överst i filen**. Den som deklareras först är standardagenten.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # vilket annat program som helst
```

Alternativen är `cmd` (den körbara filen), `args`, `model`, `system` (systemprompt) och `dir` (arbetsmapp),
och `claude` har dessutom `tools`, `permission` och `bare`.

### Anrop

Ett anrop har formen `ask(name) -> type /* prompt */`.

```myna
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

- Om du lämnar namnet tomt, som i `ask()`, går frågan till standardagenten.
- Om du skriver `-> type` får du ett värde med den formen; utelämnar du det får du en sträng.
- Det som står inom `/* */` är inte en kommentar utan texten som skickas till agenten. Den kan sträcka sig över flera rader.
- `${expr}` i texten ersätts med sitt värde. Listor och map:ar sätts in som JSON.
- `ask` kan användas överallt där ett värde behövs: `if ask() -> bool /* ... */ { ... }`.

Ett anrop blir smidigt att använda om du lägger det i en funktion.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # båda agenterna arbetar samtidigt; vänta här på båda
print(len(pros), len(cons))      # härifrån är de vanliga listor
```

- Det `async ask` ger dig är ett värde som inte har kommit fram än. Du kan spara det i en variabel, lägga det i en lista eller skicka det till en egen funktion, och inget av det väntar.
- I samma stund som du faktiskt använder det (räknar med det, skriver ut det, testar det i en `if`) väntar Myna först på svaret. Att glömma `await` ger alltså inte ett felaktigt resultat; `await` är till för att vänta på flera på ett och samma ställe.
- `await` tittar också inuti listor och map:ar. I en loop samlar du de väntande värdena och väntar sedan på listan:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Vill du återanvända en variabel tilldelar du bara igen utan `let`: `pros = async ask() -> [string] /* ... */`.
- Om en agent misslyckas visas felet på den rad där dess värde väntas in.
- Högst 8 agenter körs samtidigt; nästa `async ask` väntar på en ledig plats. Agenter som fortfarande körs när skriptet tar slut stoppas.
- Agenter som ändrar filer i samma mapp samtidigt kan skriva över varandras ändringar. Använd `async` för att läsa och tänka, eller ge varje agent en egen mapp med alternativet `dir`.

### Prova utan att installera något

I repot finns mock-agenter. Använd dem för att prova flödet utan en riktig agent.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Inmatning, argument och loggning

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # läs en rad. Alltid en sträng
let age = int(input("Age: "))        # konvertera för att använda det som ett tal
log("received", name, age)           # skriv bara till loggfilen, inte till skärmen
sleep(0.5)                           # pausa i 0.5 sekunder
```

Allt som visas på skärmen under en körning **skrivs också automatiskt till loggfilen.**
Loggfilen skapas bredvid skriptet med samma namn (`a.myn` → `a.log`), och du kan ändra det med `--log`.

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

- Utdata från `print`, prompttexten och inmatningen för `input` samt felmeddelanden sparas precis som de visades på skärmen.
- En prompt som skickas till en agent sparas som `[ask]`, upp till 100 tecken, och det returnerade resultatet som `[answer]`.
- Filen töms inte vid varje körning; ny utdata läggs till i slutet.

## 11. Frigöra variabler

När du är klar med ett stort värde kan du ta bort variabeln med `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # härifrån är 'lines' inte längre en variabel
gc()                     # när du vill ha tillbaka minnet direkt
print(count)
```

Även utan `free` försvinner variabler som skapats i ett block när blocket tar slut.

## 12. Se även

- [`examples/sample.myn`](../examples/sample.myn) — ett betygsexempel som samlar det guiden går igenom i ett enda program
- [`examples/features.myn`](../examples/features.myn) — korta exempel för varje funktion i språket
- [grammatikreferens](grammar.md) — alla regler samlade i tabeller
