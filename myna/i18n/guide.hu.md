# Myna útmutató

Ez az útmutató azoknak szól, akik először használják a Mynát. Haladj végig rajta sorban, az elejétől.
Ha csak a szabályokat szeretnéd gyorsan megnézni, lásd a [nyelvtani referenciát](grammar.md).

## 1. Milyen nyelv a Myna

A Myna egy kis szkriptnyelv, amelyben **egy AI-ágens megkérdezése egyetlen kódsor**.
Az ágens válasza nem folyó szövegként, hanem értékként érkezik (például számként, listaként vagy leképezésként), így rögtön használható számításokban és feltételekben.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Az ágensek hívása a gépedre telepített parancssori programok (Claude Code, Codex CLI, Gemini CLI stb.) futtatásával történik.
A Myna nem kezel API-kulcsokat; a bejelentkezésről mindegyik program maga gondoskodik.

## 2. Telepítés és az első futtatás

Csak egy C fordítóra van szükséged.

```sh
cc -O2 -o myna myna.c -lm
```

Hozz létre egy `hello.myn` nevű fájlt:

```myna
print("Hello, Myna!")
```

Majd futtasd.

```sh
./myna hello.myn
```

Három alapszabály van.

- Soronként egy utasítást írj. Pontosvessző nincs.
- A `#` jeltől a sor végéig megjegyzés áll.
- A nevek (változók, függvények) bármilyen nyelven írhatók, nem csak angol betűkkel.

## 3. Értékek és változók

Változót a `let` kulcsszóval hozol létre.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # az érték módosítása
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

A számtani és az összehasonlító műveletek úgy működnek, ahogy várnád.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Egy érték fajtájának megváltoztatásához hívd meg a típus nevét függvényként.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — ha nem olvasható számként, az eredmény nil
```

## 4. Sztringek

A sztringeket dupla idézőjelek közé írjuk. A `${ }` belsejébe írt kifejezés értéke azon a helyen kerül a szövegbe.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Ezeket a sztringkezelő eszközöket fogod a leggyakrabban használni.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (a karakterek száma)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listák

A lista sorrendben tárolja az értékeket. Az indexek 0-tól számítanak.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 a hátulról számított első)
print(fruits[9])               # nil — a nem létező hely értéke nil
fruits[0] = "grape"            # meglévő hely értékének módosítása
print(len(fruits), "pear" in fruits)
```

Lista módosításához `list.name(...)` alakú metódusokat használj.

```myna
let queue = [3, 1, 2]
queue.push(5)              # hozzáfűzés a végéhez               [3, 1, 2, 5]
queue.push([7, 1])         # egy lista elemeinek hozzáfűzése    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # eltávolítás a végéről → 1
print(queue.shift())       # eltávolítás az elejéről → 3
queue.remove(5)            # minden 5 értékű elem eltávolítása
queue.sort()               # rendezés a legkisebb értéktől
print(queue)               # [1, 2, 7]
```

Tudnivalók:

- Listákat nem lehet a `+` jellel összefűzni. Használd a `push` metódust.
- Ha a `push` listát kap, a benne lévő elemek egyenként kerülnek be. Ha az egész listát egyetlen elemként akarod betenni, csomagold be még egyszer: `table.push([[1, 2]])`.
- Üres listán a `pop()` és a `shift()` eredménye `nil`.

## 6. Leképezések

A leképezés (map) kulcs–érték párokat tárol. A szó szerinti szöveges kulcsok idézőjelbe kerülnek.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — a hiányzó kulcs értéke nil
person["city"] = "Seoul"       # érték beírása (ha a kulcs létezik, az értéke módosul)
person["age"] += 1
print("age" in person, len(person))
```

**Az idézőjel nélküli név változó.** A kulcsot változóban is tárolhatod, és úgy használhatod.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # a 'subject' változó értéke, a "math" lesz a kulcs
print(grades[subject], grades["math"])     # 85 85
```

A leképezések metódusainak neve megegyezik a listák metódusaiéval.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # leképezések egyesítése. Azonos kulcsnál a későbbi érték érvényes
settings.remove("bold")                    # eltávolítás kulcs alapján
settings.remove(["missing_key", "color"])  # több kulcs eltávolítása. A hiányzó kulcsok kimaradnak
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # rendezés kulcs szerint
print(scores)
scores.sort_by_value()         # rendezés érték szerint
print(scores)
print(list(scores))            # a kulcsok listája
```

Foglalt szóval megegyező szöveg, például `if`, `list` vagy `string`, nem használható kulcsként.

## 7. Feltételek és ciklusok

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

A `for` tartományon, listán, leképezésen vagy sztringen megy végig.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # a leképezés a kulcsain megy végig
```

A `while` addig ismétel, amíg a feltétel igaz. A `break` kilép a ciklusból, a `continue` pedig a következő körre lép.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Függvények és típusok

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Ha a paraméterekhez és az eredményhez típust írsz, azokat a rendszer futásidőben ellenőrzi. Ahol nincs típusjelölés, ott nincs ellenőrzés.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int vagy nil
print(average([90, 85.5]), name, age)
```

| Típusjelölés | Jelentés |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Alaptípusok |
| `[string]` | Sztringek listája |
| `{name: string, age: int}` | Olyan leképezés, amelyben megvannak ezek a kulcsok (típusban a kulcsok nem kapnak idézőjelet) |
| `["positive", "negative"]` | E sztringek egyike |
| `int?` | `int` vagy `nil` |

Ha egy típus nem egyezik, a futás leáll, és megmondja, mi volt a hiba.

## 9. Ágens megkérdezése

### Deklaráció

A használt ágenseket **a fájl elején** deklaráld. Az elsőként deklarált az alapértelmezett ágens.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # bármely más program
```

A beállítások: `cmd` (a futtatható program), `args`, `model`, `system` (rendszerprompt) és `dir` (munkamappa),
a `claude` esetében pedig még `tools`, `permission` és `bare`.

### Hívás

A hívás alakja: `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # sztringként érkezik
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # valódi szám, így azonnal számolhatsz vele

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Ha a nevet üresen hagyod, mint az `ask()` esetében, az alapértelmezett ágens kapja a kérdést.
- Ha megadod a `-> type` részt, ilyen alakú értéket kapsz; ha elhagyod, sztringet.
- A `/* */` közötti rész nem megjegyzés, hanem az ágensnek küldött szöveg. Több soros is lehet.
- A szövegben lévő `${expr}` helyére az értéke kerül. A listák és a leképezések JSON formában kerülnek be.
- Az `ask` bárhol használható, ahol értékre van szükség: `if ask() -> bool /* ... */ { ... }`.

Ha a hívást függvénybe csomagolod, kényelmesebben használható.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Több ágens megkérdezése egyszerre

Egy ágenshívás eltarthat egy ideig. Ha az `async` szót írod az `ask` elé, az ágens elindul, a szkript pedig várakozás nélkül a következő sorra lép. Indíts el többet, majd az `await` hívással várd meg mindet.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # a két ágens egyszerre dolgozik; itt várjuk meg mindkettőt
print(len(pros), len(cons))      # innentől közönséges listák
```

- Az `async ask` olyan értéket ad, amely még nem érkezett meg. Eltárolhatod változóban, beteheted listába, átadhatod saját függvénynek, és ezek egyike sem várakozik.
- Abban a pillanatban, amikor ténylegesen használod (számolsz vele, kiírod, `if` feltételben vizsgálod), a Myna előbb megvárja a választ. Ha tehát elfelejted az `await` hívást, attól még nem lesz hibás az eredmény; az `await` arra való, hogy egy helyen várj meg több értéket.
- Az `await` a listák és a leképezések belsejébe is benéz. Ciklusban gyűjtsd össze a függőben lévő értékeket, és a listát várd meg:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Ha újra fel akarsz használni egy változót, egyszerűen adj neki új értéket `let` nélkül: `pros = async ask() -> [string] /* ... */`.
- Ha egy ágens hibával leáll, a hiba abban a sorban jelenik meg, ahol a program az értékére vár.
- Egyszerre legfeljebb 8 ágens fut; a következő `async ask` szabad helyre vár. A szkript végén még futó ágenseket a Myna leállítja.
- Az ugyanabban a mappában egyszerre fájlokat módosító ágensek felülírhatják egymás munkáját. Az `async` szót olvasásra és gondolkodásra használd, vagy adj minden ágensnek saját mappát a `dir` beállítással.

### Kipróbálás telepítés nélkül

A tároló utánzat (mock) ágenseket is tartalmaz. Velük valódi ágens nélkül is kipróbálhatod a folyamatot.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Bemenet, argumentumok és naplózás

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # egy sor beolvasása. Mindig sztring
let age = int(input("Age: "))        # átalakítás, hogy számként használható legyen
log("received", name, age)           # csak a naplófájlba ír, a képernyőre nem
sleep(0.5)                           # szünet 0.5 másodpercig
```

Minden, ami futás közben megjelenik a képernyőn, **automatikusan a naplófájlba is bekerül.**
A naplófájl a szkript mellett, azonos néven jön létre (`a.myn` → `a.log`), és a `--log` kapcsolóval módosítható.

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

- A `print` kimenete, az `input` promptszövege és bemenete, valamint a hibaüzenetek pontosan úgy kerülnek a naplóba, ahogy a képernyőn megjelentek.
- Az ágensnek küldött prompt `[ask]` jelöléssel, legfeljebb 100 karakterig kerül a naplóba, a visszakapott eredmény pedig `[answer]` jelöléssel.
- A fájl nem ürül ki minden futáskor; az új kimenet a végéhez fűződik.

## 11. Változók felszabadítása

Ha végeztél egy nagy értékkel, a változót a `free` utasítással eltávolíthatod.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # innentől a 'lines' már nem változó
gc()                     # ha azonnal vissza akarod kapni a memóriát
print(count)
```

A blokkon belül létrehozott változók `free` nélkül is megszűnnek, amikor a blokk véget ér.

## 12. Lásd még

- [`examples/sample.myn`](../examples/sample.myn) — bizonyítványpélda, amely egyetlen programban foglalja össze az útmutató anyagát
- [`examples/features.myn`](../examples/features.myn) — rövid példák az egyes funkciókhoz
- [nyelvtani referencia](grammar.md) — minden szabály táblázatokba gyűjtve
