# Przewodnik po Mynie

To przewodnik dla osób, które używają Myny po raz pierwszy. Czytaj go po kolei, od góry.
Jeśli chcesz tylko szybko sprawdzić reguły, zajrzyj do [opisu gramatyki](grammar.md).

## 1. Jakim językiem jest Mynah

Mynah to mały język skryptowy, w którym **zadanie pytania agentowi AI zajmuje jeden wiersz kodu**.
Odpowiedź agenta przychodzi nie jako tekst, lecz jako wartość, na przykład liczba, lista albo mapa, gotowa do użycia w obliczeniach i warunkach.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agenci są wywoływani przez uruchamianie programów wiersza poleceń zainstalowanych na twoim komputerze (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI i tak dalej).
Mynah nie obsługuje kluczy API; każdy program sam zajmuje się swoim logowaniem.

## 2. Instalacja i pierwsze uruchomienie

Wystarczy kompilator C.

```sh
cc -O2 -o mynah mynah.c -lm
```

W systemie Windows kompiluj za pomocą GCC (MinGW) lub MSVC: `gcc -O2 -o mynah.exe mynah.c` albo `cl /O2 /std:c11 /utf-8 mynah.c`.

Możesz też pobrać gotowy program dla systemu Linux, macOS lub Windows ze [strony wydań](https://github.com/sogwon/mynah/releases).

Utwórz plik o nazwie `hello.myn`:

```mynah
print("Hello, Mynah!")
```

I uruchom go.

```sh
./mynah hello.myn
```

Są trzy podstawowe reguły.

- W jednym wierszu pisz jedną instrukcję. Średników nie ma.
- Od `#` do końca wiersza ciągnie się komentarz.
- Nazwy (zmiennych, funkcji) można pisać w dowolnym języku, nie tylko literami angielskimi.

## 3. Wartości i zmienne

Zmienne tworzy się za pomocą `let`.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Aby zmienić rodzaj wartości, wywołaj nazwę typu jak funkcję.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil, gdy tekstu nie da się odczytać jako liczby
```

## 4. Ciągi znaków

Ciągi znaków zapisuje się w podwójnych cudzysłowach. Wyrażenie wewnątrz `${ }` wstawia w tym miejscu swoją wartość.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Oto narzędzia do ciągów znaków, których będziesz używać najczęściej.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 to pierwszy element od końca)
print(fruits[9])               # nil — miejsce, które nie istnieje, daje nil
fruits[0] = "grape"            # zmiana wartości w istniejącym miejscu
print(len(fruits), "pear" in fruits)
```

Aby zmienić listę, używaj metod w postaci `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # dopisuje na końcu                [3, 1, 2, 5]
queue.push([7, 1])         # dopisuje elementy listy          [3, 1, 2, 5, 7, 1]
print(queue.pop())         # usuwa z końca → 1
print(queue.shift())       # usuwa z początku → 3
queue.remove(5)            # usuwa każdy element o wartości 5
queue.sort()               # sortuje od najmniejszej wartości
print(queue)               # [1, 2, 7]
```

Wszystkie metody wraz z tym, co zwracają, są wymienione w [opisie gramatyki](grammar.md).

## 6. Mapy

Mapa przechowuje klucze połączone w pary z wartościami. Klucze będące dosłownym tekstem zapisuje się w cudzysłowach.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — brakujący klucz daje nil
person["city"] = "Seoul"       # wstawienie wartości (jeśli klucz istnieje, zmienia się jego wartość)
person["age"] += 1
print("age" in person, len(person))
```

**Nazwa bez cudzysłowów jest zmienną.** Klucz można przechować w zmiennej i użyć jej.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # kluczem jest wartość zmiennej 'subject', czyli "math"
print(grades[subject], grades["math"])     # 85 85
```

Metody map nazywają się tak samo jak metody list.

```mynah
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

## 7. Warunki i pętle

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

`for` przechodzi po zakresie, liście, mapie albo ciągu znaków.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # w przypadku mapy przechodzi po jej kluczach
```

`while` powtarza, dopóki warunek jest prawdziwy. `break` opuszcza pętlę, a `continue` przechodzi do następnego obiegu.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funkcje i typy

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Jeśli zapiszesz typy parametrów i wyniku, zostaną sprawdzone w czasie wykonania. Miejsca bez adnotacji nie są sprawdzane.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int albo nil
print(average([90, 85.5]), name, age)
```

Pozostałe zapisy typów są wymienione w [opisie gramatyki](grammar.md).

## 9. Pytanie do agenta

### Deklaracja

Używanych agentów zadeklaruj **na początku pliku**. Pierwszy zadeklarowany jest agentem domyślnym.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # dowolny inny program
```

### Wywołanie

Wywołanie ma postać `ask(name) -> type /* prompt */`.

```mynah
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

- To, co znajduje się wewnątrz `/* */`, nie jest komentarzem, lecz tekstem wysyłanym do agenta. Może zajmować wiele wierszy.
- `${expr}` wewnątrz tekstu jest zastępowane swoją wartością. Listy i mapy są wstawiane jako JSON.

Wywołanie opakowane w funkcję jest wygodne w użyciu.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # obaj agenci pracują jednocześnie; tutaj czekamy na obu
print(len(pros), len(cons))      # odtąd są to zwykłe listy
```

- To, co daje `async ask`, jest wartością, która jeszcze nie dotarła. Możesz ją przechować w zmiennej, włożyć do listy albo przekazać do własnej funkcji i nic z tego nie powoduje czekania.
- W chwili, gdy faktycznie jej użyjesz (wykonasz na niej obliczenia, wypiszesz ją, sprawdzisz w `if`), Mynah najpierw zaczeka na odpowiedź. Pominięcie `await` nie daje więc błędnego wyniku; `await` służy do tego, by w jednym miejscu zaczekać na kilka wartości.
- `await` zagląda też do wnętrza list i map. W pętli zbierz oczekujące wartości i zaczekaj na listę:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agenci, którzy jednocześnie zmieniają pliki w tym samym folderze, mogą nawzajem nadpisywać swoje zmiany. Używaj `async` do czytania i myślenia albo daj każdemu agentowi własny folder za pomocą opcji `dir`.

### Wypróbowanie bez instalowania czegokolwiek

Repozytorium zawiera atrapy agentów. Użyj ich, aby wypróbować cały przebieg bez prawdziwego agenta.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Wejście, argumenty i logowanie

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # wczytuje jeden wiersz jako ciąg znaków
let age = int(input("Age: "))        # konwersja, aby użyć tego jako liczby
log("received", name, age)           # zapis tylko do pliku logu, nie na ekran
sleep(0.5)                           # pauza na 0.5 sekundy
print(date())                        # "2026-12-21 14:05:09", lokalna data i godzina
print(date("%Y/%m/%d"))              # "2026/12/21" (format strftime)
let started = time()                 # sekundy od 1970 roku, z częścią ułamkową
print("took", time() - started, "s") # w odróżnieniu od clock() liczy też czas oczekiwania
let due = parse_date("2026-12-31")   # sekundy albo nil, jeśli to nie jest data
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 poniedziałek ... 7 niedziela
let dice = rand(1, 6)                # liczba całkowita od 1 do 6
let team = ["A", "B", "C"]
team.shuffle()                       # losowa kolejność, w miejscu
print(team.pick())                   # jeden losowy element
```

Gdy wejście się skończy, `input()` zwraca `nil`. Aby wczytać tekst przekazany potokiem (`cat notes.txt | ./mynah count.myn`), czytaj do tego momentu:

```mynah
let count = 0
let line = input()
while line != nil {                  # pusty wiersz to "", więc nie zatrzymuje pętli
  count = count + 1
  line = input()
}
print("${count} lines")
```

Wszystko, co pojawia się na ekranie podczas wykonania, jest **automatycznie zapisywane także do pliku logu.**
Plik logu powstaje obok skryptu pod tą samą nazwą (`a.myn` → `a.log`), a zmienisz to opcją `--log`.

## 11. Zwalnianie zmiennych

Gdy duża wartość nie jest ci już potrzebna, możesz usunąć zmienną za pomocą `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # od tego miejsca 'lines' nie jest już zmienną
gc()                     # gdy chcesz odzyskać pamięć od razu
print(count)
```

Nawet bez `free` zmienne utworzone wewnątrz bloku znikają, gdy blok się kończy.

## 12. Uruchamianie skryptów z Node.js lub Pythona

Aby użyć skryptu Mynah z poziomu programu, na przykład serwera WWW, użyj pakietu Node.js z npm lub pakietu Python z PyPI.
Każdy skrypt działa we własnym procesie `mynah`. Pakiet przekazuje mu wejście, zbiera jego wyjście, zamienia niepowodzenia na błędy i zatrzymuje skrypt razem z uruchomionymi przez niego agentami.

```sh
npm install mynah-node      # Node.js 18 lub nowszy
pip install mynah-python    # Python 3.8 lub nowszy
```

Skrypt czyta wejście za pomocą `from_json(input())` i wypisuje wynik jako JSON w ostatnim wierszu.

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

`stream` przekazuje każdy wiersz, gdy tylko zostanie wypisany, a `timeout` zatrzymuje skrypt, który działa zbyt długo.
To, co przysyłają użytkownicy, przekazuj jako wejście, nigdy jako kod. Szczegóły znajdziesz w [pakiecie Node.js](../node/README.md) i [pakiecie Python](../python/README.md).

## 13. Zobacz też

- [`examples/sample.myn`](../examples/sample.myn) — przykład ze świadectwem szkolnym, który zbiera w jednym programie to, co omawia ten przewodnik
- [`examples/features.myn`](../examples/features.myn) — krótkie przykłady dla każdej funkcji języka
- [opis gramatyki](grammar.md) — wszystkie reguły zebrane w tabelach
