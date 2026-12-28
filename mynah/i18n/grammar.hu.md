# Mynah nyelvtan

Ez a Mynah nyelv teljes nyelvtana. Ha még új vagy, kezdd az [útmutatóval](guide.md). A telepítés, a futtatás módja és a megvalósítással kapcsolatos megjegyzések a [README](../README.md) fájlban találhatók.

## 1. Alapszabályok

- Soronként egy utasítás, pontosvessző nélkül. A blokkokat `{ }` jelöli.
- A megjegyzés a `#` jeltől a sor végéig tart.
- Az azonosítók bármilyen nyelven írhatók, nem csak angol betűkkel.
- A hívásokhoz mindig zárójel kell: `f(x)`, `print(a, b)`, `ask()`.
- A zárójelek, a blokkok, a típusjelölések és a `${expr}` belsejében lévő sztringek legfeljebb 256 szint mélységig ágyazhatók egymásba; a mélyebb egymásba ágyazás fordítási hiba.

## 2. Foglalt szavak

| Csoport | Foglalt szavak |
|---|---|
| Deklarálás és felszabadítás | `agent` `let` `fn` `free` |
| Vezérlés | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Hívások | `ask` `async` `print` |
| Értékek | `true` `false` `nil` |
| Logika | `and` `or` `not` |
| Típusok | `int` `number` `string` `bool` `any` `list` `map` |

Foglalt szó nem használható változó- vagy függvénynévként, és leképezés kulcsaként sem.

## 3. Értékek

| Fajta | Jelölés |
|---|---|
| Szám | `42`, `3.5`, `-1` |
| Sztring | `"text"` — a `${expr}` értéket szúr be; a szó szerinti `${` írásmódja `\$` |
| Logikai érték, semmi | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Leképezés | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Függvény | `fn` kulcsszóval deklarált elsőrendű függvény (lezárások nincsenek) |

A leképezés kulcsai közönséges kifejezések. A szó szerinti szöveges kulcsok idézőjelet kapnak, az idézőjel nélküli név pedig változóként értelmeződik: a `{subject: 85}` esetében a kulcs a `subject` változó értéke. Kulcs lehet sztring, szám és logikai érték.

## 4. Változók

```mynah
let x = 1
let name: string = "Minji"     # a típusjelölés elhagyható
x = 2
x += 1                         # += -= *= /=
free x                         # felszabadítás. free a, b is működik
```

- A `free` megszünteti a kapcsolatot a változó és az értéke között. A memória a következő GC során szabadul fel, ha semmi más nem hivatkozik az értékre.
- Felszabadított változó használata hiba (helyi változónál fordítási, globális változónál futásidejű hiba). Ha `let` utasítással újra deklarálod, ismét használható.
- Helyi változó csak abban a blokkban szabadítható fel, ahol deklarálták. Globális változó bárhol felszabadítható.
- Függvények nem szabadíthatók fel.
- A helyi változók `free` nélkül is megszűnnek, amikor a blokkjuk véget ér.

## 5. Operátorok

| Csoport | Operátorok |
|---|---|
| Számtani | `+` `-` `*` `/` `%`, egyoperandusú `-` |
| Sztringösszefűzés | `"a" + value` |
| Összehasonlítás | `==` `!=` `<` `<=` `>` `>=` |
| Logika | `and` `or` `not` |
| Tartalmazás | `value in list`, `key in map`, `character in string` |

- Az `==` és a `!=` a listák és a leképezések tartalmát hasonlítja össze (leképezéseknél a kulcsok sorrendje nem számít).
- A `+` és a `-` nem használható listákon és leképezéseken. Ezek csak metódusokkal módosíthatók.

## 6. Hozzáférés szögletes zárójellel

A szögletes zárójelbe közönséges kifejezés kerül. Listánál az indexet (0-tól kezdve), leképezésnél a kulcsot írd.

```mynah
m["name"]                      # a "name" szöveg a kulcs
xs[0]   xs[-1]                 # számok, ahogy vannak
m[key_var]   xs[i]   xs[i + 1] # változó vagy kifejezés értéke
m["name"] = "value"            # írás. A += és társai is működnek
```

- Az `m[name]` a `name` változó értékét használja kulcsként. A szó szerinti szöveges kulcsok idézőjelet kapnak.
- `m.name` jelölés nincs. A `${ }` kulcs helyén nem használható (a `${ }` csak sztringekben és promptokban használatos).
- Nem létező hely olvasása listánál és leképezésnél egyaránt `nil` értéket ad: `xs[99]`, `m["missing_key"]`. Érték beírása egy lista nem létező helyére (`xs[99] = 1`) hiba; hozzáfűzéshez használd ezt: `xs.push(value)`.
- Sztringből nem lehet szögletes zárójellel karaktert kivenni. Használd a `for character in string` vagy a `list(string)` formát.

## 7. Vezérlés

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # tartomány
for x in a_list { ... }
for k in a_map { ... }         # a kulcsokon megy végig
for c in "string" { ... }      # a karaktereken megy végig
break
continue
```

## 8. Függvények

```mynah
fn add(a: int, b: int) -> int {        # a típusjelölések elhagyhatók
  return a + b
}
print(add(1, 2))
```

## 9. Típusjelölések

| Jelölés | Jelentés |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Alaptípusok |
| `[T]` | T típusú elemek listája |
| `{key: T, ...}` | Olyan leképezés, amelyben megvannak ezek a kulcsok. A kulcsokat puszta névként írjuk: `{name: string}`. Csak a névként nem írható kulcsok kapnak idézőjelet: `{"final score": int}` |
| `["a", "b"]` | E sztringek egyike (legalább kettőt írj) |
| `T?` | T vagy `nil` |

- Típus írható a `let name: type` alakban, a függvényparamétereknél és a `-> return type` részben, valamint az `ask(...) -> type` alakban.
- Futásidőben csak a típusjelöléssel ellátott helyek ellenőrződnek.
- `"a"|"b"` jelölés nincs.

## 10. Típuskonverzió

Ha egy típus nevét függvényként hívod meg, az értéket arra a típusra alakítja.

| Hívás | Eredmény |
|---|---|
| `string(value)` | Az érték szövegként. `string(29)` → `"29"` |
| `string(list, separator)` | Az elemek az elválasztóval összefűzve. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Számként. A nem olvasható sztring eredménye `nil`; a `true`/`false` eredménye `1`/`0` |
| `int(value)` | Egész számként, a törtrész elhagyásával. `int("-2.9")` → `-2` |
| `bool(value)` | Csak a `nil` és a `false` lesz `false`; minden más `true` (a `0` és a `""` is `true`) |
| `list(value)` | A listát lemásolja, a sztringből a karakterei, a leképezésből a kulcsai lesznek |
| `map(value)` | A leképezést lemásolja, a `[[key, value], ...]` alakú listából leképezés lesz |

- A nem átalakítható fajtájú értékek (`number([1])`, `list(3)` stb.) futásidejű hibát okoznak.
- A másolatok sekélyek.
- Az `any` típusnak nincs konverziós függvénye. Ha egy típusnevet önmagában, zárójel nélkül írsz, az fordítási hiba.

## 11. A listák és a leképezések metódusai

Csak `target.name(args)` alakban hívhatók. A `pick` kivételével mindegyik helyben módosítja a célt.

| Hívás | Mit csinál | Visszatérési érték |
|---|---|---|
| `xs.push(value)` | Hozzáfűzés a végéhez | `xs` |
| `xs.push(list)` | Az elemek hozzáfűzése a végéhez | `xs` |
| `m.push(map)` | A leképezés beolvasztása. Azonos kulcsnál a későbbi leképezés értéke érvényes | `m` |
| `xs.remove(value)` | Minden, az értékkel egyenlő elem eltávolítása | `xs` |
| `xs.remove([value, ...])` | A listában szereplő összes érték eltávolítása | `xs` |
| `m.remove(key)` | A kulcs:érték pár törlése kulcs alapján | `m` |
| `m.remove([key, ...])` | A listában szereplő kulcsok törlése | `m` |
| `xs.sort()` | Rendezés érték szerint | `xs` |
| `m.sort()` | Rendezés kulcs szerint | `m` |
| `m.sort_by_value()` | Rendezés érték szerint (ugyanaz, mint listán a `sort()`) | `m` |
| `xs.shift()` | Eltávolítás az elejéről (csak listán) | Az eltávolított érték (`nil`, ha üres) |
| `xs.pop()` | Eltávolítás a végéről (csak listán) | Az eltávolított érték (`nil`, ha üres) |
| `xs.shuffle()` | Véletlenszerű sorrendbe rakja az elemeket (csak listán) | `xs` |
| `xs.pick()` | Egy véletlenszerű elem. A lista nem változik (csak listán) | Az elem (`nil`, ha üres) |

- Ugyanaz a név ugyanazt végzi listán és leképezésen: a `push` hozzáad, a `remove` eltávolít, a `sort` rendez.
- Egyetlen kulcs:érték párt csak így lehet leképezésbe tenni: `m["key"] = value`. Nincs `m.set` és `m.add`.
- A `shift`, a `pop` és a `pick` kivételével mindegyik a célt adja vissza, így a hívások láncolhatók: `m.push({"a": 1}).remove("b")`.
- Ha a `push` vagy a `remove` listát kap, mindig a benne lévő elemeket kezeli egyenként. Ha magát a listát akarod egyetlen elemként kezelni, csomagold be még egyszer: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- A `remove` egyszerűen kihagyja a hiányzó értékeket, a hiányzó kulcsokat és a kulcsként nem használható értékeket (`nil` stb.). Metódus argumentumában a kulcs érték, ezért sztringként írd: `m.remove("name")`.
- A rendezési sorrend: logikai értékek < számok < sztringek < minden más; az egyenlő értékek megtartják eredeti sorrendjüket. A `nil`, a listák, a leképezések és a függvények a végére kerülnek, eredeti sorrendjükben.
- Pont után csak ezek a metódusok állhatnak. A metódusnevek nem foglalt szavak, így változónévként használhatók.
- A leképezés kulcsainak listáját a `list(m)` adja.

Futásidejű hibát okozó esetek:

| Hívás | Futásidejű hiba |
|---|---|
| `push` | A cél se nem lista, se nem leképezés; egy leképezés olyan értéket kapott, amely nem leképezés |
| `remove` `sort` `sort_by_value` | A cél se nem lista, se nem leképezés |
| `shift` `pop` `shuffle` `pick` | A cél nem lista |

Az ismeretlen metódusnév, a hibás argumentumszám és a zárójel nélküli `xs.shift` fordítási hiba.

## 12. Beépített függvények

| Függvény | Mit csinál |
|---|---|
| `print(value, ...)` | Kiírja az értékeket egy sorba |
| `len(value)` | Sztring karaktereinek száma, lista vagy leképezés elemeinek száma |
| `type(value)` | A típus neve sztringként |
| `split(string, separator)` | A sztring darabjainak listája |
| `args()` | Az indításkor a szkript neve után írt argumentumok (sztringek listája) |
| `input()`, `input(prompt text)` | Egy sor beolvasása futás közben, sztringként, sortörés nélkül. Az üres sor `""`; a bemenet végén `nil` |
| `log(value, ...)` | Egy sort ír csak a naplófájlba, a képernyőre nem írja ki |
| `sleep(seconds)` | Ennyi ideig vár. Törtérték is megadható |
| `await(value, ...)` | Megvárja az értékek között lévő összes függőben lévő `async ask` hívást, a listákban és a leképezésekben lévőket is. `nil` értéket ad vissza |
| `to_json(value)`, `from_json(string)` | Átalakítás JSON-ná, JSON beolvasása |
| `gc()` | Azonnal lefuttatja a GC-t |
| `time()` | Az aktuális idő az 1970-01-01 UTC óta eltelt másodpercekben, törtrésszel. A `sleep` és az `ask` alatt is telik, ezért ezzel mérhető, meddig tartott valami |
| `date()`, `date(format)`, `date(format, time)` | A helyi dátum és idő sztringként, most vagy a megadott időpontban (másodpercben, ahogy a `time()` adja): `"2026-12-21 14:05:09"`. A formátum strftime-jelöléseket használ: `date("%Y/%m/%d")` → `"2026/12/21"` (a `%Z` nem megengedett) |
| `datetime()`, `datetime(time)` | A helyi dátum és idő leképezésre bontva: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. A `weekday` értéke 1 (hétfő) és 7 (vasárnap) között van; a `yearday` január 1-jén 1 |
| `timestamp(map)` | A `datetime` fordítottja: leképezésből másodperc. A `year` kötelező; a `month` és a `day` alapértéke 1, a többié 0. A tartományon túli értékek továbbgördülnek: a `"month": 13` a következő év januárja. A `weekday` és a `yearday` figyelmen kívül marad; minden más kulcs hiba |
| `parse_date(string)` | Helyi időként olvassa be a következő alakokat: `"2026-12-22"`, `"2026-12-22 14:05"` vagy `"2026-12-22 14:05:09"` (a szóköz helyett `T` is állhat), és a másodperceket adja vissza. `nil`, ha a szöveg más alakú, vagy nem létező napot jelöl |
| `rand()`, `rand(a, b)` | Véletlen szám 0-tól 1-ig (az 1 nélkül); véletlen egész szám `a` és `b` között, mindkettőt beleértve. Jelszavakhoz vagy kulcsokhoz nem való |
| `seed(n)` | Egy egész számmal rögzíti a véletlen sorozatot, hogy a futás megismételhető legyen. Ugyanaz a kezdőérték minden operációs rendszeren ugyanazokat a számokat adja. Enélkül minden futás más |
| `clock()` `sqrt(x)` `floor(x)` | A program által felhasznált CPU-idő (másodperc), négyzetgyök, lefelé kerekítés |

Az időpontok számok: az 1970-01-01 UTC óta eltelt másodpercek. Másodpercek hozzáadásával az időpont eltolható (a `time() + 86400` egy nappal későbbi); ha az óraátállításon át is ugyanazt az óra szerinti időt szeretnéd megtartani, leképezésen keresztül számolj: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Az 1970 és 3000 közötti időpontok működnek; a többi futásidejű hiba (a `parse_date` ilyenkor `nil` értéket ad vissza).

### Naplófájl

Minden, ami futás közben megjelenik a képernyőn, változatlanul a naplófájlba is bekerül. Dátum és idő csak a kezdő és a záró sorban szerepel.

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

| Mi kerül rögzítésre | Hogyan jelenik meg a naplóban |
|---|---|
| `print()` kimenete | Ugyanúgy, mint a képernyőn |
| `input()` | Mint a képernyőn: a beírt szöveg közvetlenül a prompt után áll: `Name: Minji` |
| Fordítási hibák, futásidejű hibák | Ugyanúgy, mint a képernyőn (a hívási láncot is beleértve) |
| `log(value, ...)` | Az értékek egy sorban. A képernyőn nem jelenik meg, csak a naplóba kerül |
| Ágensnek küldött prompt | `[ask] agent-name: prompt` — csak az első 100 karakter, ha hosszabb, utána `…` áll (a sortörésekből szóköz lesz) |
| Ágens által visszaadott eredmény | `[answer] agent-name: result` (teljes egészében) |
| `async ask` | Ugyanez a két sor sorszámmal: indításkor `[ask #3] agent-name: prompt`, az eredmény megvárásakor `[answer #3] agent-name: result` |

- Minden futás a `# script-file-name` és a `(yyyy-mm-dd hh:mm:ss start)` sorral kezdődik, és a `(yyyy-mm-dd hh:mm:ss end)` sorral ér véget, köztük üres sorokkal. A záró sor akkor is kiíródik, ha a futás hibával ér véget.
- A naplófájlt indításkor a `--log path` kapcsolóval adod meg. Ha nem adod meg, a szkript neve lesz az, amelyben a `.myn` helyén `.log` áll (`a.myn` → `a.log`).
- A fájl nem ürül ki minden futáskor; az új kimenet a végéhez fűződik.
- Az új naplófájlt csak a tulajdonosa olvashatja, mert promptokat és válaszokat tartalmaz. Az alapértelmezett naplót a Mynah nem nyitja meg szimbolikus linken keresztül (különben egy, a szkript mellé elhelyezett link másik fájlba terelhetné a kimenetet); a `--log` után megadott útvonalat akkor is követi, ha az link, így a `--log /dev/stderr` működik.
- Ha a naplófájl nem nyitható meg, a Mynah ezt egyszer jelzi, és naplózás nélkül fut tovább (a `log()` közvetlen hívása ilyenkor futásidejű hiba).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # a '--' lezárja a kapcsolókat: a következő argumentum a szkript, akkor is, ha '-' jellel kezdődik
```

## 13. Ágensek

A használt ágenseket a fájl elején az `agent` kulcsszóval deklaráld, és az `ask` segítségével hívd meg őket.

```mynah
agent claude                                      # az elsőként deklarált az alapértelmezett ágens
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

| Fajta | A futtatott parancs | Az eredmény fogadásának módja |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON kimenet; a típust a `--json-schema` adja át |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Szabványos kimenet |
| `gemini` | Gemini CLI: `gemini -p prompt` | Szabványos kimenet |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Szabványos kimenet |
| `cli` | Bármely más program: `cmd [args...] prompt` | Szabványos kimenet |

- Az ágenseket minden más utasítás előtt kell deklarálni. Mindegyik fajta egy parancssori programot futtat, shell közbeiktatása nélkül, ezért a prompt biztonságos, bármilyen karaktereket tartalmaz is.
- Windowson az npm-mel telepített program (egy `.cmd` fájl) közvetlenül indul, a parancssor közbeiktatása nélkül. Minden más kötegfájlt a parancssor futtat, a prompt pedig idézőjelek közé kerül, hogy egyetlen karaktere se működjön parancsként; sortörést tartalmazó prompt nem adható át ilyen fájlnak.
- A beállításokat literálként kell megadni (sztring, `true`/`false` vagy sztringek listája). Közös: `cmd` (a futtatható program; `cli` esetén kötelező), `args` (további parancssori argumentumok), `model`, `system` (rendszerprompt), `dir` (munkamappa). Csak `claude` esetén: `tools` (engedélyezett eszközök), `permission`. A `cli` fajtának nincs `model` beállítása.
- A szabványos kimeneten válaszoló fajtáknál a `-> type` egy JSON Schema utasítást fűz a prompt végéhez, a JSON-t pedig a rendszer a visszakapott szövegből nyeri ki. A `system` a prompt elejére kerül.
- Ha az `ask(name)` hívásban a nevet üresen hagyod, az alapértelmezett ágens kapja a kérdést. A zárójel nem hagyható el.
- Ha elhagyod a `-> type` részt, a válasz sztringként érkezik. A visszaadott értéket a rendszer a típus alapján ellenőrzi.
- A `/* */` közötti rész nem megjegyzés, hanem a prompt. Több soros is lehet; az elején és a végén álló üres sorok, valamint a közös behúzás törlődnek.
- A promptban lévő `${expr}` azon a helyen beszúrja az értéket (a listákat és a leképezéseket JSON formában). A szó szerinti `${` írásmódja `\$`, a blokkot nem lezáró `*/` írásmódja pedig `\*/`.
- Az `ask` kifejezés, ezért bárhol használható: `let`, `if`, `return` utasításban vagy függvényargumentumként. Ha `agent` áll ott, ahol kifejezés várható, az fordítási hiba.

### Aszinkron hívások

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Szabály | Részletek |
|---|---|
| `async ask(...)` | Elindítja az ágenst, és azonnal egy függőben lévő értéket ad vissza. Az `async` után csak `ask` hívás állhat |
| `await(value, ...)` | Megvárja az argumentumok között lévő összes függőben lévő értéket, a listákban és a leképezésekben lévőket is |
| Függőben lévő érték használata | A számtani műveletek, az összehasonlítás, a `print`, az `if`, az indexelés, valamint a beépített függvények és a metódusok megvárják, és az eredménnyel folytatják |
| Függőben lévő érték továbbadása | Az értékadás, a lista- és leképezésliterálok, a saját függvények argumentumai, a `return`, a `push`, a `pop` és a `shift` nem várakoznak. A `len(xs)` csak akkor vár, ha maga az `xs` van függőben |
| Hibák | A hibával leálló ágens vagy a `-> type` résznek nem megfelelő válasz ott okoz futásidejű hibát, ahol a program az értékre vár |
| Típusjelölések | A függőben lévő érték megfelel a változó vagy a paraméter típusjelölésének; a választ megérkezésekor a rendszer az ask hívás saját `-> type` része alapján ellenőrzi |
| Korlát | Egyszerre legfeljebb 8 ágens fut; a további `async ask` megvárja, amíg az egyik befejeződik |
| Nem használt hívások | Az a hívás, amelyre már semmi sem hivatkozik, leáll, amikor a GC felszabadítja, és a szkript végén még futó hívások is leállnak |
