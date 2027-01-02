# Grammaire de Mynah

Voici la grammaire complète du langage Mynah. Si vous débutez, commencez par le [guide](guide.md). L'installation, la manière de l'exécuter et les notes sur l'implémentation se trouvent dans le [README](../README.md).

## 1. Règles de base

- Une instruction par ligne, sans point-virgule. Les blocs utilisent `{ }`.
- Un commentaire va de `#` jusqu'à la fin de la ligne.
- Les identifiants peuvent être écrits dans n'importe quelle langue, pas seulement avec les lettres de l'alphabet anglais.
- Les appels prennent toujours des parenthèses : `f(x)`, `print(a, b)`, `ask()`.
- Les parenthèses et crochets, les blocs, les annotations de type et les chaînes à l'intérieur de `${expr}` peuvent être imbriqués jusqu'à 256 niveaux ; au-delà, c'est une erreur de compilation.

## 2. Mots réservés

| Groupe | Mots réservés |
|---|---|
| Déclaration et libération | `agent` `let` `fn` `free` |
| Flux | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Appels | `ask` `async` `print` |
| Valeurs | `true` `false` `nil` |
| Logique | `and` `or` `not` |
| Types | `int` `number` `string` `bool` `any` `list` `map` |

Un mot réservé ne peut servir ni de nom de variable ou de fonction, ni de clé de dictionnaire.

## 3. Valeurs

| Nature | Notation |
|---|---|
| Nombre | `42`, `3.5`, `-1` |
| Chaîne | `"text"` — `${expr}` insère une valeur ; un `${` littéral s'écrit `\$` |
| Booléen, rien | `true`, `false`, `nil` |
| Liste | `[1, 2, 3]` |
| Dictionnaire | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Fonction | Une fonction de première classe déclarée avec `fn` (pas de fermetures) |

Les clés d'un dictionnaire sont des expressions ordinaires. Les clés de texte littéral prennent des guillemets, et un nom sans guillemets est lu comme une variable : dans `{subject: 85}`, la clé est la valeur de la variable `subject`. Les valeurs qui peuvent servir de clés sont les chaînes, les nombres et les booléens.

## 4. Variables

```mynah
let x = 1
let name: string = "Minji"     # l'annotation de type est facultative
x = 2
x += 1                         # += -= *= /=
free x                         # la libère. free a, b fonctionne aussi
```

- `free` rompt le lien entre une variable et sa valeur. La mémoire est récupérée au prochain GC si rien d'autre ne fait référence à la valeur.
- Utiliser une variable libérée est une erreur (erreur de compilation pour les variables locales, erreur d'exécution pour les variables globales). La déclarer à nouveau avec `let` la rend de nouveau utilisable.
- Une variable locale ne peut être libérée que dans le bloc où elle a été déclarée. Les variables globales peuvent être libérées n'importe où.
- Les fonctions ne peuvent pas être libérées.
- Même sans `free`, les variables locales disparaissent à la fin de leur bloc.

## 5. Opérateurs

| Groupe | Opérateurs |
|---|---|
| Arithmétique | `+` `-` `*` `/` `%`, `-` unaire |
| Concaténation de chaînes | `"a" + value` |
| Comparaison | `==` `!=` `<` `<=` `>` `>=` |
| Logique | `and` `or` `not` |
| Appartenance | `value in list`, `key in map`, `character in string` |

- `==` et `!=` comparent le contenu des listes et des dictionnaires (pour les dictionnaires, l'ordre des clés ne compte pas).
- `+` et `-` ne s'utilisent pas sur les listes et les dictionnaires. Ceux-ci ne se modifient que par des méthodes.

## 6. Accès entre crochets

Ce qui se trouve entre crochets est une expression ordinaire. Pour une liste, écrivez l'indice (à partir de 0) ; pour un dictionnaire, écrivez la clé.

```mynah
m["name"]                      # le texte "name" est la clé
xs[0]   xs[-1]                 # des nombres tels quels
m[key_var]   xs[i]   xs[i + 1] # la valeur d'une variable ou d'une expression
m["name"] = "value"            # écriture. += et les opérateurs similaires fonctionnent aussi
```

- `m[name]` utilise la valeur de la variable `name` comme clé. Les clés de texte littéral prennent des guillemets.
- La notation `m.name` n'existe pas. `${ }` ne s'utilise pas en position de clé (`${ }` ne s'utilise que dans les chaînes et les prompts).
- Lire un emplacement qui n'existe pas donne `nil`, pour les listes comme pour les dictionnaires : `xs[99]`, `m["missing_key"]`. Placer une valeur dans un emplacement de liste qui n'existe pas (`xs[99] = 1`) est une erreur ; pour ajouter à la fin, utilisez `xs.push(value)`.
- On ne peut pas extraire un caractère d'une chaîne avec des crochets. Utilisez `for character in string` ou `list(string)`.

## 7. Contrôle de flux

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # un intervalle
for x in a_list { ... }
for k in a_map { ... }         # parcourt les clés
for c in "string" { ... }      # parcourt les caractères
break
continue
```

## 8. Fonctions

```mynah
fn add(a: int, b: int) -> int {        # les annotations de type sont facultatives
  return a + b
}
print(add(1, 2))
```

## 9. Annotations de type

| Notation | Signification |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Types de base |
| `[T]` | Une liste de T |
| `{key: T, ...}` | Un dictionnaire qui possède ces clés. Les clés s'écrivent comme des noms sans guillemets : `{name: string}`. Seules les clés qui ne peuvent pas s'écrire comme un nom prennent des guillemets : `{"final score": int}` |
| `["a", "b"]` | L'une de ces chaînes (écrivez-en au moins deux) |
| `T?` | T ou `nil` |

- Les types s'écrivent dans `let name: type`, sur les paramètres de fonction et dans `-> return type`, ainsi que dans `ask(...) -> type`.
- Seuls les endroits que vous annotez sont vérifiés à l'exécution.
- La notation `"a"|"b"` n'existe pas.

## 10. Conversion de type

Appeler un nom de type comme une fonction convertit une valeur dans ce type.

| Appel | Résultat |
|---|---|
| `string(value)` | La valeur sous forme de texte. `string(29)` → `"29"` |
| `string(list, separator)` | Les éléments joints par le séparateur. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Sous forme de nombre. Une chaîne illisible donne `nil` ; `true`/`false` donnent `1`/`0` |
| `int(value)` | Sous forme d'entier, en supprimant la partie fractionnaire. `int("-2.9")` → `-2` |
| `bool(value)` | Seuls `nil` et `false` valent `false` ; tout le reste vaut `true` (`0` et `""` valent aussi `true`) |
| `list(value)` | Une liste est copiée, une chaîne devient ses caractères, un dictionnaire devient ses clés |
| `map(value)` | Un dictionnaire est copié, une liste `[[key, value], ...]` devient un dictionnaire |

- Les valeurs d'une nature qui ne peut pas être convertie (`number([1])`, `list(3)`, etc.) provoquent une erreur d'exécution.
- Les copies sont superficielles.
- `any` n'a pas de fonction de conversion. Écrire un nom de type seul, sans parenthèses, est une erreur de compilation.

## 11. Méthodes des listes et des dictionnaires

Elles ne s'appellent que sous la forme `target.name(args)`. Toutes sauf `pick` modifient directement la cible, sans en créer de copie.

| Appel | Ce que fait la méthode | Renvoie |
|---|---|---|
| `xs.push(value)` | Ajoute à la fin | `xs` |
| `xs.push(list)` | Ajoute les éléments à la fin | `xs` |
| `m.push(map)` | Fusionne le dictionnaire. À clé égale, la valeur du dictionnaire le plus récent l'emporte | `m` |
| `xs.remove(value)` | Retire tous les éléments égaux à cette valeur | `xs` |
| `xs.remove([value, ...])` | Retire toutes les valeurs présentes dans la liste | `xs` |
| `m.remove(key)` | Supprime la paire clé:valeur d'après la clé | `m` |
| `m.remove([key, ...])` | Supprime les clés présentes dans la liste | `m` |
| `xs.sort()` | Trie par valeur | `xs` |
| `m.sort()` | Trie par clé | `m` |
| `m.sort_by_value()` | Trie par valeur (comme `sort()` sur une liste) | `m` |
| `xs.shift()` | Retire au début (listes uniquement) | La valeur retirée (`nil` si la liste est vide) |
| `xs.pop()` | Retire à la fin (listes uniquement) | La valeur retirée (`nil` si la liste est vide) |
| `xs.shuffle()` | Met les éléments dans un ordre aléatoire (listes uniquement) | `xs` |
| `xs.pick()` | Un élément au hasard. La liste ne change pas (listes uniquement) | L'élément (`nil` si la liste est vide) |

- Le même nom fait le même travail sur les listes et les dictionnaires : `push` ajoute, `remove` retire, `sort` trie.
- La seule façon de placer une seule paire clé:valeur dans un dictionnaire est `m["key"] = value`. Il n'y a ni `m.set` ni `m.add`.
- Toutes sauf `shift`, `pop` et `pick` renvoient la cible, les appels peuvent donc s'enchaîner : `m.push({"a": 1}).remove("b")`.
- Quand `push` ou `remove` reçoit une liste, la méthode traite toujours ses éléments un par un. Pour traiter la liste elle-même comme un seul élément, entourez-la une fois de plus : `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` ignore simplement les valeurs absentes, les clés absentes et les valeurs qui ne peuvent pas servir de clés (`nil`, etc.). Dans un argument de méthode, une clé est une valeur ; écrivez-la donc comme une chaîne : `m.remove("name")`.
- L'ordre de tri est booléens < nombres < chaînes < tout le reste, et les valeurs égales conservent leur ordre d'origine. `nil`, les listes, les dictionnaires et les fonctions se regroupent à la fin dans leur ordre d'origine.
- Seules ces méthodes peuvent suivre un point. Les noms de méthodes ne sont pas des mots réservés, ils peuvent donc servir de noms de variables.
- Obtenez la liste des clés d'un dictionnaire avec `list(m)`.

Cas qui provoquent une erreur d'exécution :

| Appel | Erreur d'exécution |
|---|---|
| `push` | La cible n'est ni une liste ni un dictionnaire ; un dictionnaire a reçu une valeur qui n'est pas un dictionnaire |
| `remove` `sort` `sort_by_value` | La cible n'est ni une liste ni un dictionnaire |
| `shift` `pop` `shuffle` `pick` | La cible n'est pas une liste |

Un nom de méthode inconnu, un nombre d'arguments incorrect et `xs.shift` sans parenthèses sont des erreurs de compilation.

## 12. Fonctions intégrées

| Fonction | Ce qu'elle fait |
|---|---|
| `print(value, ...)` | Affiche les valeurs sur une ligne |
| `len(value)` | Le nombre de caractères d'une chaîne, le nombre d'éléments d'une liste ou d'un dictionnaire |
| `type(value)` | Le nom du type sous forme de chaîne |
| `split(string, separator)` | Une liste des morceaux de la chaîne |
| `args()` | Les arguments écrits après le nom du script au lancement (une liste de chaînes) |
| `input()`, `input(prompt text)` | Lit une ligne pendant l'exécution, sous forme de chaîne sans le saut de ligne. Une ligne vide vaut `""` ; en fin de saisie, `nil` |
| `log(value, ...)` | Écrit une ligne dans le fichier journal seulement, sans l'afficher à l'écran |
| `sleep(seconds)` | Fait une pause de cette durée. Les fractions sont permises |
| `await(value, ...)` | Attend tous les `async ask` en attente parmi les valeurs, y compris ceux qui se trouvent dans des listes et des dictionnaires. Renvoie `nil` |
| `to_json(value)`, `from_json(string)` | Convertit en JSON, lit du JSON |
| `gc()` | Lance le GC tout de suite |
| `time()` | L'heure actuelle en secondes depuis le 1970-01-01 UTC, avec décimales. Continue d'avancer pendant `sleep` et `ask` : à utiliser pour mesurer une durée |
| `date()`, `date(format)`, `date(format, time)` | Date et heure locales sous forme de chaîne, maintenant ou à l'instant donné (en secondes, comme avec `time()`) : `"2026-12-21 14:05:09"`. Le format utilise les conversions de strftime : `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` n'est pas autorisé) |
| `datetime()`, `datetime(time)` | Date et heure locales réparties dans un dictionnaire : `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` va de 1 (lundi) à 7 (dimanche) ; `yearday` vaut 1 le 1er janvier |
| `timestamp(map)` | L'inverse de `datetime` : d'un dictionnaire vers des secondes. `year` est obligatoire ; `month` et `day` valent 1 par défaut, le reste 0. Les valeurs hors limites sont reportées : `"month": 13` est janvier de l'année suivante. `weekday` et `yearday` sont ignorés ; toute autre clé est une erreur |
| `parse_date(string)` | Lit `"2026-12-22"`, `"2026-12-22 14:05"` ou `"2026-12-22 14:05:09"` (`T` à la place de l'espace convient aussi) comme heure locale et renvoie les secondes. `nil` si le texte a une autre forme ou désigne un jour qui n'existe pas |
| `rand()`, `rand(a, b)` | Un nombre aléatoire de 0 à 1 (1 non compris) ; un entier aléatoire de `a` à `b`, tous deux compris. Ne convient pas aux mots de passe ni aux clés |
| `seed(n)` | Fixe la suite aléatoire avec un entier, pour pouvoir reproduire une exécution. La même graine donne les mêmes nombres sur tous les systèmes. Sans elle, chaque exécution est différente |
| `clock()` `sqrt(x)` `floor(x)` | Temps CPU utilisé par le programme (secondes), racine carrée, arrondi à l'entier inférieur |

Les heures sont des nombres : des secondes depuis le 1970-01-01 UTC. Ajoutez des secondes pour déplacer une heure (`time() + 86400` est un jour plus tard) ; pour garder la même heure d'horloge lors d'un passage à l'heure d'été ou d'hiver, passez par un dictionnaire : `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Les heures de 1970 à 3000 fonctionnent ; les autres sont une erreur d'exécution (`parse_date` renvoie `nil`).

### Fichier journal

Tout ce qui passe à l'écran pendant une exécution est aussi écrit tel quel dans le fichier journal. La date et l'heure n'apparaissent que sur les lignes de début et de fin.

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

| Ce qui est enregistré | Comment cela apparaît dans le journal |
|---|---|
| Sortie de `print()` | Comme à l'écran |
| `input()` | Comme à l'écran, le texte saisi juste après le prompt : `Name: Minji` |
| Erreurs de compilation, erreurs d'exécution | Comme à l'écran (y compris la trace des appels) |
| `log(value, ...)` | Les valeurs sur une ligne. Non affichées à l'écran, enregistrées dans le journal seulement |
| Prompt envoyé à un agent | `[ask] agent-name: prompt` — seulement les 100 premiers caractères, suivis de `…` s'il est plus long (les sauts de ligne deviennent des espaces) |
| Résultat renvoyé par un agent | `[answer] agent-name: result` (en entier) |
| `async ask` | Les deux mêmes lignes avec un numéro d'ordre : `[ask #3] agent-name: prompt` quand il démarre, `[answer #3] agent-name: result` quand sa valeur est attendue |

- Chaque exécution commence par `# script-file-name` et `(yyyy-mm-dd hh:mm:ss start)` et se termine par `(yyyy-mm-dd hh:mm:ss end)`, avec des lignes vides entre les deux. La ligne de fin est écrite même quand l'exécution se termine par une erreur.
- Le fichier journal se définit avec `--log path` au lancement. Sinon, c'est le nom du script dans lequel `.myn` est remplacé par `.log` (`a.myn` → `a.log`).
- Le fichier n'est pas vidé à chaque exécution ; la nouvelle sortie est ajoutée à la fin.
- Un nouveau fichier journal n'est lisible que par son propriétaire, car il contient des prompts et des réponses. Le journal par défaut n'est pas ouvert à travers un lien symbolique (un lien placé à côté du script pourrait sinon détourner la sortie vers un autre fichier) ; un chemin donné avec `--log` est suivi même si c'est un lien, donc `--log /dev/stderr` fonctionne.
- Si le fichier journal ne peut pas être ouvert, Mynah le signale une fois et poursuit l'exécution sans journaliser (appeler `log()` directement est alors une erreur d'exécution).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' termine les options : l'argument suivant est le script même s'il commence par '-'
```

## 13. Agents

Déclarez les agents que vous utilisez avec `agent` en haut du fichier, et appelez-les avec `ask`.

```mynah
agent claude                                      # le premier déclaré est l'agent par défaut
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

| Genre | Commande exécutée | Réception du résultat |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code) : `claude -p --output-format json ... -- prompt` | Sortie JSON ; le type est transmis avec `--json-schema` |
| `codex` | Codex CLI : `codex exec --skip-git-repo-check -- prompt` | Sortie standard |
| `gemini` | Gemini CLI : `gemini -p prompt` | Sortie standard |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli) : `agy -p prompt` | Sortie standard |
| `cli` | Tout autre programme : `cmd [args...] prompt` | Sortie standard |

- Les agents se déclarent avant toute autre instruction. Chaque genre fonctionne en exécutant un programme en ligne de commande, sans passer par un shell ; un prompt est donc sûr quels que soient les caractères qu'il contient.
- Sous Windows, un programme installé avec npm (un fichier `.cmd`) est lancé directement, sans l'invite de commandes. Tout autre fichier batch est exécuté par l'invite de commandes, le prompt étant mis entre guillemets pour qu'aucun de ses caractères n'agisse comme une commande ; un prompt contenant des sauts de ligne ne peut pas être passé à un tel fichier.
- Les options s'écrivent sous forme de littéraux (une chaîne, `true`/`false` ou une liste de chaînes). Communes : `cmd` (l'exécutable ; obligatoire pour `cli`), `args` (arguments supplémentaires de la ligne de commande), `model`, `system` (prompt système), `dir` (dossier de travail). Pour `claude` uniquement : `tools` (outils autorisés), `permission`. `cli` n'a pas d'option `model`.
- Pour les genres qui répondent sur la sortie standard, `-> type` ajoute à la fin du prompt une consigne contenant le JSON Schema, et le JSON est extrait du texte renvoyé. `system` est placé avant le prompt.
- Si vous laissez vide le nom dans `ask(name)`, l'agent par défaut est utilisé. Les parenthèses ne peuvent pas être omises.
- Si vous omettez `-> type`, la réponse revient sous forme de chaîne. La valeur renvoyée est vérifiée par rapport au type.
- Ce qui se trouve dans `/* */` n'est pas un commentaire mais le prompt. Il peut s'étendre sur plusieurs lignes ; les lignes vides de début et de fin ainsi que l'indentation commune sont supprimées.
- `${expr}` dans un prompt insère la valeur à cet endroit (les listes et les dictionnaires en JSON). Écrivez un `${` littéral sous la forme `\$`, et un `*/` qui ne ferme pas le bloc sous la forme `\*/`.
- `ask` est une expression, il peut donc s'utiliser partout : dans `let`, `if`, `return` ou un argument de fonction. Utiliser `agent` là où une expression est attendue est une erreur de compilation.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Règle | Détails |
|---|---|
| `async ask(...)` | Démarre l'agent et renvoie tout de suite une valeur en attente. `async` ne peut être suivi que d'un appel `ask` |
| `await(value, ...)` | Attend toutes les valeurs en attente parmi les arguments, y compris celles qui se trouvent dans des listes et des dictionnaires |
| Utiliser une valeur en attente | L'arithmétique, la comparaison, `print`, `if`, l'indexation ainsi que les fonctions intégrées et les méthodes l'attendent et continuent avec le résultat |
| Déplacer une valeur en attente | L'affectation, les littéraux de liste et de dictionnaire, les arguments de vos propres fonctions, `return`, `push`, `pop`, `shift` n'attendent pas. `len(xs)` n'attend que si `xs` lui-même est en attente |
| Erreurs | Un agent qui échoue ou une réponse qui ne correspond pas à `-> type` déclenche l'erreur d'exécution à l'endroit où la valeur est attendue |
| Annotations de type | Une valeur en attente passe une annotation de variable ou de paramètre ; la réponse est vérifiée par rapport au `-> type` du ask lui-même quand elle arrive |
| Limite | Au plus 8 agents s'exécutent à la fois ; un `async ask` supplémentaire attend que l'un d'eux se termine |
| Ask inutilisés | Un ask auquel plus rien ne fait référence est arrêté quand le GC le libère, et les ask encore en cours d'exécution à la fin du script sont arrêtés |
