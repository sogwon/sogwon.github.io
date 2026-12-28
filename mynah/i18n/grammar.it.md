# Grammatica di Mynah

Questa è la grammatica completa del linguaggio Mynah. Se sei alle prime armi, comincia dalla [guida](guide.md). L'installazione, le modalità di esecuzione e le note sull'implementazione si trovano nel [README](../README.md).

## 1. Regole di base

- Un'istruzione per riga, senza punti e virgola. I blocchi usano `{ }`.
- Un commento va da `#` fino alla fine della riga.
- Gli identificatori si possono scrivere in qualsiasi lingua, non solo con le lettere dell'alfabeto inglese.
- Le chiamate richiedono sempre le parentesi: `f(x)`, `print(a, b)`, `ask()`.
- Parentesi, blocchi, annotazioni di tipo e stringhe dentro `${expr}` si possono annidare fino a 256 livelli; un annidamento più profondo è un errore di compilazione.

## 2. Parole riservate

| Gruppo | Parole riservate |
|---|---|
| Dichiarazione e liberazione | `agent` `let` `fn` `free` |
| Flusso | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Chiamate | `ask` `async` `print` |
| Valori | `true` `false` `nil` |
| Logica | `and` `or` `not` |
| Tipi | `int` `number` `string` `bool` `any` `list` `map` |

Una parola riservata non può essere usata come nome di variabile o di funzione, né come chiave di una mappa.

## 3. Valori

| Genere | Notazione |
|---|---|
| Numero | `42`, `3.5`, `-1` |
| Stringa | `"text"` — `${expr}` inserisce un valore; un `${` letterale si scrive `\$` |
| Booleano, niente | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Mappa | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funzione | Una funzione di prima classe dichiarata con `fn` (senza chiusure) |

Le chiavi di una mappa sono normali espressioni. Le chiavi di testo letterale vanno tra virgolette, e un nome senza virgolette viene letto come variabile: in `{subject: 85}` la chiave è il valore della variabile `subject`. I valori che possono fare da chiave sono stringhe, numeri e booleani.

## 4. Variabili

```mynah
let x = 1
let name: string = "Minji"     # l'annotazione di tipo è facoltativa
x = 2
x += 1                         # += -= *= /=
free x                         # la libera. Funziona anche free a, b
```

- `free` spezza il legame tra una variabile e il suo valore. La memoria viene recuperata al GC successivo se nient'altro fa riferimento al valore.
- Usare una variabile liberata è un errore (un errore di compilazione per le variabili locali, un errore di esecuzione per le variabili globali). Dichiarandola di nuovo con `let` torna utilizzabile.
- Una variabile locale può essere liberata solo dentro il blocco in cui è stata dichiarata. Le variabili globali possono essere liberate ovunque.
- Le funzioni non possono essere liberate.
- Anche senza `free`, le variabili locali scompaiono quando il loro blocco termina.

## 5. Operatori

| Gruppo | Operatori |
|---|---|
| Aritmetica | `+` `-` `*` `/` `%`, `-` unario |
| Concatenazione di stringhe | `"a" + value` |
| Confronto | `==` `!=` `<` `<=` `>` `>=` |
| Logica | `and` `or` `not` |
| Appartenenza | `value in list`, `key in map`, `character in string` |

- `==` e `!=` confrontano il contenuto di liste e mappe (per le mappe l'ordine delle chiavi non conta).
- `+` e `-` non si possono usare su liste e mappe. Queste si modificano solo tramite i metodi.

## 6. Accesso con parentesi quadre

Ciò che sta dentro le parentesi quadre è una normale espressione. Per una lista si scrive l'indice (a partire da 0), per una mappa la chiave.

```mynah
m["name"]                      # il testo "name" è la chiave
xs[0]   xs[-1]                 # numeri così come sono
m[key_var]   xs[i]   xs[i + 1] # il valore di una variabile o di un'espressione
m["name"] = "value"            # scrittura. Funzionano anche += e simili
```

- `m[name]` usa il valore della variabile `name` come chiave. Le chiavi di testo letterale vanno tra virgolette.
- Non esiste la notazione `m.name`. `${ }` non si usa in posizione di chiave (`${ }` si usa solo dentro stringhe e prompt).
- Leggere una posizione che non esiste dà `nil` sia per le liste sia per le mappe: `xs[99]`, `m["missing_key"]`. Inserire un valore in una posizione di lista che non esiste (`xs[99] = 1`) è un errore; per aggiungere in fondo, usa `xs.push(value)`.
- Non si può estrarre un carattere da una stringa con le parentesi quadre. Usa `for character in string` oppure `list(string)`.

## 7. Controllo del flusso

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # un intervallo
for x in a_list { ... }
for k in a_map { ... }         # scorre le chiavi
for c in "string" { ... }      # scorre i caratteri
break
continue
```

## 8. Funzioni

```mynah
fn add(a: int, b: int) -> int {        # le annotazioni di tipo sono facoltative
  return a + b
}
print(add(1, 2))
```

## 9. Annotazioni di tipo

| Notazione | Significato |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipi di base |
| `[T]` | Una lista di T |
| `{key: T, ...}` | Una mappa che ha quelle chiavi. Le chiavi si scrivono come nomi senza virgolette: `{name: string}`. Vanno tra virgolette solo le chiavi che non si possono scrivere come nome: `{"final score": int}` |
| `["a", "b"]` | Una di queste stringhe (scrivine almeno due) |
| `T?` | T oppure `nil` |

- I tipi si scrivono in `let name: type`, sui parametri delle funzioni e in `-> return type`, e in `ask(...) -> type`.
- Durante l'esecuzione vengono controllati solo i punti che annoti.
- Non esiste la notazione `"a"|"b"`.

## 10. Conversione di tipo

Chiamare il nome di un tipo come se fosse una funzione converte un valore in quel tipo.

| Chiamata | Risultato |
|---|---|
| `string(value)` | Il valore come testo. `string(29)` → `"29"` |
| `string(list, separator)` | Gli elementi uniti con il separatore. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Come numero. Una stringa che non si può leggere dà `nil`; `true`/`false` danno `1`/`0` |
| `int(value)` | Come intero, scartando la parte frazionaria. `int("-2.9")` → `-2` |
| `bool(value)` | Solo `nil` e `false` sono `false`; tutto il resto è `true` (anche `0` e `""` sono `true`) |
| `list(value)` | Una lista viene copiata, una stringa diventa i suoi caratteri, una mappa diventa le sue chiavi |
| `map(value)` | Una mappa viene copiata, una lista `[[key, value], ...]` diventa una mappa |

- I valori di un genere che non si può convertire (`number([1])`, `list(3)` e così via) sono un errore di esecuzione.
- Le copie sono superficiali.
- `any` non ha una funzione di conversione. Scrivere il nome di un tipo da solo, senza parentesi, è un errore di compilazione.

## 11. Metodi di liste e mappe

Si chiamano solo nella forma `target.name(args)`. Tutti tranne `pick` modificano direttamente il destinatario, senza crearne una copia.

| Chiamata | Che cosa fa | Restituisce |
|---|---|---|
| `xs.push(value)` | Aggiunge in fondo | `xs` |
| `xs.push(list)` | Aggiunge gli elementi in fondo | `xs` |
| `m.push(map)` | Unisce la mappa. A parità di chiave, vince il valore della mappa successiva | `m` |
| `xs.remove(value)` | Toglie tutti gli elementi uguali a quel valore | `xs` |
| `xs.remove([value, ...])` | Toglie tutti i valori presenti nella lista | `xs` |
| `m.remove(key)` | Elimina la coppia chiave:valore in base alla chiave | `m` |
| `m.remove([key, ...])` | Elimina le chiavi presenti nella lista | `m` |
| `xs.sort()` | Ordina per valore | `xs` |
| `m.sort()` | Ordina per chiave | `m` |
| `m.sort_by_value()` | Ordina per valore (come `sort()` su una lista) | `m` |
| `xs.shift()` | Toglie dall'inizio (solo liste) | Il valore tolto (`nil` se è vuota) |
| `xs.pop()` | Toglie dalla fine (solo liste) | Il valore tolto (`nil` se è vuota) |
| `xs.shuffle()` | Mette gli elementi in ordine casuale (solo liste) | `xs` |
| `xs.pick()` | Un elemento a caso. La lista non cambia (solo liste) | L'elemento (`nil` se è vuota) |

- Lo stesso nome fa lo stesso lavoro su liste e mappe: `push` aggiunge, `remove` toglie, `sort` ordina.
- L'unico modo per inserire una singola coppia chiave:valore in una mappa è `m["key"] = value`. Non esistono `m.set` né `m.add`.
- Tutti tranne `shift`, `pop` e `pick` restituiscono il destinatario, quindi le chiamate si possono concatenare: `m.push({"a": 1}).remove("b")`.
- Quando `push` o `remove` ricevono una lista, ne trattano sempre gli elementi uno alla volta. Per trattare la lista stessa come un unico elemento, racchiudila ancora una volta: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` ignora semplicemente i valori che non esistono, le chiavi che non esistono e i valori che non possono fare da chiave (`nil` e così via). Nell'argomento di un metodo una chiave è un valore, quindi scrivila come stringa: `m.remove("name")`.
- L'ordinamento è booleani < numeri < stringhe < tutto il resto, e i valori uguali mantengono l'ordine originale. `nil`, liste, mappe e funzioni si raccolgono in fondo nel loro ordine originale.
- Dopo un punto possono comparire solo questi metodi. I nomi dei metodi non sono parole riservate, quindi si possono usare come nomi di variabile.
- La lista delle chiavi di una mappa si ottiene con `list(m)`.

Casi che sono un errore di esecuzione:

| Chiamata | Errore di esecuzione |
|---|---|
| `push` | Il destinatario non è né una lista né una mappa; a una mappa è stato passato un valore che non è una mappa |
| `remove` `sort` `sort_by_value` | Il destinatario non è né una lista né una mappa |
| `shift` `pop` `shuffle` `pick` | Il destinatario non è una lista |

Un nome di metodo sconosciuto, un numero sbagliato di argomenti e `xs.shift` senza parentesi sono errori di compilazione.

## 12. Funzioni predefinite

| Funzione | Che cosa fa |
|---|---|
| `print(value, ...)` | Stampa i valori su una riga |
| `len(value)` | Il numero di caratteri di una stringa, il numero di elementi di una lista o di una mappa |
| `type(value)` | Il nome del tipo come stringa |
| `split(string, separator)` | Una lista dei pezzi della stringa |
| `args()` | Gli argomenti scritti dopo il nome dello script all'avvio (una lista di stringhe) |
| `input()`, `input(prompt text)` | Legge una riga durante l'esecuzione, come stringa senza il ritorno a capo. Una riga vuota è `""`; alla fine dell'input, `nil` |
| `log(value, ...)` | Scrive una riga solo nel file di log, senza stamparla sullo schermo |
| `sleep(seconds)` | Si ferma per quel tempo. Sono ammesse le frazioni |
| `await(value, ...)` | Aspetta tutti gli `async ask` in sospeso tra i valori, compresi quelli dentro liste e mappe. Restituisce `nil` |
| `to_json(value)`, `from_json(string)` | Converte in JSON, legge JSON |
| `gc()` | Esegue subito il GC |
| `time()` | L'ora attuale in secondi dal 1970-01-01 UTC, con decimali. Continua a scorrere durante `sleep` e `ask`, quindi serve a misurare quanto tempo ha richiesto qualcosa |
| `date()`, `date(format)`, `date(format, time)` | Data e ora locali come stringa, adesso o in quel momento (in secondi, come quelli di `time()`): `"2026-12-21 14:05:09"`. Il formato usa le conversioni di strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` non è consentito) |
| `datetime()`, `datetime(time)` | Data e ora locali suddivise in una mappa: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` va da 1 (lunedì) a 7 (domenica); `yearday` è 1 il 1º gennaio |
| `timestamp(map)` | L'inverso di `datetime`: da una mappa ai secondi. `year` è obbligatorio; `month` e `day` valgono 1 se omessi, il resto 0. I valori fuori intervallo vengono riportati: `"month": 13` è gennaio dell'anno successivo. `weekday` e `yearday` vengono ignorati; qualsiasi altra chiave è un errore |
| `parse_date(string)` | Legge `"2026-12-22"`, `"2026-12-22 14:05"` o `"2026-12-22 14:05:09"` (va bene anche `T` al posto dello spazio) come ora locale e restituisce i secondi. `nil` se il testo ha un'altra forma o indica un giorno che non esiste |
| `rand()`, `rand(a, b)` | Un numero casuale da 0 a 1 (1 escluso); un intero casuale da `a` a `b`, entrambi inclusi. Non adatto a password o chiavi |
| `seed(n)` | Fissa la sequenza casuale con un intero, così un'esecuzione si può ripetere. Lo stesso seme dà gli stessi numeri su ogni sistema operativo. Senza, ogni esecuzione è diversa |
| `clock()` `sqrt(x)` `floor(x)` | Tempo di CPU usato dal programma (secondi), radice quadrata, arrotondamento per difetto |

Gli orari sono numeri: secondi dal 1970-01-01 UTC. Aggiungi secondi per spostare un orario (`time() + 86400` è un giorno dopo); per mantenere la stessa ora dell'orologio attraverso un cambio di ora legale, passa per una mappa: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Funzionano gli orari dal 1970 al 3000; gli altri sono un errore di esecuzione (`parse_date` restituisce `nil`).

### File di log

Tutto ciò che passa sullo schermo durante un'esecuzione viene scritto tale e quale anche nel file di log. Data e ora compaiono solo nelle righe di inizio e di fine.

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

| Che cosa viene registrato | Come appare nel log |
|---|---|
| Output di `print()` | Come sullo schermo |
| `input()` | Come sullo schermo, il testo immesso subito dopo il prompt: `Name: Minji` |
| Errori di compilazione, errori di esecuzione | Come sullo schermo (compresa la traccia delle chiamate) |
| `log(value, ...)` | I valori su una riga. Non mostrati sullo schermo, registrati solo nel log |
| Prompt inviato a un agente | `[ask] agent-name: prompt` — solo i primi 100 caratteri, seguiti da `…` se è più lungo (gli a capo diventano spazi) |
| Risultato restituito da un agente | `[answer] agent-name: result` (per intero) |
| `async ask` | Le stesse due righe con un numero progressivo: `[ask #3] agent-name: prompt` quando parte, `[answer #3] agent-name: result` quando se ne aspetta il valore |

- Ogni esecuzione inizia con `# script-file-name` e `(yyyy-mm-dd hh:mm:ss start)` e finisce con `(yyyy-mm-dd hh:mm:ss end)`, con righe vuote in mezzo. La riga di fine viene scritta anche quando l'esecuzione termina con un errore.
- Il file di log si imposta con `--log path` all'avvio. Se non lo fai, è il nome dello script con `.myn` sostituito da `.log` (`a.myn` → `a.log`).
- Il file non viene svuotato a ogni esecuzione; il nuovo output viene aggiunto in fondo.
- Un nuovo file di log è leggibile solo dal proprietario, perché contiene prompt e risposte. Il log predefinito non viene aperto attraverso un collegamento simbolico (altrimenti un collegamento piazzato accanto allo script potrebbe deviare l'output in un altro file); un percorso indicato con `--log` viene seguito anche se è un collegamento, quindi `--log /dev/stderr` funziona.
- Se il file di log non può essere aperto, Mynah lo segnala una volta e continua l'esecuzione senza registrare (chiamare direttamente `log()` è allora un errore di esecuzione).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' chiude le opzioni: l'argomento successivo è lo script anche se inizia con '-'
```

## 13. Agenti

Dichiara gli agenti che usi con `agent` all'inizio del file e chiamali con `ask`.

```mynah
agent claude                                      # il primo dichiarato è l'agente predefinito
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

| Genere | Comando eseguito | Come si riceve il risultato |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Output JSON; il tipo viene passato con `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Output standard |
| `gemini` | Gemini CLI: `gemini -p prompt` | Output standard |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Output standard |
| `cli` | Qualsiasi altro programma: `cmd [args...] prompt` | Output standard |

- Gli agenti si dichiarano prima di qualsiasi altra istruzione. Ogni genere funziona eseguendo un programma a riga di comando, senza passare da una shell, quindi un prompt è sicuro qualunque carattere contenga.
- Su Windows, un programma installato con npm (un file `.cmd`) viene avviato direttamente, senza il prompt dei comandi. Ogni altro file batch viene eseguito dal prompt dei comandi, con il prompt racchiuso tra virgolette in modo che nessun carattere agisca come comando; un prompt con interruzioni di riga non può essere passato a un file di questo tipo.
- Le opzioni si scrivono come letterali (una stringa, `true`/`false` o una lista di stringhe). Comuni: `cmd` (l'eseguibile; obbligatorio per `cli`), `args` (argomenti aggiuntivi della riga di comando), `model`, `system` (prompt di sistema), `dir` (cartella di lavoro). Solo per `claude`: `tools` (strumenti consentiti), `permission`. `cli` non ha l'opzione `model`.
- Per i generi che rispondono sull'output standard, `-> type` aggiunge alla fine del prompt un'istruzione con il JSON Schema, e il JSON viene estratto dal testo restituito. `system` viene anteposto al prompt.
- Se lasci vuoto il nome in `ask(name)`, viene usato l'agente predefinito. Le parentesi non si possono omettere.
- Se ometti `-> type`, la risposta torna come stringa. Il valore restituito viene controllato rispetto al tipo.
- Ciò che sta dentro `/* */` non è un commento, ma il prompt. Può occupare più righe; le righe vuote iniziali e finali e l'indentazione comune vengono rimosse.
- `${expr}` dentro un prompt inserisce il valore in quel punto (liste e mappe come JSON). Un `${` letterale si scrive `\$`, e un `*/` che non chiude il blocco si scrive `\*/`.
- `ask` è un'espressione, quindi si può usare ovunque: in `let`, `if`, `return` o in un argomento di funzione. Usare `agent` dove è attesa un'espressione è un errore di compilazione.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regola | Dettagli |
|---|---|
| `async ask(...)` | Avvia l'agente e restituisce subito un valore in sospeso. `async` può essere seguito solo da una chiamata `ask` |
| `await(value, ...)` | Aspetta tutti i valori in sospeso tra gli argomenti, compresi quelli dentro liste e mappe |
| Usare un valore in sospeso | Aritmetica, confronto, `print`, `if`, indicizzazione, funzioni predefinite e metodi lo aspettano e proseguono con il risultato |
| Spostare un valore in sospeso | Assegnazione, letterali di lista e di mappa, argomenti delle tue funzioni, `return`, `push`, `pop`, `shift` non aspettano. `len(xs)` aspetta solo se `xs` stesso è in sospeso |
| Errori | Un agente che fallisce o una risposta che non corrisponde a `-> type` solleva l'errore di esecuzione nel punto in cui si aspetta il valore |
| Annotazioni di tipo | Un valore in sospeso supera l'annotazione di una variabile o di un parametro; la risposta viene controllata rispetto al `-> type` dell'ask stesso quando arriva |
| Limite | Al massimo 8 agenti sono in esecuzione contemporaneamente; un ulteriore `async ask` aspetta che uno finisca |
| Ask inutilizzati | Un ask a cui non fa più riferimento nulla viene fermato quando il GC lo libera, e gli ask ancora in esecuzione alla fine dello script vengono fermati |
