# Οδηγός της Mynah

Αυτός ο οδηγός απευθύνεται σε όσους χρησιμοποιούν τη Mynah για πρώτη φορά. Διαβάστε τον με τη σειρά, από την αρχή.
Για να βρείτε γρήγορα μόνο τους κανόνες, δείτε την [αναφορά γραμματικής](grammar.md).

## 1. Τι είδους γλώσσα είναι η Mynah

Η Mynah είναι μια μικρή γλώσσα σεναρίων όπου **μια ερώτηση σε πράκτορα AI χωράει σε μία γραμμή κώδικα**.
Η απάντηση του πράκτορα δεν έρχεται ως ελεύθερο κείμενο αλλά ως τιμή, όπως αριθμός, λίστα ή χάρτης, έτοιμη να χρησιμοποιηθεί σε υπολογισμούς και συνθήκες.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Οι πράκτορες καλούνται με την εκτέλεση προγραμμάτων γραμμής εντολών που είναι εγκατεστημένα στον υπολογιστή σας (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI και άλλα).
Η Mynah δεν διαχειρίζεται κλειδιά API· κάθε πρόγραμμα φροντίζει μόνο του για τη σύνδεσή του.

## 2. Εγκατάσταση και πρώτη εκτέλεση

Χρειάζεστε μόνο έναν μεταγλωττιστή C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Στα Windows, κάντε build με GCC (MinGW) ή MSVC: `gcc -O2 -o mynah.exe mynah.c` ή `cl /O2 /std:c11 /utf-8 mynah.c`.

Ή κατεβάστε ένα έτοιμο πρόγραμμα για Linux, macOS ή Windows από τη [σελίδα εκδόσεων](https://github.com/sogwon/mynah/releases).

Δημιουργήστε ένα αρχείο με όνομα `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Και εκτελέστε το.

```sh
./mynah hello.myn
```

Υπάρχουν τρεις βασικοί κανόνες.

- Γράφετε μία εντολή ανά γραμμή. Δεν υπάρχουν ερωτηματικά.
- Από το `#` μέχρι το τέλος της γραμμής είναι σχόλιο.
- Τα ονόματα (μεταβλητές, συναρτήσεις) μπορούν να γραφτούν σε οποιαδήποτε γλώσσα, όχι μόνο με αγγλικά γράμματα.

## 3. Τιμές και μεταβλητές

Οι μεταβλητές δημιουργούνται με το `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # αλλαγή της τιμής
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Οι αριθμητικές πράξεις και οι συγκρίσεις λειτουργούν όπως θα περιμένατε.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Για να αλλάξετε το είδος μιας τιμής, καλέστε το όνομα του τύπου σαν συνάρτηση.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil όταν δεν μπορεί να διαβαστεί ως αριθμός
```

## 4. Συμβολοσειρές

Οι συμβολοσειρές γράφονται μέσα σε διπλά εισαγωγικά. Μια έκφραση μέσα σε `${ }` βάζει την τιμή της σε εκείνο το σημείο.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Αυτά είναι τα εργαλεία για συμβολοσειρές που θα χρησιμοποιείτε συχνότερα.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (πλήθος χαρακτήρων)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Λίστες

Μια λίστα κρατά τιμές με σειρά. Οι δείκτες μετρούν από το 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (το -1 είναι το πρώτο από το τέλος)
print(fruits[9])               # nil — μια θέση που δεν υπάρχει είναι nil
fruits[0] = "grape"            # αλλαγή της τιμής μιας υπάρχουσας θέσης
print(len(fruits), "pear" in fruits)
```

Για να αλλάξετε μια λίστα, χρησιμοποιήστε μεθόδους της μορφής `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # προσθήκη στο τέλος                    [3, 1, 2, 5]
queue.push([7, 1])         # προσθήκη των στοιχείων μιας λίστας    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # αφαίρεση από το τέλος → 1
print(queue.shift())       # αφαίρεση από την αρχή → 3
queue.remove(5)            # αφαίρεση κάθε στοιχείου με τιμή 5
queue.sort()               # ταξινόμηση από τη μικρότερη τιμή
print(queue)               # [1, 2, 7]
```

Όλες οι μέθοδοι, μαζί με το τι επιστρέφει η καθεμία, παρατίθενται στην [αναφορά γραμματικής](grammar.md).

## 6. Χάρτες

Ένας χάρτης (map) κρατά κλειδιά ζευγαρωμένα με τιμές. Τα κλειδιά που είναι κυριολεκτικό κείμενο μπαίνουν σε εισαγωγικά.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — ένα κλειδί που λείπει είναι nil
person["city"] = "Seoul"       # εισαγωγή τιμής (αν το κλειδί υπάρχει, αλλάζει η τιμή του)
person["age"] += 1
print("age" in person, len(person))
```

**Ένα όνομα χωρίς εισαγωγικά είναι μεταβλητή.** Μπορείτε να κρατήσετε ένα κλειδί σε μεταβλητή και να το χρησιμοποιήσετε.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # η τιμή της μεταβλητής 'subject', δηλαδή "math", είναι το κλειδί
print(grades[subject], grades["math"])     # 85 85
```

Οι μέθοδοι των χαρτών έχουν τα ίδια ονόματα με τις μεθόδους των λιστών.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # συγχώνευση χαρτών. Για ίδια κλειδιά ισχύει η μεταγενέστερη τιμή
settings.remove("bold")                    # αφαίρεση με βάση το κλειδί
settings.remove(["missing_key", "color"])  # αφαίρεση πολλών κλειδιών. Όσα λείπουν παραλείπονται
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # ταξινόμηση κατά κλειδί
print(scores)
scores.sort_by_value()         # ταξινόμηση κατά τιμή
print(scores)
print(list(scores))            # η λίστα των κλειδιών
```

## 7. Συνθήκες και βρόχοι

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

Η `for` διατρέχει ένα εύρος, μια λίστα, έναν χάρτη ή μια συμβολοσειρά.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # ο χάρτης διατρέχεται ως προς τα κλειδιά του
```

Η `while` επαναλαμβάνει όσο η συνθήκη είναι αληθής. Η `break` βγαίνει από τον βρόχο και η `continue` προχωρά στην επόμενη επανάληψη.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Συναρτήσεις και τύποι

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Αν γράψετε τύπους στις παραμέτρους και στο αποτέλεσμα, ελέγχονται κατά την εκτέλεση. Τα σημεία που δεν σημειώνετε δεν ελέγχονται.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int ή nil
print(average([90, 85.5]), name, age)
```

Οι υπόλοιπες σημειογραφίες τύπων παρατίθενται στην [αναφορά γραμματικής](grammar.md).

## 9. Ερώτηση σε πράκτορα

### Δήλωση

Δηλώστε τους πράκτορες που χρησιμοποιείτε **στην αρχή του αρχείου**. Ο πρώτος που δηλώνεται είναι ο προεπιλεγμένος πράκτορας.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # οποιοδήποτε άλλο πρόγραμμα
```

### Κλήση

Η κλήση έχει τη μορφή `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # λαμβάνεται ως συμβολοσειρά
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # πραγματικός αριθμός, άρα μπορείτε να κάνετε αμέσως υπολογισμούς

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Ό,τι βρίσκεται μέσα στο `/* */` δεν είναι σχόλιο αλλά το κείμενο που στέλνεται στον πράκτορα. Μπορεί να εκτείνεται σε πολλές γραμμές.
- Το `${expr}` μέσα στο κείμενο αντικαθίσταται από την τιμή του. Οι λίστες και οι χάρτες μπαίνουν ως JSON.

Αν τυλίξετε μια κλήση σε συνάρτηση, γίνεται πιο εύχρηστη.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Ερώτηση σε πολλούς πράκτορες ταυτόχρονα

Μια κλήση πράκτορα μπορεί να πάρει λίγο χρόνο. Αν γράψετε `async` μπροστά από την `ask`, ο πράκτορας ξεκινά και το σενάριό σας προχωρά στην επόμενη γραμμή χωρίς να περιμένει. Ξεκινήστε αρκετούς και μετά περιμένετέ τους όλους με την `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # οι δύο πράκτορες δουλεύουν ταυτόχρονα· εδώ περιμένουμε και τους δύο
print(len(pros), len(cons))      # από εδώ και πέρα είναι συνηθισμένες λίστες
```

- Αυτό που σας δίνει η `async ask` είναι μια τιμή που δεν έχει φτάσει ακόμη. Μπορείτε να την κρατήσετε σε μεταβλητή, να τη βάλετε σε λίστα ή να τη δώσετε σε δική σας συνάρτηση, και τίποτε από αυτά δεν περιμένει.
- Τη στιγμή που τη χρησιμοποιείτε πραγματικά (κάνετε υπολογισμούς με αυτήν, την τυπώνετε, την ελέγχετε σε `if`), η Mynah περιμένει πρώτα την απάντηση. Άρα, αν ξεχάσετε την `await`, δεν παίρνετε λάθος αποτέλεσμα· η `await` χρησιμεύει για να περιμένετε πολλές τιμές σε ένα σημείο.
- Η `await` κοιτάζει και μέσα σε λίστες και χάρτες. Σε βρόχο, συγκεντρώστε τις εκκρεμείς τιμές και περιμένετε τη λίστα:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Πράκτορες που αλλάζουν ταυτόχρονα αρχεία στον ίδιο φάκελο μπορεί να αντικαταστήσουν ο ένας τις αλλαγές του άλλου. Χρησιμοποιήστε την `async` για ανάγνωση και σκέψη, ή δώστε σε κάθε πράκτορα δικό του φάκελο με την επιλογή `dir`.

### Δοκιμή χωρίς καμία εγκατάσταση

Το αποθετήριο περιλαμβάνει εικονικούς (mock) πράκτορες. Χρησιμοποιήστε τους για να δοκιμάσετε τη ροή χωρίς πραγματικό πράκτορα.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Είσοδος, ορίσματα και καταγραφή

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # ανάγνωση μίας γραμμής ως συμβολοσειρά
let age = int(input("Age: "))        # μετατροπή για να χρησιμοποιηθεί ως αριθμός
log("received", name, age)           # γράφει μόνο στο αρχείο καταγραφής, όχι στην οθόνη
sleep(0.5)                           # παύση για 0.5 δευτερόλεπτα
print(date())                        # "2026-12-21 14:05:09", η τοπική ημερομηνία και ώρα
print(date("%Y/%m/%d"))              # "2026/12/21" (μορφή strftime)
let started = time()                 # δευτερόλεπτα από το 1970, με δεκαδικά
print("took", time() - started, "s") # σε αντίθεση με τη clock(), μετρά και τον χρόνο αναμονής
let due = parse_date("2026-12-31")   # δευτερόλεπτα, ή nil αν δεν είναι ημερομηνία
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 Δευτέρα ... 7 Κυριακή
let dice = rand(1, 6)                # ακέραιος από 1 έως 6
let team = ["A", "B", "C"]
team.shuffle()                       # τυχαία σειρά, επιτόπου
print(team.pick())                   # ένα τυχαίο στοιχείο
```

Όταν τελειώσει η είσοδος, η `input()` επιστρέφει `nil`. Για να διαβάσετε κείμενο που περνά μέσω σωλήνωσης (`cat notes.txt | ./mynah count.myn`), διαβάστε μέχρι τότε:

```mynah
let count = 0
let line = input()
while line != nil {                  # μια κενή γραμμή είναι "", οπότε δεν σταματά τον βρόχο
  count = count + 1
  line = input()
}
print("${count} lines")
```

Ό,τι εμφανίζεται στην οθόνη κατά την εκτέλεση **γράφεται αυτόματα και στο αρχείο καταγραφής.**
Το αρχείο καταγραφής δημιουργείται δίπλα στο σενάριο με το ίδιο όνομα (`a.myn` → `a.log`) και μπορείτε να το αλλάξετε με την επιλογή `--log`.

## 11. Αποδέσμευση μεταβλητών

Όταν τελειώσετε με μια μεγάλη τιμή, μπορείτε να αφαιρέσετε τη μεταβλητή με το `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # από εδώ και πέρα το 'lines' δεν είναι πια μεταβλητή
gc()                     # όταν θέλετε να πάρετε αμέσως πίσω τη μνήμη
print(count)
```

Ακόμη και χωρίς `free`, οι μεταβλητές που δημιουργούνται μέσα σε ένα μπλοκ εξαφανίζονται όταν τελειώνει το μπλοκ.

## 12. Εκτέλεση σεναρίων από Node.js ή Python

Για να χρησιμοποιήσετε ένα σενάριο Mynah μέσα από ένα πρόγραμμα, για παράδειγμα έναν διακομιστή ιστού, χρησιμοποιήστε το πακέτο Node.js από το npm ή το πακέτο Python από το PyPI.
Κάθε σενάριο εκτελείται στη δική του διεργασία `mynah`. Το πακέτο του δίνει την είσοδο, συλλέγει την έξοδό του, μετατρέπει τις αποτυχίες σε σφάλματα και σταματά το σενάριο μαζί με τους πράκτορες που ξεκίνησε.

```sh
npm install mynah-node      # Node.js 18 ή νεότερο
pip install mynah-python    # Python 3.8 ή νεότερο
```

Το σενάριο διαβάζει την είσοδό του με `from_json(input())` και τυπώνει το αποτέλεσμα ως JSON στην τελευταία γραμμή.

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

Η `stream` παραδίδει κάθε γραμμή μόλις τυπωθεί, και ένα `timeout` σταματά ένα σενάριο που τρέχει υπερβολικά πολύ.
Περάστε ό,τι στέλνουν οι χρήστες ως είσοδο, ποτέ ως κώδικα. Για λεπτομέρειες, δείτε το [πακέτο Node.js](../node/README.md) και το [πακέτο Python](../python/README.md).

## 13. Δείτε επίσης

- [`examples/sample.myn`](../examples/sample.myn) — παράδειγμα δελτίου βαθμολογίας που συγκεντρώνει σε ένα πρόγραμμα όσα καλύπτει αυτός ο οδηγός
- [`examples/features.myn`](../examples/features.myn) — σύντομα παραδείγματα για κάθε δυνατότητα
- [αναφορά γραμματικής](grammar.md) — όλοι οι κανόνες συγκεντρωμένοι σε πίνακες
