# Mynah 語法

這是 Mynah 語言的完整語法。如果你是新手，請先閱讀[指南](guide.md)。安裝、執行方式以及實作方面的說明請見 [README](../README.md)。

## 1. 基本規則

- 每行一個陳述式，不使用分號。區塊使用 `{ }`。
- 註解從 `#` 開始，到行尾結束。
- 識別字可以用任何語言書寫，不限於英文字母。
- 呼叫一律要加括號：`f(x)`、`print(a, b)`、`ask()`。
- 括號、區塊、型別標註以及 `${expr}` 內的字串最多可以巢狀 256 層；更深的巢狀是編譯錯誤。

## 2. 保留字

| 分類 | 保留字 |
|---|---|
| 宣告與釋放 | `agent` `let` `fn` `free` |
| 流程 | `if` `else` `while` `for` `in` `break` `continue` `return` |
| 呼叫 | `ask` `async` `print` |
| 值 | `true` `false` `nil` |
| 邏輯 | `and` `or` `not` |
| 型別 | `int` `number` `string` `bool` `any` `list` `map` |

保留字不能當作變數名稱或函式名稱，也不能當作映射的鍵。

## 3. 值

| 種類 | 寫法 |
|---|---|
| 數字 | `42`、`3.5`、`-1` |
| 字串 | `"text"` — `${expr}` 會插入一個值；字面的 `${` 寫成 `\$` |
| 布林值、空值 | `true`、`false`、`nil` |
| 串列 | `[1, 2, 3]` |
| 映射 | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| 函式 | 用 `fn` 宣告的一級函式（沒有閉包） |

映射的鍵是一般的運算式。字面文字的鍵要加引號，不加引號的名稱會被當成變數：在 `{subject: 85}` 中，鍵是變數 `subject` 的值。可以當作鍵的值有字串、數字和布林值。

## 4. 變數

```mynah
let x = 1
let name: string = "Minji"     # 型別標註可以省略
x = 2
x += 1                         # += -= *= /=
free x                         # 釋放它。free a, b 也可以
```

- `free` 會切斷變數與其值之間的連結。如果沒有其他地方參照這個值，記憶體會在下一次 GC 時回收。
- 使用已釋放的變數是錯誤（區域變數是編譯錯誤，全域變數是執行期錯誤）。用 `let` 重新宣告後就可以再次使用。
- 區域變數只能在宣告它的區塊內釋放。全域變數可以在任何地方釋放。
- 函式不能釋放。
- 即使不用 `free`，區域變數也會在所屬區塊結束時消失。

## 5. 運算子

| 分類 | 運算子 |
|---|---|
| 算術 | `+` `-` `*` `/` `%`，一元 `-` |
| 字串串接 | `"a" + value` |
| 比較 | `==` `!=` `<` `<=` `>` `>=` |
| 邏輯 | `and` `or` `not` |
| 成員判斷 | `value in list`、`key in map`、`character in string` |

- `==` 和 `!=` 會比較串列和映射的內容（對映射來說，鍵的順序不影響結果）。
- `+` 和 `-` 不能用於串列和映射。串列和映射只能透過方法修改。

## 6. 方括號存取

方括號裡寫的是一般的運算式。對串列寫索引（從 0 開始），對映射寫鍵。

```mynah
m["name"]                      # 文字 "name" 是鍵
xs[0]   xs[-1]                 # 數字照原樣寫
m[key_var]   xs[i]   xs[i + 1] # 變數或運算式的值
m["name"] = "value"            # 寫入。+= 等也可以用
```

- `m[name]` 以變數 `name` 的值作為鍵。字面文字的鍵要加引號。
- 沒有 `m.name` 這種寫法。`${ }` 不用在鍵的位置（`${ }` 只用在字串和提示詞裡）。
- 讀取不存在的位置時，串列和映射都會得到 `nil`：`xs[99]`、`m["missing_key"]`。把值放入串列中不存在的位置（`xs[99] = 1`）是錯誤；要附加請使用 `xs.push(value)`。
- 不能用方括號從字串中取出字元。請使用 `for character in string` 或 `list(string)`。

## 7. 流程控制

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # 範圍
for x in a_list { ... }
for k in a_map { ... }         # 走訪鍵
for c in "string" { ... }      # 走訪字元
break
continue
```

## 8. 函式

```mynah
fn add(a: int, b: int) -> int {        # 型別標註可以省略
  return a + b
}
print(add(1, 2))
```

## 9. 型別標註

| 寫法 | 意義 |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | 基本型別 |
| `[T]` | T 的串列 |
| `{key: T, ...}` | 具有這些鍵的映射。鍵直接寫成名稱：`{name: string}`。只有無法寫成名稱的鍵才加引號：`{"final score": int}` |
| `["a", "b"]` | 這些字串的其中之一（至少寫兩個） |
| `T?` | T 或 `nil` |

- 型別寫在 `let name: type` 中、函式參數和 `-> return type` 上，以及 `ask(...) -> type` 中。
- 只有標註了的地方才會在執行期檢查。
- 沒有 `"a"|"b"` 這種寫法。

## 10. 型別轉換

把型別名稱當成函式來呼叫，就能把值轉換成該型別。

| 呼叫 | 結果 |
|---|---|
| `string(value)` | 值的文字形式。`string(29)` → `"29"` |
| `string(list, separator)` | 用分隔符號把各元素連接起來。`string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | 轉成數字。無法讀取的字串會得到 `nil`；`true`/`false` 會得到 `1`/`0` |
| `int(value)` | 轉成整數，捨去小數部分。`int("-2.9")` → `-2` |
| `bool(value)` | 只有 `nil` 和 `false` 是 `false`；其餘都是 `true`（`0` 和 `""` 也是 `true`） |
| `list(value)` | 串列會被複製，字串變成它的各個字元，映射變成它的各個鍵 |
| `map(value)` | 映射會被複製，`[[key, value], ...]` 串列變成映射 |

- 無法轉換的種類的值（`number([1])`、`list(3)` 等）是執行期錯誤。
- 複製是淺層複製。
- `any` 沒有轉換函式。只寫型別名稱而不加括號是編譯錯誤。

## 11. 串列和映射的方法

它們只能以 `target.name(args)` 的形式呼叫，而且除了 `pick` 之外都會直接修改目標本身。

| 呼叫 | 作用 | 傳回值 |
|---|---|---|
| `xs.push(value)` | 附加到尾端 | `xs` |
| `xs.push(list)` | 把各元素附加到尾端 | `xs` |
| `m.push(map)` | 合併映射。鍵相同時，以後一個映射的值為準 | `m` |
| `xs.remove(value)` | 移除所有與該值相等的元素 | `xs` |
| `xs.remove([value, ...])` | 移除串列中的所有值 | `xs` |
| `m.remove(key)` | 依鍵刪除鍵:值對 | `m` |
| `m.remove([key, ...])` | 刪除串列中的各個鍵 | `m` |
| `xs.sort()` | 依值排序 | `xs` |
| `m.sort()` | 依鍵排序 | `m` |
| `m.sort_by_value()` | 依值排序（與串列的 `sort()` 相同） | `m` |
| `xs.shift()` | 從開頭移除（僅限串列） | 被移除的值（為空時是 `nil`） |
| `xs.pop()` | 從尾端移除（僅限串列） | 被移除的值（為空時是 `nil`） |
| `xs.shuffle()` | 隨機打亂元素的順序（僅限串列） | `xs` |
| `xs.pick()` | 隨機取一個元素，串列不變（僅限串列） | 該元素（為空時是 `nil`） |

- 同一個名稱在串列和映射上做同樣的事：`push` 加入，`remove` 移除，`sort` 排序。
- 把單一鍵:值對放入映射的唯一方式是 `m["key"] = value`。沒有 `m.set` 或 `m.add`。
- 除了 `shift`、`pop` 和 `pick` 之外，所有方法都會傳回目標，因此可以串接呼叫：`m.push({"a": 1}).remove("b")`。
- 把串列傳給 `push` 或 `remove` 時，它一律逐一處理裡面的元素。要把串列本身當成單一元素，就再包一層：`xs.push([[1, 2]])`、`xs.remove([[1, 2]])`。
- `remove` 會直接略過不存在的值、不存在的鍵，以及不能當作鍵的值（`nil` 等）。在方法引數中，鍵是一個值，所以要寫成字串：`m.remove("name")`。
- 排序順序是 布林值 < 數字 < 字串 < 其他，相等的值會維持原本的順序。`nil`、串列、映射和函式會依原本的順序集中在尾端。
- 點號後面只能接這些方法。方法名稱不是保留字，所以可以當作變數名稱。
- 用 `list(m)` 取得映射的鍵的串列。

屬於執行期錯誤的情況：

| 呼叫 | 執行期錯誤 |
|---|---|
| `push` | 目標既不是串列也不是映射；傳給映射的值不是映射 |
| `remove` `sort` `sort_by_value` | 目標既不是串列也不是映射 |
| `shift` `pop` `shuffle` `pick` | 目標不是串列 |

未知的方法名稱、引數個數錯誤，以及不加括號的 `xs.shift`，都是編譯錯誤。

## 12. 內建函式

| 函式 | 作用 |
|---|---|
| `print(value, ...)` | 在同一行印出這些值 |
| `len(value)` | 字串的字元數，串列或映射的元素個數 |
| `type(value)` | 以字串形式給出型別名稱 |
| `split(string, separator)` | 由字串各片段組成的串列 |
| `args()` | 啟動時寫在腳本名稱之後的引數（字串的串列） |
| `input()`、`input(prompt text)` | 執行時讀取一行，作為不含換行字元的字串。空行是 `""`；輸入結束時為 `nil` |
| `log(value, ...)` | 只在日誌檔寫入一行，不印到螢幕上 |
| `sleep(seconds)` | 暫停指定的時間。可以是小數 |
| `await(value, ...)` | 等待這些值中所有待定的 `async ask`，包括串列和映射內部的。傳回 `nil` |
| `to_json(value)`、`from_json(string)` | 轉換成 JSON，讀取 JSON |
| `gc()` | 立即執行 GC |
| `time()` | 目前時間，即自 1970-01-01 UTC 起的秒數，帶小數。在 `sleep` 和 `ask` 期間也會繼續走，因此可用來測量花費的時間 |
| `date()`、`date(format)`、`date(format, time)` | 以字串表示的本地日期和時間，取目前時間或指定的時間（秒數，與 `time()` 相同）：`"2026-12-21 14:05:09"`。格式使用 strftime 轉換符：`date("%Y/%m/%d")` → `"2026/12/21"`（不允許 `%Z`） |
| `datetime()`、`datetime(time)` | 把本地日期和時間拆成映射：`{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`。`weekday` 從 1（星期一）到 7（星期日）；`yearday` 在 1 月 1 日為 1 |
| `timestamp(map)` | `datetime` 的反向操作：把映射轉換成秒數。`year` 為必填；`month` 和 `day` 預設為 1，其餘預設為 0。超出範圍的值會進位：`"month": 13` 是隔年 1 月。`weekday` 和 `yearday` 會被忽略；其他任何鍵都是錯誤 |
| `parse_date(string)` | 把 `"2026-12-22"`、`"2026-12-22 14:05"` 或 `"2026-12-22 14:05:09"`（空格也可以換成 `T`）當作本地時間讀取，傳回秒數。如果文字是其他格式，或日期不存在，則為 `nil` |
| `rand()`、`rand(a, b)` | 從 0 到 1（不含 1）的隨機數；從 `a` 到 `b`（兩端都包含）的隨機整數。不要用於密碼或金鑰 |
| `seed(n)` | 用一個整數固定隨機序列，讓執行可以重現。相同的種子在任何作業系統上都給出相同的數。不設定時，每次執行都不同 |
| `clock()` `sqrt(x)` `floor(x)` | 程式使用的 CPU 時間（秒），平方根，無條件捨去 |

時間是數字：自 1970-01-01 UTC 起的秒數。加上秒數即可移動時間（`time() + 86400` 是一天之後）；要在日光節約時間切換前後保持相同的時鐘時間，請透過映射來計算：`let d = datetime()`、`d["day"] += 1`、`timestamp(d)`。支援 1970 年到 3000 年的時間；超出範圍是執行期錯誤（`parse_date` 則傳回 `nil`）。

### 日誌檔

執行期間在螢幕上出現過的所有內容，也會原樣寫入日誌檔。日期和時間只出現在開始行和結束行。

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

| 記錄的內容 | 在日誌中的樣子 |
|---|---|
| `print()` 的輸出 | 與螢幕上相同 |
| `input()` | 與螢幕上一樣，輸入的文字緊接在提示之後：`Name: Minji` |
| 編譯錯誤、執行期錯誤 | 與螢幕上相同（包含呼叫追蹤） |
| `log(value, ...)` | 各個值寫在同一行。不顯示在螢幕上，只記錄在日誌中 |
| 傳送給代理的提示詞 | `[ask] agent-name: prompt` — 只記錄前 100 個字元，更長時後面會接 `…`（換行會變成空格） |
| 代理傳回的結果 | `[answer] agent-name: result`（完整記錄） |
| `async ask` | 同樣的兩行，帶有序號：開始時為 `[ask #3] agent-name: prompt`，被等待時為 `[answer #3] agent-name: result` |

- 每次執行以 `# script-file-name` 和 `(yyyy-mm-dd hh:mm:ss start)` 開頭，以 `(yyyy-mm-dd hh:mm:ss end)` 結尾，中間留有空行。即使執行因錯誤而結束，也會寫入結束行。
- 啟動時用 `--log path` 指定日誌檔。如果沒有指定，就是把腳本名稱中的 `.myn` 換成 `.log`（`a.myn` → `a.log`）。
- 檔案不會在每次執行時清空；新的輸出會附加到尾端。
- 新建的日誌檔只有擁有者可以讀取，因為其中包含提示詞和回答。預設日誌不會透過符號連結開啟（否則，有人在腳本旁邊放置的連結可能會把輸出導向別的檔案）；用 `--log` 指定的路徑即使是連結也會跟隨，因此 `--log /dev/stderr` 可以使用。
- 如果無法開啟日誌檔，Mynah 會提示一次，然後在不記錄日誌的情況下繼續執行（此時直接呼叫 `log()` 是執行期錯誤）。

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' 表示選項結束：下一個引數即使以 '-' 開頭也是腳本
```

## 13. 代理

在檔案開頭用 `agent` 宣告要使用的代理，並用 `ask` 呼叫它們。

```mynah
agent claude                                      # 第一個宣告的是預設代理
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

| 種類 | 執行的命令 | 接收結果的方式 |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON 輸出；型別透過 `--json-schema` 傳遞 |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | 標準輸出 |
| `gemini` | Gemini CLI: `gemini -p prompt` | 標準輸出 |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | 標準輸出 |
| `cli` | 其他任何程式: `cmd [args...] prompt` | 標準輸出 |

- 代理要在其他所有陳述式之前宣告。每個種類都是透過執行命令列程式來運作的，不經過 shell，所以無論提示詞包含什麼字元都是安全的。
- 在 Windows 上，用 npm 安裝的程式（`.cmd` 檔案）會直接啟動，不經過命令提示字元。其他批次檔由命令提示字元執行，提示詞會加上引號，使其中任何字元都不會被當作命令；含換行的提示詞無法傳給這類檔案。
- 選項以字面值書寫（字串、`true`/`false` 或字串串列）。通用：`cmd`（可執行檔；對 `cli` 是必要的）、`args`（額外的命令列引數）、`model`、`system`（系統提示詞）、`dir`（工作資料夾）。僅限 `claude`：`tools`（允許的工具）、`permission`。`cli` 沒有 `model` 選項。
- 對於透過標準輸出回答的種類，`-> type` 會在提示詞結尾附加一條 JSON Schema 指示，並從傳回的文字中擷取 JSON。`system` 會加在提示詞的開頭。
- 如果把 `ask(name)` 中的名稱留空，就會使用預設代理。括號不能省略。
- 如果省略 `-> type`，回答會以字串形式傳回。傳回的值會依該型別檢查。
- `/* */` 裡面的內容不是註解，而是提示詞。它可以跨越多行；開頭和結尾的空行以及共同的縮排會被去掉。
- 提示詞中的 `${expr}` 會在那個位置插入值（串列和映射以 JSON 形式）。字面的 `${` 寫成 `\$`，不是用來結束區塊的 `*/` 寫成 `\*/`。
- `ask` 是運算式，所以可以用在任何地方：`let`、`if`、`return` 或函式引數中。在需要運算式的地方使用 `agent` 是編譯錯誤。

### 非同步

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| 規則 | 說明 |
|---|---|
| `async ask(...)` | 啟動代理並立即傳回一個待定的值。`async` 後面只能接 `ask` 呼叫 |
| `await(value, ...)` | 等待引數中所有待定的值，包括串列和映射內部的 |
| 使用待定的值 | 算術、比較、`print`、`if`、方括號存取以及內建函式和方法會等待它，然後用結果繼續 |
| 移動待定的值 | 指派、串列和映射字面值、你自己的函式的引數、`return`、`push`、`pop`、`shift` 不會等待。`len(xs)` 只有在 `xs` 本身待定時才等待 |
| 錯誤 | 代理失敗，或回答與 `-> type` 不符時，會在等待該值的地方引發執行期錯誤 |
| 型別標註 | 待定的值可以通過變數或參數的標註；回答到達時，會依該 ask 自己的 `-> type` 檢查 |
| 上限 | 最多同時執行 8 個代理；再多的 `async ask` 會等到其中一個結束 |
| 未使用的 ask | 不再被任何地方參照的 ask 會在 GC 釋放它時被停止，腳本結束時仍在執行的 ask 也會被停止 |
