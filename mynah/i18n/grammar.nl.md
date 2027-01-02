# Mynah-grammatica

Dit is de volledige grammatica van de taal Mynah. Ben je nieuw, begin dan met de [handleiding](guide.md). Installatie, uitvoeren en opmerkingen over de implementatie staan in de [README](../README.md).

## 1. Basisregels

- Eén statement per regel, geen puntkomma's. Blokken gebruiken `{ }`.
- Commentaar loopt van `#` tot het einde van de regel.
- Identifiers mogen in elke taal worden geschreven, niet alleen met Engelse letters.
- Aanroepen krijgen altijd haakjes: `f(x)`, `print(a, b)`, `ask()`.
- Haakjes, blokken, typeannotaties en strings binnen `${expr}` kunnen tot 256 niveaus diep worden genest; diepere nesting is een compileerfout.

## 2. Gereserveerde woorden

| Groep | Gereserveerde woorden |
|---|---|
| Declareren en vrijgeven | `agent` `let` `fn` `free` |
| Besturing | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Aanroepen | `ask` `async` `print` |
| Waarden | `true` `false` `nil` |
| Logica | `and` `or` `not` |
| Types | `int` `number` `string` `bool` `any` `list` `map` |

Een gereserveerd woord kan niet worden gebruikt als naam van een variabele of functie, en ook niet als sleutel van een map.

## 3. Waarden

| Soort | Notatie |
|---|---|
| Getal | `42`, `3.5`, `-1` |
| String | `"text"` — `${expr}` voegt een waarde in; een letterlijke `${` schrijf je als `\$` |
| Booleaanse waarde, niets | `true`, `false`, `nil` |
| Lijst | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Functie | Een first-class functie die met `fn` is gedeclareerd (geen closures) |

Sleutels van een map zijn gewone expressies. Sleutels die letterlijke tekst zijn, krijgen aanhalingstekens, en een naam zonder aanhalingstekens wordt gelezen als variabele: in `{subject: 85}` is de sleutel de waarde van de variabele `subject`. Strings, getallen en booleaanse waarden kunnen sleutel zijn.

## 4. Variabelen

```mynah
let x = 1
let name: string = "Minji"     # de typeannotatie is optioneel
x = 2
x += 1                         # += -= *= /=
free x                         # vrijgeven. free a, b werkt ook
```

- `free` verbreekt de koppeling tussen een variabele en haar waarde. Het geheugen wordt bij de volgende GC teruggewonnen als niets anders meer naar de waarde verwijst.
- Een vrijgegeven variabele gebruiken is een fout (een compileerfout bij lokale variabelen, een runtimefout bij globale variabelen). Declareer je haar opnieuw met `let`, dan is ze weer bruikbaar.
- Een lokale variabele kan alleen worden vrijgegeven binnen het blok waarin ze is gedeclareerd. Globale variabelen kunnen overal worden vrijgegeven.
- Functies kunnen niet worden vrijgegeven.
- Ook zonder `free` verdwijnen lokale variabelen wanneer hun blok eindigt.

## 5. Operatoren

| Groep | Operatoren |
|---|---|
| Rekenen | `+` `-` `*` `/` `%`, unaire `-` |
| Strings aaneenschakelen | `"a" + value` |
| Vergelijken | `==` `!=` `<` `<=` `>` `>=` |
| Logica | `and` `or` `not` |
| Lidmaatschap | `value in list`, `key in map`, `character in string` |

- `==` en `!=` vergelijken de inhoud van lijsten en maps (bij maps doet de volgorde van de sleutels er niet toe).
- `+` en `-` kun je niet gebruiken op lijsten en maps. Die wijzig je alleen via methoden.

## 6. Toegang met vierkante haken

Wat tussen vierkante haken staat, is een gewone expressie. Bij een lijst schrijf je de index (vanaf 0), bij een map de sleutel.

```mynah
m["name"]                      # de tekst "name" is de sleutel
xs[0]   xs[-1]                 # getallen zoals ze zijn
m[key_var]   xs[i]   xs[i + 1] # de waarde van een variabele of een expressie
m["name"] = "value"            # schrijven. += en dergelijke werken ook
```

- `m[name]` gebruikt de waarde van de variabele `name` als sleutel. Sleutels die letterlijke tekst zijn, krijgen aanhalingstekens.
- De notatie `m.name` bestaat niet. `${ }` wordt niet gebruikt op de plaats van een sleutel (`${ }` wordt alleen binnen strings en prompts gebruikt).
- Een plek lezen die niet bestaat, geeft `nil` bij zowel lijsten als maps: `xs[99]`, `m["missing_key"]`. Een waarde in een niet-bestaande plek van een lijst zetten (`xs[99] = 1`) is een fout; om toe te voegen gebruik je `xs.push(value)`.
- Je kunt met vierkante haken geen teken uit een string halen. Gebruik `for character in string` of `list(string)`.

## 7. Besturingsstructuren

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # een bereik
for x in a_list { ... }
for k in a_map { ... }         # doorloopt de sleutels
for c in "string" { ... }      # doorloopt de tekens
break
continue
```

## 8. Functies

```mynah
fn add(a: int, b: int) -> int {        # typeannotaties zijn optioneel
  return a + b
}
print(add(1, 2))
```

## 9. Typeannotaties

| Notatie | Betekenis |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Basistypes |
| `[T]` | Een lijst van T |
| `{key: T, ...}` | Een map met die sleutels. Sleutels schrijf je als kale namen: `{name: string}`. Alleen sleutels die niet als naam te schrijven zijn, krijgen aanhalingstekens: `{"final score": int}` |
| `["a", "b"]` | Een van deze strings (schrijf er minstens twee) |
| `T?` | T of `nil` |

- Types schrijf je in `let name: type`, bij functieparameters en `-> return type`, en in `ask(...) -> type`.
- Alleen de plekken die je annoteert, worden tijdens het uitvoeren gecontroleerd.
- De notatie `"a"|"b"` bestaat niet.

## 10. Typeconversie

Een typenaam aanroepen als een functie zet een waarde om naar dat type.

| Aanroep | Resultaat |
|---|---|
| `string(value)` | De waarde als tekst. `string(29)` → `"29"` |
| `string(list, separator)` | De elementen, samengevoegd met het scheidingsteken. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Als getal. Een string die niet te lezen is, geeft `nil`; `true`/`false` geven `1`/`0` |
| `int(value)` | Als geheel getal, zonder het deel achter de komma. `int("-2.9")` → `-2` |
| `bool(value)` | Alleen `nil` en `false` zijn `false`; al het andere is `true` (ook `0` en `""` zijn `true`) |
| `list(value)` | Een lijst wordt gekopieerd, een string wordt zijn tekens, een map wordt zijn sleutels |
| `map(value)` | Een map wordt gekopieerd, een lijst van de vorm `[[key, value], ...]` wordt een map |

- Waarden van een soort die niet kan worden omgezet (`number([1])`, `list(3)` enzovoort) geven een runtimefout.
- Kopieën zijn oppervlakkig.
- `any` heeft geen conversiefunctie. Alleen een typenaam schrijven, zonder haakjes, is een compileerfout.

## 11. Methoden van lijsten en maps

Je roept ze alleen aan in de vorm `target.name(args)`. Ze wijzigen allemaal, behalve `pick`, het doel zelf.

| Aanroep | Wat het doet | Geeft terug |
|---|---|---|
| `xs.push(value)` | Aan het einde toevoegen | `xs` |
| `xs.push(list)` | De elementen aan het einde toevoegen | `xs` |
| `m.push(map)` | De map samenvoegen. Bij gelijke sleutels wint de waarde uit de latere map | `m` |
| `xs.remove(value)` | Elk element verwijderen dat gelijk is aan die waarde | `xs` |
| `xs.remove([value, ...])` | Alle waarden uit de lijst verwijderen | `xs` |
| `m.remove(key)` | Het paar sleutel:waarde verwijderen op sleutel | `m` |
| `m.remove([key, ...])` | De sleutels uit de lijst verwijderen | `m` |
| `xs.sort()` | Sorteren op waarde | `xs` |
| `m.sort()` | Sorteren op sleutel | `m` |
| `m.sort_by_value()` | Sorteren op waarde (hetzelfde als `sort()` op een lijst) | `m` |
| `xs.shift()` | Van het begin verwijderen (alleen lijsten) | De verwijderde waarde (`nil` als de lijst leeg is) |
| `xs.pop()` | Van het einde verwijderen (alleen lijsten) | De verwijderde waarde (`nil` als de lijst leeg is) |
| `xs.shuffle()` | De elementen in willekeurige volgorde zetten (alleen lijsten) | `xs` |
| `xs.pick()` | Een willekeurig element. De lijst verandert niet (alleen lijsten) | Het element (`nil` als de lijst leeg is) |

- Dezelfde naam doet hetzelfde bij lijsten en maps: `push` voegt toe, `remove` verwijdert, `sort` sorteert.
- De enige manier om één paar sleutel:waarde in een map te zetten is `m["key"] = value`. `m.set` of `m.add` bestaat niet.
- Alles behalve `shift`, `pop` en `pick` geeft het doel terug, dus je kunt aanroepen aan elkaar rijgen: `m.push({"a": 1}).remove("b")`.
- Als `push` of `remove` een lijst krijgt, worden altijd de elementen daarin een voor een verwerkt. Om de lijst zelf als één element te behandelen, zet je er nog een paar haken omheen: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` slaat ontbrekende waarden, ontbrekende sleutels en waarden die geen sleutel kunnen zijn (`nil` enzovoort) gewoon over. In een methodeargument is een sleutel een waarde, dus schrijf hem als string: `m.remove("name")`.
- De sorteervolgorde is booleaanse waarden < getallen < strings < al het andere, en gelijke waarden behouden hun oorspronkelijke volgorde. `nil`, lijsten, maps en functies komen aan het einde, in hun oorspronkelijke volgorde.
- Alleen deze methoden kunnen na een punt staan. Methodenamen zijn geen gereserveerde woorden, dus je kunt ze als variabelenaam gebruiken.
- De lijst met sleutels van een map krijg je met `list(m)`.

Gevallen die een runtimefout geven:

| Aanroep | Runtimefout |
|---|---|
| `push` | Het doel is geen lijst en geen map; een map kreeg een waarde die geen map is |
| `remove` `sort` `sort_by_value` | Het doel is geen lijst en geen map |
| `shift` `pop` `shuffle` `pick` | Het doel is geen lijst |

Een onbekende methodenaam, een verkeerd aantal argumenten en `xs.shift` zonder haakjes zijn compileerfouten.

## 12. Ingebouwde functies

| Functie | Wat het doet |
|---|---|
| `print(value, ...)` | De waarden op één regel afdrukken |
| `len(value)` | Het aantal tekens in een string, het aantal elementen in een lijst of map |
| `type(value)` | De typenaam als string |
| `split(string, separator)` | Een lijst met de stukken van de string |
| `args()` | De argumenten die bij het starten na de scriptnaam zijn opgegeven (een lijst van strings) |
| `input()`, `input(prompt text)` | Tijdens het uitvoeren één regel lezen, als string zonder de regeleinde. Een lege regel is `""`; aan het einde van de invoer `nil` |
| `log(value, ...)` | Eén regel alleen naar het logbestand schrijven, zonder die op het scherm af te drukken |
| `sleep(seconds)` | Zo lang pauzeren. Breuken zijn toegestaan |
| `await(value, ...)` | Wachten op elke openstaande `async ask` tussen de waarden, ook die binnen lijsten en maps. Geeft `nil` terug |
| `to_json(value)`, `from_json(string)` | Omzetten naar JSON, JSON lezen |
| `gc()` | De GC meteen uitvoeren |
| `time()` | De huidige tijd in seconden sinds 1970-01-01 UTC, met decimalen. Loopt door tijdens `sleep` en `ask`, dus gebruik dit om te meten hoelang iets duurde |
| `date()`, `date(format)`, `date(format, time)` | Lokale datum en tijd als string, nu of op dat moment (seconden, zoals van `time()`): `"2026-12-21 14:05:09"`. De opmaak gebruikt strftime-conversies: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` is niet toegestaan) |
| `datetime()`, `datetime(time)` | Lokale datum en tijd opgesplitst in een map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` loopt van 1 (maandag) tot 7 (zondag); `yearday` is 1 op 1 januari |
| `timestamp(map)` | Het omgekeerde van `datetime`: van een map naar seconden. `year` is verplicht; `month` en `day` zijn standaard 1, de rest 0. Waarden buiten het bereik schuiven door: `"month": 13` is januari van het volgende jaar. `weekday` en `yearday` worden genegeerd; elke andere sleutel is een fout |
| `parse_date(string)` | `"2026-12-22"`, `"2026-12-22 14:05"` of `"2026-12-22 14:05:09"` (`T` in plaats van de spatie mag ook) lezen als lokale tijd en de seconden teruggeven. `nil` als de tekst een andere vorm heeft of een dag noemt die niet bestaat |
| `rand()`, `rand(a, b)` | Een willekeurig getal van 0 tot 1 (1 niet inbegrepen); een willekeurig geheel getal van `a` tot en met `b`. Niet voor wachtwoorden of sleutels |
| `seed(n)` | De willekeurige reeks vastzetten met een geheel getal, zodat een uitvoering kan worden herhaald. Dezelfde seed geeft op elk besturingssysteem dezelfde getallen. Zonder seed is elke uitvoering anders |
| `clock()` `sqrt(x)` `floor(x)` | CPU-tijd die het programma heeft gebruikt (seconden), vierkantswortel, naar beneden afronden |

Tijden zijn getallen: seconden sinds 1970-01-01 UTC. Tel er seconden bij op om een tijd te verschuiven (`time() + 86400` is een dag later); om bij een overgang van zomer- of wintertijd dezelfde kloktijd te houden, ga je via een map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Tijden van 1970 tot 3000 werken; andere zijn een runtimefout (`parse_date` geeft `nil` terug).

### Logbestand

Alles wat tijdens het uitvoeren over het scherm gaat, wordt ook ongewijzigd naar het logbestand geschreven. Datum en tijd staan alleen op de begin- en de eindregel.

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

| Wat wordt vastgelegd | Hoe het in het log staat |
|---|---|
| Uitvoer van `print()` | Hetzelfde als op het scherm |
| `input()` | Zoals op het scherm, de ingevoerde tekst direct na de prompt: `Name: Minji` |
| Compileerfouten, runtimefouten | Hetzelfde als op het scherm (inclusief de aanroeptrace) |
| `log(value, ...)` | De waarden op één regel. Niet zichtbaar op het scherm, alleen vastgelegd in het log |
| Prompt die naar een agent gaat | `[ask] agent-name: prompt` — alleen de eerste 100 tekens, gevolgd door `…` als de tekst langer is (regeleinden worden spaties) |
| Resultaat dat een agent teruggeeft | `[answer] agent-name: result` (volledig) |
| `async ask` | Dezelfde twee regels met een volgnummer: `[ask #3] agent-name: prompt` bij het starten, `[answer #3] agent-name: result` wanneer erop wordt gewacht |

- Elke uitvoering begint met `# script-file-name` en `(yyyy-mm-dd hh:mm:ss start)` en eindigt met `(yyyy-mm-dd hh:mm:ss end)`, met lege regels ertussen. De eindregel wordt ook geschreven als de uitvoering met een fout eindigt.
- Het logbestand stel je bij het starten in met `--log path`. Doe je dat niet, dan is het de scriptnaam waarin `.myn` is vervangen door `.log` (`a.myn` → `a.log`).
- Het bestand wordt niet bij elke uitvoering geleegd; nieuwe uitvoer wordt aan het einde toegevoegd.
- Een nieuw logbestand is alleen leesbaar voor de eigenaar, omdat er prompts en antwoorden in staan. Het standaardlogbestand wordt niet via een symbolische link geopend (een link die naast het script is geplaatst, zou de uitvoer anders naar een ander bestand kunnen omleiden); een pad dat met `--log` is opgegeven, wordt ook gevolgd als het een link is, dus `--log /dev/stderr` werkt.
- Als het logbestand niet kan worden geopend, meldt Mynah dat één keer en draait het verder zonder logging (`log()` rechtstreeks aanroepen is dan een runtimefout).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' beëindigt de opties: het volgende argument is het script, ook als het met '-' begint
```

## 13. Agents

Declareer de agents die je gebruikt met `agent` bovenaan het bestand, en roep ze aan met `ask`.

```mynah
agent claude                                      # de eerst gedeclareerde is de standaardagent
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

| Soort | Opdracht die wordt uitgevoerd | Hoe het resultaat wordt ontvangen |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON-uitvoer; het type wordt doorgegeven met `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standaarduitvoer |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standaarduitvoer |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standaarduitvoer |
| `cli` | Elk ander programma: `cmd [args...] prompt` | Standaarduitvoer |

- Agents worden vóór elk ander statement gedeclareerd. Elke soort werkt door een opdrachtregelprogramma uit te voeren, zonder tussenkomst van een shell, dus een prompt is veilig, welke tekens die ook bevat.
- Op Windows wordt een met npm geïnstalleerd programma (een `.cmd`-bestand) rechtstreeks gestart, zonder de opdrachtprompt. Elk ander batchbestand wordt door de opdrachtprompt uitgevoerd, met de prompt tussen aanhalingstekens zodat geen enkel teken erin als opdracht werkt; een prompt met regeleinden kan niet aan zo'n bestand worden doorgegeven.
- Opties schrijf je als literalen (een string, `true`/`false` of een lijst van strings). Algemeen: `cmd` (het uitvoerbare bestand; verplicht voor `cli`), `args` (extra opdrachtregelargumenten), `model`, `system` (systeemprompt), `dir` (werkmap). Alleen voor `claude`: `tools` (toegestane tools), `permission`. `cli` heeft geen optie `model`.
- Bij de soorten die via de standaarduitvoer antwoorden, voegt `-> type` een JSON Schema-instructie toe aan het einde van de prompt, en de JSON wordt uit de teruggegeven tekst gehaald. `system` wordt vóór de prompt geplaatst.
- Als je de naam in `ask(name)` leeg laat, wordt de standaardagent gebruikt. De haakjes kun je niet weglaten.
- Als je `-> type` weglaat, komt het antwoord terug als string. De teruggegeven waarde wordt tegen het type gecontroleerd.
- Wat binnen `/* */` staat, is geen commentaar maar de prompt. Die mag meerdere regels beslaan; lege regels aan het begin en einde en de gemeenschappelijke inspringing worden verwijderd.
- `${expr}` in een prompt voegt de waarde op die plek in (lijsten en maps als JSON). Een letterlijke `${` schrijf je als `\$`, en een `*/` die het blok niet afsluit als `\*/`.
- `ask` is een expressie en kan dus overal staan: in `let`, `if`, `return` of een functieargument. `agent` gebruiken waar een expressie wordt verwacht, is een compileerfout.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regel | Details |
|---|---|
| `async ask(...)` | Start de agent en geeft meteen een openstaande waarde terug. Na `async` mag alleen een `ask`-aanroep volgen |
| `await(value, ...)` | Wacht op elke openstaande waarde tussen de argumenten, ook die binnen lijsten en maps |
| Een openstaande waarde gebruiken | Rekenen, vergelijken, `print`, `if`, indexeren en ingebouwde functies en methoden wachten erop en gaan verder met het resultaat |
| Een openstaande waarde doorgeven | Toewijzing, lijst- en mapliteralen, argumenten van je eigen functies, `return`, `push`, `pop`, `shift` wachten niet. `len(xs)` wacht alleen als `xs` zelf openstaat |
| Fouten | Een mislukte agent of een antwoord dat niet bij `-> type` past, geeft de runtimefout op de plek waar op de waarde wordt gewacht |
| Typeannotaties | Een openstaande waarde voldoet aan de annotatie van een variabele of parameter; het antwoord wordt bij aankomst gecontroleerd tegen de eigen `-> type` van de ask |
| Limiet | Er draaien hoogstens 8 agents tegelijk; een volgende `async ask` wacht tot er een klaar is |
| Ongebruikte asks | Een ask waar niets meer naar verwijst, wordt gestopt wanneer de GC hem vrijgeeft, en asks die aan het einde van het script nog draaien, worden gestopt |
