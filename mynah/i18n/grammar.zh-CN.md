# Mynah 语法

这是 Mynah 语言的完整语法。如果你是新手，请先阅读[指南](guide.md)。安装、运行方法以及实现方面的说明见 [README](../README.md)。

## 1. 基本规则

- 每行一条语句，不用分号。代码块使用 `{ }`。
- 注释从 `#` 开始，到行尾结束。
- 标识符可以用任何语言书写，不限于英文字母。
- 调用总是要带括号：`f(x)`、`print(a, b)`、`ask()`。
- 括号、代码块、类型标注以及 `${expr}` 内的字符串最多可以嵌套 256 层；更深的嵌套是编译错误。

## 2. 保留字

| 分组 | 保留字 |
|---|---|
| 声明与释放 | `agent` `let` `fn` `free` |
| 流程 | `if` `else` `while` `for` `in` `break` `continue` `return` |
| 调用 | `ask` `async` `print` |
| 值 | `true` `false` `nil` |
| 逻辑 | `and` `or` `not` |
| 类型 | `int` `number` `string` `bool` `any` `list` `map` |

保留字不能用作变量名或函数名，也不能用作映射的键。

## 3. 值

| 种类 | 写法 |
|---|---|
| 数字 | `42`、`3.5`、`-1` |
| 字符串 | `"text"` — `${expr}` 插入一个值；字面的 `${` 写作 `\$` |
| 布尔值、空值 | `true`、`false`、`nil` |
| 列表 | `[1, 2, 3]` |
| 映射 | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| 函数 | 用 `fn` 声明的一等函数（没有闭包） |

映射的键是普通表达式。字面文本的键要加引号，不带引号的名称会被当作变量：在 `{subject: 85}` 中，键是变量 `subject` 的值。可以作为键的值有字符串、数字和布尔值。

## 4. 变量

```mynah
let x = 1
let name: string = "Minji"     # 类型标注可以省略
x = 2
x += 1                         # += -= *= /=
free x                         # 释放它。free a, b 也可以
```

- `free` 会断开变量与其值之间的联系。如果没有其他地方引用这个值，内存会在下一次 GC 时回收。
- 使用已释放的变量是错误（局部变量是编译错误，全局变量是运行时错误）。用 `let` 重新声明后可以再次使用。
- 局部变量只能在声明它的代码块内释放。全局变量可以在任何地方释放。
- 函数不能释放。
- 即使不用 `free`，局部变量也会在其代码块结束时消失。

## 5. 运算符

| 分组 | 运算符 |
|---|---|
| 算术 | `+` `-` `*` `/` `%`，一元 `-` |
| 字符串拼接 | `"a" + value` |
| 比较 | `==` `!=` `<` `<=` `>` `>=` |
| 逻辑 | `and` `or` `not` |
| 成员判断 | `value in list`、`key in map`、`character in string` |

- `==` 和 `!=` 比较列表和映射的内容（对映射来说，键的顺序无关紧要）。
- `+` 和 `-` 不能用于列表和映射。列表和映射只能通过方法修改。

## 6. 方括号访问

方括号里写的是普通表达式。对列表写索引（从 0 开始），对映射写键。

```mynah
m["name"]                      # 文本 "name" 是键
xs[0]   xs[-1]                 # 数字照原样写
m[key_var]   xs[i]   xs[i + 1] # 变量或表达式的值
m["name"] = "value"            # 写入。+= 等也可以用
```

- `m[name]` 以变量 `name` 的值作为键。字面文本的键要加引号。
- 没有 `m.name` 这种写法。`${ }` 不用在键的位置（`${ }` 只用在字符串和提示词里）。
- 读取不存在的位置时，列表和映射都得到 `nil`：`xs[99]`、`m["missing_key"]`。向列表中不存在的位置放入值（`xs[99] = 1`）是错误；要追加，请使用 `xs.push(value)`。
- 不能用方括号从字符串中取出字符。请使用 `for character in string` 或 `list(string)`。

## 7. 流程控制

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # 范围
for x in a_list { ... }
for k in a_map { ... }         # 遍历键
for c in "string" { ... }      # 遍历字符
break
continue
```

## 8. 函数

```mynah
fn add(a: int, b: int) -> int {        # 类型标注可以省略
  return a + b
}
print(add(1, 2))
```

## 9. 类型标注

| 写法 | 含义 |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | 基本类型 |
| `[T]` | T 的列表 |
| `{key: T, ...}` | 具有这些键的映射。键直接写成名称：`{name: string}`。只有无法写成名称的键才加引号：`{"final score": int}` |
| `["a", "b"]` | 这些字符串之一（至少写两个） |
| `T?` | T 或 `nil` |

- 类型写在 `let name: type` 中、函数参数和 `-> return type` 上，以及 `ask(...) -> type` 中。
- 只有标注了的地方才会在运行时检查。
- 没有 `"a"|"b"` 这种写法。

## 10. 类型转换

把类型名当作函数来调用，就能把值转换为该类型。

| 调用 | 结果 |
|---|---|
| `string(value)` | 值的文本形式。`string(29)` → `"29"` |
| `string(list, separator)` | 用分隔符连接各元素。`string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | 转为数字。无法读取的字符串得到 `nil`；`true`/`false` 得到 `1`/`0` |
| `int(value)` | 转为整数，舍去小数部分。`int("-2.9")` → `-2` |
| `bool(value)` | 只有 `nil` 和 `false` 是 `false`；其余都是 `true`（`0` 和 `""` 也是 `true`） |
| `list(value)` | 列表被复制，字符串变成它的各个字符，映射变成它的各个键 |
| `map(value)` | 映射被复制，`[[key, value], ...]` 列表变成映射 |

- 无法转换的种类的值（`number([1])`、`list(3)` 等）是运行时错误。
- 复制是浅复制。
- `any` 没有转换函数。只写类型名而不带括号是编译错误。

## 11. 列表和映射的方法

它们只能以 `target.name(args)` 的形式调用，并且除 `pick` 之外都会就地修改目标。

| 调用 | 作用 | 返回值 |
|---|---|---|
| `xs.push(value)` | 追加到末尾 | `xs` |
| `xs.push(list)` | 把各元素追加到末尾 | `xs` |
| `m.push(map)` | 合并映射。键相同时，后一个映射的值生效 | `m` |
| `xs.remove(value)` | 移除所有与该值相等的元素 | `xs` |
| `xs.remove([value, ...])` | 移除列表中的所有值 | `xs` |
| `m.remove(key)` | 按键删除键:值对 | `m` |
| `m.remove([key, ...])` | 删除列表中的各个键 | `m` |
| `xs.sort()` | 按值排序 | `xs` |
| `m.sort()` | 按键排序 | `m` |
| `m.sort_by_value()` | 按值排序（与列表的 `sort()` 相同） | `m` |
| `xs.shift()` | 从开头移除（仅限列表） | 被移除的值（为空时是 `nil`） |
| `xs.pop()` | 从末尾移除（仅限列表） | 被移除的值（为空时是 `nil`） |
| `xs.shuffle()` | 随机打乱元素的顺序（仅限列表） | `xs` |
| `xs.pick()` | 随机取一个元素，列表不变（仅限列表） | 该元素（为空时是 `nil`） |

- 同一个名称在列表和映射上做同样的事：`push` 添加，`remove` 移除，`sort` 排序。
- 向映射放入单个键:值对的唯一方式是 `m["key"] = value`。没有 `m.set` 或 `m.add`。
- 除 `shift`、`pop` 和 `pick` 之外，所有方法都返回目标，因此可以链式调用：`m.push({"a": 1}).remove("b")`。
- 给 `push` 或 `remove` 传入列表时，它总是逐个处理里面的元素。要把列表本身当作单个元素，就再包一层：`xs.push([[1, 2]])`、`xs.remove([[1, 2]])`。
- `remove` 会直接跳过不存在的值、不存在的键，以及不能作为键的值（`nil` 等）。在方法参数中，键是一个值，所以要写成字符串：`m.remove("name")`。
- 排序顺序是 布尔值 < 数字 < 字符串 < 其他，相等的值保持原来的顺序。`nil`、列表、映射和函数按原来的顺序集中在末尾。
- 点号后面只能跟这些方法。方法名不是保留字，所以可以用作变量名。
- 用 `list(m)` 获取映射的键的列表。

属于运行时错误的情况：

| 调用 | 运行时错误 |
|---|---|
| `push` | 目标既不是列表也不是映射；给映射传入了不是映射的值 |
| `remove` `sort` `sort_by_value` | 目标既不是列表也不是映射 |
| `shift` `pop` `shuffle` `pick` | 目标不是列表 |

未知的方法名、参数个数错误，以及不带括号的 `xs.shift`，都是编译错误。

## 12. 内置函数

| 函数 | 作用 |
|---|---|
| `print(value, ...)` | 在一行中打印这些值 |
| `len(value)` | 字符串的字符数，列表或映射的元素个数 |
| `type(value)` | 以字符串形式给出类型名 |
| `split(string, separator)` | 由字符串各片段组成的列表 |
| `args()` | 启动时写在脚本名之后的参数（字符串列表） |
| `input()`、`input(prompt text)` | 运行时读取一行，作为不含换行符的字符串。空行是 `""`；输入结束时为 `nil` |
| `log(value, ...)` | 只向日志文件写入一行，不打印到屏幕 |
| `sleep(seconds)` | 暂停指定的时长。可以是小数 |
| `await(value, ...)` | 等待这些值中所有待定的 `async ask`，包括列表和映射内部的。返回 `nil` |
| `to_json(value)`、`from_json(string)` | 转换为 JSON，读取 JSON |
| `gc()` | 立即运行 GC |
| `time()` | 当前时间，即自 1970-01-01 UTC 起的秒数，带小数。在 `sleep` 和 `ask` 期间也会继续走，因此可用来测量耗时 |
| `date()`、`date(format)`、`date(format, time)` | 以字符串表示的本地日期和时间，取当前时间或指定的时间（秒数，与 `time()` 相同）：`"2026-12-21 14:05:09"`。格式使用 strftime 转换符：`date("%Y/%m/%d")` → `"2026/12/21"`（不允许 `%Z`） |
| `datetime()`、`datetime(time)` | 把本地日期和时间拆成映射：`{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`。`weekday` 从 1（星期一）到 7（星期日）；`yearday` 在 1 月 1 日为 1 |
| `timestamp(map)` | `datetime` 的逆操作：把映射转换为秒数。`year` 必填；`month` 和 `day` 默认为 1，其余默认为 0。超出范围的值会进位：`"month": 13` 是次年 1 月。`weekday` 和 `yearday` 会被忽略；其他任何键都是错误 |
| `parse_date(string)` | 把 `"2026-12-22"`、`"2026-12-22 14:05"` 或 `"2026-12-22 14:05:09"`（空格也可以换成 `T`）按本地时间读取，返回秒数。如果文本是其他格式，或日期不存在，则为 `nil` |
| `rand()`、`rand(a, b)` | 从 0 到 1（不含 1）的随机数；从 `a` 到 `b`（两端都包含）的随机整数。不要用于密码或密钥 |
| `seed(n)` | 用一个整数固定随机序列，使运行可以重现。相同的种子在任何操作系统上都给出相同的数。不设置时，每次运行都不同 |
| `clock()` `sqrt(x)` `floor(x)` | 程序占用的 CPU 时间（秒），平方根，向下取整 |

时间是数字：自 1970-01-01 UTC 起的秒数。加上秒数即可移动时间（`time() + 86400` 是一天之后）；要在夏令时切换前后保持相同的钟表时间，请通过映射来计算：`let d = datetime()`、`d["day"] += 1`、`timestamp(d)`。支持 1970 年到 3000 年的时间；超出范围是运行时错误（`parse_date` 则返回 `nil`）。

### 日志文件

运行期间在屏幕上出现过的所有内容，也会原样写入日志文件。日期和时间只出现在开始行和结束行。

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

| 记录的内容 | 在日志中的样子 |
|---|---|
| `print()` 的输出 | 与屏幕上相同 |
| `input()` | 与屏幕上一样，输入的文本紧跟在提示之后：`Name: Minji` |
| 编译错误、运行时错误 | 与屏幕上相同（包括调用跟踪） |
| `log(value, ...)` | 各个值写在一行。不显示在屏幕上，只记录在日志中 |
| 发送给智能体的提示词 | `[ask] agent-name: prompt` — 只记录前 100 个字符，更长时后面跟 `…`（换行变成空格） |
| 智能体返回的结果 | `[answer] agent-name: result`（完整记录） |
| `async ask` | 同样的两行，带有序号：开始时为 `[ask #3] agent-name: prompt`，被等待时为 `[answer #3] agent-name: result` |

- 每次运行以 `# script-file-name` 和 `(yyyy-mm-dd hh:mm:ss start)` 开头，以 `(yyyy-mm-dd hh:mm:ss end)` 结尾，中间留有空行。即使运行因错误而结束，也会写入结束行。
- 启动时用 `--log path` 指定日志文件。如果不指定，就是把脚本名中的 `.myn` 换成 `.log`（`a.myn` → `a.log`）。
- 文件不会在每次运行时清空；新的输出追加到末尾。
- 新建的日志文件只有所有者可以读取，因为其中包含提示词和回答。默认日志不会通过符号链接打开（否则，有人在脚本旁边放置的链接可能会把输出引到别的文件）；用 `--log` 指定的路径即使是链接也会跟随，因此 `--log /dev/stderr` 可以使用。
- 如果无法打开日志文件，Mynah 会提示一次，然后在不记录日志的情况下继续运行（此时直接调用 `log()` 是运行时错误）。

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' 表示选项结束：下一个参数即使以 '-' 开头也是脚本
```

## 13. 智能体

在文件开头用 `agent` 声明要使用的智能体，并用 `ask` 调用它们。

```mynah
agent claude                                      # 第一个声明的是默认智能体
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

| 种类 | 运行的命令 | 接收结果的方式 |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON 输出；类型通过 `--json-schema` 传递 |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | 标准输出 |
| `gemini` | Gemini CLI: `gemini -p prompt` | 标准输出 |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | 标准输出 |
| `cli` | 其他任何程序: `cmd [args...] prompt` | 标准输出 |

- 智能体要在其他所有语句之前声明。每个种类都是通过运行命令行程序来工作的，不经过 shell，所以无论提示词包含什么字符都是安全的。
- 在 Windows 上，用 npm 安装的程序（`.cmd` 文件）会被直接启动，不经过命令提示符。其他批处理文件由命令提示符运行，提示词会加上引号，使其中任何字符都不会被当作命令；带换行的提示词无法传给这类文件。
- 选项用字面量书写（字符串、`true`/`false` 或字符串列表）。通用：`cmd`（可执行文件；对 `cli` 是必需的）、`args`（额外的命令行参数）、`model`、`system`（系统提示词）、`dir`（工作目录）。仅限 `claude`：`tools`（允许的工具）、`permission`。`cli` 没有 `model` 选项。
- 对于通过标准输出回答的种类，`-> type` 会在提示词末尾追加一条 JSON Schema 指示，并从返回的文本中提取 JSON。`system` 会加在提示词的开头。
- 如果把 `ask(name)` 中的名称留空，就使用默认智能体。括号不能省略。
- 如果省略 `-> type`，回答以字符串形式返回。返回的值会按该类型检查。
- `/* */` 里面的内容不是注释，而是提示词。它可以跨多行；开头和结尾的空行以及公共缩进会被去掉。
- 提示词中的 `${expr}` 会在那个位置插入值（列表和映射以 JSON 形式）。字面的 `${` 写作 `\$`，不用于结束代码块的 `*/` 写作 `\*/`。
- `ask` 是表达式，所以可以用在任何地方：`let`、`if`、`return` 或函数参数中。在需要表达式的地方使用 `agent` 是编译错误。

### 异步

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| 规则 | 说明 |
|---|---|
| `async ask(...)` | 启动智能体并立即返回一个待定的值。`async` 后面只能跟 `ask` 调用 |
| `await(value, ...)` | 等待参数中所有待定的值，包括列表和映射内部的 |
| 使用待定的值 | 算术、比较、`print`、`if`、方括号访问以及内置函数和方法会等待它，然后用结果继续 |
| 移动待定的值 | 赋值、列表和映射字面量、你自己的函数的参数、`return`、`push`、`pop`、`shift` 不会等待。`len(xs)` 只有在 `xs` 本身待定时才等待 |
| 错误 | 智能体失败，或回答与 `-> type` 不符时，会在等待该值的地方引发运行时错误 |
| 类型标注 | 待定的值可以通过变量或参数的标注；回答到达时，会按该 ask 自己的 `-> type` 检查 |
| 上限 | 最多同时运行 8 个智能体；再多的 `async ask` 会等到其中一个结束 |
| 未使用的 ask | 不再被任何地方引用的 ask 会在 GC 释放它时被停止，脚本结束时仍在运行的 ask 也会被停止 |
