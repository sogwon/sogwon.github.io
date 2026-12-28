# Hướng dẫn Mynah

Đây là hướng dẫn dành cho người lần đầu dùng Mynah. Hãy đọc lần lượt từ trên xuống.
Nếu chỉ cần tra nhanh các quy tắc, hãy xem [tài liệu tham khảo cú pháp](grammar.md).

## 1. Mynah là ngôn ngữ như thế nào

Mynah là một ngôn ngữ kịch bản nhỏ, trong đó **hỏi một agent AI chỉ cần một dòng code**.
Câu trả lời của agent không đến dưới dạng văn xuôi mà là một giá trị như số, danh sách hay map, dùng được ngay trong phép tính và điều kiện.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agent được gọi bằng cách chạy các chương trình dòng lệnh đã cài trên máy của bạn (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, v.v.).
Mynah không xử lý khóa API; mỗi chương trình tự lo việc đăng nhập của mình.

## 2. Cài đặt và chạy lần đầu

Bạn chỉ cần một trình biên dịch C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Trên Windows, hãy build bằng GCC (MinGW) hoặc MSVC: `gcc -O2 -o mynah.exe mynah.c` hoặc `cl /O2 /std:c11 /utf-8 mynah.c`.

Hoặc tải chương trình đã build sẵn cho Linux, macOS hoặc Windows từ [trang phát hành](https://github.com/sogwon/mynah/releases).

Tạo một tệp tên là `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Rồi chạy nó.

```sh
./mynah hello.myn
```

Có ba quy tắc cơ bản.

- Mỗi dòng viết một câu lệnh. Không có dấu chấm phẩy.
- Từ `#` đến hết dòng là chú thích.
- Tên (biến, hàm) có thể viết bằng bất kỳ ngôn ngữ nào, không chỉ bằng chữ cái tiếng Anh.

## 3. Giá trị và biến

Biến được tạo bằng `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # đổi giá trị
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Phép tính số học và phép so sánh hoạt động đúng như bạn nghĩ.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Để đổi loại của một giá trị, hãy gọi tên kiểu như một hàm.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — là nil khi không đọc được thành số
```

## 4. Chuỗi

Chuỗi được viết trong dấu nháy kép. Biểu thức bên trong `${ }` đặt giá trị của nó vào đúng vị trí đó.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Đây là những công cụ xử lý chuỗi bạn sẽ dùng nhiều nhất.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (số ký tự)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Danh sách

Danh sách chứa các giá trị theo thứ tự. Chỉ số bắt đầu từ 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 là phần tử đầu tiên tính từ cuối)
print(fruits[9])               # nil — vị trí không tồn tại là nil
fruits[0] = "grape"            # đổi giá trị của một vị trí đã có
print(len(fruits), "pear" in fruits)
```

Để thay đổi danh sách, hãy dùng các phương thức có dạng `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # thêm vào cuối                        [3, 1, 2, 5]
queue.push([7, 1])         # thêm các phần tử của một danh sách   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # lấy ra từ cuối → 1
print(queue.shift())       # lấy ra từ đầu → 3
queue.remove(5)            # xóa mọi phần tử có giá trị là 5
queue.sort()               # sắp xếp từ giá trị nhỏ nhất
print(queue)               # [1, 2, 7]
```

Mọi phương thức, cùng giá trị mà nó trả về, đều được liệt kê trong [tài liệu tham khảo cú pháp](grammar.md).

## 6. Map

Map chứa các khóa đi kèm giá trị. Khóa là văn bản nguyên văn thì đặt trong dấu nháy.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — khóa không tồn tại là nil
person["city"] = "Seoul"       # đặt một giá trị vào (nếu khóa đã có thì giá trị của nó thay đổi)
person["age"] += 1
print("age" in person, len(person))
```

**Tên không có dấu nháy là một biến.** Bạn có thể giữ khóa trong một biến rồi dùng nó.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # giá trị của biến 'subject', tức "math", là khóa
print(grades[subject], grades["math"])     # 85 85
```

Các phương thức của map có cùng tên với phương thức của danh sách.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # gộp map. Với khóa trùng nhau, giá trị sau được giữ
settings.remove("bold")                    # xóa theo khóa
settings.remove(["missing_key", "color"])  # xóa nhiều khóa. Khóa không tồn tại được bỏ qua
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # sắp xếp theo khóa
print(scores)
scores.sort_by_value()         # sắp xếp theo giá trị
print(scores)
print(list(scores))            # danh sách các khóa
```

## 7. Điều kiện và vòng lặp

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

`for` duyệt qua một khoảng, một danh sách, một map hoặc một chuỗi.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # map duyệt qua các khóa của nó
```

`while` lặp lại chừng nào điều kiện còn đúng. `break` thoát khỏi vòng lặp, còn `continue` chuyển sang lượt kế tiếp.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Hàm và kiểu

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Nếu bạn ghi kiểu cho tham số và kết quả, chúng sẽ được kiểm tra khi chạy. Chỗ nào không ghi kiểu thì không kiểm tra.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int hoặc nil
print(average([90, 85.5]), name, age)
```

Các cách ghi kiểu khác được liệt kê trong [tài liệu tham khảo cú pháp](grammar.md).

## 9. Hỏi agent

### Khai báo

Khai báo các agent sẽ dùng **ở đầu tệp**. Agent được khai báo đầu tiên là agent mặc định.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # bất kỳ chương trình nào khác
```

### Gọi

Gọi theo dạng `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # nhận về dưới dạng chuỗi
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # là số thật nên tính toán được ngay

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Phần nằm trong `/* */` không phải chú thích mà là văn bản gửi cho agent. Nó có thể kéo dài nhiều dòng.
- `${expr}` trong văn bản được thay bằng giá trị của nó. Danh sách và map được chèn dưới dạng JSON.

Bọc lời gọi trong một hàm sẽ tiện dùng hơn.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Hỏi nhiều agent cùng lúc

Một lời gọi agent có thể mất khá lâu. Nếu viết `async` trước `ask`, agent bắt đầu chạy và script của bạn chuyển sang dòng kế tiếp mà không chờ. Hãy khởi chạy vài agent, rồi chờ tất cả bằng `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # cả hai agent làm việc cùng lúc; chờ cả hai ở đây
print(len(pros), len(cons))      # từ đây trở đi chúng là danh sách thông thường
```

- Thứ `async ask` trả cho bạn là một giá trị chưa về tới. Bạn có thể giữ nó trong biến, đặt vào danh sách, hoặc truyền cho hàm của chính bạn, và không việc nào trong số đó phải chờ.
- Đúng lúc bạn thật sự dùng nó (tính toán với nó, in nó ra, kiểm tra nó trong `if`), Mynah sẽ chờ câu trả lời trước. Vì vậy quên `await` không cho ra kết quả sai; `await` dùng để chờ nhiều giá trị ở cùng một chỗ.
- `await` cũng xét cả bên trong danh sách và map. Với vòng lặp, hãy gom các giá trị đang chờ lại rồi await danh sách đó:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Các agent cùng lúc sửa tệp trong cùng một thư mục có thể ghi đè lên nhau. Hãy dùng `async` cho việc đọc và suy nghĩ, hoặc cho mỗi agent một thư mục riêng bằng tùy chọn `dir`.

### Dùng thử mà không cần cài gì

Kho mã có sẵn các agent giả. Hãy dùng chúng để thử luồng chạy mà không cần agent thật.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Nhập liệu, đối số và ghi log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # đọc một dòng dưới dạng chuỗi
let age = int(input("Age: "))        # chuyển đổi để dùng như một số
log("received", name, age)           # chỉ ghi vào tệp log, không hiện ra màn hình
sleep(0.5)                           # tạm dừng 0.5 giây
print(date())                        # "2026-12-21 14:05:09", ngày giờ địa phương
print(date("%Y/%m/%d"))              # "2026/12/21" (định dạng strftime)
let started = time()                 # số giây kể từ năm 1970, có phần thập phân
print("took", time() - started, "s") # khác với clock(), tính cả thời gian chờ
let due = parse_date("2026-12-31")   # số giây, hoặc nil nếu không phải ngày
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 thứ Hai ... 7 Chủ nhật
let dice = rand(1, 6)                # một số nguyên từ 1 đến 6
let team = ["A", "B", "C"]
team.shuffle()                       # thứ tự ngẫu nhiên, ngay trên danh sách
print(team.pick())                   # một phần tử ngẫu nhiên
```

Khi hết dữ liệu nhập, `input()` trả về `nil`. Để đọc văn bản được truyền qua ống (`cat notes.txt | ./mynah count.myn`), hãy đọc cho đến lúc đó:

```mynah
let count = 0
let line = input()
while line != nil {                  # dòng trống là "" nên không làm dừng vòng lặp
  count = count + 1
  line = input()
}
print("${count} lines")
```

Mọi thứ hiện trên màn hình trong lúc chạy **cũng được tự động ghi vào tệp log.**
Tệp log được tạo cạnh script với cùng tên (`a.myn` → `a.log`), và bạn có thể đổi bằng `--log`.

## 11. Giải phóng biến

Khi đã dùng xong một giá trị lớn, bạn có thể xóa biến bằng `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # từ đây trở đi, 'lines' không còn là biến nữa
gc()                     # khi muốn lấy lại bộ nhớ ngay
print(count)
```

Dù không dùng `free`, các biến tạo bên trong một khối cũng biến mất khi khối kết thúc.

## 12. Chạy script từ Node.js hoặc Python

Để dùng một script Mynah từ một chương trình, chẳng hạn một máy chủ web, hãy dùng gói Node.js trên npm hoặc gói Python trên PyPI.
Mỗi script chạy trong một tiến trình `mynah` riêng. Gói này truyền đầu vào cho nó, thu thập đầu ra, biến các lần thất bại thành lỗi, và dừng script cùng với các tác nhân mà nó đã khởi chạy.

```sh
npm install mynah-node      # Node.js 18 trở lên
pip install mynah-python    # Python 3.8 trở lên
```

Script đọc đầu vào bằng `from_json(input())` và in kết quả dưới dạng JSON ở dòng cuối cùng.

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

`stream` chuyển từng dòng ngay khi nó được in ra, và `timeout` dừng một script chạy quá lâu.
Hãy truyền những gì người dùng gửi đến dưới dạng đầu vào, đừng bao giờ dưới dạng mã. Để biết chi tiết, xem [gói Node.js](../node/README.md) và [gói Python](../python/README.md).

## 13. Xem thêm

- [`examples/sample.myn`](../examples/sample.myn) — ví dụ bảng điểm, gom những gì hướng dẫn này đề cập vào một chương trình
- [`examples/features.myn`](../examples/features.myn) — các ví dụ ngắn cho từng tính năng
- [tài liệu tham khảo cú pháp](grammar.md) — mọi quy tắc được tổng hợp thành bảng
