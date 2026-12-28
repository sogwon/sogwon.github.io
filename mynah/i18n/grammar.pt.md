# Gramática do Mynah

Esta é a gramática completa da linguagem Mynah. Se você está começando, comece pelo [guia](guide.md). A instalação, o modo de executar e as notas sobre a implementação estão no [README](../README.md).

## 1. Regras básicas

- Uma instrução por linha, sem ponto e vírgula. Os blocos usam `{ }`.
- Um comentário vai de `#` até o fim da linha.
- Os identificadores podem ser escritos em qualquer idioma, não só com as letras do alfabeto inglês.
- As chamadas sempre levam parênteses: `f(x)`, `print(a, b)`, `ask()`.
- Parênteses e colchetes, blocos, anotações de tipo e strings dentro de `${expr}` podem ser aninhados até 256 níveis; um aninhamento mais profundo é um erro de compilação.

## 2. Palavras reservadas

| Grupo | Palavras reservadas |
|---|---|
| Declaração e liberação | `agent` `let` `fn` `free` |
| Fluxo | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Chamadas | `ask` `async` `print` |
| Valores | `true` `false` `nil` |
| Lógica | `and` `or` `not` |
| Tipos | `int` `number` `string` `bool` `any` `list` `map` |

Uma palavra reservada não pode ser usada como nome de variável ou de função, nem como chave de mapa.

## 3. Valores

| Espécie | Notação |
|---|---|
| Número | `42`, `3.5`, `-1` |
| String | `"text"` — `${expr}` insere um valor; um `${` literal é `\$` |
| Booleano, nada | `true`, `false`, `nil` |
| Lista | `[1, 2, 3]` |
| Mapa | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Função | Uma função de primeira classe declarada com `fn` (sem closures) |

As chaves de um mapa são expressões comuns. Chaves de texto literal levam aspas, e um nome sem aspas é lido como variável: em `{subject: 85}` a chave é o valor da variável `subject`. Os valores que podem ser chaves são strings, números e booleanos.

## 4. Variáveis

```mynah
let x = 1
let name: string = "Minji"     # a anotação de tipo é opcional
x = 2
x += 1                         # += -= *= /=
free x                         # libera a variável. free a, b também funciona
```

- `free` desfaz o vínculo entre uma variável e o seu valor. A memória é recuperada no próximo GC se nada mais fizer referência ao valor.
- Usar uma variável liberada é um erro (erro de compilação para variáveis locais, erro em tempo de execução para variáveis globais). Declará-la de novo com `let` permite usá-la outra vez.
- Uma variável local só pode ser liberada dentro do bloco em que foi declarada. Variáveis globais podem ser liberadas em qualquer lugar.
- Funções não podem ser liberadas.
- Mesmo sem `free`, as variáveis locais desaparecem quando o bloco delas termina.

## 5. Operadores

| Grupo | Operadores |
|---|---|
| Aritmética | `+` `-` `*` `/` `%`, `-` unário |
| Concatenação de strings | `"a" + value` |
| Comparação | `==` `!=` `<` `<=` `>` `>=` |
| Lógica | `and` `or` `not` |
| Pertinência | `value in list`, `key in map`, `character in string` |

- `==` e `!=` comparam o conteúdo de listas e mapas (nos mapas, a ordem das chaves não importa).
- `+` e `-` não podem ser usados em listas e mapas. Eles só são alterados por meio de métodos.

## 6. Acesso com colchetes

O que vai dentro dos colchetes é uma expressão comum. Para uma lista, escreva o índice (começando em 0); para um mapa, escreva a chave.

```mynah
m["name"]                      # o texto "name" é a chave
xs[0]   xs[-1]                 # números como estão
m[key_var]   xs[i]   xs[i + 1] # o valor de uma variável ou de uma expressão
m["name"] = "value"            # escrita. += e similares também funcionam
```

- `m[name]` usa o valor da variável `name` como chave. Chaves de texto literal levam aspas.
- Não existe a notação `m.name`. `${ }` não é usado na posição de chave (`${ }` só é usado dentro de strings e prompts).
- Ler uma posição que não existe resulta em `nil` tanto em listas quanto em mapas: `xs[99]`, `m["missing_key"]`. Colocar um valor em uma posição de lista que não existe (`xs[99] = 1`) é um erro; para acrescentar, use `xs.push(value)`.
- Não é possível extrair um caractere de uma string com colchetes. Use `for character in string` ou `list(string)`.

## 7. Controle de fluxo

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # um intervalo
for x in a_list { ... }
for k in a_map { ... }         # percorre as chaves
for c in "string" { ... }      # percorre os caracteres
break
continue
```

## 8. Funções

```mynah
fn add(a: int, b: int) -> int {        # as anotações de tipo são opcionais
  return a + b
}
print(add(1, 2))
```

## 9. Anotações de tipo

| Notação | Significado |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipos básicos |
| `[T]` | Uma lista de T |
| `{key: T, ...}` | Um mapa que tem essas chaves. As chaves são escritas como nomes sem aspas: `{name: string}`. Só levam aspas as chaves que não podem ser escritas como nome: `{"final score": int}` |
| `["a", "b"]` | Uma destas strings (escreva pelo menos duas) |
| `T?` | T ou `nil` |

- Os tipos são escritos em `let name: type`, nos parâmetros de função e em `-> return type`, e em `ask(...) -> type`.
- Só os lugares que você anota são verificados em tempo de execução.
- Não existe a notação `"a"|"b"`.

## 10. Conversão de tipos

Chamar o nome de um tipo como se fosse uma função converte um valor para esse tipo.

| Chamada | Resultado |
|---|---|
| `string(value)` | O valor como texto. `string(29)` → `"29"` |
| `string(list, separator)` | Os elementos unidos pelo separador. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Como número. Uma string que não pode ser lida resulta em `nil`; `true`/`false` resultam em `1`/`0` |
| `int(value)` | Como inteiro, descartando a parte fracionária. `int("-2.9")` → `-2` |
| `bool(value)` | Só `nil` e `false` são `false`; todo o resto é `true` (`0` e `""` também são `true`) |
| `list(value)` | Uma lista é copiada, uma string vira seus caracteres, um mapa vira suas chaves |
| `map(value)` | Um mapa é copiado, uma lista `[[key, value], ...]` vira um mapa |

- Valores de uma espécie que não pode ser convertida (`number([1])`, `list(3)` etc.) são um erro em tempo de execução.
- As cópias são rasas.
- `any` não tem função de conversão. Escrever um nome de tipo sozinho, sem parênteses, é um erro de compilação.

## 11. Métodos de lista e de mapa

Eles só são chamados na forma `target.name(args)`. Todos, exceto `pick`, alteram o próprio alvo, sem criar uma cópia.

| Chamada | O que faz | Retorna |
|---|---|---|
| `xs.push(value)` | Adiciona ao fim | `xs` |
| `xs.push(list)` | Adiciona os elementos ao fim | `xs` |
| `m.push(map)` | Mescla o mapa. Para chaves iguais, vale o valor do mapa posterior | `m` |
| `xs.remove(value)` | Remove todos os elementos iguais a esse valor | `xs` |
| `xs.remove([value, ...])` | Remove todos os valores da lista | `xs` |
| `m.remove(key)` | Exclui o par chave:valor pela chave | `m` |
| `m.remove([key, ...])` | Exclui as chaves da lista | `m` |
| `xs.sort()` | Ordena por valor | `xs` |
| `m.sort()` | Ordena por chave | `m` |
| `m.sort_by_value()` | Ordena por valor (igual a `sort()` em uma lista) | `m` |
| `xs.shift()` | Remove do início (só listas) | O valor removido (`nil` se estiver vazia) |
| `xs.pop()` | Remove do fim (só listas) | O valor removido (`nil` se estiver vazia) |
| `xs.shuffle()` | Coloca os elementos em ordem aleatória (só listas) | `xs` |
| `xs.pick()` | Um elemento aleatório. A lista não muda (só listas) | O elemento (`nil` se estiver vazia) |

- O mesmo nome faz o mesmo trabalho em listas e mapas: `push` adiciona, `remove` remove, `sort` ordena.
- A única maneira de colocar um único par chave:valor em um mapa é `m["key"] = value`. Não existe `m.set` nem `m.add`.
- Todos, exceto `shift`, `pop` e `pick`, retornam o alvo, então as chamadas podem ser encadeadas: `m.push({"a": 1}).remove("b")`.
- Quando `push` ou `remove` recebe uma lista, sempre trata os elementos dela um a um. Para tratar a própria lista como um único elemento, envolva-a mais uma vez: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` simplesmente ignora valores que não existem, chaves que não existem e valores que não podem ser chaves (`nil` etc.). Em um argumento de método, uma chave é um valor, então escreva-a como string: `m.remove("name")`.
- A ordem de classificação é booleanos < números < strings < todo o resto, e valores iguais mantêm a ordem original. `nil`, listas, mapas e funções ficam no final, na ordem original.
- Só esses métodos podem vir depois de um ponto. Os nomes dos métodos não são palavras reservadas, então podem ser usados como nomes de variável.
- Obtenha a lista das chaves de um mapa com `list(m)`.

Casos que são erro em tempo de execução:

| Chamada | Erro em tempo de execução |
|---|---|
| `push` | O alvo não é nem uma lista nem um mapa; um mapa recebeu um valor que não é um mapa |
| `remove` `sort` `sort_by_value` | O alvo não é nem uma lista nem um mapa |
| `shift` `pop` `shuffle` `pick` | O alvo não é uma lista |

Um nome de método desconhecido, um número errado de argumentos e `xs.shift` sem parênteses são erros de compilação.

## 12. Funções embutidas

| Função | O que faz |
|---|---|
| `print(value, ...)` | Imprime os valores em uma linha |
| `len(value)` | O número de caracteres de uma string, o número de elementos de uma lista ou de um mapa |
| `type(value)` | O nome do tipo como string |
| `split(string, separator)` | Uma lista com os pedaços da string |
| `args()` | Os argumentos escritos depois do nome do script na inicialização (uma lista de strings) |
| `input()`, `input(prompt text)` | Lê uma linha durante a execução, como string sem a quebra de linha. Uma linha vazia é `""`; no fim da entrada, `nil` |
| `log(value, ...)` | Grava uma linha só no arquivo de log, sem exibi-la na tela |
| `sleep(seconds)` | Pausa por esse tempo. Frações são permitidas |
| `await(value, ...)` | Espera por todos os `async ask` pendentes entre os valores, inclusive os que estão dentro de listas e mapas. Retorna `nil` |
| `to_json(value)`, `from_json(string)` | Converte para JSON, lê JSON |
| `gc()` | Executa o GC imediatamente |
| `time()` | A hora atual em segundos desde 1970-01-01 UTC, com casas decimais. Continua avançando durante `sleep` e `ask`, então use-a para medir quanto tempo algo levou |
| `date()`, `date(format)`, `date(format, time)` | Data e hora locais como string, de agora ou daquele momento (em segundos, como em `time()`): `"2026-12-21 14:05:09"`. O formato usa as conversões de strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` não é permitido) |
| `datetime()`, `datetime(time)` | Data e hora locais separadas em um mapa: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` vai de 1 (segunda-feira) a 7 (domingo); `yearday` é 1 em 1º de janeiro |
| `timestamp(map)` | O inverso de `datetime`: de um mapa para segundos. `year` é obrigatório; `month` e `day` têm 1 como padrão, e o resto, 0. Valores fora do intervalo passam para a unidade seguinte: `"month": 13` é janeiro do ano seguinte. `weekday` e `yearday` são ignorados; qualquer outra chave é um erro |
| `parse_date(string)` | Lê `"2026-12-22"`, `"2026-12-22 14:05"` ou `"2026-12-22 14:05:09"` (`T` no lugar do espaço também funciona) como hora local e retorna os segundos. `nil` se o texto tiver outra forma ou indicar um dia que não existe |
| `rand()`, `rand(a, b)` | Um número aleatório de 0 até 1 (sem incluir o 1); um inteiro aleatório de `a` a `b`, ambos incluídos. Não serve para senhas nem chaves |
| `seed(n)` | Fixa a sequência aleatória com um inteiro, para que uma execução possa ser repetida. A mesma semente dá os mesmos números em qualquer sistema operacional. Sem ela, cada execução é diferente |
| `clock()` `sqrt(x)` `floor(x)` | Tempo de CPU usado pelo programa (segundos), raiz quadrada, arredondamento para baixo |

Os horários são números: segundos desde 1970-01-01 UTC. Some segundos para mover um horário (`time() + 86400` é um dia depois); para manter a mesma hora do relógio ao atravessar uma mudança de horário de verão, passe por um mapa: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Horários de 1970 a 3000 funcionam; os demais são um erro em tempo de execução (`parse_date` retorna `nil`).

### Arquivo de log

Tudo o que passa pela tela durante uma execução também é gravado, tal como está, no arquivo de log. A data e a hora aparecem só nas linhas de início e de fim.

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

| O que é registrado | Como aparece no log |
|---|---|
| Saída de `print()` | Igual à tela |
| `input()` | Como na tela, o texto digitado logo depois do prompt: `Name: Minji` |
| Erros de compilação, erros em tempo de execução | Igual à tela (incluindo o rastro de chamadas) |
| `log(value, ...)` | Os valores em uma linha. Não aparece na tela, só é registrado no log |
| Prompt enviado a um agente | `[ask] agent-name: prompt` — só os primeiros 100 caracteres, seguidos de `…` se for mais longo (quebras de linha viram espaços) |
| Resultado retornado por um agente | `[answer] agent-name: result` (completo) |
| `async ask` | As mesmas duas linhas com um número de série: `[ask #3] agent-name: prompt` quando começa, `[answer #3] agent-name: result` quando o valor é esperado |

- Cada execução começa com `# script-file-name` e `(yyyy-mm-dd hh:mm:ss start)` e termina com `(yyyy-mm-dd hh:mm:ss end)`, com linhas em branco entre elas. A linha de fim é gravada mesmo quando a execução termina com erro.
- Você define o arquivo de log com `--log path` na inicialização. Se não definir, ele é o nome do script com `.myn` trocado por `.log` (`a.myn` → `a.log`).
- O arquivo não é esvaziado a cada execução; a nova saída é acrescentada ao final.
- Um arquivo de log novo só pode ser lido pelo dono, já que contém prompts e respostas. O log padrão não é aberto por meio de um link simbólico (senão, um link plantado ao lado do script poderia desviar a saída para outro arquivo); um caminho dado com `--log` é seguido mesmo que seja um link, então `--log /dev/stderr` funciona.
- Se o arquivo de log não puder ser aberto, o Mynah avisa uma vez e continua executando sem registrar (chamar `log()` diretamente é, nesse caso, um erro em tempo de execução).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' encerra as opções: o próximo argumento é o script mesmo que comece com '-'
```

## 13. Agentes

Declare os agentes que você usa com `agent` no início do arquivo e chame-os com `ask`.

```mynah
agent claude                                      # o primeiro declarado é o agente padrão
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

| Classe | Comando executado | Como o resultado é recebido |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Saída JSON; o tipo é passado com `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Saída padrão |
| `gemini` | Gemini CLI: `gemini -p prompt` | Saída padrão |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Saída padrão |
| `cli` | Qualquer outro programa: `cmd [args...] prompt` | Saída padrão |

- Os agentes são declarados antes de qualquer outra instrução. Todas as classes funcionam executando um programa de linha de comando, sem passar por um shell, então um prompt é seguro, não importa quais caracteres contenha.
- No Windows, um programa instalado com npm (um arquivo `.cmd`) é iniciado diretamente, sem o prompt de comando. Qualquer outro arquivo em lote é executado pelo prompt de comando, com o prompt entre aspas para que nenhum caractere nele aja como comando; um prompt com quebras de linha não pode ser passado a um arquivo desses.
- As opções são escritas como literais (uma string, `true`/`false` ou uma lista de strings). Comuns: `cmd` (o executável; obrigatório para `cli`), `args` (argumentos extras de linha de comando), `model`, `system` (prompt de sistema), `dir` (pasta de trabalho). Só para `claude`: `tools` (ferramentas permitidas), `permission`. `cli` não tem a opção `model`.
- Nas classes que respondem pela saída padrão, `-> type` acrescenta ao fim do prompt uma instrução com o JSON Schema, e o JSON é extraído do texto devolvido. `system` é colocado antes do prompt.
- Se você deixar vazio o nome em `ask(name)`, o agente padrão é usado. Os parênteses não podem ser omitidos.
- Se você omitir `-> type`, a resposta volta como string. O valor retornado é verificado em relação ao tipo.
- O que está dentro de `/* */` não é um comentário, e sim o prompt. Pode ocupar várias linhas; as linhas em branco do início e do fim e a indentação comum são removidas.
- `${expr}` dentro de um prompt insere o valor naquele ponto (listas e mapas como JSON). Escreva um `${` literal como `\$`, e um `*/` que não fecha o bloco como `\*/`.
- `ask` é uma expressão, então pode ser usado em qualquer lugar: em `let`, `if`, `return` ou em um argumento de função. Usar `agent` onde se espera uma expressão é um erro de compilação.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Regra | Detalhes |
|---|---|
| `async ask(...)` | Inicia o agente e retorna na hora um valor pendente. Depois de `async` só pode vir uma chamada a `ask` |
| `await(value, ...)` | Espera por todos os valores pendentes entre os argumentos, inclusive os que estão dentro de listas e mapas |
| Usar um valor pendente | Aritmética, comparação, `print`, `if`, indexação e as funções embutidas e os métodos esperam por ele e continuam com o resultado |
| Mover um valor pendente | Atribuição, literais de lista e de mapa, argumentos das suas próprias funções, `return`, `push`, `pop` e `shift` não esperam. `len(xs)` só espera se o próprio `xs` estiver pendente |
| Erros | Um agente que falha ou uma resposta que não corresponde a `-> type` gera o erro em tempo de execução no ponto em que o valor é esperado |
| Anotações de tipo | Um valor pendente passa por uma anotação de variável ou de parâmetro; a resposta é verificada em relação ao `-> type` do próprio ask quando chega |
| Limite | No máximo 8 agentes executam ao mesmo tempo; mais um `async ask` espera até que um termine |
| Asks não usados | Um ask ao qual nada mais se refere é interrompido quando o GC o libera, e os asks ainda em execução no fim do script são interrompidos |
