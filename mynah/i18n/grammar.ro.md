# Gramatica Mynah

Aceasta este gramatica completă a limbajului Mynah. Dacă sunteți la început, porniți de la [ghid](guide.md). Instalarea, modul de rulare și notele despre implementare se află în [README](../README.md).

## 1. Reguli de bază

- O instrucțiune pe linie, fără punct și virgulă. Blocurile folosesc `{ }`.
- Un comentariu ține de la `#` până la sfârșitul liniei.
- Identificatorii pot fi scriși în orice limbă, nu doar cu litere englezești.
- Apelurile se scriu întotdeauna cu paranteze: `f(x)`, `print(a, b)`, `ask()`.
- Parantezele, blocurile, adnotările de tip și șirurile din interiorul `${expr}` pot fi imbricate până la 256 de niveluri; o imbricare mai adâncă este o eroare de compilare.

## 2. Cuvinte rezervate

| Grup | Cuvinte rezervate |
|---|---|
| Declarare și eliberare | `agent` `let` `fn` `free` |
| Controlul fluxului | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Apeluri | `ask` `async` `print` |
| Valori | `true` `false` `nil` |
| Logică | `and` `or` `not` |
| Tipuri | `int` `number` `string` `bool` `any` `list` `map` |

Un cuvânt rezervat nu poate fi folosit ca nume de variabilă sau de funcție și nici drept cheie de dicționar.

## 3. Valori

| Fel | Notație |
|---|---|
| Număr | `42`, `3.5`, `-1` |
| Șir | `"text"` — `${expr}` inserează o valoare; un `${` literal se scrie `\$` |
| Valoare booleană, nimic | `true`, `false`, `nil` |
| Listă | `[1, 2, 3]` |
| Dicționar | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funcție | O funcție de primă clasă declarată cu `fn` (fără închideri) |

Cheile de dicționar sunt expresii obișnuite. Cheile date ca text literal se scriu între ghilimele, iar un nume fără ghilimele este citit ca variabilă: în `{subject: 85}` cheia este valoarea variabilei `subject`. Valorile care pot fi chei sunt șirurile, numerele și valorile booleene.

## 4. Variabile

```mynah
let x = 1
let name: string = "Minji"     # adnotarea de tip este opțională
x = 2
x += 1                         # += -= *= /=
free x                         # eliberare. Merge și free a, b
```

- `free` rupe legătura dintre o variabilă și valoarea ei. Memoria este recuperată la următoarea rulare a GC, dacă nimic altceva nu mai referă valoarea.
- Folosirea unei variabile eliberate este o eroare (eroare de compilare pentru variabilele locale, eroare la rulare pentru cele globale). Dacă o declarați din nou cu `let`, poate fi folosită iarăși.
- O variabilă locală poate fi eliberată doar în interiorul blocului în care a fost declarată. Variabilele globale pot fi eliberate oriunde.
- Funcțiile nu pot fi eliberate.
- Chiar și fără `free`, variabilele locale dispar când blocul lor se termină.

## 5. Operatori

| Grup | Operatori |
|---|---|
| Aritmetică | `+` `-` `*` `/` `%`, `-` unar |
| Concatenarea șirurilor | `"a" + value` |
| Comparație | `==` `!=` `<` `<=` `>` `>=` |
| Logică | `and` `or` `not` |
| Apartenență | `value in list`, `key in map`, `character in string` |

- `==` și `!=` compară conținutul listelor și al dicționarelor (la dicționare, ordinea cheilor nu contează).
- `+` și `-` nu pot fi folosite pe liste și dicționare. Acestea se modifică doar prin metode.

## 6. Acces cu paranteze drepte

Între parantezele drepte stă o expresie obișnuită. Pentru o listă scrieți indexul (începând de la 0), pentru un dicționar scrieți cheia.

```mynah
m["name"]                      # textul "name" este cheia
xs[0]   xs[-1]                 # numerele așa cum sunt
m[key_var]   xs[i]   xs[i + 1] # valoarea unei variabile sau a unei expresii
m["name"] = "value"            # scriere. Merg și += și celelalte
```

- `m[name]` folosește drept cheie valoarea variabilei `name`. Cheile date ca text literal se scriu între ghilimele.
- Nu există notația `m.name`. `${ }` nu se folosește în poziția de cheie (`${ }` se folosește doar în interiorul șirurilor și al prompturilor).
- Citirea unei poziții care nu există dă `nil` atât pentru liste, cât și pentru dicționare: `xs[99]`, `m["missing_key"]`. Punerea unei valori într-o poziție de listă care nu există (`xs[99] = 1`) este o eroare; pentru a adăuga, folosiți `xs.push(value)`.
- Nu puteți extrage un caracter dintr-un șir cu paranteze drepte. Folosiți `for character in string` sau `list(string)`.

## 7. Controlul fluxului

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # un interval
for x in a_list { ... }
for k in a_map { ... }         # parcurge cheile
for c in "string" { ... }      # parcurge caracterele
break
continue
```

## 8. Funcții

```mynah
fn add(a: int, b: int) -> int {        # adnotările de tip sunt opționale
  return a + b
}
print(add(1, 2))
```

## 9. Adnotări de tip

| Notație | Semnificație |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipuri de bază |
| `[T]` | O listă de T |
| `{key: T, ...}` | Un dicționar care are aceste chei. Cheile se scriu ca nume simple: `{name: string}`. Doar cheile care nu pot fi scrise ca nume se pun între ghilimele: `{"final score": int}` |
| `["a", "b"]` | Unul dintre aceste șiruri (scrieți cel puțin două) |
| `T?` | T sau `nil` |

- Tipurile se scriu în `let name: type`, la parametrii funcțiilor și în `-> return type`, precum și în `ask(...) -> type`.
- La rulare sunt verificate doar locurile pe care le adnotați.
- Nu există notația `"a"|"b"`.

## 10. Conversia de tip

Apelarea numelui unui tip ca pe o funcție convertește o valoare la acel tip.

| Apel | Rezultat |
|---|---|
| `string(value)` | Valoarea ca text. `string(29)` → `"29"` |
| `string(list, separator)` | Elementele unite cu separatorul. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Ca număr. Un șir care nu poate fi citit dă `nil`; `true`/`false` dau `1`/`0` |
| `int(value)` | Ca număr întreg, fără partea fracționară. `int("-2.9")` → `-2` |
| `bool(value)` | Doar `nil` și `false` dau `false`; orice altceva este `true` (și `0` și `""` sunt `true`) |
| `list(value)` | O listă este copiată, un șir devine caracterele sale, un dicționar devine cheile sale |
| `map(value)` | Un dicționar este copiat, o listă `[[key, value], ...]` devine dicționar |

- Valorile de un fel care nu poate fi convertit (`number([1])`, `list(3)` și așa mai departe) produc o eroare la rulare.
- Copiile sunt superficiale.
- `any` nu are funcție de conversie. Scrierea unui nume de tip singur, fără paranteze, este o eroare de compilare.

## 11. Metodele listelor și ale dicționarelor

Se apelează doar în forma `target.name(args)`. Toate, în afară de `pick`, modifică ținta pe loc.

| Apel | Ce face | Returnează |
|---|---|---|
| `xs.push(value)` | Adaugă la sfârșit | `xs` |
| `xs.push(list)` | Adaugă elementele la sfârșit | `xs` |
| `m.push(map)` | Unește dicționarele. La chei egale câștigă valoarea din dicționarul ulterior | `m` |
| `xs.remove(value)` | Elimină toate elementele egale cu această valoare | `xs` |
| `xs.remove([value, ...])` | Elimină toate valorile din listă | `xs` |
| `m.remove(key)` | Șterge perechea cheie:valoare după cheie | `m` |
| `m.remove([key, ...])` | Șterge cheile din listă | `m` |
| `xs.sort()` | Sortează după valoare | `xs` |
| `m.sort()` | Sortează după cheie | `m` |
| `m.sort_by_value()` | Sortează după valoare (la fel ca `sort()` pe o listă) | `m` |
| `xs.shift()` | Scoate de la început (doar liste) | Valoarea scoasă (`nil` dacă lista e goală) |
| `xs.pop()` | Scoate de la sfârșit (doar liste) | Valoarea scoasă (`nil` dacă lista e goală) |
| `xs.shuffle()` | Pune elementele într-o ordine aleatoare (doar liste) | `xs` |
| `xs.pick()` | Un element la întâmplare. Lista nu se schimbă (doar liste) | Elementul (`nil` dacă lista e goală) |

- Același nume face același lucru pe liste și pe dicționare: `push` adaugă, `remove` elimină, `sort` sortează.
- Singurul mod de a pune o singură pereche cheie:valoare într-un dicționar este `m["key"] = value`. Nu există `m.set` sau `m.add`.
- Toate, în afară de `shift`, `pop` și `pick`, returnează ținta, deci apelurile pot fi înlănțuite: `m.push({"a": 1}).remove("b")`.
- Când `push` sau `remove` primește o listă, tratează întotdeauna elementele ei unul câte unul. Pentru a trata lista însăși ca pe un singur element, împachetați-o încă o dată: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` pur și simplu ignoră valorile care lipsesc, cheile care lipsesc și valorile care nu pot fi chei (`nil` și altele). Într-un argument de metodă, cheia este o valoare, deci scrieți-o ca șir: `m.remove("name")`.
- Ordinea de sortare este valori booleene < numere < șiruri < orice altceva, iar valorile egale își păstrează ordinea inițială. `nil`, listele, dicționarele și funcțiile se adună la sfârșit, în ordinea lor inițială.
- După punct pot urma doar aceste metode. Numele metodelor nu sunt cuvinte rezervate, deci pot fi folosite ca nume de variabile.
- Lista cheilor unui dicționar se obține cu `list(m)`.

Cazuri care sunt erori la rulare:

| Apel | Eroare la rulare |
|---|---|
| `push` | Ținta nu este nici listă, nici dicționar; un dicționar a primit o valoare care nu este dicționar |
| `remove` `sort` `sort_by_value` | Ținta nu este nici listă, nici dicționar |
| `shift` `pop` `shuffle` `pick` | Ținta nu este o listă |

Un nume de metodă necunoscut, un număr greșit de argumente și `xs.shift` fără paranteze sunt erori de compilare.

## 12. Funcții încorporate

| Funcție | Ce face |
|---|---|
| `print(value, ...)` | Afișează valorile pe o linie |
| `len(value)` | Numărul de caractere dintr-un șir, numărul de elemente dintr-o listă sau dintr-un dicționar |
| `type(value)` | Numele tipului, ca șir |
| `split(string, separator)` | O listă cu bucățile șirului |
| `args()` | Argumentele scrise la lansare după numele scriptului (o listă de șiruri) |
| `input()`, `input(prompt text)` | Citește o linie în timpul rulării, ca șir fără sfârșitul de linie. O linie goală este `""`; la sfârșitul intrării, `nil` |
| `log(value, ...)` | Scrie o linie doar în fișierul jurnal, fără a o afișa pe ecran |
| `sleep(seconds)` | Pauză pe durata dată. Sunt permise fracții |
| `await(value, ...)` | Așteaptă fiecare `async ask` în așteptare dintre valori, inclusiv pe cele din interiorul listelor și al dicționarelor. Returnează `nil` |
| `to_json(value)`, `from_json(string)` | Convertește în JSON, citește JSON |
| `gc()` | Rulează GC imediat |
| `time()` | Ora curentă în secunde de la 1970-01-01 UTC, cu zecimale. Continuă să avanseze în timpul `sleep` și `ask`, deci folosiți-o pentru a măsura cât a durat ceva |
| `date()`, `date(format)`, `date(format, time)` | Data și ora locale ca șir, acum sau la momentul dat (în secunde, ca de la `time()`): `"2026-12-21 14:05:09"`. Formatul folosește conversiile strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` nu este permis) |
| `datetime()`, `datetime(time)` | Data și ora locale împărțite într-un dicționar: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` este de la 1 (luni) la 7 (duminică); `yearday` este 1 pe 1 ianuarie |
| `timestamp(map)` | Inversul lui `datetime`: din dicționar în secunde. `year` este obligatoriu; `month` și `day` sunt implicit 1, restul 0. Valorile din afara intervalului se reportează: `"month": 13` este ianuarie al anului următor. `weekday` și `yearday` sunt ignorate; orice altă cheie este o eroare |
| `parse_date(string)` | Citește `"2026-12-22"`, `"2026-12-22 14:05"` sau `"2026-12-22 14:05:09"` (merge și `T` în locul spațiului) ca oră locală și returnează secundele. `nil` dacă textul are altă formă sau indică o zi care nu există |
| `rand()`, `rand(a, b)` | Un număr aleator de la 0 până la 1 (fără 1); un număr întreg aleator de la `a` la `b`, ambele incluse. Nu este pentru parole sau chei |
| `seed(n)` | Fixează secvența aleatoare cu un număr întreg, astfel încât o rulare să poată fi repetată. Aceeași sămânță dă aceleași numere pe orice sistem de operare. Fără ea, fiecare rulare diferă |
| `clock()` `sqrt(x)` `floor(x)` | Timpul de procesor folosit de program (secunde), rădăcina pătrată, rotunjire în jos |

Orele sunt numere: secunde de la 1970-01-01 UTC. Adunați secunde pentru a muta o oră (`time() + 86400` este cu o zi mai târziu); pentru a păstra aceeași oră de pe ceas la trecerea la ora de vară sau de iarnă, treceți printr-un dicționar: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Funcționează orele din 1970 până în 3000; celelalte sunt o eroare la rulare (`parse_date` returnează `nil`).

### Fișierul jurnal

Tot ce trece pe ecran în timpul unei rulări este scris ca atare și în fișierul jurnal. Data și ora apar doar pe liniile de început și de sfârșit.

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

| Ce se înregistrează | Cum apare în jurnal |
|---|---|
| Ieșirea lui `print()` | La fel ca pe ecran |
| `input()` | Ca pe ecran, textul introdus imediat după solicitare: `Name: Minji` |
| Erori de compilare, erori la rulare | La fel ca pe ecran (inclusiv urma apelurilor) |
| `log(value, ...)` | Valorile pe o linie. Nu apar pe ecran, sunt înregistrate doar în jurnal |
| Promptul trimis unui agent | `[ask] agent-name: prompt` — doar primele 100 de caractere, urmate de `…` dacă este mai lung (sfârșiturile de linie devin spații) |
| Rezultatul returnat de un agent | `[answer] agent-name: result` (integral) |
| `async ask` | Aceleași două linii, cu un număr de ordine: `[ask #3] agent-name: prompt` când pornește, `[answer #3] agent-name: result` când este așteptată valoarea |

- Fiecare rulare începe cu `# script-file-name` și `(yyyy-mm-dd hh:mm:ss start)` și se termină cu `(yyyy-mm-dd hh:mm:ss end)`, cu linii goale între ele. Linia de sfârșit este scrisă chiar și când rularea se termină cu o eroare.
- Fișierul jurnal se stabilește la lansare cu `--log path`. Dacă nu o faceți, este numele scriptului cu `.myn` înlocuit de `.log` (`a.myn` → `a.log`).
- Fișierul nu este golit la fiecare rulare; ieșirea nouă este adăugată la sfârșit.
- Un fișier jurnal nou poate fi citit doar de proprietarul lui, deoarece conține prompturi și răspunsuri. Jurnalul implicit nu este deschis printr-o legătură simbolică (altfel, o legătură plasată lângă script ar putea redirecționa ieșirea în alt fișier); o cale dată cu `--log` este urmată chiar dacă este o legătură, deci `--log /dev/stderr` funcționează.
- Dacă fișierul jurnal nu poate fi deschis, Mynah anunță acest lucru o dată și continuă să ruleze fără jurnalizare (apelarea directă a lui `log()` este atunci o eroare la rulare).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' încheie opțiunile: următorul argument este scriptul chiar dacă începe cu '-'
```

## 13. Agenți

Declarați agenții pe care îi folosiți cu `agent` la începutul fișierului și apelați-i cu `ask`.

```mynah
agent claude                                      # primul agent declarat este agentul implicit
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

| Tip | Comanda pe care o rulează | Cum este primit rezultatul |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Ieșire JSON; tipul este transmis cu `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Ieșirea standard |
| `gemini` | Gemini CLI: `gemini -p prompt` | Ieșirea standard |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Ieșirea standard |
| `cli` | Orice alt program: `cmd [args...] prompt` | Ieșirea standard |

- Agenții se declară înaintea oricărei alte instrucțiuni. Fiecare tip funcționează rulând un program în linie de comandă, fără a trece printr-un shell, așa că un prompt este sigur indiferent ce caractere conține.
- Pe Windows, un program instalat cu npm (un fișier `.cmd`) este pornit direct, fără linia de comandă a sistemului. Orice alt fișier batch este rulat de linia de comandă a sistemului, cu promptul pus între ghilimele astfel încât niciun caracter din el să nu acționeze ca o comandă; un prompt cu sfârșituri de linie nu poate fi transmis unui asemenea fișier.
- Opțiunile se scriu ca literali (un șir, `true`/`false` sau o listă de șiruri). Comune: `cmd` (executabilul; obligatorie pentru `cli`), `args` (argumente suplimentare în linia de comandă), `model`, `system` (promptul de sistem), `dir` (directorul de lucru). Doar pentru `claude`: `tools` (instrumentele permise), `permission`. `cli` nu are opțiunea `model`.
- Pentru tipurile care răspund pe ieșirea standard, `-> type` adaugă la sfârșitul promptului o instrucțiune JSON Schema, iar JSON-ul este extras din textul returnat. `system` este pus înaintea promptului.
- Dacă lăsați gol numele din `ask(name)`, se folosește agentul implicit. Parantezele nu pot fi omise.
- Dacă omiteți `-> type`, răspunsul vine ca șir. Valoarea returnată este verificată față de tip.
- Ce se află în interiorul `/* */` nu este un comentariu, ci promptul. Se poate întinde pe mai multe linii; liniile goale de la început și de la sfârșit și indentarea comună sunt eliminate.
- `${expr}` din interiorul unui prompt inserează valoarea în acel loc (listele și dicționarele ca JSON). Scrieți un `${` literal ca `\$`, iar un `*/` care nu închide blocul ca `\*/`.
- `ask` este o expresie, deci poate fi folosit oriunde: în `let`, `if`, `return` sau într-un argument de funcție. Folosirea lui `agent` acolo unde se așteaptă o expresie este o eroare de compilare.

### Apeluri asincrone

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regulă | Detalii |
|---|---|
| `async ask(...)` | Pornește agentul și returnează imediat o valoare în așteptare. După `async` poate urma doar un apel `ask` |
| `await(value, ...)` | Așteaptă fiecare valoare în așteptare dintre argumente, inclusiv pe cele din interiorul listelor și al dicționarelor |
| Folosirea unei valori în așteptare | Aritmetica, comparația, `print`, `if`, indexarea, precum și funcțiile încorporate și metodele o așteaptă și continuă cu rezultatul |
| Mutarea unei valori în așteptare | Atribuirea, literalii de listă și de dicționar, argumentele propriilor funcții, `return`, `push`, `pop`, `shift` nu așteaptă. `len(xs)` așteaptă doar dacă `xs` însuși este în așteptare |
| Erori | Un agent care a eșuat sau un răspuns care nu se potrivește cu `-> type` produce eroarea la rulare acolo unde este așteptată valoarea |
| Adnotări de tip | O valoare în așteptare trece de adnotarea unei variabile sau a unui parametru; răspunsul este verificat față de propriul `-> type` al apelului ask atunci când sosește |
| Limită | Cel mult 8 agenți rulează simultan; un `async ask` suplimentar așteaptă ca unul dintre ei să se termine |
| Apeluri ask nefolosite | Un apel ask la care nu se mai referă nimic este oprit când GC îl eliberează, iar apelurile ask care încă rulează la sfârșitul scriptului sunt oprite |
