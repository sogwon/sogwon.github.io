# Ghid Mynah

Acesta este un ghid pentru cei care folosesc Mynah pentru prima dată. Parcurgeți-l în ordine, de la început.
Dacă vreți doar să căutați rapid regulile, consultați [referința gramaticii](grammar.md).

## 1. Ce fel de limbaj este Mynah

Mynah este un mic limbaj de scripting în care **o întrebare adresată unui agent AI ocupă o singură linie de cod**.
Răspunsul agentului nu sosește ca text liber, ci ca o valoare, de exemplu un număr, o listă sau un dicționar, gata de folosit în calcule și condiții.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenții sunt apelați prin rularea unor programe în linie de comandă instalate pe calculatorul dumneavoastră (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI și altele).
Mynah nu gestionează chei API; fiecare program se ocupă de propria autentificare.

## 2. Instalarea și prima rulare

Aveți nevoie doar de un compilator C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Pe Windows, compilați cu GCC (MinGW) sau MSVC: `gcc -O2 -o mynah.exe mynah.c` sau `cl /O2 /std:c11 /utf-8 mynah.c`.

Sau descărcați un program gata compilat pentru Linux, macOS sau Windows de pe [pagina de versiuni](https://github.com/sogwon/mynah/releases).

Creați un fișier numit `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Și rulați-l.

```sh
./mynah hello.myn
```

Există trei reguli de bază.

- Scrieți o singură instrucțiune pe linie. Nu există punct și virgulă.
- De la `#` până la sfârșitul liniei este un comentariu.
- Numele (variabile, funcții) pot fi scrise în orice limbă, nu doar cu litere englezești.

## 3. Valori și variabile

Variabilele se creează cu `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # schimbă valoarea
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetica și comparațiile arată așa cum vă așteptați.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Pentru a schimba felul unei valori, apelați numele tipului ca pe o funcție.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil când nu poate fi citit ca număr
```

## 4. Șiruri de caractere

Șirurile se scriu între ghilimele duble. O expresie în interiorul `${ }` își pune valoarea în acel loc.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Acestea sunt instrumentele pentru șiruri pe care le veți folosi cel mai des.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (numărul de caractere)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Liste

O listă păstrează valorile în ordine. Indecșii se numără de la 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 este primul de la sfârșit)
print(fruits[9])               # nil — o poziție care nu există dă nil
fruits[0] = "grape"            # schimbă valoarea unei poziții existente
print(len(fruits), "pear" in fruits)
```

Pentru a modifica o listă, folosiți metode de forma `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # adaugă la sfârșit               [3, 1, 2, 5]
queue.push([7, 1])         # adaugă elementele unei liste    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # scoate de la sfârșit → 1
print(queue.shift())       # scoate de la început → 3
queue.remove(5)            # elimină toate elementele cu valoarea 5
queue.sort()               # sortează începând cu cea mai mică valoare
print(queue)               # [1, 2, 7]
```

Toate metodele, împreună cu ce returnează fiecare, sunt enumerate în [referința gramaticii](grammar.md).

## 6. Dicționare

Un dicționar păstrează chei asociate cu valori. Cheile date ca text literal se scriu între ghilimele.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — o cheie care lipsește dă nil
person["city"] = "Seoul"       # pune o valoare (dacă cheia există, valoarea ei se schimbă)
person["age"] += 1
print("age" in person, len(person))
```

**Un nume fără ghilimele este o variabilă.** Puteți păstra o cheie într-o variabilă și o puteți folosi.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # cheia este valoarea variabilei 'subject', adică "math"
print(grades[subject], grades["math"])     # 85 85
```

Metodele dicționarelor au aceleași nume ca metodele listelor.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # unește dicționarele. La chei egale câștigă valoarea ulterioară
settings.remove("bold")                    # elimină după cheie
settings.remove(["missing_key", "color"])  # elimină mai multe chei. Cheile care lipsesc sunt ignorate
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # sortează după cheie
print(scores)
scores.sort_by_value()         # sortează după valoare
print(scores)
print(list(scores))            # lista cheilor
```

## 7. Condiții și bucle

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

`for` parcurge un interval, o listă, un dicționar sau un șir.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un dicționar este parcurs după chei
```

`while` se repetă cât timp condiția este adevărată. `break` iese din buclă, iar `continue` trece la următoarea iterație.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funcții și tipuri

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Dacă scrieți tipuri la parametri și la rezultat, ele sunt verificate la rulare. Locurile pe care nu le adnotați nu sunt verificate.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int sau nil
print(average([90, 85.5]), name, age)
```

Celelalte notații de tip sunt enumerate în [referința gramaticii](grammar.md).

## 9. Întrebări adresate unui agent

### Declarare

Declarați agenții pe care îi folosiți **la începutul fișierului**. Primul agent declarat este agentul implicit.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # orice alt program
```

### Apelare

Apelul are forma `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # primit ca șir
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # un număr adevărat, deci puteți calcula imediat

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Ce se află în interiorul `/* */` nu este un comentariu, ci textul trimis agentului. Se poate întinde pe mai multe linii.
- `${expr}` din interiorul textului este înlocuit cu valoarea sa. Listele și dicționarele sunt inserate ca JSON.

Un apel devine comod de folosit dacă îl împachetați într-o funcție.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Întrebări adresate mai multor agenți deodată

Un singur apel către un agent poate dura ceva timp. Dacă scrieți `async` înaintea lui `ask`, agentul pornește, iar scriptul trece la linia următoare fără să aștepte. Porniți mai mulți, apoi așteptați-i pe toți cu `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # ambii agenți lucrează în același timp; aici se așteaptă amândoi
print(len(pros), len(cons))      # de aici încolo sunt liste obișnuite
```

- Ceea ce vă dă `async ask` este o valoare care nu a sosit încă. O puteți păstra într-o variabilă, o puteți pune într-o listă sau o puteți transmite propriei funcții, iar nimic din toate acestea nu așteaptă.
- În clipa în care o folosiți efectiv (calculați cu ea, o afișați, o testați într-un `if`), Mynah așteaptă mai întâi răspunsul. Așadar, dacă uitați `await`, rezultatul nu devine greșit; `await` servește la a aștepta mai multe valori într-un singur loc.
- `await` se uită și în interiorul listelor și al dicționarelor. Într-o buclă, adunați valorile în așteptare și așteptați lista:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agenții care modifică în același timp fișiere din același dosar își pot suprascrie munca unii altora. Folosiți `async` pentru citit și gândit sau dați fiecărui agent propriul dosar cu opțiunea `dir`.

### Încercare fără a instala nimic

Depozitul include agenți simulați. Folosiți-i pentru a încerca fluxul fără un agent real.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Intrare, argumente și jurnalizare

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # citește o linie ca șir
let age = int(input("Age: "))        # conversie, pentru a o folosi ca număr
log("received", name, age)           # scrie doar în fișierul jurnal, nu pe ecran
sleep(0.5)                           # pauză de 0.5 secunde
print(date())                        # "2026-12-21 14:05:09", data și ora locale
print(date("%Y/%m/%d"))              # "2026/12/21" (format strftime)
let started = time()                 # secunde din 1970, cu zecimale
print("took", time() - started, "s") # spre deosebire de clock(), include și timpul de așteptare
let due = parse_date("2026-12-31")   # secunde, sau nil dacă nu este o dată
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 luni ... 7 duminică
let dice = rand(1, 6)                # un număr întreg de la 1 la 6
let team = ["A", "B", "C"]
team.shuffle()                       # ordine aleatoare, pe loc
print(team.pick())                   # un element la întâmplare
```

Când intrarea se termină, `input()` returnează `nil`. Pentru a citi un text primit printr-un pipe (`cat notes.txt | ./mynah count.myn`), citește până atunci:

```mynah
let count = 0
let line = input()
while line != nil {                  # o linie goală este "", deci nu oprește bucla
  count = count + 1
  line = input()
}
print("${count} lines")
```

Tot ce apare pe ecran în timpul unei rulări este **scris automat și în fișierul jurnal.**
Fișierul jurnal este creat lângă script, cu același nume (`a.myn` → `a.log`), și îl puteți schimba cu `--log`.

## 11. Eliberarea variabilelor

Când ați terminat cu o valoare mare, puteți elimina variabila cu `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # de aici înainte, 'lines' nu mai este o variabilă
gc()                     # când vreți memoria înapoi imediat
print(count)
```

Chiar și fără `free`, variabilele create în interiorul unui bloc dispar când blocul se termină.

## 12. Rularea scripturilor din Node.js sau Python

Pentru a folosi un script Mynah dintr-un program, de exemplu un server web, folosește pachetul Node.js de pe npm sau pachetul Python de pe PyPI.
Fiecare script rulează în propriul proces `mynah`. Pachetul îi transmite intrarea, îi colectează ieșirea, transformă eșecurile în erori și oprește scriptul împreună cu agenții pe care i-a pornit.

```sh
npm install mynah-node      # Node.js 18 sau mai nou
pip install mynah-python    # Python 3.8 sau mai nou
```

Scriptul își citește intrarea cu `from_json(input())` și afișează rezultatul ca JSON pe ultima linie.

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

`stream` predă fiecare linie imediat ce este afișată, iar un `timeout` oprește un script care durează prea mult.
Transmite ce trimit utilizatorii ca intrare, niciodată ca cod. Pentru detalii, vezi [pachetul Node.js](../node/README.md) și [pachetul Python](../python/README.md).

## 13. Vedeți și

- [`examples/sample.myn`](../examples/sample.myn) — un exemplu de carnet de note care adună într-un singur program ce acoperă acest ghid
- [`examples/features.myn`](../examples/features.myn) — exemple scurte pentru fiecare funcționalitate
- [referința gramaticii](grammar.md) — toate regulile adunate în tabele
