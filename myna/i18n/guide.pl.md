# Przewodnik po Mynie

To przewodnik dla osób, które używają Myny po raz pierwszy. Czytaj go po kolei, od góry.
Jeśli chcesz tylko szybko sprawdzić reguły, zajrzyj do [opisu gramatyki](grammar.md).

## 1. Jakim językiem jest Myna

Myna to mały język skryptowy, w którym **zadanie pytania agentowi AI zajmuje jeden wiersz kodu**.
Odpowiedź agenta przychodzi nie jako tekst, lecz jako wartość, na przykład liczba, lista albo mapa, gotowa do użycia w obliczeniach i warunkach.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenci są wywoływani przez uruchamianie programów wiersza poleceń zainstalowanych na twoim komputerze (Claude Code, Codex CLI, Gemini CLI i tak dalej).
Myna nie obsługuje kluczy API; każdy program sam zajmuje się swoim logowaniem.

## 2. Instalacja i pierwsze uruchomienie

Wystarczy kompilator C.

```sh
cc -O2 -o myna myna.c -lm
```

Utwórz plik o nazwie `hello.myn`:

```myna
print("Hello, Myna!")
```

I uruchom go.

```sh
./myna hello.myn
```

Są trzy podstawowe reguły.

- W jednym wierszu pisz jedną instrukcję. Średników nie ma.
- Od `#` do końca wiersza ciągnie się komentarz.
- Nazwy (zmiennych, funkcji) można pisać w dowolnym języku, nie tylko literami angielskimi.

## 3. Wartości i zmienne

Zmienne tworzy się za pomocą `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # zmiana wartości
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Arytmetyka i porównania wyglądają tak, jak się spodziewasz.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Aby zmienić rodzaj wartości, wywołaj nazwę typu jak funkcję.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, gdy tekstu nie da się odczytać jako liczby
```

## 4. Ciągi znaków

Ciągi znaków zapisuje się w podwójnych cudzysłowach. Wyrażenie wewnątrz `${ }` wstawia w tym miejscu swoją wartość.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Oto narzędzia do ciągów znaków, których będziesz używać najczęściej.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (liczba znaków)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listy

Lista przechowuje wartości po kolei. Indeksy liczy się od 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 to pierwszy element od końca)
print(fruits[9])               # nil — miejsce, które nie istnieje, daje nil
fruits[0] = "grape"            # zmiana wartości w istniejącym miejscu
print(len(fruits), "pear" in fruits)
```

Aby zmienić listę, używaj metod w postaci `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # dopisuje na końcu                [3, 1, 2, 5]
queue.push([7, 1])         # dopisuje elementy listy          [3, 1, 2, 5, 7, 1]
print(queue.pop())         # usuwa z końca → 1
print(queue.shift())       # usuwa z początku → 3
queue.remove(5)            # usuwa każdy element o wartości 5
queue.sort()               # sortuje od najmniejszej wartości
print(queue)               # [1, 2, 7]
```

Warto wiedzieć:

- List nie da się łączyć za pomocą `+`. Użyj `push`.
- Gdy `push` dostaje listę, jej elementy są dodawane pojedynczo. Aby wstawić całą listę jako jeden element, obejmij ją nawiasami jeszcze raz: `table.push([[1, 2]])`.
- `pop()` albo `shift()` na pustej liście daje `nil`.

## 6. Mapy

Mapa przechowuje klucze połączone w pary z wartościami. Klucze będące dosłownym tekstem zapisuje się w cudzysłowach.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — brakujący klucz daje nil
person["city"] = "Seoul"       # wstawienie wartości (jeśli klucz istnieje, zmienia się jego wartość)
person["age"] += 1
print("age" in person, len(person))
```

**Nazwa bez cudzysłowów jest zmienną.** Klucz można przechować w zmiennej i użyć jej.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # kluczem jest wartość zmiennej 'subject', czyli "math"
print(grades[subject], grades["math"])     # 85 85
```

Metody map nazywają się tak samo jak metody list.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # scala mapy. Przy jednakowych kluczach wygrywa późniejsza wartość
settings.remove("bold")                    # usuwa według klucza
settings.remove(["missing_key", "color"])  # usuwa kilka kluczy. Brakujące klucze są pomijane
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # sortuje według klucza
print(scores)
scores.sort_by_value()         # sortuje według wartości
print(scores)
print(list(scores))            # lista kluczy
```

Tekstu, który pokrywa się ze słowem zastrzeżonym, takim jak `if`, `list` czy `string`, nie można użyć jako klucza.

## 7. Warunki i pętle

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

`for` przechodzi po zakresie, liście, mapie albo ciągu znaków.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # w przypadku mapy przechodzi po jej kluczach
```

`while` powtarza, dopóki warunek jest prawdziwy. `break` opuszcza pętlę, a `continue` przechodzi do następnego obiegu.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funkcje i typy

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Jeśli zapiszesz typy parametrów i wyniku, zostaną sprawdzone w czasie wykonania. Miejsca bez adnotacji nie są sprawdzane.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int albo nil
print(average([90, 85.5]), name, age)
```

| Adnotacja typu | Znaczenie |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Typy podstawowe |
| `[string]` | Lista ciągów znaków |
| `{name: string, age: int}` | Mapa, która ma te klucze (w typie kluczy nie ujmuje się w cudzysłowy) |
| `["positive", "negative"]` | Jeden z tych ciągów znaków |
| `int?` | `int` albo `nil` |

Jeśli typ się nie zgadza, wykonanie zostaje przerwane z informacją o tym, co było nie tak.

## 9. Pytanie do agenta

### Deklaracja

Używanych agentów zadeklaruj **na początku pliku**. Pierwszy zadeklarowany jest agentem domyślnym.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # dowolny inny program
```

Opcje to `cmd` (plik wykonywalny), `args`, `model`, `system` (prompt systemowy) i `dir` (folder roboczy),
a `claude` ma ponadto `tools`, `permission` i `bare`.

### Wywołanie

Wywołanie ma postać `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # odebrane jako ciąg znaków
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # prawdziwa liczba, więc od razu można liczyć

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Jeśli nazwę zostawisz pustą, jak w `ask()`, pytanie trafi do agenta domyślnego.
- Jeśli napiszesz `-> type`, otrzymasz wartość o takim kształcie; jeśli to pominiesz, otrzymasz ciąg znaków.
- To, co znajduje się wewnątrz `/* */`, nie jest komentarzem, lecz tekstem wysyłanym do agenta. Może zajmować wiele wierszy.
- `${expr}` wewnątrz tekstu jest zastępowane swoją wartością. Listy i mapy są wstawiane jako JSON.
- `ask` można użyć wszędzie tam, gdzie potrzebna jest wartość: `if ask() -> bool /* ... */ { ... }`.

Wywołanie opakowane w funkcję jest wygodne w użyciu.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Pytanie do kilku agentów naraz

Jedno wywołanie agenta może chwilę potrwać. Jeśli napiszesz `async` przed `ask`, agent startuje, a twój skrypt przechodzi do następnego wiersza bez czekania. Uruchom kilku, a potem zaczekaj na wszystkich za pomocą `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # obaj agenci pracują jednocześnie; tutaj czekamy na obu
print(len(pros), len(cons))      # odtąd są to zwykłe listy
```

- To, co daje `async ask`, jest wartością, która jeszcze nie dotarła. Możesz ją przechować w zmiennej, włożyć do listy albo przekazać do własnej funkcji i nic z tego nie powoduje czekania.
- W chwili, gdy faktycznie jej użyjesz (wykonasz na niej obliczenia, wypiszesz ją, sprawdzisz w `if`), Myna najpierw zaczeka na odpowiedź. Pominięcie `await` nie daje więc błędnego wyniku; `await` służy do tego, by w jednym miejscu zaczekać na kilka wartości.
- `await` zagląda też do wnętrza list i map. W pętli zbierz oczekujące wartości i zaczekaj na listę:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Aby ponownie użyć zmiennej, po prostu przypisz jeszcze raz bez `let`: `pros = async ask() -> [string] /* ... */`.
- Jeśli agent zawiedzie, błąd pojawia się w wierszu, w którym czeka się na jego wartość.
- Jednocześnie działa najwyżej 8 agentów; następne `async ask` czeka na wolne miejsce. Agenci, którzy wciąż działają w chwili zakończenia skryptu, są zatrzymywani.
- Agenci, którzy jednocześnie zmieniają pliki w tym samym folderze, mogą nawzajem nadpisywać swoje zmiany. Używaj `async` do czytania i myślenia albo daj każdemu agentowi własny folder za pomocą opcji `dir`.

### Wypróbowanie bez instalowania czegokolwiek

Repozytorium zawiera atrapy agentów. Użyj ich, aby wypróbować cały przebieg bez prawdziwego agenta.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Wejście, argumenty i logowanie

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # wczytuje jeden wiersz. Zawsze ciąg znaków
let age = int(input("Age: "))        # konwersja, aby użyć tego jako liczby
log("received", name, age)           # zapis tylko do pliku logu, nie na ekran
sleep(0.5)                           # pauza na 0.5 sekundy
```

Wszystko, co pojawia się na ekranie podczas wykonania, jest **automatycznie zapisywane także do pliku logu.**
Plik logu powstaje obok skryptu pod tą samą nazwą (`a.myn` → `a.log`), a zmienisz to opcją `--log`.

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

- Wyjście `print`, tekst zachęty i dane wpisane w `input` oraz komunikaty o błędach są zapisywane dokładnie tak, jak pojawiły się na ekranie.
- Prompt wysłany do agenta jest zapisywany jako `[ask]`, do 100 znaków, a zwrócony wynik jako `[answer]`.
- Plik nie jest czyszczony przy każdym uruchomieniu; nowe wyjście jest dopisywane na końcu.

## 11. Zwalnianie zmiennych

Gdy duża wartość nie jest ci już potrzebna, możesz usunąć zmienną za pomocą `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # od tego miejsca 'lines' nie jest już zmienną
gc()                     # gdy chcesz odzyskać pamięć od razu
print(count)
```

Nawet bez `free` zmienne utworzone wewnątrz bloku znikają, gdy blok się kończy.

## 12. Zobacz też

- [`examples/sample.myn`](../examples/sample.myn) — przykład ze świadectwem szkolnym, który zbiera w jednym programie to, co omawia ten przewodnik
- [`examples/features.myn`](../examples/features.myn) — krótkie przykłady dla każdej funkcji języka
- [opis gramatyki](grammar.md) — wszystkie reguły zebrane w tabelach
