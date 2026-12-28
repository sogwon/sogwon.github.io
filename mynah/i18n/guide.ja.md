# Mynah ガイド

Mynah を初めて使う人のためのガイドです。上から順に進めてください。
規則だけを手早く調べたいときは、[文法リファレンス](grammar.md)を参照してください。

## 1. Mynah はどんな言語か

Mynah は、**AI エージェントへの問い合わせをコード 1 行で書ける**小さなスクリプト言語です。
エージェントの答えは文章ではなく、数値、リスト、マップといった値として届くので、そのまま計算や条件に使えます。

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

エージェントの呼び出しは、コンピューターにインストールされたコマンドラインプログラム（Claude Code、Codex CLI、Gemini CLI、Antigravity CLI など）を実行することで行います。
Mynah は API キーを扱いません。ログインは各プログラムがそれぞれ処理します。

## 2. インストールと最初の実行

必要なのは C コンパイラだけです。

```sh
cc -O2 -o mynah mynah.c -lm
```

Windows では GCC(MinGW)か MSVC でビルドします: `gcc -O2 -o mynah.exe mynah.c` または `cl /O2 /std:c11 /utf-8 mynah.c`。

または、[リリースページ](https://github.com/sogwon/mynah/releases)から Linux、macOS、Windows 用のビルド済みプログラムをダウンロードします。

`hello.myn` という名前のファイルを作成します。

```mynah
print("Hello, Mynah!")
```

そして実行します。

```sh
./mynah hello.myn
```

基本的な規則は 3 つあります。

- 1 行に 1 つの文を書きます。セミコロンはありません。
- `#` から行末まではコメントです。
- 名前（変数、関数）は、英字だけでなく、どの言語の文字でも書けます。

## 3. 値と変数

変数は `let` で作ります。

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

値の種類を変えるには、型名を関数のように呼び出します。

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — 数値として読めないときは nil
```

## 4. 文字列

文字列は二重引用符で囲んで書きます。`${ }` の中に式を書くと、その値がその位置に入ります。

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

よく使う文字列の機能は次のとおりです。

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 は末尾から 1 番目)
print(fruits[9])               # nil — 存在しない位置は nil
fruits[0] = "grape"            # 既存の位置の値を変更する
print(len(fruits), "pear" in fruits)
```

リストを変更するには、`list.name(...)` の形のメソッドを使います。

```mynah
let queue = [3, 1, 2]
queue.push(5)              # 末尾に追加            [3, 1, 2, 5]
queue.push([7, 1])         # リストの要素を追加    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # 末尾から取り出す → 1
print(queue.shift())       # 先頭から取り出す → 3
queue.remove(5)            # 値が 5 の要素をすべて削除
queue.sort()               # 小さい値から順に並べ替え
print(queue)               # [1, 2, 7]
```

すべてのメソッドとその戻り値は、[文法リファレンス](grammar.md)にまとめてあります。

## 6. マップ

マップはキーと値の組を保持します。文字どおりのテキストをキーにするときは、引用符で囲みます。

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — 存在しないキーは nil
person["city"] = "Seoul"       # 値を入れる (キーがすでにあれば、その値が変わる)
person["age"] += 1
print("age" in person, len(person))
```

**引用符のない名前は変数です**。キーを変数に入れておいて使うこともできます。

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 変数 'subject' の値である "math" がキーになる
print(grades[subject], grades["math"])     # 85 85
```

マップのメソッドは、リストのメソッドと同じ名前です。

```mynah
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

## 7. 条件とループ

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

`for` は範囲、リスト、マップ、文字列を順にたどります。

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # マップはキーを順にたどる
```

`while` は条件が真である間、繰り返します。`break` はループを抜け、`continue` は次の周回に進みます。

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. 関数と型

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

パラメータと戻り値に型を書くと、実行時にチェックされます。型を書かなかった箇所はチェックされません。

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int または nil
print(average([90, 85.5]), name, age)
```

そのほかの型の表記は、[文法リファレンス](grammar.md)にまとめてあります。

## 9. エージェントに尋ねる

### 宣言

使用するエージェントは**ファイルの先頭で**宣言します。最初に宣言したものがデフォルトのエージェントになります。

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # その他の任意のプログラム
```

### 呼び出し

`ask(name) -> type /* prompt */` の形で呼び出します。

```mynah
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

- `/* */` の中身はコメントではなく、エージェントに送るテキストです。複数行にわたって書けます。
- テキスト中の `${expr}` は、その値に置き換えられます。リストとマップは JSON として入ります。

呼び出しを関数で包むと、使いやすくなります。

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # 両方のエージェントが同時に動く。ここで両方を待つ
print(len(pros), len(cons))      # ここから先は普通のリスト
```

- `async ask` が返すのは、まだ届いていない値です。変数に入れても、リストに入れても、自分で書いた関数に渡しても、待つことはありません。
- 実際に使った時点（計算する、出力する、`if` で判定する）で、Mynah はまず答えを待ちます。そのため `await` を忘れても誤った結果にはなりません。`await` は、複数の値を 1 か所でまとめて待つためのものです。
- `await` はリストやマップの中も調べます。ループでは、保留中の値を集めておき、そのリストを待ちます:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- 同じフォルダのファイルを同時に変更するエージェントは、互いの変更を上書きしてしまうことがあります。`async` は読み取りや思考に使うか、`dir` オプションでエージェントごとに専用のフォルダを与えてください。

### 何もインストールせずに試す

リポジトリにはモックのエージェントが含まれています。本物のエージェントがなくても、これを使って流れを試せます。

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. 入力、引数、ログ

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # 1 行を文字列として読み込む
let age = int(input("Age: "))        # 数値として使うには変換する
log("received", name, age)           # 画面には出さず、ログファイルにだけ書き込む
sleep(0.5)                           # 0.5 秒間停止する
print(date())                        # "2026-12-21 14:05:09", ローカルの日付と時刻
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime の書式)
let started = time()                 # 1970 年からの秒数、小数を含む
print("took", time() - started, "s") # clock() と違い、待ち時間も含む
let due = parse_date("2026-12-31")   # 秒数。日付でなければ nil
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 が月曜日 ... 7 が日曜日
let dice = rand(1, 6)                # 1 から 6 までの整数
let team = ["A", "B", "C"]
team.shuffle()                       # その場でランダムに並べ替える
print(team.pick())                   # ランダムに 1 つ選ぶ
```

入力が尽きると `input()` は `nil` を返します。パイプで渡されたテキスト（`cat notes.txt | ./mynah count.myn`）は、そこまで読み続けます:

```mynah
let count = 0
let line = input()
while line != nil {                  # 空行は "" なのでループは止まらない
  count = count + 1
  line = input()
}
print("${count} lines")
```

実行中に画面に表示されたものはすべて、**ログファイルにも自動的に書き込まれます**。
ログファイルはスクリプトの隣に同じ名前で作られ（`a.myn` → `a.log`）、`--log` で変更できます。

## 11. 変数の解放

大きな値を使い終わったら、`free` で変数を削除できます。

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # ここから先、'lines' は変数ではなくなる
gc()                     # メモリをすぐに回収したいとき
print(count)
```

`free` を使わなくても、ブロックの中で作った変数はブロックの終わりで消えます。

## 12. Node.js や Python からスクリプトを実行する

Web サーバーなどのプログラムから Mynah スクリプトを使うには、npm の Node.js パッケージか PyPI の Python パッケージを使います。
スクリプトはそれぞれ独立した `mynah` プロセスで動きます。パッケージが入力を渡し、出力を集め、失敗をエラーに変え、スクリプトをそれが起動したエージェントごと止めます。

```sh
npm install mynah-node      # Node.js 18 以降
pip install mynah-python    # Python 3.8 以降
```

スクリプトは `from_json(input())` で入力を読み、最後の行に結果を JSON で出力します。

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

`stream` は各行を出力されたそばから渡し、`timeout` は長くかかりすぎるスクリプトを止めます。
ユーザーから届いたものは入力として渡し、コードとしては決して渡さないでください。詳しくは [Node.js パッケージ](../node/README.md) と [Python パッケージ](../python/README.md) を参照してください。

## 13. 関連項目

- [`examples/sample.myn`](../examples/sample.myn) — このガイドの内容を 1 つのプログラムにまとめた成績表の例
- [`examples/features.myn`](../examples/features.myn) — 機能ごとの短い例
- [文法リファレンス](grammar.md) — すべての規則を表にまとめたもの
