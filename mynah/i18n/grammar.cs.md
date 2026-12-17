# Gramatika jazyka Mynah

Toto je úplná gramatika jazyka Mynah. Pokud začínáte, přečtěte si nejdřív [průvodce](guide.md). Instalaci, spouštění a poznámky k implementaci najdete v [README](../README.md).

## 1. Základní pravidla

- Jeden příkaz na řádek, bez středníků. Bloky se píšou do `{ }`.
- Komentář začíná znakem `#` a končí na konci řádku.
- Identifikátory lze psát v jakémkoli jazyce, nejen anglickými písmeny.
- Volání se vždy píšou se závorkami: `f(x)`, `print(a, b)`, `ask()`.

## 2. Vyhrazená slova

| Skupina | Vyhrazená slova |
|---|---|
| Deklarace a uvolnění | `agent` `let` `fn` `free` |
| Řízení toku | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Volání | `ask` `async` `print` |
| Hodnoty | `true` `false` `nil` |
| Logika | `and` `or` `not` |
| Typy | `int` `number` `string` `bool` `any` `list` `map` |

Vyhrazené slovo nelze použít jako název proměnné nebo funkce ani jako klíč mapy.

## 3. Hodnoty

| Druh | Zápis |
|---|---|
| Číslo | `42`, `3.5`, `-1` |
| Řetězec | `"text"` — `${expr}` vloží hodnotu; doslovné `${` se píše `\$` |
| Logická hodnota, nic | `true`, `false`, `nil` |
| Seznam | `[1, 2, 3]` |
| Mapa | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funkce | Funkce první třídy deklarovaná pomocí `fn` (bez uzávěrů) |

Klíče mapy jsou běžné výrazy. Klíče zadané jako doslovný text se píšou v uvozovkách a název bez uvozovek se čte jako proměnná: v `{subject: 85}` je klíčem hodnota proměnné `subject`. Klíčem může být řetězec, číslo nebo logická hodnota.

## 4. Proměnné

```mynah
let x = 1
let name: string = "Minji"     # typová anotace je nepovinná
x = 2
x += 1                         # += -= *= /=
free x                         # uvolnění. free a, b funguje také
```

- `free` zruší vazbu mezi proměnnou a její hodnotou. Paměť se uvolní při příštím běhu GC, pokud na hodnotu neodkazuje nic jiného.
- Použití uvolněné proměnné je chyba (u lokálních proměnných chyba při překladu, u globálních chyba za běhu). Když ji znovu deklarujete pomocí `let`, lze ji opět používat.
- Lokální proměnnou lze uvolnit jen uvnitř bloku, ve kterém byla deklarována. Globální proměnné lze uvolnit kdekoli.
- Funkce uvolnit nelze.
- I bez `free` lokální proměnné zaniknou, když skončí jejich blok.

## 5. Operátory

| Skupina | Operátory |
|---|---|
| Aritmetika | `+` `-` `*` `/` `%`, unární `-` |
| Spojování řetězců | `"a" + value` |
| Porovnání | `==` `!=` `<` `<=` `>` `>=` |
| Logika | `and` `or` `not` |
| Příslušnost | `value in list`, `key in map`, `character in string` |

- `==` a `!=` porovnávají obsah seznamů a map (u map na pořadí klíčů nezáleží).
- `+` a `-` nelze použít na seznamy a mapy. Ty se mění jen pomocí metod.

## 6. Přístup pomocí hranatých závorek

V hranatých závorkách je běžný výraz. U seznamu se píše index (od 0), u mapy klíč.

```mynah
m["name"]                      # klíčem je text "name"
xs[0]   xs[-1]                 # čísla tak, jak jsou
m[key_var]   xs[i]   xs[i + 1] # hodnota proměnné nebo výrazu
m["name"] = "value"            # zápis. Funguje i += a podobné
```

- `m[name]` použije jako klíč hodnotu proměnné `name`. Klíče zadané jako doslovný text se píšou v uvozovkách.
- Zápis `m.name` neexistuje. `${ }` se na místě klíče nepoužívá (`${ }` se používá jen uvnitř řetězců a promptů).
- Čtení pozice, která neexistuje, dává `nil` u seznamů i u map: `xs[99]`, `m["missing_key"]`. Vložení hodnoty na neexistující pozici seznamu (`xs[99] = 1`) je chyba; pro přidání použijte `xs.push(value)`.
- Znak z řetězce nelze získat hranatými závorkami. Použijte `for character in string` nebo `list(string)`.

## 7. Řízení toku

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # rozsah
for x in a_list { ... }
for k in a_map { ... }         # prochází klíče
for c in "string" { ... }      # prochází znaky
break
continue
```

## 8. Funkce

```mynah
fn add(a: int, b: int) -> int {        # typové anotace jsou nepovinné
  return a + b
}
print(add(1, 2))
```

## 9. Typové anotace

| Zápis | Význam |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Základní typy |
| `[T]` | Seznam hodnot typu T |
| `{key: T, ...}` | Mapa, která má tyto klíče. Klíče se píšou jako holé názvy: `{name: string}`. V uvozovkách se píšou jen klíče, které nelze zapsat jako název: `{"final score": int}` |
| `["a", "b"]` | Jeden z těchto řetězců (uveďte aspoň dva) |
| `T?` | T nebo `nil` |

- Typy se píšou v `let name: type`, u parametrů funkce a v `-> return type` a také v `ask(...) -> type`.
- Za běhu se kontrolují jen místa, kde je anotace uvedena.
- Zápis `"a"|"b"` neexistuje.

## 10. Převod typů

Zavoláním názvu typu jako funkce se hodnota převede na daný typ.

| Volání | Výsledek |
|---|---|
| `string(value)` | Hodnota jako text. `string(29)` → `"29"` |
| `string(list, separator)` | Prvky spojené oddělovačem. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Jako číslo. Řetězec, který nelze přečíst, dává `nil`; `true`/`false` dávají `1`/`0` |
| `int(value)` | Jako celé číslo, desetinná část se zahodí. `int("-2.9")` → `-2` |
| `bool(value)` | Jen `nil` a `false` dávají `false`; všechno ostatní je `true` (i `0` a `""` jsou `true`) |
| `list(value)` | Seznam se zkopíruje, z řetězce vzniknou jeho znaky, z mapy její klíče |
| `map(value)` | Mapa se zkopíruje, ze seznamu `[[key, value], ...]` vznikne mapa |

- Hodnoty druhu, který převést nelze (`number([1])`, `list(3)` a podobně), způsobí chybu za běhu.
- Kopie jsou mělké.
- `any` nemá převodní funkci. Samotný název typu bez závorek je chyba při překladu.

## 11. Metody seznamů a map

Volají se jen ve tvaru `target.name(args)`. Všechny mění cíl přímo na místě.

| Volání | Co dělá | Vrací |
|---|---|---|
| `xs.push(value)` | Přidá na konec | `xs` |
| `xs.push(list)` | Přidá prvky na konec | `xs` |
| `m.push(map)` | Sloučí mapy. U stejných klíčů vyhrává hodnota z pozdější mapy | `m` |
| `xs.remove(value)` | Odebere všechny prvky rovné této hodnotě | `xs` |
| `xs.remove([value, ...])` | Odebere všechny hodnoty uvedené v seznamu | `xs` |
| `m.remove(key)` | Smaže dvojici klíč:hodnota podle klíče | `m` |
| `m.remove([key, ...])` | Smaže klíče uvedené v seznamu | `m` |
| `xs.sort()` | Seřadí podle hodnoty | `xs` |
| `m.sort()` | Seřadí podle klíče | `m` |
| `m.sort_by_value()` | Seřadí podle hodnoty (stejně jako `sort()` u seznamu) | `m` |
| `xs.shift()` | Odebere ze začátku (jen seznamy) | Odebraná hodnota (`nil`, když je seznam prázdný) |
| `xs.pop()` | Odebere z konce (jen seznamy) | Odebraná hodnota (`nil`, když je seznam prázdný) |

- Stejný název dělá u seznamů i map totéž: `push` přidává, `remove` odebírá, `sort` řadí.
- Jediný způsob, jak do mapy vložit jednu dvojici klíč:hodnota, je `m["key"] = value`. Metody `m.set` ani `m.add` neexistují.
- Všechny metody kromě `shift` a `pop` vracejí cíl, takže volání lze řetězit: `m.push({"a": 1}).remove("b")`.
- Když `push` nebo `remove` dostane seznam, vždy zpracuje jeho prvky jeden po druhém. Chcete-li se seznamem pracovat jako s jediným prvkem, obalte ho ještě jednou: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` chybějící hodnoty, chybějící klíče a hodnoty, které nemohou být klíčem (`nil` a podobně), jednoduše přeskočí. V argumentu metody je klíč hodnota, proto ho pište jako řetězec: `m.remove("name")`.
- Pořadí řazení je logické hodnoty < čísla < řetězce < všechno ostatní a stejné hodnoty si zachovají původní pořadí. `nil`, seznamy, mapy a funkce se v původním pořadí seřadí na konec.
- Za tečkou mohou následovat jen tyto metody. Názvy metod nejsou vyhrazená slova, takže je lze použít jako názvy proměnných.
- Seznam klíčů mapy získáte pomocí `list(m)`.

Případy, které způsobí chybu za běhu:

| Volání | Chyba za běhu |
|---|---|
| `push` | Cíl není seznam ani mapa; mapa dostala hodnotu, která není mapa |
| `remove` `sort` `sort_by_value` | Cíl není seznam ani mapa |
| `shift` `pop` | Cíl není seznam |

Neznámý název metody, špatný počet argumentů a `xs.shift` bez závorek jsou chyby při překladu.

## 12. Vestavěné funkce

| Funkce | Co dělá |
|---|---|
| `print(value, ...)` | Vypíše hodnoty na jeden řádek |
| `len(value)` | Počet znaků řetězce, počet prvků seznamu nebo mapy |
| `type(value)` | Název typu jako řetězec |
| `split(string, separator)` | Seznam částí řetězce |
| `args()` | Argumenty zapsané při spuštění za názvem skriptu (seznam řetězců) |
| `input()`, `input(prompt text)` | Za běhu přečte jeden řádek jako řetězec bez konce řádku. Prázdný řádek je `""`; na konci vstupu `nil` |
| `log(value, ...)` | Zapíše jeden řádek jen do souboru logu, bez výpisu na obrazovku |
| `sleep(seconds)` | Pozastaví běh na danou dobu. Desetinná čísla jsou povolena |
| `await(value, ...)` | Počká na všechna čekající `async ask` mezi hodnotami, včetně těch uvnitř seznamů a map. Vrací `nil` |
| `to_json(value)`, `from_json(string)` | Převod na JSON, čtení JSON |
| `gc()` | Hned spustí GC |
| `clock()` `sqrt(x)` `floor(x)` | Čas procesoru spotřebovaný programem (v sekundách), druhá odmocnina, zaokrouhlení dolů |

### Soubor logu

Vše, co během běhu projde obrazovkou, se beze změny zapisuje i do souboru logu. Datum a čas jsou jen na úvodním a závěrečném řádku.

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

| Co se zaznamenává | Jak to vypadá v logu |
|---|---|
| Výstup `print()` | Stejně jako na obrazovce |
| `input()` | Jako na obrazovce, zadaný text hned za výzvou: `Name: Minji` |
| Chyby při překladu, chyby za běhu | Stejně jako na obrazovce (včetně výpisu volání) |
| `log(value, ...)` | Hodnoty na jednom řádku. Na obrazovce se nezobrazí, zapíšou se jen do logu |
| Prompt odeslaný agentovi | `[ask] agent-name: prompt` — jen prvních 100 znaků, u delšího následuje `…` (konce řádků se nahradí mezerami) |
| Výsledek vrácený agentem | `[answer] agent-name: result` (celý) |
| `async ask` | Tytéž dva řádky s pořadovým číslem: `[ask #3] agent-name: prompt` při spuštění, `[answer #3] agent-name: result`, když se na hodnotu čeká |

- Každý běh začíná řádky `# script-file-name` a `(yyyy-mm-dd hh:mm:ss start)` a končí řádkem `(yyyy-mm-dd hh:mm:ss end)`, mezi nimi jsou prázdné řádky. Závěrečný řádek se zapíše, i když běh skončí chybou.
- Soubor logu se nastavuje při spuštění pomocí `--log path`. Když ho nenastavíte, použije se název skriptu, v němž se `.myn` nahradí `.log` (`a.myn` → `a.log`).
- Soubor se při každém spuštění nemaže; nový výstup se připojuje na konec.
- Pokud soubor logu nelze otevřít, Mynah to jednou oznámí a pokračuje bez logování (přímé volání `log()` je pak chyba za běhu).

```sh
./mynah --log run.log script.myn arg1 arg2
```

## 13. Agenti

Agenty, které používáte, deklarujte pomocí `agent` na začátku souboru a volejte je pomocí `ask`.

```mynah
agent claude                                      # první deklarovaný agent je výchozí
agent reviewer = claude {model: "sonnet", tools: ["Read"], dir: "."}
agent coder = codex
agent gem = gemini
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}

let sum = ask(claude) -> int /*
  What is the sum of the multiples of 3 from 1 to 100?
*/
let answer = ask() /* Ask the default agent and receive a string */
```

| Druh | Spouštěný příkaz | Jak se přijímá výsledek |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Výstup ve formátu JSON; typ se předává pomocí `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standardní výstup |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standardní výstup |
| `cli` | Jakýkoli jiný program: `cmd [args...] prompt` | Standardní výstup |

- Agenti se deklarují před jakýmkoli jiným příkazem. Každý druh funguje tak, že spustí program z příkazové řádky bez použití shellu, takže prompt je bezpečný, ať obsahuje jakékoli znaky.
- Ve Windows se program nainstalovaný pomocí npm (soubor `.cmd`) spouští přímo, bez příkazového řádku systému. Každý jiný dávkový soubor spouští příkazový řádek systému a prompt se uzavře do uvozovek tak, aby žádný jeho znak nepůsobil jako příkaz; prompt se zalomením řádků nelze takovému souboru předat.
- Volby se zapisují jako literály (řetězec, `true`/`false` nebo seznam řetězců). Společné: `cmd` (spustitelný soubor; u `cli` povinná), `args` (další argumenty příkazové řádky), `model`, `system` (systémový prompt), `dir` (pracovní adresář). Jen pro `claude`: `tools` (povolené nástroje), `permission`, `bare`. `cli` nemá volbu `model`.
- U druhů, které odpovídají na standardní výstup, připojí `-> type` na konec promptu pokyn s JSON Schema a JSON se vyjme z vráceného textu. `system` se vloží před prompt.
- Když v `ask(name)` název vynecháte, použije se výchozí agent. Závorky vynechat nelze.
- Když vynecháte `-> type`, odpověď se vrátí jako řetězec. Vrácená hodnota se kontroluje proti typu.
- To, co je uvnitř `/* */`, není komentář, ale prompt. Může mít více řádků; prázdné řádky na začátku a na konci a společné odsazení se odstraní.
- `${expr}` uvnitř promptu vloží na dané místo hodnotu (seznamy a mapy jako JSON). Doslovné `${` pište jako `\$` a `*/`, které blok neuzavírá, jako `\*/`.
- `ask` je výraz, takže ho lze použít kdekoli: v `let`, `if`, `return` nebo v argumentu funkce. Použití `agent` tam, kde se očekává výraz, je chyba při překladu.

### Asynchronní volání

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Pravidlo | Podrobnosti |
|---|---|
| `async ask(...)` | Spustí agenta a hned vrátí čekající hodnotu. Za `async` může následovat jen volání `ask` |
| `await(value, ...)` | Počká na všechny čekající hodnoty mezi argumenty, včetně těch uvnitř seznamů a map |
| Použití čekající hodnoty | Aritmetika, porovnání, `print`, `if`, indexování a vestavěné funkce a metody na ni počkají a pokračují s výsledkem |
| Přesun čekající hodnoty | Přiřazení, literály seznamů a map, argumenty vlastních funkcí, `return`, `push`, `pop`, `shift` nečekají. `len(xs)` čeká jen tehdy, když je čekající samotné `xs` |
| Chyby | Agent, který selhal, nebo odpověď, která neodpovídá `-> type`, vyvolá chybu za běhu tam, kde se na hodnotu čeká |
| Typové anotace | Čekající hodnota projde anotací proměnné nebo parametru; odpověď se po příchodu kontroluje proti vlastnímu `-> type` daného volání ask |
| Limit | Současně běží nejvýše 8 agentů; další `async ask` čeká, až některý skončí |
| Nepoužitá volání ask | Volání ask, na které už nic neodkazuje, se zastaví, když ho GC uvolní, a volání ask, která na konci skriptu ještě běží, se zastaví |
