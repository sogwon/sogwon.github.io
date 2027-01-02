# Mynah-Anleitung

Diese Anleitung richtet sich an alle, die Mynah zum ersten Mal verwenden. Arbeite sie der Reihe nach von oben durch.
Wenn du nur schnell die Regeln nachschlagen willst, sieh in die [Grammatikreferenz](grammar.md).

## 1. Was für eine Sprache ist Mynah

Mynah ist eine kleine Skriptsprache, in der **eine Frage an einen KI-Agenten eine einzige Codezeile braucht**.
Die Antwort des Agenten kommt nicht als Fließtext an, sondern als Wert, etwa als Zahl, Liste oder Map, und lässt sich direkt in Berechnungen und Bedingungen verwenden.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenten werden aufgerufen, indem Kommandozeilenprogramme gestartet werden, die auf deinem Rechner installiert sind (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI und so weiter).
Mynah verwaltet keine API-Schlüssel; um die Anmeldung kümmert sich jedes Programm selbst.

## 2. Installation und erster Start

Du brauchst nur einen C-Compiler.

```sh
cc -O2 -o mynah mynah.c -lm
```

Unter Windows baust du mit GCC (MinGW) oder MSVC: `gcc -O2 -o mynah.exe mynah.c` oder `cl /O2 /std:c11 /utf-8 mynah.c`.

Oder lade ein fertig gebautes Programm für Linux, macOS oder Windows von der [Release-Seite](https://github.com/sogwon/mynah/releases) herunter.

Lege eine Datei namens `hello.myn` an:

```mynah
print("Hello, Mynah!")
```

Und führe sie aus.

```sh
./mynah hello.myn
```

Es gibt drei Grundregeln.

- Schreibe eine Anweisung pro Zeile. Semikolons gibt es nicht.
- Von `#` bis zum Zeilenende steht ein Kommentar.
- Namen (Variablen, Funktionen) dürfen in jeder Sprache geschrieben werden, nicht nur mit englischen Buchstaben.

## 3. Werte und Variablen

Variablen werden mit `let` angelegt.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Um die Art eines Werts zu ändern, rufst du den Typnamen wie eine Funktion auf.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, wenn sich der Text nicht als Zahl lesen lässt
```

## 4. Strings

Strings stehen in doppelten Anführungszeichen. Ein Ausdruck in `${ }` setzt seinen Wert an dieser Stelle ein.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Das sind die String-Werkzeuge, die du am häufigsten brauchst.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 ist das erste Element vom Ende)
print(fruits[9])               # nil — ein Platz, den es nicht gibt, ist nil
fruits[0] = "grape"            # den Wert eines vorhandenen Platzes ändern
print(len(fruits), "pear" in fruits)
```

Um eine Liste zu ändern, verwendest du Methoden der Form `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # ans Ende anhängen                [3, 1, 2, 5]
queue.push([7, 1])         # Elemente einer Liste anhängen    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # vom Ende entfernen → 1
print(queue.shift())       # vom Anfang entfernen → 3
queue.remove(5)            # alle Elemente mit dem Wert 5 entfernen
queue.sort()               # aufsteigend ab dem kleinsten Wert sortieren
print(queue)               # [1, 2, 7]
```

Alle Methoden und ihre Rückgabewerte sind in der [Grammatikreferenz](grammar.md) aufgeführt.

## 6. Maps

Eine Map enthält Schlüssel mit zugehörigen Werten. Schlüssel, die wörtlicher Text sind, stehen in Anführungszeichen.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — ein fehlender Schlüssel ist nil
person["city"] = "Seoul"       # einen Wert eintragen (gibt es den Schlüssel schon, ändert sich sein Wert)
person["age"] += 1
print("age" in person, len(person))
```

**Ein Name ohne Anführungszeichen ist eine Variable.** Du kannst einen Schlüssel in einer Variablen ablegen und so verwenden.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # der Wert der Variablen 'subject', "math", ist der Schlüssel
print(grades[subject], grades["math"])     # 85 85
```

Die Methoden von Maps heißen genauso wie die von Listen.

```mynah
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

## 7. Bedingungen und Schleifen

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

`for` durchläuft einen Bereich, eine Liste, eine Map oder einen String.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # bei einer Map werden die Schlüssel durchlaufen
```

`while` wiederholt, solange die Bedingung wahr ist. `break` verlässt die Schleife, und `continue` springt zum nächsten Durchlauf.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funktionen und Typen

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Wenn du Typen an die Parameter und das Ergebnis schreibst, werden sie zur Laufzeit geprüft. Stellen ohne Annotation werden nicht geprüft.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int oder nil
print(average([90, 85.5]), name, age)
```

Die übrigen Typschreibweisen sind in der [Grammatikreferenz](grammar.md) aufgeführt.

## 9. Einen Agenten fragen

### Deklaration

Deklariere die verwendeten Agenten **am Anfang der Datei**. Der zuerst deklarierte ist der Standardagent.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # jedes andere Programm
```

### Aufruf

Ein Aufruf hat die Form `ask(name) -> type /* prompt */`.

```mynah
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

- Was in `/* */` steht, ist kein Kommentar, sondern der Text, der an den Agenten geschickt wird. Er darf über mehrere Zeilen gehen.
- `${expr}` im Text wird durch seinen Wert ersetzt. Listen und Maps werden als JSON eingesetzt.

In eine Funktion verpackt, lässt sich ein Aufruf bequem wiederverwenden.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # beide Agenten arbeiten gleichzeitig; hier wird auf beide gewartet
print(len(pros), len(cons))      # ab hier sind es gewöhnliche Listen
```

- Was `async ask` dir gibt, ist ein Wert, der noch nicht angekommen ist. Du kannst ihn in einer Variablen aufbewahren, in eine Liste legen oder an eine eigene Funktion übergeben, und nichts davon wartet.
- In dem Moment, in dem du ihn tatsächlich verwendest (damit rechnest, ihn ausgibst, ihn in einem `if` prüfst), wartet Mynah zuerst auf die Antwort. `await` zu vergessen führt also nicht zu einem falschen Ergebnis; `await` ist dafür da, an einer Stelle auf mehrere zu warten.
- `await` schaut auch in Listen und Maps hinein. Sammle in einer Schleife die ausstehenden Werte und warte dann auf die ganze Liste:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agenten, die gleichzeitig Dateien im selben Ordner ändern, können sich gegenseitig überschreiben. Verwende `async` zum Lesen und Nachdenken, oder gib jedem Agenten mit der Option `dir` einen eigenen Ordner.

### Ausprobieren, ohne etwas zu installieren

Das Repository enthält Mock-Agenten. Damit kannst du den Ablauf ohne echten Agenten ausprobieren.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Eingabe, Argumente und Logging

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # eine Zeile als String lesen
let age = int(input("Age: "))        # umwandeln, um den Wert als Zahl zu verwenden
log("received", name, age)           # nur in die Logdatei schreiben, nicht auf den Bildschirm
sleep(0.5)                           # 0.5 Sekunden pausieren
print(date())                        # "2026-12-21 14:05:09", lokales Datum und lokale Uhrzeit
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime-Format)
let started = time()                 # Sekunden seit 1970, mit Nachkommastellen
print("took", time() - started, "s") # zählt anders als clock() auch die Wartezeit mit
let due = parse_date("2026-12-31")   # Sekunden, oder nil, wenn es kein Datum ist
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 Montag ... 7 Sonntag
let dice = rand(1, 6)                # eine Ganzzahl von 1 bis 6
let team = ["A", "B", "C"]
team.shuffle()                       # zufällige Reihenfolge, direkt in der Liste
print(team.pick())                   # ein zufälliges Element
```

Wenn die Eingabe zu Ende ist, gibt `input()` `nil` zurück. Um per Pipe übergebenen Text zu lesen (`cat notes.txt | ./mynah count.myn`), lies bis dahin:

```mynah
let count = 0
let line = input()
while line != nil {                  # eine leere Zeile ist "" und beendet die Schleife nicht
  count = count + 1
  line = input()
}
print("${count} lines")
```

Alles, was während der Ausführung auf dem Bildschirm erscheint, wird **automatisch auch in die Logdatei geschrieben.**
Die Logdatei wird neben dem Skript unter demselben Namen angelegt (`a.myn` → `a.log`); mit `--log` kannst du das ändern.

## 11. Variablen freigeben

Wenn du einen großen Wert nicht mehr brauchst, kannst du die Variable mit `free` entfernen.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # ab hier ist 'lines' keine Variable mehr
gc()                     # wenn du den Speicher sofort zurückhaben willst
print(count)
```

Auch ohne `free` verschwinden Variablen, die in einem Block angelegt wurden, wenn der Block endet.

## 12. Skripte aus Node.js oder Python ausführen

Um ein Mynah-Skript aus einem Programm heraus zu nutzen, etwa aus einem Webserver, verwende das Node.js-Paket von npm oder das Python-Paket von PyPI.
Jedes Skript läuft in einem eigenen `mynah`-Prozess. Das Paket übergibt ihm die Eingabe, sammelt seine Ausgabe, macht aus Fehlschlägen Fehler und beendet das Skript zusammen mit den Agenten, die es gestartet hat.

```sh
npm install mynah-node      # Node.js 18 oder neuer
pip install mynah-python    # Python 3.8 oder neuer
```

Das Skript liest seine Eingabe mit `from_json(input())` und gibt sein Ergebnis in der letzten Zeile als JSON aus.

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

`stream` reicht jede Zeile weiter, sobald sie ausgegeben wird, und ein `timeout` beendet ein Skript, das zu lange läuft.
Übergib, was Nutzer senden, als Eingabe, niemals als Code. Einzelheiten findest du im [Node.js-Paket](../node/README.md) und im [Python-Paket](../python/README.md).

## 13. Siehe auch

- [`examples/sample.myn`](../examples/sample.myn) — ein Zeugnis-Beispiel, das die Inhalte dieser Anleitung in einem Programm zusammenführt
- [`examples/features.myn`](../examples/features.myn) — kurze Beispiele zu jedem Sprachmerkmal
- [Grammatikreferenz](grammar.md) — alle Regeln in Tabellen gesammelt
