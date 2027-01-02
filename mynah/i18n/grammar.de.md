# Mynah-Grammatik

Dies ist die vollständige Grammatik der Sprache Mynah. Wenn du neu bist, beginne mit der [Anleitung](guide.md). Installation, Ausführung und Hinweise zur Implementierung stehen im [README](../README.md).

## 1. Grundregeln

- Eine Anweisung pro Zeile, keine Semikolons. Blöcke verwenden `{ }`.
- Ein Kommentar reicht von `#` bis zum Zeilenende.
- Bezeichner dürfen in jeder Sprache geschrieben werden, nicht nur mit englischen Buchstaben.
- Aufrufe stehen immer mit Klammern: `f(x)`, `print(a, b)`, `ask()`.
- Klammern, Blöcke, Typannotationen und Strings innerhalb von `${expr}` können bis zu 256 Ebenen tief verschachtelt werden; eine tiefere Verschachtelung ist ein Kompilierfehler.

## 2. Reservierte Wörter

| Gruppe | Reservierte Wörter |
|---|---|
| Deklarieren und Freigeben | `agent` `let` `fn` `free` |
| Ablauf | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Aufrufe | `ask` `async` `print` |
| Werte | `true` `false` `nil` |
| Logik | `and` `or` `not` |
| Typen | `int` `number` `string` `bool` `any` `list` `map` |

Ein reserviertes Wort kann weder als Variablen- oder Funktionsname noch als Map-Schlüssel verwendet werden.

## 3. Werte

| Art | Schreibweise |
|---|---|
| Zahl | `42`, `3.5`, `-1` |
| String | `"text"` — `${expr}` setzt einen Wert ein; ein wörtliches `${` schreibt man `\$` |
| Wahrheitswert, nichts | `true`, `false`, `nil` |
| Liste | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funktion | Eine mit `fn` deklarierte First-Class-Funktion (keine Closures) |

Map-Schlüssel sind gewöhnliche Ausdrücke. Schlüssel, die wörtlicher Text sind, stehen in Anführungszeichen, und ein Name ohne Anführungszeichen wird als Variable gelesen: In `{subject: 85}` ist der Schlüssel der Wert der Variablen `subject`. Als Schlüssel sind Strings, Zahlen und Wahrheitswerte möglich.

## 4. Variablen

```mynah
let x = 1
let name: string = "Minji"     # die Typannotation ist optional
x = 2
x += 1                         # += -= *= /=
free x                         # freigeben. free a, b geht auch
```

- `free` löst die Verbindung zwischen einer Variablen und ihrem Wert. Der Speicher wird beim nächsten GC-Lauf zurückgewonnen, wenn nichts anderes mehr auf den Wert verweist.
- Eine freigegebene Variable zu verwenden ist ein Fehler (ein Kompilierfehler bei lokalen Variablen, ein Laufzeitfehler bei globalen Variablen). Wird sie mit `let` erneut deklariert, ist sie wieder verwendbar.
- Eine lokale Variable kann nur in dem Block freigegeben werden, in dem sie deklariert wurde. Globale Variablen können überall freigegeben werden.
- Funktionen können nicht freigegeben werden.
- Auch ohne `free` verschwinden lokale Variablen, wenn ihr Block endet.

## 5. Operatoren

| Gruppe | Operatoren |
|---|---|
| Arithmetik | `+` `-` `*` `/` `%`, unäres `-` |
| String-Verkettung | `"a" + value` |
| Vergleich | `==` `!=` `<` `<=` `>` `>=` |
| Logik | `and` `or` `not` |
| Enthaltensein | `value in list`, `key in map`, `character in string` |

- `==` und `!=` vergleichen den Inhalt von Listen und Maps (bei Maps spielt die Reihenfolge der Schlüssel keine Rolle).
- `+` und `-` lassen sich nicht auf Listen und Maps anwenden. Diese werden nur über Methoden geändert.

## 6. Zugriff mit eckigen Klammern

In eckigen Klammern steht ein gewöhnlicher Ausdruck. Bei einer Liste schreibst du den Index (beginnend bei 0), bei einer Map den Schlüssel.

```mynah
m["name"]                      # der Text "name" ist der Schlüssel
xs[0]   xs[-1]                 # Zahlen unverändert
m[key_var]   xs[i]   xs[i + 1] # der Wert einer Variablen oder eines Ausdrucks
m["name"] = "value"            # Schreiben. += und Ähnliches geht auch
```

- `m[name]` verwendet den Wert der Variablen `name` als Schlüssel. Schlüssel, die wörtlicher Text sind, stehen in Anführungszeichen.
- Die Schreibweise `m.name` gibt es nicht. `${ }` wird an Schlüsselposition nicht verwendet (`${ }` gibt es nur in Strings und Prompts).
- Das Lesen eines Platzes, den es nicht gibt, ergibt bei Listen wie bei Maps `nil`: `xs[99]`, `m["missing_key"]`. Einen Wert in einen nicht vorhandenen Listenplatz zu schreiben (`xs[99] = 1`) ist ein Fehler; zum Anhängen verwendest du `xs.push(value)`.
- Mit eckigen Klammern lässt sich kein Zeichen aus einem String holen. Verwende `for character in string` oder `list(string)`.

## 7. Ablaufsteuerung

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # ein Bereich
for x in a_list { ... }
for k in a_map { ... }         # durchläuft die Schlüssel
for c in "string" { ... }      # durchläuft die Zeichen
break
continue
```

## 8. Funktionen

```mynah
fn add(a: int, b: int) -> int {        # Typannotationen sind optional
  return a + b
}
print(add(1, 2))
```

## 9. Typannotationen

| Schreibweise | Bedeutung |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Grundtypen |
| `[T]` | Eine Liste von T |
| `{key: T, ...}` | Eine Map mit diesen Schlüsseln. Schlüssel werden als bloße Namen geschrieben: `{name: string}`. Nur Schlüssel, die sich nicht als Name schreiben lassen, stehen in Anführungszeichen: `{"final score": int}` |
| `["a", "b"]` | Einer dieser Strings (mindestens zwei angeben) |
| `T?` | T oder `nil` |

- Typen stehen in `let name: type`, an Funktionsparametern und bei `-> return type` sowie in `ask(...) -> type`.
- Zur Laufzeit werden nur die Stellen geprüft, die du annotierst.
- Die Schreibweise `"a"|"b"` gibt es nicht.

## 10. Typumwandlung

Wird ein Typname wie eine Funktion aufgerufen, wandelt er einen Wert in diesen Typ um.

| Aufruf | Ergebnis |
|---|---|
| `string(value)` | Der Wert als Text. `string(29)` → `"29"` |
| `string(list, separator)` | Die Elemente, mit dem Trennzeichen verbunden. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Als Zahl. Ein String, der sich nicht lesen lässt, ergibt `nil`; `true`/`false` ergeben `1`/`0` |
| `int(value)` | Als Ganzzahl, der Nachkommaanteil entfällt. `int("-2.9")` → `-2` |
| `bool(value)` | Nur `nil` und `false` sind `false`; alles andere ist `true` (auch `0` und `""` sind `true`) |
| `list(value)` | Eine Liste wird kopiert, ein String wird zu seinen Zeichen, eine Map zu ihren Schlüsseln |
| `map(value)` | Eine Map wird kopiert, eine Liste der Form `[[key, value], ...]` wird zu einer Map |

- Werte einer Art, die sich nicht umwandeln lässt (`number([1])`, `list(3)` und so weiter), sind ein Laufzeitfehler.
- Kopien sind flach.
- Für `any` gibt es keine Umwandlungsfunktion. Einen Typnamen allein, ohne Klammern, zu schreiben ist ein Kompilierfehler.

## 11. Methoden von Listen und Maps

Sie werden nur in der Form `target.name(args)` aufgerufen. Alle außer `pick` ändern das Ziel direkt.

| Aufruf | Wirkung | Rückgabe |
|---|---|---|
| `xs.push(value)` | Ans Ende anhängen | `xs` |
| `xs.push(list)` | Die Elemente ans Ende anhängen | `xs` |
| `m.push(map)` | Die Map zusammenführen. Bei gleichen Schlüsseln gewinnt der Wert der späteren Map | `m` |
| `xs.remove(value)` | Alle Elemente entfernen, die diesem Wert gleichen | `xs` |
| `xs.remove([value, ...])` | Alle Werte der Liste entfernen | `xs` |
| `m.remove(key)` | Das Paar Schlüssel:Wert anhand des Schlüssels löschen | `m` |
| `m.remove([key, ...])` | Die Schlüssel der Liste löschen | `m` |
| `xs.sort()` | Nach Wert sortieren | `xs` |
| `m.sort()` | Nach Schlüssel sortieren | `m` |
| `m.sort_by_value()` | Nach Wert sortieren (wie `sort()` bei einer Liste) | `m` |
| `xs.shift()` | Vom Anfang entfernen (nur Listen) | Der entfernte Wert (`nil`, wenn leer) |
| `xs.pop()` | Vom Ende entfernen (nur Listen) | Der entfernte Wert (`nil`, wenn leer) |
| `xs.shuffle()` | Die Elemente in eine zufällige Reihenfolge bringen (nur Listen) | `xs` |
| `xs.pick()` | Ein zufälliges Element. Die Liste ändert sich nicht (nur Listen) | Das Element (`nil`, wenn leer) |

- Derselbe Name tut bei Listen und Maps dasselbe: `push` fügt hinzu, `remove` entfernt, `sort` sortiert.
- Ein einzelnes Paar Schlüssel:Wert lässt sich nur mit `m["key"] = value` in eine Map eintragen. `m.set` oder `m.add` gibt es nicht.
- Alles außer `shift`, `pop` und `pick` gibt das Ziel zurück, Aufrufe lassen sich also verketten: `m.push({"a": 1}).remove("b")`.
- Bekommt `push` oder `remove` eine Liste, werden immer die enthaltenen Elemente einzeln verarbeitet. Um die Liste selbst als ein einziges Element zu behandeln, klammere sie noch einmal ein: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` überspringt fehlende Werte, fehlende Schlüssel und Werte, die keine Schlüssel sein können (`nil` und so weiter), einfach. In einem Methodenargument ist ein Schlüssel ein Wert, schreibe ihn also als String: `m.remove("name")`.
- Die Sortierreihenfolge ist Wahrheitswerte < Zahlen < Strings < alles andere, und gleiche Werte behalten ihre ursprüngliche Reihenfolge. `nil`, Listen, Maps und Funktionen sammeln sich am Ende in ihrer ursprünglichen Reihenfolge.
- Nach einem Punkt können nur diese Methoden stehen. Methodennamen sind keine reservierten Wörter und können daher als Variablennamen verwendet werden.
- Die Liste der Schlüssel einer Map bekommst du mit `list(m)`.

Fälle, die ein Laufzeitfehler sind:

| Aufruf | Laufzeitfehler |
|---|---|
| `push` | Das Ziel ist weder eine Liste noch eine Map; eine Map hat einen Wert bekommen, der keine Map ist |
| `remove` `sort` `sort_by_value` | Das Ziel ist weder eine Liste noch eine Map |
| `shift` `pop` `shuffle` `pick` | Das Ziel ist keine Liste |

Ein unbekannter Methodenname, eine falsche Anzahl von Argumenten und `xs.shift` ohne Klammern sind Kompilierfehler.

## 12. Eingebaute Funktionen

| Funktion | Wirkung |
|---|---|
| `print(value, ...)` | Die Werte in einer Zeile ausgeben |
| `len(value)` | Die Anzahl der Zeichen eines Strings, die Anzahl der Elemente einer Liste oder Map |
| `type(value)` | Der Typname als String |
| `split(string, separator)` | Eine Liste der Teile des Strings |
| `args()` | Die Argumente, die beim Start nach dem Skriptnamen angegeben wurden (eine Liste von Strings) |
| `input()`, `input(prompt text)` | Während der Ausführung eine Zeile lesen, als String ohne Zeilenumbruch. Eine leere Zeile ist `""`; am Ende der Eingabe `nil` |
| `log(value, ...)` | Eine Zeile nur in die Logdatei schreiben, ohne sie auf dem Bildschirm auszugeben |
| `sleep(seconds)` | So lange pausieren. Bruchteile sind erlaubt |
| `await(value, ...)` | Auf jedes ausstehende `async ask` unter den Werten warten, auch auf solche in Listen und Maps. Gibt `nil` zurück |
| `to_json(value)`, `from_json(string)` | In JSON umwandeln, JSON lesen |
| `gc()` | Den GC sofort ausführen |
| `time()` | Die aktuelle Zeit in Sekunden seit 1970-01-01 UTC, mit Nachkommastellen. Läuft auch während `sleep` und `ask` weiter und eignet sich daher, um zu messen, wie lange etwas gedauert hat |
| `date()`, `date(format)`, `date(format, time)` | Lokales Datum und lokale Uhrzeit als String, jetzt oder zum angegebenen Zeitpunkt (Sekunden wie bei `time()`): `"2026-12-21 14:05:09"`. Das Format verwendet strftime-Umwandlungen: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` ist nicht erlaubt) |
| `datetime()`, `datetime(time)` | Lokales Datum und lokale Uhrzeit, aufgeteilt in eine Map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` reicht von 1 (Montag) bis 7 (Sonntag); `yearday` ist am 1. Januar 1 |
| `timestamp(map)` | Die Umkehrung von `datetime`: aus einer Map werden Sekunden. `year` ist erforderlich; `month` und `day` sind standardmäßig 1, der Rest 0. Werte außerhalb des Bereichs werden übertragen: `"month": 13` ist der Januar des nächsten Jahres. `weekday` und `yearday` werden ignoriert; jeder andere Schlüssel ist ein Fehler |
| `parse_date(string)` | `"2026-12-22"`, `"2026-12-22 14:05"` oder `"2026-12-22 14:05:09"` (auch mit `T` statt des Leerzeichens) als lokale Zeit lesen und die Sekunden zurückgeben. `nil`, wenn der Text eine andere Form hat oder einen Tag nennt, den es nicht gibt |
| `rand()`, `rand(a, b)` | Eine Zufallszahl von 0 bis 1 (1 nicht eingeschlossen); eine zufällige Ganzzahl von `a` bis `b`, beide eingeschlossen. Nicht für Passwörter oder Schlüssel |
| `seed(n)` | Die Zufallsfolge mit einer Ganzzahl festlegen, damit sich ein Lauf wiederholen lässt. Derselbe Seed liefert auf jedem Betriebssystem dieselben Zahlen. Ohne ihn ist jeder Lauf anders |
| `clock()` `sqrt(x)` `floor(x)` | Vom Programm verbrauchte CPU-Zeit (Sekunden), Quadratwurzel, Abrunden |

Zeiten sind Zahlen: Sekunden seit 1970-01-01 UTC. Addiere Sekunden, um eine Zeit zu verschieben (`time() + 86400` ist einen Tag später); um über eine Zeitumstellung hinweg dieselbe Uhrzeit zu behalten, geh über eine Map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Zeiten von 1970 bis 3000 funktionieren; andere sind ein Laufzeitfehler (`parse_date` gibt `nil` zurück).

### Logdatei

Alles, was während der Ausführung über den Bildschirm läuft, wird unverändert auch in die Logdatei geschrieben. Datum und Uhrzeit stehen nur in der Start- und der Endzeile.

```
# report_card.myn

(2026-01-02 03:04:05 start)

== Term 1 report card ==
Name: Minji
start Minji
[ask] helper: Look at the following report card and give one line of encouragement. …
[answer] helper: Everyone did well!
Runtime error: ...
  [line 12] <script>

(2026-01-02 03:04:12 end)
```

| Was aufgezeichnet wird | Wie es im Log erscheint |
|---|---|
| Ausgabe von `print()` | Wie auf dem Bildschirm |
| `input()` | Wie auf dem Bildschirm, der eingegebene Text direkt hinter dem Prompt: `Name: Minji` |
| Kompilierfehler, Laufzeitfehler | Wie auf dem Bildschirm (einschließlich der Aufrufkette) |
| `log(value, ...)` | Die Werte in einer Zeile. Nicht auf dem Bildschirm zu sehen, nur im Log aufgezeichnet |
| An einen Agenten geschickter Prompt | `[ask] agent-name: prompt` — nur die ersten 100 Zeichen, bei längerem Text gefolgt von `…` (Zeilenumbrüche werden zu Leerzeichen) |
| Von einem Agenten zurückgegebenes Ergebnis | `[answer] agent-name: result` (vollständig) |
| `async ask` | Dieselben zwei Zeilen mit einer laufenden Nummer: `[ask #3] agent-name: prompt` beim Start, `[answer #3] agent-name: result`, wenn darauf gewartet wird |

- Jeder Lauf beginnt mit `# script-file-name` und `(yyyy-mm-dd hh:mm:ss start)` und endet mit `(yyyy-mm-dd hh:mm:ss end)`, mit Leerzeilen dazwischen. Die Endzeile wird auch dann geschrieben, wenn der Lauf mit einem Fehler endet.
- Die Logdatei legst du beim Start mit `--log path` fest. Andernfalls ist es der Skriptname, bei dem `.myn` durch `.log` ersetzt ist (`a.myn` → `a.log`).
- Die Datei wird nicht bei jedem Lauf geleert; neue Ausgaben werden am Ende angehängt.
- Eine neue Logdatei ist nur für ihren Besitzer lesbar, da sie Prompts und Antworten enthält. Das Standardlog wird nicht über einen symbolischen Link geöffnet (ein neben dem Skript platzierter Link könnte die Ausgabe sonst in eine andere Datei umleiten); einem mit `--log` angegebenen Pfad wird auch dann gefolgt, wenn er ein Link ist, daher funktioniert `--log /dev/stderr`.
- Lässt sich die Logdatei nicht öffnen, meldet Mynah das einmal und läuft ohne Logging weiter (ein direkter Aufruf von `log()` ist dann ein Laufzeitfehler).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' beendet die Optionen: das nächste Argument ist das Skript, auch wenn es mit '-' beginnt
```

## 13. Agenten

Deklariere die verwendeten Agenten mit `agent` am Anfang der Datei und rufe sie mit `ask` auf.

```mynah
agent claude                                      # der zuerst deklarierte ist der Standardagent
agent reviewer = claude {model: "sonnet", tools: ["Read"], dir: "."}
agent coder = codex
agent gem = gemini
agent agy = antigravity
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}

let sum = ask(claude) -> int /*
  What is the sum of the multiples of 3 from 1 to 100?
*/
let answer = ask() /* Ask the default agent and receive a string */
```

| Art | Ausgeführter Befehl | Wie das Ergebnis empfangen wird |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON-Ausgabe; der Typ wird übergeben mit `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standardausgabe |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standardausgabe |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standardausgabe |
| `cli` | Jedes andere Programm: `cmd [args...] prompt` | Standardausgabe |

- Agenten werden vor allen anderen Anweisungen deklariert. Jede Art führt ein Kommandozeilenprogramm aus, ohne den Umweg über eine Shell, sodass ein Prompt sicher ist, egal welche Zeichen er enthält.
- Unter Windows wird ein mit npm installiertes Programm (eine `.cmd`-Datei) direkt gestartet, ohne die Eingabeaufforderung. Jede andere Batchdatei führt die Eingabeaufforderung aus; der Prompt wird dabei so in Anführungszeichen gesetzt, dass kein Zeichen darin als Befehl wirkt. Ein Prompt mit Zeilenumbrüchen kann an eine solche Datei nicht übergeben werden.
- Optionen werden als Literale geschrieben (ein String, `true`/`false` oder eine Liste von Strings). Allgemein: `cmd` (das ausführbare Programm; für `cli` erforderlich), `args` (zusätzliche Kommandozeilenargumente), `model`, `system` (System-Prompt), `dir` (Arbeitsverzeichnis). Nur für `claude`: `tools` (erlaubte Tools), `permission`. `cli` hat keine Option `model`.
- Bei den Arten, die über die Standardausgabe antworten, hängt `-> type` eine JSON-Schema-Anweisung an das Ende des Prompts an, und das JSON wird aus dem zurückgegebenen Text extrahiert. `system` wird dem Prompt vorangestellt.
- Lässt du den Namen in `ask(name)` leer, wird der Standardagent verwendet. Die Klammern dürfen nicht weggelassen werden.
- Lässt du `-> type` weg, kommt die Antwort als String zurück. Der zurückgegebene Wert wird gegen den Typ geprüft.
- Was in `/* */` steht, ist kein Kommentar, sondern der Prompt. Er darf über mehrere Zeilen gehen; Leerzeilen am Anfang und Ende sowie die gemeinsame Einrückung werden entfernt.
- `${expr}` in einem Prompt setzt den Wert an dieser Stelle ein (Listen und Maps als JSON). Ein wörtliches `${` schreibst du als `\$`, und ein `*/`, das den Block nicht schließt, als `\*/`.
- `ask` ist ein Ausdruck und kann daher überall stehen: in `let`, `if`, `return` oder einem Funktionsargument. `agent` an einer Stelle zu verwenden, an der ein Ausdruck erwartet wird, ist ein Kompilierfehler.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regel | Details |
|---|---|
| `async ask(...)` | Startet den Agenten und gibt sofort einen ausstehenden Wert zurück. Auf `async` darf nur ein `ask`-Aufruf folgen |
| `await(value, ...)` | Wartet auf jeden ausstehenden Wert unter den Argumenten, auch auf solche in Listen und Maps |
| Einen ausstehenden Wert verwenden | Arithmetik, Vergleiche, `print`, `if`, Indexzugriffe sowie eingebaute Funktionen und Methoden warten darauf und arbeiten mit dem Ergebnis weiter |
| Einen ausstehenden Wert weitergeben | Zuweisungen, Listen- und Map-Literale, Argumente eigener Funktionen, `return`, `push`, `pop`, `shift` warten nicht. `len(xs)` wartet nur, wenn `xs` selbst aussteht |
| Fehler | Ein fehlgeschlagener Agent oder eine Antwort, die nicht zu `-> type` passt, löst den Laufzeitfehler dort aus, wo auf den Wert gewartet wird |
| Typannotationen | Ein ausstehender Wert besteht die Annotation einer Variablen oder eines Parameters; die Antwort wird beim Eintreffen gegen das eigene `-> type` des ask geprüft |
| Obergrenze | Höchstens 8 Agenten laufen gleichzeitig; ein weiteres `async ask` wartet, bis einer fertig ist |
| Unbenutzte asks | Ein ask, auf das nichts mehr verweist, wird beendet, wenn der GC es freigibt, und asks, die am Ende des Skripts noch laufen, werden beendet |
