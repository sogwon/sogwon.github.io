# Guide de Myna

Ce guide s'adresse à ceux qui utilisent Myna pour la première fois. Suivez-le dans l'ordre, depuis le début.
Pour consulter rapidement les règles seules, voyez la [référence de la grammaire](grammar.md).

## 1. Quel genre de langage est Myna

Myna est un petit langage de script dans lequel **interroger un agent d'IA tient en une ligne de code**.
La réponse de l'agent n'arrive pas sous forme de prose, mais comme une valeur (un nombre, une liste ou un dictionnaire), prête à servir dans des calculs et des conditions.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Les agents sont appelés en exécutant des programmes en ligne de commande installés sur votre ordinateur (Claude Code, Codex CLI, Gemini CLI, etc.).
Myna ne gère pas de clés d'API ; chaque programme s'occupe de sa propre connexion.

## 2. Installation et première exécution

Il vous faut seulement un compilateur C.

```sh
cc -O2 -o myna myna.c -lm
```

Créez un fichier nommé `hello.myn` :

```myna
print("Hello, Myna!")
```

Puis exécutez-le.

```sh
./myna hello.myn
```

Il y a trois règles de base.

- Écrivez une instruction par ligne. Il n'y a pas de point-virgule.
- De `#` jusqu'à la fin de la ligne, c'est un commentaire.
- Les noms (variables, fonctions) peuvent être écrits dans n'importe quelle langue, pas seulement avec les lettres de l'alphabet anglais.

## 3. Valeurs et variables

Les variables se créent avec `let`.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # change la valeur
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

L'arithmétique et les comparaisons se présentent comme on s'y attend.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Pour changer la nature d'une valeur, appelez le nom du type comme une fonction.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil quand la valeur ne peut pas être lue comme un nombre
```

## 4. Chaînes

Les chaînes s'écrivent entre guillemets doubles. Une expression placée dans `${ }` insère sa valeur à cet endroit.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Voici les outils pour les chaînes que vous utiliserez le plus.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (nombre de caractères)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listes

Une liste contient des valeurs dans l'ordre. Les indices commencent à 0.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 est le premier en partant de la fin)
print(fruits[9])               # nil — un emplacement qui n'existe pas vaut nil
fruits[0] = "grape"            # change la valeur d'un emplacement existant
print(len(fruits), "pear" in fruits)
```

Pour modifier une liste, utilisez les méthodes de la forme `list.name(...)`.

```myna
let queue = [3, 1, 2]
queue.push(5)              # ajoute à la fin                      [3, 1, 2, 5]
queue.push([7, 1])         # ajoute les éléments d'une liste      [3, 1, 2, 5, 7, 1]
print(queue.pop())         # retire à la fin → 1
print(queue.shift())       # retire au début → 3
queue.remove(5)            # retire tous les éléments dont la valeur est 5
queue.sort()               # trie à partir de la plus petite valeur
print(queue)               # [1, 2, 7]
```

À savoir :

- On ne peut pas joindre des listes avec `+`. Utilisez `push`.
- Quand `push` reçoit une liste, ses éléments sont ajoutés un par un. Pour ajouter la liste entière comme un seul élément, entourez-la une fois de plus : `table.push([[1, 2]])`.
- `pop()` ou `shift()` sur une liste vide donne `nil`.

## 6. Dictionnaires

Un dictionnaire contient des clés associées à des valeurs. Les clés de texte littéral prennent des guillemets.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — une clé absente vaut nil
person["city"] = "Seoul"       # place une valeur (si la clé existe, sa valeur change)
person["age"] += 1
print("age" in person, len(person))
```

**Un nom sans guillemets est une variable.** Vous pouvez garder une clé dans une variable et l'utiliser.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # la valeur de la variable 'subject', "math", est la clé
print(grades[subject], grades["math"])     # 85 85
```

Les méthodes des dictionnaires portent les mêmes noms que celles des listes.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # fusionne des dictionnaires. À clé égale, la valeur la plus récente l'emporte
settings.remove("bold")                    # retire par clé
settings.remove(["missing_key", "color"])  # retire plusieurs clés. Les clés absentes sont ignorées
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # trie par clé
print(scores)
scores.sort_by_value()         # trie par valeur
print(scores)
print(list(scores))            # la liste des clés
```

Un texte identique à un mot réservé, comme `if`, `list` ou `string`, ne peut pas servir de clé.

## 7. Conditions et boucles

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

`for` parcourt un intervalle, une liste, un dictionnaire ou une chaîne.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un dictionnaire parcourt ses clés
```

`while` répète tant que la condition est vraie. `break` quitte la boucle et `continue` passe au tour suivant.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fonctions et types

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Si vous écrivez des types sur les paramètres et sur le résultat, ils sont vérifiés à l'exécution. Les endroits que vous n'annotez pas ne sont pas vérifiés.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int ou nil
print(average([90, 85.5]), name, age)
```

| Annotation de type | Signification |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Types de base |
| `[string]` | Une liste de chaînes |
| `{name: string, age: int}` | Un dictionnaire qui possède ces clés (dans un type, les clés ne prennent pas de guillemets) |
| `["positive", "negative"]` | L'une de ces chaînes |
| `int?` | `int` ou `nil` |

Si un type ne correspond pas, l'exécution s'arrête et vous indique ce qui n'allait pas.

## 9. Interroger un agent

### Déclaration

Déclarez les agents que vous utilisez **en haut du fichier**. Le premier déclaré est l'agent par défaut.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # n'importe quel autre programme
```

Les options sont `cmd` (l'exécutable), `args`, `model`, `system` (prompt système) et `dir` (dossier de travail),
et `claude` dispose aussi de `tools`, `permission` et `bare`.

### Appel

L'appel prend la forme `ask(name) -> type /* prompt */`.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # reçue comme une chaîne
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # un vrai nombre, vous pouvez donc calculer tout de suite

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Si vous laissez le nom vide, comme dans `ask()`, c'est l'agent par défaut qui est interrogé.
- Si vous écrivez `-> type`, vous recevez une valeur de cette forme ; si vous l'omettez, vous recevez une chaîne.
- Ce qui se trouve dans `/* */` n'est pas un commentaire mais le texte envoyé à l'agent. Il peut s'étendre sur plusieurs lignes.
- `${expr}` dans le texte est remplacé par sa valeur. Les listes et les dictionnaires sont insérés en JSON.
- `ask` peut s'utiliser partout où une valeur est attendue : `if ask() -> bool /* ... */ { ... }`.

Envelopper un appel dans une fonction le rend pratique à utiliser.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Interroger plusieurs agents à la fois

Un appel à un agent peut prendre un moment. Si vous écrivez `async` devant `ask`, l'agent démarre et votre script passe à la ligne suivante sans attendre. Lancez-en plusieurs, puis attendez-les tous avec `await`.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # les deux agents travaillent en même temps ; on attend ici les deux
print(len(pros), len(cons))      # à partir d'ici, ce sont des listes ordinaires
```

- Ce que `async ask` vous donne est une valeur qui n'est pas encore arrivée. Vous pouvez la garder dans une variable, la mettre dans une liste ou la passer à votre propre fonction, et rien de tout cela n'attend.
- Au moment où vous l'utilisez réellement (un calcul, un affichage, un test dans un `if`), Myna attend d'abord la réponse. Oublier `await` ne donne donc pas un résultat faux ; `await` sert à en attendre plusieurs au même endroit.
- `await` regarde aussi à l'intérieur des listes et des dictionnaires. Dans une boucle, rassemblez les valeurs en attente et attendez la liste :

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Pour réutiliser une variable, il suffit d'affecter de nouveau sans `let` : `pros = async ask() -> [string] /* ... */`.
- Si un agent échoue, l'erreur apparaît à la ligne où sa valeur est attendue.
- Au plus 8 agents s'exécutent en même temps ; le `async ask` suivant attend qu'une place se libère. Les agents encore en cours d'exécution quand le script se termine sont arrêtés.
- Des agents qui modifient des fichiers dans le même dossier en même temps peuvent écraser le travail les uns des autres. Utilisez `async` pour lire et réfléchir, ou donnez à chaque agent son propre dossier avec l'option `dir`.

### Essayer sans rien installer

Le dépôt contient des agents factices. Servez-vous-en pour essayer le déroulement sans agent réel.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Saisie, arguments et journalisation

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # lit une ligne. Toujours une chaîne
let age = int(input("Age: "))        # convertissez-la pour l'utiliser comme un nombre
log("received", name, age)           # écrit seulement dans le fichier journal, pas à l'écran
sleep(0.5)                           # pause de 0.5 seconde
```

Tout ce qui s'affiche à l'écran pendant une exécution est **aussi écrit automatiquement dans le fichier journal.**
Le fichier journal est créé à côté du script sous le même nom (`a.myn` → `a.log`), et vous pouvez le changer avec `--log`.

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

- La sortie de `print`, le texte du prompt et la saisie de `input`, ainsi que les messages d'erreur sont enregistrés exactement comme ils sont apparus à l'écran.
- Un prompt envoyé à un agent est enregistré sous `[ask]`, jusqu'à 100 caractères, et le résultat renvoyé sous `[answer]`.
- Le fichier n'est pas vidé à chaque exécution ; la nouvelle sortie est ajoutée à la fin.

## 11. Libérer des variables

Quand vous n'avez plus besoin d'une grande valeur, vous pouvez supprimer la variable avec `free`.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # à partir d'ici, 'lines' n'est plus une variable
gc()                     # quand vous voulez récupérer la mémoire tout de suite
print(count)
```

Même sans `free`, les variables créées dans un bloc disparaissent à la fin du bloc.

## 12. Voir aussi

- [`examples/sample.myn`](../examples/sample.myn) — un exemple de bulletin de notes qui rassemble en un seul programme ce que ce guide aborde
- [`examples/features.myn`](../examples/features.myn) — de courts exemples pour chaque fonctionnalité
- [référence de la grammaire](grammar.md) — toutes les règles rassemblées dans des tableaux
