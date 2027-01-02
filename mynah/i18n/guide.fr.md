# Guide de Mynah

Ce guide s'adresse à ceux qui utilisent Mynah pour la première fois. Suivez-le dans l'ordre, depuis le début.
Pour consulter rapidement les règles seules, voyez la [référence de la grammaire](grammar.md).

## 1. Quel genre de langage est Mynah

Mynah est un petit langage de script dans lequel **interroger un agent d'IA tient en une ligne de code**.
La réponse de l'agent n'arrive pas sous forme de prose, mais comme une valeur (un nombre, une liste ou un dictionnaire), prête à servir dans des calculs et des conditions.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Les agents sont appelés en exécutant des programmes en ligne de commande installés sur votre ordinateur (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, etc.).
Mynah ne gère pas de clés d'API ; chaque programme s'occupe de sa propre connexion.

## 2. Installation et première exécution

Il vous faut seulement un compilateur C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Sous Windows, compilez avec GCC (MinGW) ou MSVC : `gcc -O2 -o mynah.exe mynah.c` ou `cl /O2 /std:c11 /utf-8 mynah.c`.

Ou téléchargez un programme déjà compilé pour Linux, macOS ou Windows depuis la [page des versions](https://github.com/sogwon/mynah/releases).

Créez un fichier nommé `hello.myn` :

```mynah
print("Hello, Mynah!")
```

Puis exécutez-le.

```sh
./mynah hello.myn
```

Il y a trois règles de base.

- Écrivez une instruction par ligne. Il n'y a pas de point-virgule.
- De `#` jusqu'à la fin de la ligne, c'est un commentaire.
- Les noms (variables, fonctions) peuvent être écrits dans n'importe quelle langue, pas seulement avec les lettres de l'alphabet anglais.

## 3. Valeurs et variables

Les variables se créent avec `let`.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Pour changer la nature d'une valeur, appelez le nom du type comme une fonction.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil quand la valeur ne peut pas être lue comme un nombre
```

## 4. Chaînes

Les chaînes s'écrivent entre guillemets doubles. Une expression placée dans `${ }` insère sa valeur à cet endroit.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Voici les outils pour les chaînes que vous utiliserez le plus.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 est le premier en partant de la fin)
print(fruits[9])               # nil — un emplacement qui n'existe pas vaut nil
fruits[0] = "grape"            # change la valeur d'un emplacement existant
print(len(fruits), "pear" in fruits)
```

Pour modifier une liste, utilisez les méthodes de la forme `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # ajoute à la fin                      [3, 1, 2, 5]
queue.push([7, 1])         # ajoute les éléments d'une liste      [3, 1, 2, 5, 7, 1]
print(queue.pop())         # retire à la fin → 1
print(queue.shift())       # retire au début → 3
queue.remove(5)            # retire tous les éléments dont la valeur est 5
queue.sort()               # trie à partir de la plus petite valeur
print(queue)               # [1, 2, 7]
```

Toutes les méthodes, avec ce qu'elles renvoient, sont listées dans la [référence de la grammaire](grammar.md).

## 6. Dictionnaires

Un dictionnaire contient des clés associées à des valeurs. Les clés de texte littéral prennent des guillemets.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — une clé absente vaut nil
person["city"] = "Seoul"       # place une valeur (si la clé existe, sa valeur change)
person["age"] += 1
print("age" in person, len(person))
```

**Un nom sans guillemets est une variable.** Vous pouvez garder une clé dans une variable et l'utiliser.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # la valeur de la variable 'subject', "math", est la clé
print(grades[subject], grades["math"])     # 85 85
```

Les méthodes des dictionnaires portent les mêmes noms que celles des listes.

```mynah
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

## 7. Conditions et boucles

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

`for` parcourt un intervalle, une liste, un dictionnaire ou une chaîne.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # un dictionnaire parcourt ses clés
```

`while` répète tant que la condition est vraie. `break` quitte la boucle et `continue` passe au tour suivant.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fonctions et types

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Si vous écrivez des types sur les paramètres et sur le résultat, ils sont vérifiés à l'exécution. Les endroits que vous n'annotez pas ne sont pas vérifiés.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int ou nil
print(average([90, 85.5]), name, age)
```

Les autres notations de type sont listées dans la [référence de la grammaire](grammar.md).

## 9. Interroger un agent

### Déclaration

Déclarez les agents que vous utilisez **en haut du fichier**. Le premier déclaré est l'agent par défaut.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # n'importe quel autre programme
```

### Appel

L'appel prend la forme `ask(name) -> type /* prompt */`.

```mynah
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

- Ce qui se trouve dans `/* */` n'est pas un commentaire mais le texte envoyé à l'agent. Il peut s'étendre sur plusieurs lignes.
- `${expr}` dans le texte est remplacé par sa valeur. Les listes et les dictionnaires sont insérés en JSON.

Envelopper un appel dans une fonction le rend pratique à utiliser.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # les deux agents travaillent en même temps ; on attend ici les deux
print(len(pros), len(cons))      # à partir d'ici, ce sont des listes ordinaires
```

- Ce que `async ask` vous donne est une valeur qui n'est pas encore arrivée. Vous pouvez la garder dans une variable, la mettre dans une liste ou la passer à votre propre fonction, et rien de tout cela n'attend.
- Au moment où vous l'utilisez réellement (un calcul, un affichage, un test dans un `if`), Mynah attend d'abord la réponse. Oublier `await` ne donne donc pas un résultat faux ; `await` sert à en attendre plusieurs au même endroit.
- `await` regarde aussi à l'intérieur des listes et des dictionnaires. Dans une boucle, rassemblez les valeurs en attente et attendez la liste :

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Des agents qui modifient des fichiers dans le même dossier en même temps peuvent écraser le travail les uns des autres. Utilisez `async` pour lire et réfléchir, ou donnez à chaque agent son propre dossier avec l'option `dir`.

### Essayer sans rien installer

Le dépôt contient des agents factices. Servez-vous-en pour essayer le déroulement sans agent réel.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Saisie, arguments et journalisation

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # lit une ligne sous forme de chaîne
let age = int(input("Age: "))        # convertissez-la pour l'utiliser comme un nombre
log("received", name, age)           # écrit seulement dans le fichier journal, pas à l'écran
sleep(0.5)                           # pause de 0.5 seconde
print(date())                        # "2026-12-21 14:05:09", la date et l'heure locales
print(date("%Y/%m/%d"))              # "2026/12/21" (format strftime)
let started = time()                 # secondes depuis 1970, avec décimales
print("took", time() - started, "s") # contrairement à clock(), compte aussi le temps d'attente
let due = parse_date("2026-12-31")   # en secondes, ou nil si ce n'est pas une date
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 lundi ... 7 dimanche
let dice = rand(1, 6)                # un entier de 1 à 6
let team = ["A", "B", "C"]
team.shuffle()                       # ordre aléatoire, dans la liste elle-même
print(team.pick())                   # un élément au hasard
```

Quand l'entrée est épuisée, `input()` renvoie `nil`. Pour lire un texte reçu par un tube (`cat notes.txt | ./mynah count.myn`), lisez jusque-là :

```mynah
let count = 0
let line = input()
while line != nil {                  # une ligne vide vaut "", elle n'arrête donc pas la boucle
  count = count + 1
  line = input()
}
print("${count} lines")
```

Tout ce qui s'affiche à l'écran pendant une exécution est **aussi écrit automatiquement dans le fichier journal.**
Le fichier journal est créé à côté du script sous le même nom (`a.myn` → `a.log`), et vous pouvez le changer avec `--log`.

## 11. Libérer des variables

Quand vous n'avez plus besoin d'une grande valeur, vous pouvez supprimer la variable avec `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # à partir d'ici, 'lines' n'est plus une variable
gc()                     # quand vous voulez récupérer la mémoire tout de suite
print(count)
```

Même sans `free`, les variables créées dans un bloc disparaissent à la fin du bloc.

## 12. Exécuter des scripts depuis Node.js ou Python

Pour utiliser un script Mynah depuis un programme, par exemple un serveur web, utilisez le paquet Node.js publié sur npm ou le paquet Python publié sur PyPI.
Chaque script s'exécute dans son propre processus `mynah`. Le paquet lui transmet l'entrée, recueille sa sortie, transforme les échecs en erreurs et arrête le script avec les agents qu'il a lancés.

```sh
npm install mynah-node      # Node.js 18 ou plus récent
pip install mynah-python    # Python 3.8 ou plus récent
```

Le script lit son entrée avec `from_json(input())` et affiche son résultat en JSON sur la dernière ligne.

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

`stream` transmet chaque ligne dès qu'elle est affichée, et un `timeout` arrête un script qui dure trop longtemps.
Transmettez ce qu'envoient les utilisateurs comme entrée, jamais comme code. Pour les détails, voir le [paquet Node.js](../node/README.md) et le [paquet Python](../python/README.md).

## 13. Voir aussi

- [`examples/sample.myn`](../examples/sample.myn) — un exemple de bulletin de notes qui rassemble en un seul programme ce que ce guide aborde
- [`examples/features.myn`](../examples/features.myn) — de courts exemples pour chaque fonctionnalité
- [référence de la grammaire](grammar.md) — toutes les règles rassemblées dans des tableaux
