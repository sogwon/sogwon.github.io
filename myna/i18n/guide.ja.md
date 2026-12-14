# Myna ガイド

Myna を初めて使う人のためのガイドです。上から順に進めてください。
規則だけを手早く調べたいときは、[文法リファレンス](grammar.md)を参照してください。

## 1. Myna はどんな言語か

Myna は、**AI エージェントへの問い合わせをコード 1 行で書ける**小さなスクリプト言語です。
エージェントの答えは文章ではなく、数値、リスト、マップといった値として届くので、そのまま計算や条件に使えます。

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

エージェントの呼び出しは、コンピューターにインストールされたコマンドラインプログラム（Claude Code、Codex CLI、Gemini CLI など）を実行することで行います。
Myna は API キーを扱いません。ログインは各プログラムがそれぞれ処理します。

## 2. インストールと最初の実行

必要なのは C コンパイラだけです。

```sh
cc -O2 -o myna myna.c -lm
```

`hello.myn` という名前のファイルを作成します。

```myna
print("Hello, Myna!")
```

そして実行します。

```sh
./myna hello.myn
```

基本的な規則は 3 つあります。

- 1 行に 1 つの文を書きます。セミコロンはありません。
- `#` から行末まではコメントです。
- 名前（変数、関数）は、英字だけでなく、どの言語の文字でも書けます。

## 3. 値と変数

変数は `let` で作ります。

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # 値を変更する
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

算術演算と比較は、普通に想像するとおりに書けます。

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

値の種類を変えるには、型名を関数のように呼び出します。

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — 数値として読めないときは nil
```

## 4. 文字列

文字列は二重引用符で囲んで書きます。`${ }` の中に式を書くと、その値がその位置に入ります。

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

よく使う文字列の機能は次のとおりです。

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (文字数)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. リスト

リストは値を順番に保持します。インデックスは 0 から数えます。

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 は末尾から 1 番目)
print(fruits[9])               # nil — 存在しない位置は nil
fruits[0] = "grape"            # 既存の位置の値を変更する
print(len(fruits), "pear" in fruits)
```

リストを変更するには、`list.name(...)` の形のメソッドを使います。

```myna
let queue = [3, 1, 2]
queue.push(5)              # 末尾に追加            [3, 1, 2, 5]
queue.push([7, 1])         # リストの要素を追加    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # 末尾から取り出す → 1
print(queue.shift())       # 先頭から取り出す → 3
queue.remove(5)            # 値が 5 の要素をすべて削除
queue.sort()               # 小さい値から順に並べ替え
print(queue)               # [1, 2, 7]
```

知っておきたい点:

- `+` でリストを連結することはできません。`push` を使います。
- `push` にリストを渡すと、中の要素が 1 つずつ入ります。リスト全体を 1 つの要素として入れるには、もう一重囲みます: `table.push([[1, 2]])`。
- 空のリストに対する `pop()` や `shift()` は `nil` を返します。

## 6. マップ

マップはキーと値の組を保持します。文字どおりのテキストをキーにするときは、引用符で囲みます。

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — 存在しないキーは nil
person["city"] = "Seoul"       # 値を入れる (キーがすでにあれば、その値が変わる)
person["age"] += 1
print("age" in person, len(person))
```

**引用符のない名前は変数です**。キーを変数に入れておいて使うこともできます。

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 変数 'subject' の値である "math" がキーになる
print(grades[subject], grades["math"])     # 85 85
```

マップのメソッドは、リストのメソッドと同じ名前です。

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # マップを統合する。同じキーは後の値が優先
settings.remove("bold")                    # キーを指定して削除
settings.remove(["missing_key", "color"])  # 複数のキーを削除。存在しないキーは無視される
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # キーで並べ替え
print(scores)
scores.sort_by_value()         # 値で並べ替え
print(scores)
print(list(scores))            # キーのリスト
```

`if`、`list`、`string` などの予約語と同じテキストは、キーとして使えません。

## 7. 条件とループ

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

`for` は範囲、リスト、マップ、文字列を順にたどります。

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # マップはキーを順にたどる
```

`while` は条件が真である間、繰り返します。`break` はループを抜け、`continue` は次の周回に進みます。

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. 関数と型

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

パラメータと戻り値に型を書くと、実行時にチェックされます。型を書かなかった箇所はチェックされません。

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int または nil
print(average([90, 85.5]), name, age)
```

| 型注釈 | 意味 |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | 基本の型 |
| `[string]` | 文字列のリスト |
| `{name: string, age: int}` | これらのキーを持つマップ（型の中では、キーに引用符を付けません） |
| `["positive", "negative"]` | これらの文字列のいずれか |
| `int?` | `int` または `nil` |

型が合わないと実行が止まり、何が違っていたかが表示されます。

## 9. エージェントに尋ねる

### 宣言

使用するエージェントは**ファイルの先頭で**宣言します。最初に宣言したものがデフォルトのエージェントになります。

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # その他の任意のプログラム
```

オプションは `cmd`（実行ファイル）、`args`、`model`、`system`（システムプロンプト）、`dir`（作業フォルダ）で、
`claude` にはさらに `tools`、`permission`、`bare` があります。

### 呼び出し

`ask(name) -> type /* prompt */` の形で呼び出します。

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # 文字列として受け取る
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # 本物の数値なので、すぐに計算できる

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- `ask()` のように名前を空にすると、デフォルトのエージェントに尋ねます。
- `-> type` を書くと、その形の値を受け取ります。省略すると文字列を受け取ります。
- `/* */` の中身はコメントではなく、エージェントに送るテキストです。複数行にわたって書けます。
- テキスト中の `${expr}` は、その値に置き換えられます。リストとマップは JSON として入ります。
- `ask` は、値が必要な場所ならどこでも使えます: `if ask() -> bool /* ... */ { ... }`。

呼び出しを関数で包むと、使いやすくなります。

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### 複数のエージェントに同時に尋ねる

エージェントの呼び出しは 1 回でも時間がかかることがあります。`async` を `ask` の前に書くと、エージェントが動き始め、スクリプトは待たずに次の行へ進みます。いくつか開始してから、`await` でまとめて待ちます。

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # 両方のエージェントが同時に動く。ここで両方を待つ
print(len(pros), len(cons))      # ここから先は普通のリスト
```

- `async ask` が返すのは、まだ届いていない値です。変数に入れても、リストに入れても、自分で書いた関数に渡しても、待つことはありません。
- 実際に使った時点（計算する、出力する、`if` で判定する）で、Myna はまず答えを待ちます。そのため `await` を忘れても誤った結果にはなりません。`await` は、複数の値を 1 か所でまとめて待つためのものです。
- `await` はリストやマップの中も調べます。ループでは、保留中の値を集めておき、そのリストを待ちます:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- 変数を再利用するには、`let` を付けずにもう一度代入するだけです: `pros = async ask() -> [string] /* ... */`。
- エージェントが失敗すると、その値を待つ行でエラーが表示されます。
- 同時に実行されるエージェントは最大 8 個です。次の `async ask` は空きができるまで待ちます。スクリプトの終了時にまだ実行中のエージェントは停止されます。
- 同じフォルダのファイルを同時に変更するエージェントは、互いの変更を上書きしてしまうことがあります。`async` は読み取りや思考に使うか、`dir` オプションでエージェントごとに専用のフォルダを与えてください。

### 何もインストールせずに試す

リポジトリにはモックのエージェントが含まれています。本物のエージェントがなくても、これを使って流れを試せます。

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. 入力、引数、ログ

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # 1 行読み込む。常に文字列
let age = int(input("Age: "))        # 数値として使うには変換する
log("received", name, age)           # 画面には出さず、ログファイルにだけ書き込む
sleep(0.5)                           # 0.5 秒間停止する
```

実行中に画面に表示されたものはすべて、**ログファイルにも自動的に書き込まれます**。
ログファイルはスクリプトの隣に同じ名前で作られ（`a.myn` → `a.log`）、`--log` で変更できます。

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

- `print` の出力、`input` のプロンプトテキストと入力内容、エラーメッセージは、画面に表示されたとおりに記録されます。
- エージェントに送ったプロンプトは `[ask]` として先頭 100 文字まで、返ってきた結果は `[answer]` として記録されます。
- ファイルは実行のたびに消去されることはなく、新しい出力は末尾に追記されます。

## 11. 変数の解放

大きな値を使い終わったら、`free` で変数を削除できます。

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # ここから先、'lines' は変数ではなくなる
gc()                     # メモリをすぐに回収したいとき
print(count)
```

`free` を使わなくても、ブロックの中で作った変数はブロックの終わりで消えます。

## 12. 関連項目

- [`examples/sample.myn`](../examples/sample.myn) — このガイドの内容を 1 つのプログラムにまとめた成績表の例
- [`examples/features.myn`](../examples/features.myn) — 機能ごとの短い例
- [文法リファレンス](grammar.md) — すべての規則を表にまとめたもの
