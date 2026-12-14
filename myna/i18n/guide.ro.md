# Ghid Myna

Acesta este un ghid pentru cei care folosesc Myna pentru prima dată. Parcurgeți-l în ordine, de la început.
Dacă vreți doar să căutați rapid regulile, consultați [referința gramaticii](grammar.md).

## 1. Ce fel de limbaj este Myna

Myna este un mic limbaj de scripting în care **o întrebare adresată unui agent AI ocupă o singură linie de cod**.
Răspunsul agentului nu sosește ca text liber, ci ca o valoare, de exemplu un număr, o listă sau un dicționar, gata de folosit în calcule și condiții.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenții sunt apelați prin rularea unor programe în linie de comandă instalate pe calculatorul dumneavoastră (Claude Code, Codex CLI, Gemini CLI și altele).
Myna nu gestionează chei API; fiecare program se ocupă de propria autentificare.

## 2. Instalarea și prima rulare

Aveți nevoie doar de un compilator C.

```sh
cc -O2 -o myna myna.c -lm
```

Creați un fișier numit `hello.myn`:

```myna
print("Hello, Myna!")
```

Și rulați-l.

```sh
./myna hello.myn
```

Există trei reguli de bază.

- Scrieți o singură instrucțiune pe linie. Nu există punct și virgulă.
- De la `#` până la sfârșitul liniei este un comentariu.
- Numele (variabile, funcții) pot fi scrise în orice limbă, nu doar cu litere englezești.

## 3. Valori și variabile

Variabilele se creează cu `let`.

```myna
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

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Pentru a schimba felul unei valori, apelați numele tipului ca pe o funcție.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil când nu poate fi citit ca număr
```

## 4. Șiruri de caractere

Șirurile se scriu între ghilimele duble. O expresie în interiorul `${ }` își pune valoarea în acel loc.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Acestea sunt instrumentele pentru șiruri pe care le veți folosi cel mai des.

```myna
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

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 este primul de la sfârșit)
print(fruits[9])               # nil — o poziție care nu există dă nil
fruits[0] = "grape"            # schimbă valoarea unei poziții existente
print(len(fruits), "pear" in fruits)
```

Pentru a modifica o listă, folosiți metode de forma `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # adaugă la sfârșit               [3, 1, 2, 5]
queue.push([7, 1])         # adaugă elementele unei liste    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # scoate de la sfârșit → 1
print(queue.shift())       # scoate de la început → 3
queue.remove(5)            # elimină toate elementele cu valoarea 5
queue.sort()               # sortează începând cu cea mai mică valoare
print(queue)               # [1, 2, 7]
```

De reținut:

- Listele nu pot fi unite cu `+`. Folosiți `push`.
- Când `push` primește o listă, elementele ei sunt adăugate unul câte unul. Pentru a adăuga întreaga listă ca un singur element, împachetați-o încă o dată: `table.push([[1, 2]])`.
- `pop()` sau `shift()` pe o listă goală dă `nil`.

## 6. Dicționare

Un dicționar păstrează chei asociate cu valori. Cheile date ca text literal se scriu între ghilimele.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — o cheie care lipsește dă nil
person["city"] = "Seoul"       # pune o valoare (dacă cheia există, valoarea ei se schimbă)
person["age"] += 1
print("age" in person, len(person))
```

**Un nume fără ghilimele este o variabilă.** Puteți păstra o cheie într-o variabilă și o puteți folosi.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # cheia este valoarea variabilei 'subject', adică "math"
print(grades[subject], grades["math"])     # 85 85
```

Metodele dicționarelor au aceleași nume ca metodele listelor.

```myna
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

Un text care coincide cu un cuvânt rezervat, cum ar fi `if`, `list` sau `string`, nu poate fi folosit drept cheie.

## 7. Condiții și bucle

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

`for` parcurge un interval, o listă, un dicționar sau un șir.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un dicționar este parcurs după chei
```

`while` se repetă cât timp condiția este adevărată. `break` iese din buclă, iar `continue` trece la următoarea iterație.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funcții și tipuri

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Dacă scrieți tipuri la parametri și la rezultat, ele sunt verificate la rulare. Locurile pe care nu le adnotați nu sunt verificate.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int sau nil
print(average([90, 85.5]), name, age)
```

| Adnotare de tip | Semnificație |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipuri de bază |
| `[string]` | O listă de șiruri |
| `{name: string, age: int}` | Un dicționar care are aceste chei (într-un tip, cheile se scriu fără ghilimele) |
| `["positive", "negative"]` | Unul dintre aceste șiruri |
| `int?` | `int` sau `nil` |

Dacă un tip nu se potrivește, rularea se oprește și vă spune ce a fost greșit.

## 9. Întrebări adresate unui agent

### Declarare

Declarați agenții pe care îi folosiți **la începutul fișierului**. Primul agent declarat este agentul implicit.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # orice alt program
```

Opțiunile sunt `cmd` (executabilul), `args`, `model`, `system` (promptul de sistem) și `dir` (dosarul de lucru),
iar `claude` are în plus `tools`, `permission` și `bare`.

### Apelare

Apelul are forma `ask(name) -> type /* prompt */`.

```myna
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

- Dacă lăsați numele gol, ca în `ask()`, întrebarea ajunge la agentul implicit.
- Dacă scrieți `-> type`, primiți o valoare de această formă; dacă îl omiteți, primiți un șir.
- Ce se află în interiorul `/* */` nu este un comentariu, ci textul trimis agentului. Se poate întinde pe mai multe linii.
- `${expr}` din interiorul textului este înlocuit cu valoarea sa. Listele și dicționarele sunt inserate ca JSON.
- `ask` poate fi folosit oriunde este nevoie de o valoare: `if ask() -> bool /* ... */ { ... }`.

Un apel devine comod de folosit dacă îl împachetați într-o funcție.

```myna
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

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # ambii agenți lucrează în același timp; aici se așteaptă amândoi
print(len(pros), len(cons))      # de aici încolo sunt liste obișnuite
```

- Ceea ce vă dă `async ask` este o valoare care nu a sosit încă. O puteți păstra într-o variabilă, o puteți pune într-o listă sau o puteți transmite propriei funcții, iar nimic din toate acestea nu așteaptă.
- În clipa în care o folosiți efectiv (calculați cu ea, o afișați, o testați într-un `if`), Myna așteaptă mai întâi răspunsul. Așadar, dacă uitați `await`, rezultatul nu devine greșit; `await` servește la a aștepta mai multe valori într-un singur loc.
- `await` se uită și în interiorul listelor și al dicționarelor. Într-o buclă, adunați valorile în așteptare și așteptați lista:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Pentru a refolosi o variabilă, atribuiți-i pur și simplu din nou, fără `let`: `pros = async ask() -> [string] /* ... */`.
- Dacă un agent eșuează, eroarea apare la linia în care se așteaptă valoarea lui.
- Cel mult 8 agenți rulează în același timp; următorul `async ask` așteaptă un loc liber. Agenții care încă rulează când se termină scriptul sunt opriți.
- Agenții care modifică în același timp fișiere din același dosar își pot suprascrie munca unii altora. Folosiți `async` pentru citit și gândit sau dați fiecărui agent propriul dosar cu opțiunea `dir`.

### Încercare fără a instala nimic

Depozitul include agenți simulați. Folosiți-i pentru a încerca fluxul fără un agent real.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Intrare, argumente și jurnalizare

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # citește o linie. Întotdeauna un șir
let age = int(input("Age: "))        # conversie, pentru a o folosi ca număr
log("received", name, age)           # scrie doar în fișierul jurnal, nu pe ecran
sleep(0.5)                           # pauză de 0.5 secunde
```

Tot ce apare pe ecran în timpul unei rulări este **scris automat și în fișierul jurnal.**
Fișierul jurnal este creat lângă script, cu același nume (`a.myn` → `a.log`), și îl puteți schimba cu `--log`.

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

- Ieșirea lui `print`, textul de solicitare și datele introduse la `input`, precum și mesajele de eroare sunt înregistrate exact așa cum au apărut pe ecran.
- Un prompt trimis unui agent este înregistrat ca `[ask]`, cel mult 100 de caractere, iar rezultatul returnat ca `[answer]`.
- Fișierul nu este golit la fiecare rulare; ieșirea nouă este adăugată la sfârșit.

## 11. Eliberarea variabilelor

Când ați terminat cu o valoare mare, puteți elimina variabila cu `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # de aici înainte, 'lines' nu mai este o variabilă
gc()                     # când vreți memoria înapoi imediat
print(count)
```

Chiar și fără `free`, variabilele create în interiorul unui bloc dispar când blocul se termină.

## 12. Vedeți și

- [`examples/sample.myn`](../examples/sample.myn) — un exemplu de carnet de note care adună într-un singur program ce acoperă acest ghid
- [`examples/features.myn`](../examples/features.myn) — exemple scurte pentru fiecare funcționalitate
- [referința gramaticii](grammar.md) — toate regulile adunate în tabele
