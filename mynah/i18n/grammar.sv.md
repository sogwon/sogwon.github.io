# Mynahs grammatik

Det här är den fullständiga grammatiken för språket Mynah. Är du ny, börja med [guiden](guide.md). Installation, körning och anteckningar om implementationen finns i [README](../README.md).

## 1. Grundregler

- En sats per rad, inga semikolon. Block använder `{ }`.
- En kommentar går från `#` till radens slut.
- Identifierare kan skrivas på vilket språk som helst, inte bara med engelska bokstäver.
- Anrop skrivs alltid med parenteser: `f(x)`, `print(a, b)`, `ask()`.
- Parenteser, block, typannoteringar och strängar inuti `${expr}` kan nästlas upp till 256 nivåer djupt; djupare nästling är ett kompileringsfel.

## 2. Reserverade ord

| Grupp | Reserverade ord |
|---|---|
| Deklarera och frigöra | `agent` `let` `fn` `free` |
| Flöde | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Anrop | `ask` `async` `print` |
| Värden | `true` `false` `nil` |
| Logik | `and` `or` `not` |
| Typer | `int` `number` `string` `bool` `any` `list` `map` |

Ett reserverat ord kan inte användas som namn på en variabel eller funktion, och inte heller som nyckel i en map.

## 3. Värden

| Sort | Notation |
|---|---|
| Tal | `42`, `3.5`, `-1` |
| Sträng | `"text"` — `${expr}` sätter in ett värde; ett bokstavligt `${` skrivs `\$` |
| Booleskt värde, ingenting | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funktion | En förstaklassfunktion som deklareras med `fn` (inga closures) |

Nycklar i en map är vanliga uttryck. Nycklar som är bokstavlig text skrivs inom citattecken, och ett namn utan citattecken läses som en variabel: i `{subject: 85}` är nyckeln värdet på variabeln `subject`. Strängar, tal och booleska värden kan vara nycklar.

## 4. Variabler

```mynah
let x = 1
let name: string = "Minji"     # typannoteringen är valfri
x = 2
x += 1                         # += -= *= /=
free x                         # frigör den. free a, b fungerar också
```

- `free` bryter kopplingen mellan en variabel och dess värde. Minnet återtas vid nästa GC om inget annat refererar till värdet.
- Att använda en frigjord variabel är ett fel (ett kompileringsfel för lokala variabler, ett körtidsfel för globala variabler). Deklarerar du den igen med `let` går den att använda igen.
- En lokal variabel kan bara frigöras i det block där den deklarerades. Globala variabler kan frigöras var som helst.
- Funktioner kan inte frigöras.
- Även utan `free` försvinner lokala variabler när deras block tar slut.

## 5. Operatorer

| Grupp | Operatorer |
|---|---|
| Aritmetik | `+` `-` `*` `/` `%`, unärt `-` |
| Strängsammanfogning | `"a" + value` |
| Jämförelse | `==` `!=` `<` `<=` `>` `>=` |
| Logik | `and` `or` `not` |
| Tillhörighet | `value in list`, `key in map`, `character in string` |

- `==` och `!=` jämför innehållet i listor och map:ar (nycklarnas ordning spelar ingen roll för map:ar).
- `+` och `-` kan inte användas på listor och map:ar. De ändras bara via metoder.

## 6. Åtkomst med hakparenteser

Det som står inom hakparenteser är ett vanligt uttryck. För en lista skriver du index (från 0), för en map skriver du nyckeln.

```mynah
m["name"]                      # texten "name" är nyckeln
xs[0]   xs[-1]                 # tal som de är
m[key_var]   xs[i]   xs[i + 1] # värdet på en variabel eller ett uttryck
m["name"] = "value"            # skrivning. += och liknande fungerar också
```

- `m[name]` använder värdet på variabeln `name` som nyckel. Nycklar som är bokstavlig text skrivs inom citattecken.
- Notationen `m.name` finns inte. `${ }` används inte på nyckelns plats (`${ }` används bara i strängar och prompter).
- Att läsa en plats som inte finns ger `nil` för både listor och map:ar: `xs[99]`, `m["missing_key"]`. Att lägga ett värde på en plats som inte finns i en lista (`xs[99] = 1`) är ett fel; för att lägga till använder du `xs.push(value)`.
- Du kan inte plocka ut ett tecken ur en sträng med hakparenteser. Använd `for character in string` eller `list(string)`.

## 7. Flödeskontroll

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # ett intervall
for x in a_list { ... }
for k in a_map { ... }         # går igenom nycklarna
for c in "string" { ... }      # går igenom tecknen
break
continue
```

## 8. Funktioner

```mynah
fn add(a: int, b: int) -> int {        # typannoteringar är valfria
  return a + b
}
print(add(1, 2))
```

## 9. Typannoteringar

| Notation | Betydelse |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Grundtyper |
| `[T]` | En lista av T |
| `{key: T, ...}` | En map som har de nycklarna. Nycklar skrivs som rena namn: `{name: string}`. Bara nycklar som inte kan skrivas som ett namn får citattecken: `{"final score": int}` |
| `["a", "b"]` | En av de här strängarna (skriv minst två) |
| `T?` | T eller `nil` |

- Typer skrivs i `let name: type`, på funktionsparametrar och `-> return type`, och i `ask(...) -> type`.
- Bara det du annoterar kontrolleras vid körning.
- Notationen `"a"|"b"` finns inte.

## 10. Typkonvertering

Att anropa ett typnamn som en funktion konverterar ett värde till den typen.

| Anrop | Resultat |
|---|---|
| `string(value)` | Värdet som text. `string(29)` → `"29"` |
| `string(list, separator)` | Elementen sammanfogade med avgränsaren. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Som ett tal. En sträng som inte kan läsas ger `nil`; `true`/`false` ger `1`/`0` |
| `int(value)` | Som ett heltal, decimaldelen stryks. `int("-2.9")` → `-2` |
| `bool(value)` | Bara `nil` och `false` är `false`; allt annat är `true` (även `0` och `""` är `true`) |
| `list(value)` | En lista kopieras, en sträng blir sina tecken, en map blir sina nycklar |
| `map(value)` | En map kopieras, en lista på formen `[[key, value], ...]` blir en map |

- Värden av en sort som inte kan konverteras (`number([1])`, `list(3)` och så vidare) ger ett körtidsfel.
- Kopior är grunda.
- `any` har ingen konverteringsfunktion. Att skriva enbart ett typnamn, utan parenteser, är ett kompileringsfel.

## 11. Metoder för listor och map:ar

De anropas bara på formen `target.name(args)`. Alla utom `pick` ändrar målet på plats.

| Anrop | Vad det gör | Returnerar |
|---|---|---|
| `xs.push(value)` | Lägg till sist | `xs` |
| `xs.push(list)` | Lägg till elementen sist | `xs` |
| `m.push(map)` | Slå ihop med en map. Vid lika nycklar vinner värdet från den senare | `m` |
| `xs.remove(value)` | Ta bort alla element som är lika med värdet | `xs` |
| `xs.remove([value, ...])` | Ta bort alla värden som finns i listan | `xs` |
| `m.remove(key)` | Ta bort paret nyckel:värde via nyckeln | `m` |
| `m.remove([key, ...])` | Ta bort nycklarna i listan | `m` |
| `xs.sort()` | Sortera efter värde | `xs` |
| `m.sort()` | Sortera efter nyckel | `m` |
| `m.sort_by_value()` | Sortera efter värde (samma som `sort()` på en lista) | `m` |
| `xs.shift()` | Ta bort från början (endast listor) | Det borttagna värdet (`nil` om listan är tom) |
| `xs.pop()` | Ta bort från slutet (endast listor) | Det borttagna värdet (`nil` om listan är tom) |
| `xs.shuffle()` | Lägg elementen i slumpmässig ordning (endast listor) | `xs` |
| `xs.pick()` | Ett slumpmässigt element. Listan ändras inte (endast listor) | Elementet (`nil` om listan är tom) |

- Samma namn gör samma sak på listor och map:ar: `push` lägger till, `remove` tar bort, `sort` sorterar.
- Det enda sättet att lägga in ett enskilt par nyckel:värde i en map är `m["key"] = value`. Det finns ingen `m.set` eller `m.add`.
- Allt utom `shift`, `pop` och `pick` returnerar målet, så anrop kan kedjas: `m.push({"a": 1}).remove("b")`.
- När `push` eller `remove` får en lista hanteras alltid elementen i den ett i taget. Vill du behandla själva listan som ett enda element omsluter du den en gång till: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` hoppar helt enkelt över värden som saknas, nycklar som saknas och värden som inte kan vara nycklar (`nil` och så vidare). I ett metodargument är en nyckel ett värde, så skriv den som en sträng: `m.remove("name")`.
- Sorteringsordningen är booleska värden < tal < strängar < allt annat, och lika värden behåller sin ursprungliga ordning. `nil`, listor, map:ar och funktioner hamnar sist i sin ursprungliga ordning.
- Bara de här metoderna kan stå efter en punkt. Metodnamn är inte reserverade ord, så de kan användas som variabelnamn.
- Listan med en maps nycklar får du med `list(m)`.

Fall som ger ett körtidsfel:

| Anrop | Körtidsfel |
|---|---|
| `push` | Målet är varken en lista eller en map; en map fick ett värde som inte är en map |
| `remove` `sort` `sort_by_value` | Målet är varken en lista eller en map |
| `shift` `pop` `shuffle` `pick` | Målet är inte en lista |

Ett okänt metodnamn, fel antal argument och `xs.shift` utan parenteser är kompileringsfel.

## 12. Inbyggda funktioner

| Funktion | Vad den gör |
|---|---|
| `print(value, ...)` | Skriv ut värdena på en rad |
| `len(value)` | Antalet tecken i en sträng, antalet element i en lista eller map |
| `type(value)` | Typnamnet som en sträng |
| `split(string, separator)` | En lista med strängens delar |
| `args()` | Argumenten som skrevs efter skriptnamnet vid start (en lista av strängar) |
| `input()`, `input(prompt text)` | Läs en rad under körning, som sträng utan radbrytningen. En tom rad är `""`; vid slutet av inmatningen `nil` |
| `log(value, ...)` | Skriv en rad enbart till loggfilen, utan att skriva ut den på skärmen |
| `sleep(seconds)` | Pausa så länge. Decimaler är tillåtna |
| `await(value, ...)` | Vänta på varje väntande `async ask` bland värdena, även de som ligger i listor och map:ar. Returnerar `nil` |
| `to_json(value)`, `from_json(string)` | Konvertera till JSON, läs JSON |
| `gc()` | Kör GC direkt |
| `time()` | Aktuell tid i sekunder sedan 1970-01-01 UTC, med decimaler. Fortsätter räkna under `sleep` och `ask`, så använd den för att mäta hur lång tid något tog |
| `date()`, `date(format)`, `date(format, time)` | Lokalt datum och lokal tid som sträng, nu eller vid den angivna tidpunkten (sekunder, som från `time()`): `"2026-12-21 14:05:09"`. Formatet använder strftime-koder: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` är inte tillåtet) |
| `datetime()`, `datetime(time)` | Lokalt datum och lokal tid uppdelade i en map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` är 1 (måndag) till 7 (söndag); `yearday` är 1 den 1 januari |
| `timestamp(map)` | Motsatsen till `datetime`: från en map till sekunder. `year` är obligatoriskt; `month` och `day` är 1 om de utelämnas, resten 0. Värden utanför sitt intervall förs vidare: `"month": 13` är januari året därpå. `weekday` och `yearday` ignoreras; alla andra nycklar är ett fel |
| `parse_date(string)` | Läs `"2026-12-22"`, `"2026-12-22 14:05"` eller `"2026-12-22 14:05:09"` (`T` i stället för mellanslaget går också bra) som lokal tid och returnera sekunderna. `nil` om texten har en annan form eller anger en dag som inte finns |
| `rand()`, `rand(a, b)` | Ett slumptal från 0 upp till (men inte med) 1; ett slumpmässigt heltal från `a` till `b`, båda inräknade. Inte för lösenord eller nycklar |
| `seed(n)` | Lås slumpföljden med ett heltal, så att en körning kan upprepas. Samma frö ger samma tal på alla operativsystem. Utan det blir varje körning olika |
| `clock()` `sqrt(x)` `floor(x)` | CPU-tid som programmet har använt (sekunder), kvadratrot, avrundning nedåt |

Tider är tal: sekunder sedan 1970-01-01 UTC. Lägg till sekunder för att flytta en tid (`time() + 86400` är en dag senare); för att behålla samma klockslag över en omställning till eller från sommartid, gå via en map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Tider från 1970 till 3000 fungerar; andra är ett körtidsfel (`parse_date` returnerar `nil`).

### Loggfil

Allt som passerar skärmen under en körning skrivs också oförändrat till loggfilen. Datum och tid står bara på start- och slutraden.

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

| Vad som sparas | Hur det ser ut i loggen |
|---|---|
| Utdata från `print()` | Samma som på skärmen |
| `input()` | Som på skärmen, den inmatade texten direkt efter prompten: `Name: Minji` |
| Kompileringsfel, körtidsfel | Samma som på skärmen (inklusive anropskedjan) |
| `log(value, ...)` | Värdena på en rad. Visas inte på skärmen, sparas bara i loggen |
| Prompt som skickas till en agent | `[ask] agent-name: prompt` — bara de första 100 tecknen, följt av `…` om den är längre (radbrytningar blir mellanslag) |
| Resultat som en agent returnerar | `[answer] agent-name: result` (i sin helhet) |
| `async ask` | Samma två rader med ett löpnummer: `[ask #3] agent-name: prompt` när den startar, `[answer #3] agent-name: result` när den väntas in |

- Varje körning börjar med `# script-file-name` och `(yyyy-mm-dd hh:mm:ss start)` och slutar med `(yyyy-mm-dd hh:mm:ss end)`, med tomma rader emellan. Slutraden skrivs även när körningen slutar med ett fel.
- Du anger loggfilen med `--log path` vid start. Gör du inte det blir den skriptnamnet med `.myn` utbytt mot `.log` (`a.myn` → `a.log`).
- Filen töms inte vid varje körning; ny utdata läggs till i slutet.
- En ny loggfil kan bara läsas av sin ägare, eftersom den innehåller promptar och svar. Standardloggen öppnas inte via en symbolisk länk (en länk som någon lagt bredvid skriptet skulle annars kunna styra om utdatan till en annan fil); en sökväg som anges med `--log` följs även om den är en länk, så `--log /dev/stderr` fungerar.
- Om loggfilen inte kan öppnas meddelar Mynah det en gång och fortsätter köra utan loggning (att anropa `log()` direkt är då ett körtidsfel).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' avslutar flaggorna: nästa argument är skriptet även om det börjar med '-'
```

## 13. Agenter

Deklarera agenterna du använder med `agent` överst i filen och anropa dem med `ask`.

```mynah
agent claude                                      # den som deklareras först är standardagenten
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

| Sort | Kommando som körs | Hur resultatet tas emot |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON-utdata; typen skickas med `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standardutdata |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standardutdata |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standardutdata |
| `cli` | Vilket annat program som helst: `cmd [args...] prompt` | Standardutdata |

- Agenter deklareras före alla andra satser. Varje sort fungerar genom att köra ett kommandoradsprogram, utan att gå via ett skal, så en prompt är säker oavsett vilka tecken den innehåller.
- På Windows startas ett program som installerats med npm (en `.cmd`-fil) direkt, utan kommandotolken. Alla andra batchfiler körs av kommandotolken, med prompten inom citattecken så att inget tecken i den fungerar som ett kommando; en prompt med radbrytningar kan inte skickas till en sådan fil.
- Alternativ skrivs som literaler (en sträng, `true`/`false` eller en lista av strängar). Gemensamma: `cmd` (den körbara filen; krävs för `cli`), `args` (extra kommandoradsargument), `model`, `system` (systemprompt), `dir` (arbetsmapp). Endast `claude`: `tools` (tillåtna verktyg), `permission`. `cli` har inget alternativ `model`.
- För de sorter som svarar på standardutdata lägger `-> type` till en JSON Schema-instruktion i slutet av prompten, och JSON-datan extraheras ur den returnerade texten. `system` läggs in före prompten.
- Om du lämnar namnet i `ask(name)` tomt används standardagenten. Parenteserna kan inte utelämnas.
- Om du utelämnar `-> type` kommer svaret tillbaka som en sträng. Det returnerade värdet kontrolleras mot typen.
- Det som står inom `/* */` är inte en kommentar utan prompten. Den kan sträcka sig över flera rader; tomma rader i början och slutet och den gemensamma indenteringen tas bort.
- `${expr}` i en prompt sätter in värdet på den platsen (listor och map:ar som JSON). Skriv ett bokstavligt `${` som `\$`, och ett `*/` som inte avslutar blocket som `\*/`.
- `ask` är ett uttryck och kan därför användas överallt: i `let`, `if`, `return` eller ett funktionsargument. Att använda `agent` där ett uttryck väntas är ett kompileringsfel.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regel | Detaljer |
|---|---|
| `async ask(...)` | Startar agenten och returnerar direkt ett väntande värde. Efter `async` får bara ett `ask`-anrop följa |
| `await(value, ...)` | Väntar på varje väntande värde bland argumenten, även de som ligger i listor och map:ar |
| Använda ett väntande värde | Aritmetik, jämförelser, `print`, `if`, indexering samt inbyggda funktioner och metoder väntar in det och fortsätter med resultatet |
| Flytta ett väntande värde | Tilldelning, list- och map-literaler, argument till egna funktioner, `return`, `push`, `pop`, `shift` väntar inte. `len(xs)` väntar bara om `xs` självt är väntande |
| Fel | En agent som misslyckas eller ett svar som inte stämmer med `-> type` ger körtidsfelet där värdet väntas in |
| Typannoteringar | Ett väntande värde godkänns av en annotering på en variabel eller parameter; svaret kontrolleras mot anropets egen `-> type` när det kommer |
| Gräns | Högst 8 agenter körs samtidigt; ytterligare ett `async ask` väntar tills en blir klar |
| Oanvända ask | Ett ask som inget längre refererar till stoppas när GC frigör det, och ask som fortfarande körs när skriptet tar slut stoppas |
