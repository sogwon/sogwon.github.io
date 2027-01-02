# Mynah 指南

這是一份寫給初次使用 Mynah 的讀者的指南。請從頭開始依序閱讀。
如果只想快速查閱規則，請參閱[語法參考](grammar.md)。

## 1. Mynah 是什麼樣的語言

Mynah 是一門小型腳本語言，**向 AI 代理提問只需要一行程式碼**。
代理的回答不是一段文字，而是數字、串列、映射這樣的值，可以直接用於計算和條件判斷。

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

呼叫代理的方式，是執行你電腦上安裝的命令列程式（Claude Code、Codex CLI、Gemini CLI、Antigravity CLI 等）。
Mynah 不處理 API 金鑰；登入由各個程式自行負責。

## 2. 安裝與第一次執行

只需要一個 C 編譯器。

```sh
cc -O2 -o mynah mynah.c -lm
```

在 Windows 上，用 GCC（MinGW）或 MSVC 建置：`gcc -O2 -o mynah.exe mynah.c` 或 `cl /O2 /std:c11 /utf-8 mynah.c`。

或者從[發布頁面](https://github.com/sogwon/mynah/releases)下載已建置好的 Linux、macOS 或 Windows 程式。

建立一個名為 `hello.myn` 的檔案：

```mynah
print("Hello, Mynah!")
```

然後執行它。

```sh
./mynah hello.myn
```

基本規則有三條。

- 每行寫一個陳述式，不使用分號。
- 從 `#` 到行尾是註解。
- 名稱（變數、函式）可以用任何語言書寫，不限於英文字母。

## 3. 值與變數

變數用 `let` 建立。

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # 修改值
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

算術和比較的寫法和你預期的一樣。

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

要改變值的種類，把型別名稱當成函式來呼叫。

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — 無法讀成數字時為 nil
```

## 4. 字串

字串寫在雙引號裡。`${ }` 中的運算式會把它的值放到那個位置。

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

以下是最常用的字串工具。

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (字元數)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. 串列

串列依序保存值。索引從 0 開始計數。

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 是倒數第一個)
print(fruits[9])               # nil — 不存在的位置為 nil
fruits[0] = "grape"            # 修改既有位置的值
print(len(fruits), "pear" in fruits)
```

要修改串列，使用 `list.name(...)` 形式的方法。

```mynah
let queue = [3, 1, 2]
queue.push(5)              # 附加到尾端              [3, 1, 2, 5]
queue.push([7, 1])         # 附加串列中的各個元素    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # 從尾端移除 → 1
print(queue.shift())       # 從開頭移除 → 3
queue.remove(5)            # 移除所有值為 5 的元素
queue.sort()               # 由小到大排序
print(queue)               # [1, 2, 7]
```

所有方法及其傳回值都列在[語法參考](grammar.md)中。

## 6. 映射

映射保存成對的鍵與值。字面文字的鍵要加引號。

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — 不存在的鍵為 nil
person["city"] = "Seoul"       # 放入一個值 (如果鍵已存在，則修改它的值)
person["age"] += 1
print("age" in person, len(person))
```

**不加引號的名稱是變數**。你可以把鍵存在變數裡再使用。

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 變數 'subject' 的值 "math" 作為鍵
print(grades[subject], grades["math"])     # 85 85
```

映射的方法與串列的方法同名。

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # 合併映射。鍵相同時，以後面的值為準
settings.remove("bold")                    # 依鍵移除
settings.remove(["missing_key", "color"])  # 移除多個鍵。不存在的鍵會被略過
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # 依鍵排序
print(scores)
scores.sort_by_value()         # 依值排序
print(scores)
print(list(scores))            # 鍵的串列
```

## 7. 條件與迴圈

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

`for` 可以走訪範圍、串列、映射或字串。

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # 映射走訪的是它的鍵
```

只要條件為真，`while` 就會持續重複。`break` 跳出迴圈，`continue` 進入下一輪。

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. 函式與型別

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

如果在參數和傳回值上寫了型別，執行期就會進行檢查。沒有標註的地方不檢查。

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int 或 nil
print(average([90, 85.5]), name, age)
```

其他型別寫法都列在[語法參考](grammar.md)中。

## 9. 向代理提問

### 宣告

在**檔案開頭**宣告要使用的代理。第一個宣告的是預設代理。

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # 其他任何程式
```

### 呼叫

以 `ask(name) -> type /* prompt */` 的形式呼叫。

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # 以字串形式接收
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # 是真正的數字，所以可以馬上計算

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- `/* */` 裡面的內容不是註解，而是傳送給代理的文字。它可以跨越多行。
- 文字中的 `${expr}` 會被替換成它的值。串列和映射會以 JSON 形式放入。

把呼叫包成函式，用起來更方便。

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### 同時向多個代理提問

一次代理呼叫可能要花一些時間。把 `async` 寫在 `ask` 前面，代理就會開始工作，而腳本不會等待，直接執行下一行。先啟動幾個，再用 `await` 一起等待它們。

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # 兩個代理同時工作；在這裡等待兩者
print(len(pros), len(cons))      # 從這裡開始它們就是普通的串列
```

- `async ask` 給你的是一個尚未到達的值。你可以把它存進變數、放進串列，或者傳給你自己的函式，這些都不會等待。
- 在你真正使用它的那一刻（用它計算、印出它、在 `if` 中判斷它），Mynah 會先等待回答。所以忘了寫 `await` 也不會得到錯誤的結果；`await` 的用途是在同一處等待多個值。
- `await` 也會查看串列和映射的內部。在迴圈中，先把待定的值收集起來，再等待這個串列：

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- 同時修改同一個資料夾中檔案的代理可能會互相覆寫。請把 `async` 用於讀取和思考，或者用 `dir` 選項給每個代理各自的資料夾。

### 不安裝任何東西也能試用

儲存庫中附有模擬代理。沒有真正的代理時，可以用它們來體驗整個流程。

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. 輸入、引數與日誌

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # 讀取一行，作為字串
let age = int(input("Age: "))        # 要當成數字使用，需先轉換
log("received", name, age)           # 只寫入日誌檔，不顯示在螢幕上
sleep(0.5)                           # 暫停 0.5 秒
print(date())                        # "2026-12-21 14:05:09", 本地日期和時間
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime 格式)
let started = time()                 # 自 1970 年起的秒數，帶小數
print("took", time() - started, "s") # 與 clock() 不同，等待的時間也計算在內
let due = parse_date("2026-12-31")   # 秒數；如果不是日期則為 nil
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 星期一 ... 7 星期日
let dice = rand(1, 6)                # 1 到 6 的整數
let team = ["A", "B", "C"]
team.shuffle()                       # 就地隨機打亂
print(team.pick())                   # 隨機取一個元素
```

輸入結束時，`input()` 會傳回 `nil`。要讀取透過管線傳入的文字（`cat notes.txt | ./mynah count.myn`），就一直讀到那時：

```mynah
let count = 0
let line = input()
while line != nil {                  # 空行是 ""，所以不會結束迴圈
  count = count + 1
  line = input()
}
print("${count} lines")
```

執行期間螢幕上出現的所有內容，**也會自動寫入日誌檔**。
日誌檔建立在腳本旁邊，名稱相同（`a.myn` → `a.log`），可以用 `--log` 變更。

## 11. 釋放變數

用完一個很大的值之後，可以用 `free` 移除該變數。

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # 從這裡開始，'lines' 不再是變數
gc()                     # 想立即回收記憶體時
print(count)
```

即使不用 `free`，在區塊內建立的變數也會在區塊結束時消失。

## 12. 從 Node.js 或 Python 執行腳本

要在程式中（例如 Web 伺服器）使用 Mynah 腳本，請使用 npm 上的 Node.js 套件或 PyPI 上的 Python 套件。
每個腳本都在自己的 `mynah` 行程中執行。套件負責傳入輸入、收集輸出、把失敗轉為錯誤，並把腳本連同它啟動的代理一起停止。

```sh
npm install mynah-node      # Node.js 18 或更新版本
pip install mynah-python    # Python 3.8 或更新版本
```

腳本用 `from_json(input())` 讀取輸入，並在最後一行以 JSON 印出結果。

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

`stream` 在每一行印出時立即交出，`timeout` 會停止執行過久的腳本。
使用者傳來的內容要當作輸入傳入，絕不能當作程式碼。詳情請參閱 [Node.js 套件](../node/README.md) 與 [Python 套件](../python/README.md)。

## 13. 另請參閱

- [`examples/sample.myn`](../examples/sample.myn) — 一個成績單範例，把本指南涵蓋的內容彙整在一個程式中
- [`examples/features.myn`](../examples/features.myn) — 各項功能的簡短範例
- [語法參考](grammar.md) — 以表格彙整的全部規則
