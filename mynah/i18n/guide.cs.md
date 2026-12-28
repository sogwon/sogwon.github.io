# Průvodce jazykem Mynah

Tento průvodce je určen těm, kdo používají Mynah poprvé. Projděte ho postupně od začátku.
Pokud chcete jen rychle dohledat pravidla, podívejte se do [přehledu gramatiky](grammar.md).

## 1. Jaký jazyk je Mynah

Mynah je malý skriptovací jazyk, ve kterém **dotaz na AI agenta zabere jeden řádek kódu**.
Odpověď agenta nepřichází jako souvislý text, ale jako hodnota, například číslo, seznam nebo mapa, kterou lze rovnou použít ve výpočtech a podmínkách.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenti se volají spuštěním programů příkazové řádky nainstalovaných ve vašem počítači (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI a další).
Mynah nepracuje s klíči API; o přihlášení se každý program stará sám.

## 2. Instalace a první spuštění

Stačí vám překladač jazyka C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Ve Windows sestavte pomocí GCC (MinGW) nebo MSVC: `gcc -O2 -o mynah.exe mynah.c` nebo `cl /O2 /std:c11 /utf-8 mynah.c`.

Nebo si stáhněte hotový program pro Linux, macOS nebo Windows ze [stránky vydání](https://github.com/sogwon/mynah/releases).

Vytvořte soubor s názvem `hello.myn`:

```mynah
print("Hello, Mynah!")
```

A spusťte ho.

```sh
./mynah hello.myn
```

Základní pravidla jsou tři.

- Na každý řádek pište jeden příkaz. Středníky se nepoužívají.
- Od `#` do konce řádku je komentář.
- Názvy (proměnných, funkcí) lze psát v jakémkoli jazyce, nejen anglickými písmeny.

## 3. Hodnoty a proměnné

Proměnné se vytvářejí pomocí `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # změna hodnoty
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetika a porovnávání vypadají tak, jak čekáte.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Chcete-li změnit druh hodnoty, zavolejte název typu jako funkci.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, když hodnotu nelze přečíst jako číslo
```

## 4. Řetězce

Řetězce se píšou do dvojitých uvozovek. Výraz uvnitř `${ }` vloží na dané místo svou hodnotu.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Tohle jsou nástroje pro práci s řetězci, které budete používat nejčastěji.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (počet znaků)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Seznamy

Seznam uchovává hodnoty v daném pořadí. Indexy se počítají od 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 je první od konce)
print(fruits[9])               # nil — pozice, která neexistuje, dává nil
fruits[0] = "grape"            # změna hodnoty na existující pozici
print(len(fruits), "pear" in fruits)
```

Seznam se mění metodami ve tvaru `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # přidá na konec         [3, 1, 2, 5]
queue.push([7, 1])         # přidá prvky seznamu    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # odebere z konce → 1
print(queue.shift())       # odebere ze začátku → 3
queue.remove(5)            # odebere všechny prvky s hodnotou 5
queue.sort()               # seřadí od nejmenší hodnoty
print(queue)               # [1, 2, 7]
```

Všechny metody i s tím, co vracejí, jsou uvedeny v [přehledu gramatiky](grammar.md).

## 6. Mapy

Mapa uchovává klíče spárované s hodnotami. Klíče zadané jako doslovný text se píšou v uvozovkách.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — chybějící klíč dává nil
person["city"] = "Seoul"       # vloží hodnotu (pokud klíč existuje, jeho hodnota se změní)
person["age"] += 1
print("age" in person, len(person))
```

**Název bez uvozovek je proměnná.** Klíč si můžete uložit do proměnné a použít ji.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # klíčem je hodnota proměnné 'subject', tedy "math"
print(grades[subject], grades["math"])     # 85 85
```

Metody map se jmenují stejně jako metody seznamů.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # sloučí mapy. U stejných klíčů vyhrává pozdější hodnota
settings.remove("bold")                    # odebere podle klíče
settings.remove(["missing_key", "color"])  # odebere více klíčů. Chybějící klíče se přeskočí
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # seřadí podle klíče
print(scores)
scores.sort_by_value()         # seřadí podle hodnoty
print(scores)
print(list(scores))            # seznam klíčů
```

## 7. Podmínky a cykly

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

`for` prochází rozsah, seznam, mapu nebo řetězec.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # mapa se prochází po klíčích
```

`while` se opakuje, dokud podmínka platí. `break` cyklus ukončí a `continue` přejde na další průchod.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funkce a typy

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Pokud u parametrů a výsledku uvedete typy, kontrolují se za běhu. Místa bez anotace se nekontrolují.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int nebo nil
print(average([90, 85.5]), name, age)
```

Ostatní zápisy typů jsou uvedeny v [přehledu gramatiky](grammar.md).

## 9. Dotaz na agenta

### Deklarace

Agenty, které používáte, deklarujte **na začátku souboru**. První deklarovaný agent je výchozí.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # jakýkoli jiný program
```

### Volání

Volání má tvar `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # přijato jako řetězec
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # skutečné číslo, takže s ním lze hned počítat

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- To, co je uvnitř `/* */`, není komentář, ale text odeslaný agentovi. Může mít více řádků.
- `${expr}` uvnitř textu se nahradí svou hodnotou. Seznamy a mapy se vkládají jako JSON.

Volání je praktické zabalit do funkce.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Dotaz na několik agentů najednou

Jedno volání agenta může chvíli trvat. Když napíšete `async` před `ask`, agent se spustí a skript bez čekání pokračuje na další řádek. Spusťte jich několik a pak na všechny počkejte pomocí `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # oba agenti pracují současně; tady se čeká na oba
print(len(pros), len(cons))      # odtud dál jsou to běžné seznamy
```

- `async ask` vám dá hodnotu, která ještě nedorazila. Můžete ji uložit do proměnné, vložit do seznamu nebo předat vlastní funkci a nic z toho nečeká.
- Ve chvíli, kdy ji skutečně použijete (počítáte s ní, vypíšete ji, testujete ji v `if`), Mynah nejdřív počká na odpověď. Zapomenuté `await` tedy nevede ke špatnému výsledku; `await` slouží k tomu, abyste na několik hodnot počkali na jednom místě.
- `await` se dívá i dovnitř seznamů a map. V cyklu čekající hodnoty nasbírejte a počkejte na celý seznam:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agenti, kteří současně mění soubory ve stejné složce, si je mohou navzájem přepsat. Používejte `async` pro čtení a přemýšlení, nebo dejte každému agentovi vlastní složku pomocí volby `dir`.

### Vyzkoušení bez jakékoli instalace

Repozitář obsahuje mock agenty. Můžete si s nimi vyzkoušet celý postup bez skutečného agenta.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Vstup, argumenty a logování

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # přečte jeden řádek jako řetězec
let age = int(input("Age: "))        # převod, aby šla použít jako číslo
log("received", name, age)           # zapíše jen do souboru logu, ne na obrazovku
sleep(0.5)                           # pauza 0.5 sekundy
print(date())                        # "2026-12-21 14:05:09", místní datum a čas
print(date("%Y/%m/%d"))              # "2026/12/21" (formát strftime)
let started = time()                 # sekundy od roku 1970, včetně desetinné části
print("took", time() - started, "s") # na rozdíl od clock() počítá i dobu čekání
let due = parse_date("2026-12-31")   # sekundy, nebo nil, když to není datum
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 pondělí ... 7 neděle
let dice = rand(1, 6)                # celé číslo od 1 do 6
let team = ["A", "B", "C"]
team.shuffle()                       # náhodné pořadí, přímo na místě
print(team.pick())                   # jeden náhodný prvek
```

Když vstup dojde, `input()` vrátí `nil`. Text předaný rourou (`cat notes.txt | ./mynah count.myn`) čtěte až do té chvíle:

```mynah
let count = 0
let line = input()
while line != nil {                  # prázdný řádek je "", takže cyklus nezastaví
  count = count + 1
  line = input()
}
print("${count} lines")
```

Vše, co se během běhu objeví na obrazovce, se **automaticky zapisuje i do souboru logu.**
Soubor logu se vytvoří vedle skriptu pod stejným názvem (`a.myn` → `a.log`) a změnit ho lze pomocí `--log`.

## 11. Uvolňování proměnných

Když už velkou hodnotu nepotřebujete, můžete proměnnou odstranit pomocí `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # odtud už 'lines' není proměnná
gc()                     # když chcete paměť získat zpět hned
print(count)
```

I bez `free` proměnné vytvořené uvnitř bloku zaniknou, když blok skončí.

## 12. Spouštění skriptů z Node.js nebo Pythonu

Chcete-li použít skript Mynah z programu, například z webového serveru, použijte balíček pro Node.js z npm nebo balíček pro Python z PyPI.
Každý skript běží ve vlastním procesu `mynah`. Balíček mu předá vstup, posbírá jeho výstup, převede selhání na chyby a zastaví skript spolu s agenty, které spustil.

```sh
npm install mynah-node      # Node.js 18 nebo novější
pip install mynah-python    # Python 3.8 nebo novější
```

Skript čte vstup pomocí `from_json(input())` a výsledek vypíše jako JSON na posledním řádku.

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

`stream` předává každý řádek hned, jak je vypsán, a `timeout` zastaví skript, který běží příliš dlouho.
To, co posílají uživatelé, předávejte jako vstup, nikdy jako kód. Podrobnosti najdete v [balíčku pro Node.js](../node/README.md) a [balíčku pro Python](../python/README.md).

## 13. Viz také

- [`examples/sample.myn`](../examples/sample.myn) — příklad vysvědčení, který spojuje látku tohoto průvodce do jednoho programu
- [`examples/features.myn`](../examples/features.myn) — krátké příklady ke každé funkci jazyka
- [přehled gramatiky](grammar.md) — všechna pravidla shrnutá v tabulkách
