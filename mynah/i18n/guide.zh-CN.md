# Mynah 指南

这是一份面向初次使用 Mynah 的读者的指南。请从头开始按顺序阅读。
如果只想快速查阅规则，请参阅[语法参考](grammar.md)。

## 1. Mynah 是一门什么样的语言

Mynah 是一门小型脚本语言，**向 AI 智能体提问只需一行代码**。
智能体的回答不是一段文字，而是数字、列表、映射这样的值，可以直接用于计算和条件判断。

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

调用智能体的方式，是运行你电脑上安装的命令行程序（Claude Code、Codex CLI、Gemini CLI、Antigravity CLI 等）。
Mynah 不处理 API 密钥；登录由各个程序自行负责。

## 2. 安装与首次运行

只需要一个 C 编译器。

```sh
cc -O2 -o mynah mynah.c -lm
```

在 Windows 上，用 GCC（MinGW）或 MSVC 构建：`gcc -O2 -o mynah.exe mynah.c` 或 `cl /O2 /std:c11 /utf-8 mynah.c`。

或者从[发布页面](https://github.com/sogwon/mynah/releases)下载已构建好的 Linux、macOS 或 Windows 程序。

创建一个名为 `hello.myn` 的文件：

```mynah
print("Hello, Mynah!")
```

然后运行它。

```sh
./mynah hello.myn
```

基本规则有三条。

- 每行写一条语句，不用分号。
- 从 `#` 到行尾是注释。
- 名称（变量、函数）可以用任何语言书写，不限于英文字母。

## 3. 值与变量

变量用 `let` 创建。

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

算术和比较的写法与你预期的一样。

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

要改变值的种类，把类型名当作函数来调用。

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — 无法读作数字时为 nil
```

## 4. 字符串

字符串写在双引号里。`${ }` 中的表达式会把它的值放到那个位置。

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

下面是最常用的字符串工具。

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (字符数)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. 列表

列表按顺序保存值。索引从 0 开始计数。

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 是倒数第一个)
print(fruits[9])               # nil — 不存在的位置为 nil
fruits[0] = "grape"            # 修改已有位置的值
print(len(fruits), "pear" in fruits)
```

要修改列表，使用 `list.name(...)` 形式的方法。

```mynah
let queue = [3, 1, 2]
queue.push(5)              # 追加到末尾              [3, 1, 2, 5]
queue.push([7, 1])         # 追加列表中的各个元素    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # 从末尾移除 → 1
print(queue.shift())       # 从开头移除 → 3
queue.remove(5)            # 移除所有值为 5 的元素
queue.sort()               # 从小到大排序
print(queue)               # [1, 2, 7]
```

所有方法及其返回值都列在[语法参考](grammar.md)中。

## 6. 映射

映射保存成对的键和值。字面文本的键要加引号。

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — 不存在的键为 nil
person["city"] = "Seoul"       # 放入一个值 (如果键已存在，则修改它的值)
person["age"] += 1
print("age" in person, len(person))
```

**不带引号的名称是变量**。你可以把键存在变量里再使用。

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 变量 'subject' 的值 "math" 作为键
print(grades[subject], grades["math"])     # 85 85
```

映射的方法与列表的方法同名。

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # 合并映射。键相同时，后面的值生效
settings.remove("bold")                    # 按键移除
settings.remove(["missing_key", "color"])  # 移除多个键。不存在的键会被跳过
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # 按键排序
print(scores)
scores.sort_by_value()         # 按值排序
print(scores)
print(list(scores))            # 键的列表
```

## 7. 条件与循环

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

`for` 可以遍历范围、列表、映射或字符串。

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # 映射遍历的是它的键
```

只要条件为真，`while` 就会一直重复。`break` 跳出循环，`continue` 进入下一轮。

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. 函数与类型

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

如果在参数和返回值上写了类型，运行时就会进行检查。没有标注的地方不检查。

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

其他类型写法都列在[语法参考](grammar.md)中。

## 9. 向智能体提问

### 声明

在**文件开头**声明要使用的智能体。第一个声明的是默认智能体。

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # 其他任意程序
```

### 调用

以 `ask(name) -> type /* prompt */` 的形式调用。

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # 以字符串形式接收
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # 是真正的数字，所以可以马上计算

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- `/* */` 里面的内容不是注释，而是发送给智能体的文本。它可以跨多行。
- 文本中的 `${expr}` 会被替换为它的值。列表和映射以 JSON 形式放入。

把调用包装成函数，用起来更方便。

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### 同时向多个智能体提问

一次智能体调用可能要花一些时间。把 `async` 写在 `ask` 前面，智能体就会开始工作，而脚本不会等待，直接执行下一行。先启动几个，再用 `await` 一起等待它们。

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # 两个智能体同时工作；在这里等待两者
print(len(pros), len(cons))      # 从这里开始它们就是普通的列表
```

- `async ask` 给你的是一个尚未到达的值。你可以把它存进变量、放进列表，或者传给你自己的函数，这些都不会等待。
- 在你真正使用它的那一刻（用它计算、打印它、在 `if` 中判断它），Mynah 会先等待回答。所以忘了写 `await` 也不会得到错误的结果；`await` 的用途是在一处等待多个值。
- `await` 也会查看列表和映射的内部。在循环中，先把待定的值收集起来，再等待这个列表：

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- 同时修改同一目录中文件的智能体可能会互相覆盖。请把 `async` 用于读取和思考，或者用 `dir` 选项给每个智能体各自的目录。

### 不安装任何东西也能试用

仓库中附带了模拟智能体。没有真实的智能体时，可以用它们来体验整个流程。

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. 输入、参数与日志

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # 读取一行，作为字符串
let age = int(input("Age: "))        # 要当作数字使用，需先转换
log("received", name, age)           # 只写入日志文件，不显示在屏幕上
sleep(0.5)                           # 暂停 0.5 秒
print(date())                        # "2026-12-21 14:05:09", 本地日期和时间
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime 格式)
let started = time()                 # 自 1970 年起的秒数，带小数
print("took", time() - started, "s") # 与 clock() 不同，等待的时间也计算在内
let due = parse_date("2026-12-31")   # 秒数；如果不是日期则为 nil
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 星期一 ... 7 星期日
let dice = rand(1, 6)                # 1 到 6 的整数
let team = ["A", "B", "C"]
team.shuffle()                       # 就地随机打乱
print(team.pick())                   # 随机取一个元素
```

输入结束时，`input()` 返回 `nil`。要读取通过管道传入的文本（`cat notes.txt | ./mynah count.myn`），就一直读到那时：

```mynah
let count = 0
let line = input()
while line != nil {                  # 空行是 ""，所以不会结束循环
  count = count + 1
  line = input()
}
print("${count} lines")
```

运行期间屏幕上出现的所有内容，**也会自动写入日志文件**。
日志文件创建在脚本旁边，名称相同（`a.myn` → `a.log`），可以用 `--log` 更改。

## 11. 释放变量

用完一个很大的值之后，可以用 `free` 移除该变量。

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # 从这里开始，'lines' 不再是变量
gc()                     # 想立即回收内存时
print(count)
```

即使不用 `free`，在代码块内创建的变量也会在代码块结束时消失。

## 12. 从 Node.js 或 Python 运行脚本

要在程序中（例如 Web 服务器）使用 Mynah 脚本，请使用 npm 上的 Node.js 包或 PyPI 上的 Python 包。
每个脚本都在自己的 `mynah` 进程中运行。包负责向它传入输入、收集输出、把失败转为错误，并把脚本连同它启动的代理一起停止。

```sh
npm install mynah-node      # Node.js 18 或更高版本
pip install mynah-python    # Python 3.8 或更高版本
```

脚本用 `from_json(input())` 读取输入，并在最后一行以 JSON 打印结果。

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

`stream` 在每一行打印出来时立即交出，`timeout` 会停止运行过久的脚本。
用户发来的内容要作为输入传入，绝不能作为代码。详情请参阅 [Node.js 包](../node/README.md) 和 [Python 包](../python/README.md)。

## 13. 另请参阅

- [`examples/sample.myn`](../examples/sample.myn) — 一个成绩单示例，把本指南涵盖的内容汇集到一个程序中
- [`examples/features.myn`](../examples/features.myn) — 各项功能的简短示例
- [语法参考](grammar.md) — 用表格汇总的全部规则
