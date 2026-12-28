# Gramatyka Myny

To pełna gramatyka języka Mynah. Jeśli dopiero zaczynasz, zacznij od [przewodnika](guide.md). Instalacja, sposób uruchamiania i uwagi o implementacji znajdują się w [README](../README.md).

## 1. Podstawowe reguły

- Jedna instrukcja w wierszu, bez średników. Bloki zapisuje się w `{ }`.
- Komentarz ciągnie się od `#` do końca wiersza.
- Identyfikatory można pisać w dowolnym języku, nie tylko literami angielskimi.
- Wywołania zawsze mają nawiasy: `f(x)`, `print(a, b)`, `ask()`.
- Nawiasy, bloki, adnotacje typów i ciągi znaków wewnątrz `${expr}` można zagnieżdżać do 256 poziomów; głębsze zagnieżdżenie jest błędem kompilacji.

## 2. Słowa zastrzeżone

| Grupa | Słowa zastrzeżone |
|---|---|
| Deklarowanie i zwalnianie | `agent` `let` `fn` `free` |
| Sterowanie | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Wywołania | `ask` `async` `print` |
| Wartości | `true` `false` `nil` |
| Logika | `and` `or` `not` |
| Typy | `int` `number` `string` `bool` `any` `list` `map` |

Słowa zastrzeżonego nie można użyć jako nazwy zmiennej ani funkcji, ani jako klucza mapy.

## 3. Wartości

| Rodzaj | Zapis |
|---|---|
| Liczba | `42`, `3.5`, `-1` |
| Ciąg znaków | `"text"` — `${expr}` wstawia wartość; dosłowne `${` zapisuje się jako `\$` |
| Wartość logiczna, nic | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Mapa | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Funkcja | Funkcja pierwszoklasowa deklarowana za pomocą `fn` (bez domknięć) |

Klucze mapy są zwykłymi wyrażeniami. Klucze będące dosłownym tekstem zapisuje się w cudzysłowach, a nazwa bez cudzysłowów jest odczytywana jako zmienna: w `{subject: 85}` kluczem jest wartość zmiennej `subject`. Kluczami mogą być ciągi znaków, liczby i wartości logiczne.

## 4. Zmienne

```mynah
let x = 1
let name: string = "Minji"     # adnotacja typu jest opcjonalna
x = 2
x += 1                         # += -= *= /=
free x                         # zwolnienie. free a, b też działa
```

- `free` zrywa powiązanie między zmienną a jej wartością. Pamięć zostaje odzyskana przy następnym przebiegu GC, jeśli nic innego nie odwołuje się do tej wartości.
- Użycie zwolnionej zmiennej jest błędem (błędem kompilacji w przypadku zmiennych lokalnych, błędem wykonania w przypadku zmiennych globalnych). Po ponownym zadeklarowaniu za pomocą `let` można jej znowu używać.
- Zmienną lokalną można zwolnić tylko w bloku, w którym została zadeklarowana. Zmienne globalne można zwalniać w dowolnym miejscu.
- Funkcji nie można zwalniać.
- Nawet bez `free` zmienne lokalne znikają, gdy kończy się ich blok.

## 5. Operatory

| Grupa | Operatory |
|---|---|
| Arytmetyka | `+` `-` `*` `/` `%`, jednoargumentowy `-` |
| Łączenie ciągów znaków | `"a" + value` |
| Porównanie | `==` `!=` `<` `<=` `>` `>=` |
| Logika | `and` `or` `not` |
| Przynależność | `value in list`, `key in map`, `character in string` |

- `==` i `!=` porównują zawartość list i map (w mapach kolejność kluczy nie ma znaczenia).
- `+` i `-` nie można stosować do list i map. Zmienia się je wyłącznie metodami.

## 6. Dostęp w nawiasach kwadratowych

W nawiasach kwadratowych umieszcza się zwykłe wyrażenie. Dla listy podaj indeks (liczony od 0), dla mapy podaj klucz.

```mynah
m["name"]                      # kluczem jest tekst "name"
xs[0]   xs[-1]                 # liczby bez zmian
m[key_var]   xs[i]   xs[i + 1] # wartość zmiennej albo wyrażenia
m["name"] = "value"            # zapis. += i podobne też działają
```

- `m[name]` używa wartości zmiennej `name` jako klucza. Klucze będące dosłownym tekstem zapisuje się w cudzysłowach.
- Zapis `m.name` nie istnieje. `${ }` nie używa się w miejscu klucza (`${ }` używa się tylko wewnątrz ciągów znaków i promptów).
- Odczyt miejsca, które nie istnieje, daje `nil` zarówno dla list, jak i dla map: `xs[99]`, `m["missing_key"]`. Wstawienie wartości w nieistniejące miejsce listy (`xs[99] = 1`) jest błędem; aby dopisać element, użyj `xs.push(value)`.
- Nawiasami kwadratowymi nie da się wyjąć znaku z ciągu znaków. Użyj `for character in string` albo `list(string)`.

## 7. Sterowanie przebiegiem

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # zakres
for x in a_list { ... }
for k in a_map { ... }         # przechodzi po kluczach
for c in "string" { ... }      # przechodzi po znakach
break
continue
```

## 8. Funkcje

```mynah
fn add(a: int, b: int) -> int {        # adnotacje typów są opcjonalne
  return a + b
}
print(add(1, 2))
```

## 9. Adnotacje typów

| Zapis | Znaczenie |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Typy podstawowe |
| `[T]` | Lista elementów typu T |
| `{key: T, ...}` | Mapa, która ma te klucze. Klucze zapisuje się jako same nazwy: `{name: string}`. W cudzysłowy ujmuje się tylko klucze, których nie da się zapisać jako nazwy: `{"final score": int}` |
| `["a", "b"]` | Jeden z tych ciągów znaków (podaj co najmniej dwa) |
| `T?` | T albo `nil` |

- Typy zapisuje się w `let name: type`, przy parametrach funkcji i w `-> return type` oraz w `ask(...) -> type`.
- W czasie wykonania sprawdzane są tylko miejsca opatrzone adnotacją.
- Zapis `"a"|"b"` nie istnieje.

## 10. Konwersja typów

Wywołanie nazwy typu jak funkcji konwertuje wartość na ten typ.

| Wywołanie | Wynik |
|---|---|
| `string(value)` | Wartość jako tekst. `string(29)` → `"29"` |
| `string(list, separator)` | Elementy połączone separatorem. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Jako liczba. Ciąg znaków, którego nie da się odczytać, daje `nil`; `true`/`false` dają `1`/`0` |
| `int(value)` | Jako liczba całkowita, z odrzuceniem części ułamkowej. `int("-2.9")` → `-2` |
| `bool(value)` | Tylko `nil` i `false` dają `false`; wszystko inne daje `true` (także `0` i `""` dają `true`) |
| `list(value)` | Lista jest kopiowana, ciąg znaków staje się listą swoich znaków, mapa listą swoich kluczy |
| `map(value)` | Mapa jest kopiowana, lista postaci `[[key, value], ...]` staje się mapą |

- Wartości rodzaju, którego nie da się przekonwertować (`number([1])`, `list(3)` i tak dalej), powodują błąd wykonania.
- Kopie są płytkie.
- `any` nie ma funkcji konwersji. Zapisanie samej nazwy typu, bez nawiasów, jest błędem kompilacji.

## 11. Metody list i map

Wywołuje się je wyłącznie w postaci `target.name(args)`. Wszystkie oprócz `pick` zmieniają obiekt docelowy w miejscu.

| Wywołanie | Działanie | Zwraca |
|---|---|---|
| `xs.push(value)` | Dopisuje na końcu | `xs` |
| `xs.push(list)` | Dopisuje elementy na końcu | `xs` |
| `m.push(map)` | Scala mapę. Przy jednakowych kluczach wygrywa wartość z późniejszej mapy | `m` |
| `xs.remove(value)` | Usuwa każdy element równy tej wartości | `xs` |
| `xs.remove([value, ...])` | Usuwa wszystkie wartości znajdujące się na liście | `xs` |
| `m.remove(key)` | Usuwa parę klucz:wartość według klucza | `m` |
| `m.remove([key, ...])` | Usuwa klucze znajdujące się na liście | `m` |
| `xs.sort()` | Sortuje według wartości | `xs` |
| `m.sort()` | Sortuje według klucza | `m` |
| `m.sort_by_value()` | Sortuje według wartości (tak jak `sort()` na liście) | `m` |
| `xs.shift()` | Usuwa z początku (tylko listy) | Usunięta wartość (`nil`, jeśli lista jest pusta) |
| `xs.pop()` | Usuwa z końca (tylko listy) | Usunięta wartość (`nil`, jeśli lista jest pusta) |
| `xs.shuffle()` | Ustawia elementy w losowej kolejności (tylko listy) | `xs` |
| `xs.pick()` | Losowy element. Lista się nie zmienia (tylko listy) | Element (`nil`, jeśli lista jest pusta) |

- Ta sama nazwa robi to samo na listach i mapach: `push` dodaje, `remove` usuwa, `sort` sortuje.
- Jedynym sposobem wstawienia do mapy pojedynczej pary klucz:wartość jest `m["key"] = value`. Nie ma `m.set` ani `m.add`.
- Wszystkie metody oprócz `shift`, `pop` i `pick` zwracają obiekt docelowy, więc wywołania można łączyć w łańcuch: `m.push({"a": 1}).remove("b")`.
- Gdy `push` albo `remove` dostaje listę, zawsze przetwarza jej elementy pojedynczo. Aby potraktować samą listę jako jeden element, obejmij ją nawiasami jeszcze raz: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` po prostu pomija brakujące wartości, brakujące klucze i wartości, które nie mogą być kluczami (`nil` i tak dalej). W argumencie metody klucz jest wartością, więc zapisz go jako ciąg znaków: `m.remove("name")`.
- Kolejność sortowania to wartości logiczne < liczby < ciągi znaków < wszystko inne, a równe wartości zachowują pierwotną kolejność. `nil`, listy, mapy i funkcje trafiają na koniec w pierwotnej kolejności.
- Po kropce mogą wystąpić tylko te metody. Nazwy metod nie są słowami zastrzeżonymi, więc można ich używać jako nazw zmiennych.
- Listę kluczy mapy uzyskasz za pomocą `list(m)`.

Przypadki, które powodują błąd wykonania:

| Wywołanie | Błąd wykonania |
|---|---|
| `push` | Obiekt docelowy nie jest ani listą, ani mapą; mapa dostała wartość, która nie jest mapą |
| `remove` `sort` `sort_by_value` | Obiekt docelowy nie jest ani listą, ani mapą |
| `shift` `pop` `shuffle` `pick` | Obiekt docelowy nie jest listą |

Nieznana nazwa metody, błędna liczba argumentów i `xs.shift` bez nawiasów są błędami kompilacji.

## 12. Funkcje wbudowane

| Funkcja | Działanie |
|---|---|
| `print(value, ...)` | Wypisuje wartości w jednym wierszu |
| `len(value)` | Liczba znaków w ciągu znaków, liczba elementów listy albo mapy |
| `type(value)` | Nazwa typu jako ciąg znaków |
| `split(string, separator)` | Lista fragmentów ciągu znaków |
| `args()` | Argumenty podane przy uruchomieniu po nazwie skryptu (lista ciągów znaków) |
| `input()`, `input(prompt text)` | Wczytuje jeden wiersz w trakcie wykonania, jako ciąg znaków bez znaku końca wiersza. Pusty wiersz to `""`; na końcu wejścia `nil` |
| `log(value, ...)` | Zapisuje jeden wiersz tylko do pliku logu, bez wypisywania go na ekranie |
| `sleep(seconds)` | Wstrzymuje działanie na podany czas. Ułamki są dozwolone |
| `await(value, ...)` | Czeka na każde oczekujące `async ask` wśród wartości, także te wewnątrz list i map. Zwraca `nil` |
| `to_json(value)`, `from_json(string)` | Konwertuje na JSON, odczytuje JSON |
| `gc()` | Uruchamia GC od razu |
| `time()` | Bieżący czas w sekundach od 1970-01-01 UTC, z częścią ułamkową. Biegnie także podczas `sleep` i `ask`, więc nadaje się do mierzenia, ile coś trwało |
| `date()`, `date(format)`, `date(format, time)` | Lokalna data i godzina jako ciąg znaków, teraz lub w podanym czasie (w sekundach, jak z `time()`): `"2026-12-21 14:05:09"`. Format używa konwersji strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` jest niedozwolone) |
| `datetime()`, `datetime(time)` | Lokalna data i godzina rozdzielone w mapie: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` to liczba od 1 (poniedziałek) do 7 (niedziela); `yearday` 1 stycznia wynosi 1 |
| `timestamp(map)` | Odwrotność `datetime`: z mapy na sekundy. `year` jest wymagany; `month` i `day` domyślnie wynoszą 1, reszta 0. Wartości spoza zakresu przechodzą dalej: `"month": 13` to styczeń następnego roku. `weekday` i `yearday` są ignorowane; każdy inny klucz jest błędem |
| `parse_date(string)` | Odczytuje `"2026-12-22"`, `"2026-12-22 14:05"` lub `"2026-12-22 14:05:09"` (zamiast spacji może być `T`) jako czas lokalny i zwraca sekundy. `nil`, jeśli tekst ma inną postać lub wskazuje dzień, który nie istnieje |
| `rand()`, `rand(a, b)` | Liczba losowa od 0 do 1 (bez 1); losowa liczba całkowita od `a` do `b`, z obiema włącznie. Nie do haseł ani kluczy |
| `seed(n)` | Ustala ciąg losowy za pomocą liczby całkowitej, aby można było powtórzyć uruchomienie. To samo ziarno daje te same liczby w każdym systemie operacyjnym. Bez niego każde uruchomienie jest inne |
| `clock()` `sqrt(x)` `floor(x)` | Czas CPU zużyty przez program (w sekundach), pierwiastek kwadratowy, zaokrąglenie w dół |

Czas jest liczbą: to sekundy od 1970-01-01 UTC. Dodaj sekundy, aby przesunąć czas (`time() + 86400` to dzień później); aby zachować tę samą godzinę na zegarze mimo zmiany czasu na letni lub zimowy, użyj mapy: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Obsługiwane są lata od 1970 do 3000; inne to błąd wykonania (`parse_date` zwraca `nil`).

### Plik logu

Wszystko, co przewija się przez ekran podczas wykonania, jest zapisywane bez zmian także do pliku logu. Data i godzina pojawiają się tylko w wierszu początkowym i końcowym.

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

| Co jest zapisywane | Jak wygląda w logu |
|---|---|
| Wyjście `print()` | Tak samo jak na ekranie |
| `input()` | Jak na ekranie, wpisany tekst zaraz po tekście zachęty: `Name: Minji` |
| Błędy kompilacji, błędy wykonania | Tak samo jak na ekranie (łącznie ze śladem wywołań) |
| `log(value, ...)` | Wartości w jednym wierszu. Niewidoczne na ekranie, zapisywane tylko w logu |
| Prompt wysłany do agenta | `[ask] agent-name: prompt` — tylko pierwsze 100 znaków, a po nich `…`, jeśli jest dłuższy (znaki nowego wiersza stają się spacjami) |
| Wynik zwrócony przez agenta | `[answer] agent-name: result` (w całości) |
| `async ask` | Te same dwa wiersze z numerem porządkowym: `[ask #3] agent-name: prompt` przy starcie, `[answer #3] agent-name: result`, gdy czeka się na wynik |

- Każde uruchomienie zaczyna się od `# script-file-name` i `(yyyy-mm-dd hh:mm:ss start)`, a kończy na `(yyyy-mm-dd hh:mm:ss end)`, z pustymi wierszami pomiędzy. Wiersz końcowy jest zapisywany także wtedy, gdy uruchomienie kończy się błędem.
- Plik logu ustawia się przy uruchomieniu opcją `--log path`. Bez niej jest to nazwa skryptu, w której `.myn` zastąpiono przez `.log` (`a.myn` → `a.log`).
- Plik nie jest czyszczony przy każdym uruchomieniu; nowe wyjście jest dopisywane na końcu.
- Nowy plik logu może odczytać tylko jego właściciel, ponieważ zawiera prompty i odpowiedzi. Domyślny log nie jest otwierany przez dowiązanie symboliczne (dowiązanie podłożone obok skryptu mogłoby inaczej przekierować wyjście do innego pliku); ścieżka podana przez `--log` jest używana, nawet jeśli jest dowiązaniem, więc `--log /dev/stderr` działa.
- Jeśli pliku logu nie da się otworzyć, Mynah zgłasza to raz i działa dalej bez logowania (bezpośrednie wywołanie `log()` jest wtedy błędem wykonania).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' kończy opcje: następny argument to skrypt, nawet jeśli zaczyna się od '-'
```

## 13. Agenci

Używanych agentów zadeklaruj za pomocą `agent` na początku pliku, a wywołuj ich za pomocą `ask`.

```mynah
agent claude                                      # pierwszy zadeklarowany jest agentem domyślnym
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

| Rodzaj | Uruchamiane polecenie | Sposób odbioru wyniku |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Wyjście w formacie JSON; typ jest przekazywany za pomocą `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standardowe wyjście |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standardowe wyjście |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standardowe wyjście |
| `cli` | Dowolny inny program: `cmd [args...] prompt` | Standardowe wyjście |

- Agentów deklaruje się przed wszystkimi innymi instrukcjami. Każdy rodzaj działa przez uruchomienie programu wiersza poleceń, bez pośrednictwa powłoki, więc prompt jest bezpieczny niezależnie od tego, jakie znaki zawiera.
- W systemie Windows program zainstalowany przez npm (plik `.cmd`) jest uruchamiany bezpośrednio, bez wiersza polecenia. Każdy inny plik wsadowy uruchamia wiersz polecenia, a prompt jest ujmowany w cudzysłów tak, by żaden jego znak nie zadziałał jak polecenie; promptu ze znakami nowego wiersza nie da się przekazać do takiego pliku.
- Opcje zapisuje się jako literały (ciąg znaków, `true`/`false` albo lista ciągów znaków). Wspólne: `cmd` (plik wykonywalny; wymagany dla `cli`), `args` (dodatkowe argumenty wiersza poleceń), `model`, `system` (prompt systemowy), `dir` (folder roboczy). Tylko `claude`: `tools` (dozwolone narzędzia), `permission`. `cli` nie ma opcji `model`.
- W przypadku rodzajów, które odpowiadają na standardowym wyjściu, `-> type` dopisuje na końcu promptu instrukcję z JSON Schema, a JSON jest wyodrębniany ze zwróconego tekstu. `system` jest dodawany na początku promptu.
- Jeśli nazwę w `ask(name)` zostawisz pustą, zostanie użyty agent domyślny. Nawiasów nie można pominąć.
- Jeśli pominiesz `-> type`, odpowiedź wróci jako ciąg znaków. Zwrócona wartość jest sprawdzana pod kątem zgodności z typem.
- To, co znajduje się wewnątrz `/* */`, nie jest komentarzem, lecz promptem. Może zajmować wiele wierszy; puste wiersze na początku i na końcu oraz wspólne wcięcie są usuwane.
- `${expr}` wewnątrz promptu wstawia w tym miejscu wartość (listy i mapy jako JSON). Dosłowne `${` zapisz jako `\$`, a `*/`, które nie zamyka bloku, jako `\*/`.
- `ask` jest wyrażeniem, więc można go użyć wszędzie: w `let`, `if`, `return` albo w argumencie funkcji. Użycie `agent` tam, gdzie oczekiwane jest wyrażenie, jest błędem kompilacji.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Reguła | Szczegóły |
|---|---|
| `async ask(...)` | Uruchamia agenta i od razu zwraca oczekującą wartość. Po `async` może wystąpić tylko wywołanie `ask` |
| `await(value, ...)` | Czeka na każdą oczekującą wartość wśród argumentów, także te wewnątrz list i map |
| Użycie oczekującej wartości | Arytmetyka, porównania, `print`, `if`, indeksowanie oraz funkcje wbudowane i metody czekają na nią i działają dalej z wynikiem |
| Przenoszenie oczekującej wartości | Przypisanie, literały list i map, argumenty własnych funkcji, `return`, `push`, `pop`, `shift` nie czekają. `len(xs)` czeka tylko wtedy, gdy samo `xs` jest oczekujące |
| Błędy | Agent, który zawiódł, albo odpowiedź niezgodna z `-> type` powoduje błąd wykonania w miejscu, w którym czeka się na wartość |
| Adnotacje typów | Oczekująca wartość spełnia adnotację zmiennej lub parametru; odpowiedź jest sprawdzana względem własnego `-> type` danego ask, gdy nadejdzie |
| Limit | Jednocześnie działa najwyżej 8 agentów; kolejne `async ask` czeka, aż któryś skończy |
| Nieużywane ask | Wywołanie ask, do którego nic już się nie odwołuje, jest zatrzymywane, gdy GC je zwalnia, a wywołania ask wciąż działające na końcu skryptu są zatrzymywane |
