# Guia do Mynah

Este é um guia para quem está usando o Mynah pela primeira vez. Siga-o em ordem, do início ao fim.
Para consultar rapidamente só as regras, veja a [referência da gramática](grammar.md).

## 1. Que tipo de linguagem é o Mynah

Mynah é uma pequena linguagem de script em que **perguntar a um agente de IA leva uma linha de código**.
A resposta do agente não chega como prosa, mas como um valor (um número, uma lista ou um mapa), pronto para ser usado em cálculos e condições.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Os agentes são chamados executando programas de linha de comando instalados no seu computador (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI etc.).
O Mynah não lida com chaves de API; cada programa cuida do próprio login.

## 2. Instalação e primeira execução

Você só precisa de um compilador C.

```sh
cc -O2 -o mynah mynah.c -lm
```

No Windows, compile com GCC (MinGW) ou MSVC: `gcc -O2 -o mynah.exe mynah.c` ou `cl /O2 /std:c11 /utf-8 mynah.c`.

Ou baixe um programa já compilado para Linux, macOS ou Windows na [página de versões](https://github.com/sogwon/mynah/releases).

Crie um arquivo chamado `hello.myn`:

```mynah
print("Hello, Mynah!")
```

E execute-o.

```sh
./mynah hello.myn
```

Há três regras básicas.

- Escreva uma instrução por linha. Não há ponto e vírgula.
- De `#` até o fim da linha é um comentário.
- Os nomes (variáveis, funções) podem ser escritos em qualquer idioma, não só com as letras do alfabeto inglês.

## 3. Valores e variáveis

As variáveis são criadas com `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # altera o valor
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

A aritmética e as comparações funcionam como você espera.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Para mudar a natureza de um valor, chame o nome do tipo como se fosse uma função.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil quando não pode ser lido como número
```

## 4. Strings

As strings são escritas entre aspas duplas. Uma expressão dentro de `${ }` coloca seu valor naquele ponto.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Estas são as ferramentas de string que você mais vai usar.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (número de caracteres)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listas

Uma lista guarda valores em ordem. Os índices começam em 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 é o primeiro a partir do fim)
print(fruits[9])               # nil — uma posição que não existe é nil
fruits[0] = "grape"            # altera o valor de uma posição existente
print(len(fruits), "pear" in fruits)
```

Para alterar uma lista, use métodos na forma `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # adiciona ao fim                      [3, 1, 2, 5]
queue.push([7, 1])         # adiciona os elementos de uma lista   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # remove do fim → 1
print(queue.shift())       # remove do início → 3
queue.remove(5)            # remove todos os elementos cujo valor é 5
queue.sort()               # ordena do menor para o maior
print(queue)               # [1, 2, 7]
```

Todos os métodos, com o que cada um retorna, estão listados na [referência da gramática](grammar.md).

## 6. Mapas

Um mapa guarda chaves associadas a valores. Chaves de texto literal levam aspas.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — uma chave que não existe é nil
person["city"] = "Seoul"       # guarda um valor (se a chave existe, o valor dela muda)
person["age"] += 1
print("age" in person, len(person))
```

**Um nome sem aspas é uma variável.** Você pode guardar uma chave em uma variável e usá-la.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # o valor da variável 'subject', "math", é a chave
print(grades[subject], grades["math"])     # 85 85
```

Os métodos de mapa têm os mesmos nomes dos métodos de lista.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # mescla mapas. Para chaves iguais, vale o valor posterior
settings.remove("bold")                    # remove pela chave
settings.remove(["missing_key", "color"])  # remove várias chaves. As que não existem são ignoradas
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # ordena por chave
print(scores)
scores.sort_by_value()         # ordena por valor
print(scores)
print(list(scores))            # a lista de chaves
```

## 7. Condições e laços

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

`for` percorre um intervalo, uma lista, um mapa ou uma string.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # um mapa percorre suas chaves
```

`while` repete enquanto a condição for verdadeira. `break` sai do laço e `continue` passa para a próxima volta.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Funções e tipos

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Se você escrever tipos nos parâmetros e no resultado, eles são verificados em tempo de execução. O que você não anotar não é verificado.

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

As demais notações de tipo estão listadas na [referência da gramática](grammar.md).

## 9. Perguntando a um agente

### Declaração

Declare os agentes que você usa **no início do arquivo**. O primeiro declarado é o agente padrão.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # qualquer outro programa
```

### Chamada

Chame na forma `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # recebido como string
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # um número de verdade, então dá para calcular na hora

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- O que está dentro de `/* */` não é um comentário, e sim o texto enviado ao agente. Pode ocupar várias linhas.
- `${expr}` dentro do texto é substituído pelo seu valor. Listas e mapas entram como JSON.

Envolver uma chamada em uma função facilita o uso.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Perguntando a vários agentes ao mesmo tempo

Uma chamada a um agente pode demorar um pouco. Se você escrever `async` na frente de `ask`, o agente começa e o seu script segue para a próxima linha sem esperar. Inicie vários e depois espere por todos com `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # os dois agentes trabalham ao mesmo tempo; aqui se espera pelos dois
print(len(pros), len(cons))      # daqui em diante são listas comuns
```

- O que `async ask` entrega é um valor que ainda não chegou. Você pode guardá-lo em uma variável, colocá-lo em uma lista ou passá-lo para uma função sua, e nada disso espera.
- No momento em que você o usa de fato (calcula com ele, imprime, testa em um `if`), o Mynah espera primeiro pela resposta. Por isso, esquecer o `await` não dá um resultado errado; `await` serve para esperar por vários em um só lugar.
- `await` também olha dentro de listas e mapas. Em um laço, junte os valores pendentes e espere pela lista:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agentes que alteram arquivos na mesma pasta ao mesmo tempo podem sobrescrever o trabalho um do outro. Use `async` para ler e pensar, ou dê a cada agente a sua própria pasta com a opção `dir`.

### Testando sem instalar nada

O repositório inclui agentes simulados. Use-os para testar o fluxo sem um agente real.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Entrada, argumentos e log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # lê uma linha como string
let age = int(input("Age: "))        # converta para usar como número
log("received", name, age)           # grava só no arquivo de log, não na tela
sleep(0.5)                           # pausa de 0.5 segundo
print(date())                        # "2026-12-21 14:05:09", a data e a hora locais
print(date("%Y/%m/%d"))              # "2026/12/21" (formato strftime)
let started = time()                 # segundos desde 1970, com casas decimais
print("took", time() - started, "s") # ao contrário de clock(), conta também o tempo de espera
let due = parse_date("2026-12-31")   # segundos, ou nil se não for uma data
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 segunda-feira ... 7 domingo
let dice = rand(1, 6)                # um inteiro de 1 a 6
let team = ["A", "B", "C"]
team.shuffle()                       # ordem aleatória, na própria lista
print(team.pick())                   # um elemento aleatório
```

Quando a entrada acaba, `input()` devolve `nil`. Para ler um texto recebido por um pipe (`cat notes.txt | ./mynah count.myn`), leia até lá:

```mynah
let count = 0
let line = input()
while line != nil {                  # uma linha vazia é "", então não interrompe o laço
  count = count + 1
  line = input()
}
print("${count} lines")
```

Tudo o que aparece na tela durante uma execução **também é gravado automaticamente no arquivo de log.**
O arquivo de log é criado ao lado do script com o mesmo nome (`a.myn` → `a.log`), e você pode alterá-lo com `--log`.

## 11. Liberando variáveis

Quando terminar de usar um valor grande, você pode remover a variável com `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # daqui em diante, 'lines' não é mais uma variável
gc()                     # quando você quer a memória de volta imediatamente
print(count)
```

Mesmo sem `free`, as variáveis criadas dentro de um bloco desaparecem quando o bloco termina.

## 12. Executar scripts a partir de Node.js ou Python

Para usar um script Mynah a partir de um programa, por exemplo um servidor web, use o pacote de Node.js do npm ou o pacote de Python do PyPI.
Cada script roda em seu próprio processo `mynah`. O pacote passa a entrada, coleta a saída, transforma falhas em erros e interrompe o script junto com os agentes que ele iniciou.

```sh
npm install mynah-node      # Node.js 18 ou posterior
pip install mynah-python    # Python 3.8 ou posterior
```

O script lê sua entrada com `from_json(input())` e imprime o resultado como JSON na última linha.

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

`stream` entrega cada linha assim que ela é impressa, e um `timeout` interrompe um script que demora demais.
Passe o que os usuários enviam como entrada, nunca como código. Para os detalhes, veja o [pacote de Node.js](../node/README.md) e o [pacote de Python](../python/README.md).

## 13. Veja também

- [`examples/sample.myn`](../examples/sample.myn) — um exemplo de boletim escolar que reúne em um só programa o que este guia aborda
- [`examples/features.myn`](../examples/features.myn) — exemplos curtos de cada recurso
- [referência da gramática](grammar.md) — todas as regras reunidas em tabelas
