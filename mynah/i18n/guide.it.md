# Guida a Mynah

Questa è una guida per chi usa Mynah per la prima volta. Seguila in ordine dall'inizio.
Per consultare rapidamente solo le regole, vedi il [riferimento della grammatica](grammar.md).

## 1. Che tipo di linguaggio è Mynah

Mynah è un piccolo linguaggio di scripting in cui **interrogare un agente IA richiede una riga di codice**.
La risposta dell'agente non arriva come testo discorsivo ma come un valore (un numero, una lista o una mappa), pronto per essere usato in calcoli e condizioni.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Gli agenti vengono chiamati eseguendo programmi a riga di comando installati sul tuo computer (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI e così via).
Mynah non gestisce chiavi API; ogni programma si occupa del proprio login.

## 2. Installazione e prima esecuzione

Ti serve soltanto un compilatore C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Su Windows, compila con GCC (MinGW) o MSVC: `gcc -O2 -o mynah.exe mynah.c` oppure `cl /O2 /std:c11 /utf-8 mynah.c`.

Oppure scarica un programma già compilato per Linux, macOS o Windows dalla [pagina delle release](https://github.com/sogwon/mynah/releases).

Crea un file chiamato `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Ed eseguilo.

```sh
./mynah hello.myn
```

Le regole di base sono tre.

- Scrivi un'istruzione per riga. Non ci sono punti e virgola.
- Da `#` fino alla fine della riga è un commento.
- I nomi (variabili, funzioni) si possono scrivere in qualsiasi lingua, non solo con le lettere dell'alfabeto inglese.

## 3. Valori e variabili

Le variabili si creano con `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # cambia il valore
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

L'aritmetica e i confronti funzionano come ci si aspetta.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Per cambiare il genere di un valore, chiama il nome del tipo come se fosse una funzione.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil quando non si può leggere come numero
```

## 4. Stringhe

Le stringhe si scrivono tra virgolette doppie. Un'espressione dentro `${ }` inserisce il suo valore in quel punto.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Questi sono gli strumenti per le stringhe che userai di più.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (numero di caratteri)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Liste

Una lista contiene valori in ordine. Gli indici partono da 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 è il primo dalla fine)
print(fruits[9])               # nil — una posizione che non esiste è nil
fruits[0] = "grape"            # cambia il valore di una posizione esistente
print(len(fruits), "pear" in fruits)
```

Per modificare una lista, usa i metodi nella forma `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # aggiunge in fondo                      [3, 1, 2, 5]
queue.push([7, 1])         # aggiunge gli elementi di una lista     [3, 1, 2, 5, 7, 1]
print(queue.pop())         # toglie dalla fine → 1
print(queue.shift())       # toglie dall'inizio → 3
queue.remove(5)            # toglie tutti gli elementi il cui valore è 5
queue.sort()               # ordina dal valore più piccolo
print(queue)               # [1, 2, 7]
```

Tutti i metodi, con ciò che restituiscono, sono elencati nel [riferimento della grammatica](grammar.md).

## 6. Mappe

Una mappa contiene chiavi abbinate a valori. Le chiavi di testo letterale vanno tra virgolette.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — una chiave che non esiste è nil
person["city"] = "Seoul"       # inserisce un valore (se la chiave esiste, il suo valore cambia)
person["age"] += 1
print("age" in person, len(person))
```

**Un nome senza virgolette è una variabile.** Puoi tenere una chiave in una variabile e usarla.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # il valore della variabile 'subject', "math", è la chiave
print(grades[subject], grades["math"])     # 85 85
```

I metodi delle mappe hanno gli stessi nomi dei metodi delle liste.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # unisce le mappe. A parità di chiave, vince il valore successivo
settings.remove("bold")                    # toglie per chiave
settings.remove(["missing_key", "color"])  # toglie più chiavi. Quelle che non esistono vengono ignorate
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # ordina per chiave
print(scores)
scores.sort_by_value()         # ordina per valore
print(scores)
print(list(scores))            # la lista delle chiavi
```

## 7. Condizioni e cicli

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

`for` scorre un intervallo, una lista, una mappa o una stringa.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # una mappa scorre le sue chiavi
```

`while` ripete finché la condizione è vera. `break` esce dal ciclo e `continue` passa al giro successivo.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funzioni e tipi

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Se scrivi i tipi sui parametri e sul risultato, vengono controllati durante l'esecuzione. I punti che non annoti non vengono controllati.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int oppure nil
print(average([90, 85.5]), name, age)
```

Le altre notazioni di tipo sono elencate nel [riferimento della grammatica](grammar.md).

## 9. Interrogare un agente

### Dichiarazione

Dichiara gli agenti che usi **all'inizio del file**. Il primo dichiarato è l'agente predefinito.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # qualsiasi altro programma
```

### Chiamata

La chiamata ha la forma `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # ricevuta come stringa
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # un numero vero, quindi puoi fare subito i calcoli

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Ciò che sta dentro `/* */` non è un commento, ma il testo inviato all'agente. Può occupare più righe.
- `${expr}` dentro il testo viene sostituito dal suo valore. Liste e mappe vengono inserite come JSON.

Racchiudere una chiamata in una funzione la rende comoda da usare.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Interrogare più agenti contemporaneamente

Una chiamata a un agente può richiedere un po' di tempo. Se scrivi `async` davanti ad `ask`, l'agente parte e il tuo script passa alla riga successiva senza aspettare. Avviane diversi, poi aspettali tutti con `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # i due agenti lavorano contemporaneamente; qui si aspettano entrambi
print(len(pros), len(cons))      # da qui in poi sono normali liste
```

- Quello che `async ask` ti dà è un valore che non è ancora arrivato. Puoi tenerlo in una variabile, metterlo in una lista o passarlo a una tua funzione, e niente di tutto questo aspetta.
- Nel momento in cui lo usi davvero (ci fai un calcolo, lo stampi, lo verifichi in un `if`), Mynah aspetta prima la risposta. Quindi dimenticare `await` non dà un risultato sbagliato; `await` serve ad aspettarne diversi in un unico punto.
- `await` guarda anche dentro liste e mappe. In un ciclo, raccogli i valori in sospeso e aspetta la lista:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Gli agenti che modificano file nella stessa cartella nello stesso momento possono sovrascriversi a vicenda. Usa `async` per leggere e ragionare, oppure dai a ogni agente la propria cartella con l'opzione `dir`.

### Provarlo senza installare nulla

Il repository include degli agenti fittizi. Usali per provare il flusso senza un agente reale.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Input, argomenti e log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # legge una riga come stringa
let age = int(input("Age: "))        # convertilo per usarlo come numero
log("received", name, age)           # scrive solo nel file di log, non sullo schermo
sleep(0.5)                           # pausa di 0.5 secondi
print(date())                        # "2026-12-21 14:05:09", la data e l'ora locali
print(date("%Y/%m/%d"))              # "2026/12/21" (formato strftime)
let started = time()                 # secondi dal 1970, con decimali
print("took", time() - started, "s") # a differenza di clock(), conta anche il tempo di attesa
let due = parse_date("2026-12-31")   # secondi, o nil se non è una data
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 lunedì ... 7 domenica
let dice = rand(1, 6)                # un intero da 1 a 6
let team = ["A", "B", "C"]
team.shuffle()                       # ordine casuale, nella lista stessa
print(team.pick())                   # un elemento a caso
```

Quando l'input finisce, `input()` restituisce `nil`. Per leggere un testo passato con una pipe (`cat notes.txt | ./mynah count.myn`), leggi fino ad allora:

```mynah
let count = 0
let line = input()
while line != nil {                  # una riga vuota è "", quindi non ferma il ciclo
  count = count + 1
  line = input()
}
print("${count} lines")
```

Tutto ciò che compare sullo schermo durante un'esecuzione **viene scritto automaticamente anche nel file di log.**
Il file di log viene creato accanto allo script con lo stesso nome (`a.myn` → `a.log`), e puoi cambiarlo con `--log`.

## 11. Liberare le variabili

Quando hai finito con un valore di grandi dimensioni, puoi rimuovere la variabile con `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # da qui in poi, 'lines' non è più una variabile
gc()                     # quando vuoi riavere subito la memoria
print(count)
```

Anche senza `free`, le variabili create dentro un blocco scompaiono quando il blocco termina.

## 12. Eseguire script da Node.js o Python

Per usare uno script Mynah da un programma, per esempio un server web, usa il pacchetto Node.js da npm o il pacchetto Python da PyPI.
Ogni script viene eseguito in un proprio processo `mynah`. Il pacchetto gli passa l'input, raccoglie l'output, trasforma i fallimenti in errori e ferma lo script insieme agli agenti che ha avviato.

```sh
npm install mynah-node      # Node.js 18 o successivo
pip install mynah-python    # Python 3.8 o successivo
```

Lo script legge l'input con `from_json(input())` e stampa il risultato come JSON sull'ultima riga.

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

`stream` consegna ogni riga non appena viene stampata, e un `timeout` ferma uno script che dura troppo.
Passa ciò che inviano gli utenti come input, mai come codice. Per i dettagli, vedi il [pacchetto Node.js](../node/README.md) e il [pacchetto Python](../python/README.md).

## 13. Vedi anche

- [`examples/sample.myn`](../examples/sample.myn) — un esempio di pagella che riunisce in un unico programma ciò che questa guida tratta
- [`examples/features.myn`](../examples/features.myn) — brevi esempi per ogni funzionalità
- [riferimento della grammatica](grammar.md) — tutte le regole raccolte in tabelle
