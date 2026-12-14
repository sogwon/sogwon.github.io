# Myna-Anleitung

Diese Anleitung richtet sich an alle, die Myna zum ersten Mal verwenden. Arbeite sie der Reihe nach von oben durch.
Wenn du nur schnell die Regeln nachschlagen willst, sieh in die [Grammatikreferenz](grammar.md).

## 1. Was für eine Sprache ist Myna

Myna ist eine kleine Skriptsprache, in der **eine Frage an einen KI-Agenten eine einzige Codezeile braucht**.
Die Antwort des Agenten kommt nicht als Fließtext an, sondern als Wert, etwa als Zahl, Liste oder Map, und lässt sich direkt in Berechnungen und Bedingungen verwenden.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenten werden aufgerufen, indem Kommandozeilenprogramme gestartet werden, die auf deinem Rechner installiert sind (Claude Code, Codex CLI, Gemini CLI und so weiter).
Myna verwaltet keine API-Schlüssel; um die Anmeldung kümmert sich jedes Programm selbst.

## 2. Installation und erster Start

Du brauchst nur einen C-Compiler.

```sh
cc -O2 -o myna myna.c -lm
```

Lege eine Datei namens `hello.myn` an:

```myna
print("Hello, Myna!")
```

Und führe sie aus.

```sh
./myna hello.myn
```

Es gibt drei Grundregeln.

- Schreibe eine Anweisung pro Zeile. Semikolons gibt es nicht.
- Von `#` bis zum Zeilenende steht ein Kommentar.
- Namen (Variablen, Funktionen) dürfen in jeder Sprache geschrieben werden, nicht nur mit englischen Buchstaben.

## 3. Werte und Variablen

Variablen werden mit `let` angelegt.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # den Wert ändern
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Rechnen und Vergleichen funktionieren so, wie du es erwartest.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Um die Art eines Werts zu ändern, rufst du den Typnamen wie eine Funktion auf.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, wenn sich der Text nicht als Zahl lesen lässt
```

## 4. Strings

Strings stehen in doppelten Anführungszeichen. Ein Ausdruck in `${ }` setzt seinen Wert an dieser Stelle ein.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Das sind die String-Werkzeuge, die du am häufigsten brauchst.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (Anzahl der Zeichen)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listen

Eine Liste enthält Werte in fester Reihenfolge. Indizes zählen ab 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 ist das erste Element vom Ende)
print(fruits[9])               # nil — ein Platz, den es nicht gibt, ist nil
fruits[0] = "grape"            # den Wert eines vorhandenen Platzes ändern
print(len(fruits), "pear" in fruits)
```

Um eine Liste zu ändern, verwendest du Methoden der Form `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # ans Ende anhängen                [3, 1, 2, 5]
queue.push([7, 1])         # Elemente einer Liste anhängen    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # vom Ende entfernen → 1
print(queue.shift())       # vom Anfang entfernen → 3
queue.remove(5)            # alle Elemente mit dem Wert 5 entfernen
queue.sort()               # aufsteigend ab dem kleinsten Wert sortieren
print(queue)               # [1, 2, 7]
```

Gut zu wissen:

- Listen lassen sich nicht mit `+` verbinden. Verwende `push`.
- Bekommt `push` eine Liste, werden die enthaltenen Elemente einzeln angehängt. Um die ganze Liste als ein einziges Element einzufügen, klammere sie noch einmal ein: `table.push([[1, 2]])`.
- `pop()` oder `shift()` auf einer leeren Liste ergibt `nil`.

## 6. Maps

Eine Map enthält Schlüssel mit zugehörigen Werten. Schlüssel, die wörtlicher Text sind, stehen in Anführungszeichen.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — ein fehlender Schlüssel ist nil
person["city"] = "Seoul"       # einen Wert eintragen (gibt es den Schlüssel schon, ändert sich sein Wert)
person["age"] += 1
print("age" in person, len(person))
```

**Ein Name ohne Anführungszeichen ist eine Variable.** Du kannst einen Schlüssel in einer Variablen ablegen und so verwenden.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # der Wert der Variablen 'subject', "math", ist der Schlüssel
print(grades[subject], grades["math"])     # 85 85
```

Die Methoden von Maps heißen genauso wie die von Listen.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # Maps zusammenführen. Bei gleichen Schlüsseln gewinnt der spätere Wert
settings.remove("bold")                    # nach Schlüssel entfernen
settings.remove(["missing_key", "color"])  # mehrere Schlüssel entfernen. Fehlende Schlüssel werden übersprungen
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # nach Schlüssel sortieren
print(scores)
scores.sort_by_value()         # nach Wert sortieren
print(scores)
print(list(scores))            # die Liste der Schlüssel
```

Text, der einem reservierten Wort wie `if`, `list` oder `string` entspricht, kann nicht als Schlüssel verwendet werden.

## 7. Bedingungen und Schleifen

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

`for` durchläuft einen Bereich, eine Liste, eine Map oder einen String.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # bei einer Map werden die Schlüssel durchlaufen
```

`while` wiederholt, solange die Bedingung wahr ist. `break` verlässt die Schleife, und `continue` springt zum nächsten Durchlauf.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funktionen und Typen

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Wenn du Typen an die Parameter und das Ergebnis schreibst, werden sie zur Laufzeit geprüft. Stellen ohne Annotation werden nicht geprüft.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int oder nil
print(average([90, 85.5]), name, age)
```

| Typannotation | Bedeutung |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Grundtypen |
| `[string]` | Eine Liste von Strings |
| `{name: string, age: int}` | Eine Map mit diesen Schlüsseln (in einem Typ stehen Schlüssel ohne Anführungszeichen) |
| `["positive", "negative"]` | Einer dieser Strings |
| `int?` | `int` oder `nil` |

Passt ein Typ nicht, bricht die Ausführung ab und meldet, was falsch war.

## 9. Einen Agenten fragen

### Deklaration

Deklariere die verwendeten Agenten **am Anfang der Datei**. Der zuerst deklarierte ist der Standardagent.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # jedes andere Programm
```

Die Optionen sind `cmd` (das ausführbare Programm), `args`, `model`, `system` (System-Prompt) und `dir` (Arbeitsordner),
und `claude` hat zusätzlich `tools`, `permission` und `bare`.

### Aufruf

Ein Aufruf hat die Form `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # kommt als String an
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # eine echte Zahl, du kannst also sofort damit rechnen

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Lässt du den Namen leer, wie in `ask()`, wird der Standardagent gefragt.
- Schreibst du `-> type`, bekommst du einen Wert dieser Form; lässt du es weg, bekommst du einen String.
- Was in `/* */` steht, ist kein Kommentar, sondern der Text, der an den Agenten geschickt wird. Er darf über mehrere Zeilen gehen.
- `${expr}` im Text wird durch seinen Wert ersetzt. Listen und Maps werden als JSON eingesetzt.
- `ask` kann überall stehen, wo ein Wert gebraucht wird: `if ask() -> bool /* ... */ { ... }`.

In eine Funktion verpackt, lässt sich ein Aufruf bequem wiederverwenden.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Mehrere Agenten gleichzeitig fragen

Ein Agentenaufruf kann eine Weile dauern. Schreibst du `async` vor `ask`, startet der Agent, und dein Skript geht zur nächsten Zeile weiter, ohne zu warten. Starte mehrere und warte dann mit `await` auf alle.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # beide Agenten arbeiten gleichzeitig; hier wird auf beide gewartet
print(len(pros), len(cons))      # ab hier sind es gewöhnliche Listen
```

- Was `async ask` dir gibt, ist ein Wert, der noch nicht angekommen ist. Du kannst ihn in einer Variablen aufbewahren, in eine Liste legen oder an eine eigene Funktion übergeben, und nichts davon wartet.
- In dem Moment, in dem du ihn tatsächlich verwendest (damit rechnest, ihn ausgibst, ihn in einem `if` prüfst), wartet Myna zuerst auf die Antwort. `await` zu vergessen führt also nicht zu einem falschen Ergebnis; `await` ist dafür da, an einer Stelle auf mehrere zu warten.
- `await` schaut auch in Listen und Maps hinein. Sammle in einer Schleife die ausstehenden Werte und warte dann auf die ganze Liste:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Um eine Variable wiederzuverwenden, weise ihr einfach ohne `let` erneut etwas zu: `pros = async ask() -> [string] /* ... */`.
- Schlägt ein Agent fehl, erscheint der Fehler in der Zeile, in der auf seinen Wert gewartet wird.
- Höchstens 8 Agenten laufen gleichzeitig; das nächste `async ask` wartet auf einen freien Platz. Agenten, die am Ende des Skripts noch laufen, werden beendet.
- Agenten, die gleichzeitig Dateien im selben Ordner ändern, können sich gegenseitig überschreiben. Verwende `async` zum Lesen und Nachdenken, oder gib jedem Agenten mit der Option `dir` einen eigenen Ordner.

### Ausprobieren, ohne etwas zu installieren

Das Repository enthält Mock-Agenten. Damit kannst du den Ablauf ohne echten Agenten ausprobieren.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Eingabe, Argumente und Logging

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # eine Zeile lesen. Immer ein String
let age = int(input("Age: "))        # umwandeln, um den Wert als Zahl zu verwenden
log("received", name, age)           # nur in die Logdatei schreiben, nicht auf den Bildschirm
sleep(0.5)                           # 0.5 Sekunden pausieren
```

Alles, was während der Ausführung auf dem Bildschirm erscheint, wird **automatisch auch in die Logdatei geschrieben.**
Die Logdatei wird neben dem Skript unter demselben Namen angelegt (`a.myn` → `a.log`); mit `--log` kannst du das ändern.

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

- Die Ausgabe von `print`, der Prompt-Text und die Eingabe von `input` sowie Fehlermeldungen werden genau so aufgezeichnet, wie sie auf dem Bildschirm erschienen sind.
- Ein an einen Agenten geschickter Prompt wird als `[ask]` aufgezeichnet, mit höchstens 100 Zeichen, das zurückgegebene Ergebnis als `[answer]`.
- Die Datei wird nicht bei jedem Lauf geleert; neue Ausgaben werden am Ende angehängt.

## 11. Variablen freigeben

Wenn du einen großen Wert nicht mehr brauchst, kannst du die Variable mit `free` entfernen.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # ab hier ist 'lines' keine Variable mehr
gc()                     # wenn du den Speicher sofort zurückhaben willst
print(count)
```

Auch ohne `free` verschwinden Variablen, die in einem Block angelegt wurden, wenn der Block endet.

## 12. Siehe auch

- [`examples/sample.myn`](../examples/sample.myn) — ein Zeugnis-Beispiel, das die Inhalte dieser Anleitung in einem Programm zusammenführt
- [`examples/features.myn`](../examples/features.myn) — kurze Beispiele zu jedem Sprachmerkmal
- [Grammatikreferenz](grammar.md) — alle Regeln in Tabellen gesammelt
