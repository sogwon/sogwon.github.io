# Cú pháp Mynah

Đây là toàn bộ cú pháp của ngôn ngữ Mynah. Nếu bạn mới làm quen, hãy bắt đầu với [hướng dẫn](guide.md). Phần cài đặt, cách chạy và ghi chú về cách hiện thực nằm trong [README](../README.md).

## 1. Quy tắc cơ bản

- Mỗi dòng một câu lệnh, không có dấu chấm phẩy. Khối dùng `{ }`.
- Chú thích kéo dài từ `#` đến hết dòng.
- Định danh có thể viết bằng bất kỳ ngôn ngữ nào, không chỉ bằng chữ cái tiếng Anh.
- Lời gọi luôn có dấu ngoặc đơn: `f(x)`, `print(a, b)`, `ask()`.
- Dấu ngoặc, khối lệnh, chú thích kiểu và chuỗi bên trong `${expr}` có thể lồng nhau tối đa 256 cấp; lồng sâu hơn là lỗi biên dịch.

## 2. Từ dành riêng

| Nhóm | Từ dành riêng |
|---|---|
| Khai báo và giải phóng | `agent` `let` `fn` `free` |
| Luồng điều khiển | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Lời gọi | `ask` `async` `print` |
| Giá trị | `true` `false` `nil` |
| Phép logic | `and` `or` `not` |
| Kiểu | `int` `number` `string` `bool` `any` `list` `map` |

Từ dành riêng không dùng được làm tên biến hay tên hàm, cũng không dùng được làm khóa của map.

## 3. Giá trị

| Loại | Cách viết |
|---|---|
| Số | `42`, `3.5`, `-1` |
| Chuỗi | `"text"` — `${expr}` chèn một giá trị; `${` nguyên văn viết là `\$` |
| Boolean, không có gì | `true`, `false`, `nil` |
| Danh sách | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Hàm | Hàm hạng nhất khai báo bằng `fn` (không có closure) |

Khóa của map là biểu thức thông thường. Khóa là văn bản nguyên văn thì đặt trong dấu nháy, còn tên không có dấu nháy được đọc là biến: trong `{subject: 85}`, khóa là giá trị của biến `subject`. Các giá trị làm khóa được là chuỗi, số và boolean.

## 4. Biến

```mynah
let x = 1
let name: string = "Minji"     # chú thích kiểu là tùy chọn
x = 2
x += 1                         # += -= *= /=
free x                         # giải phóng biến. free a, b cũng được
```

- `free` cắt liên kết giữa một biến và giá trị của nó. Bộ nhớ được thu hồi ở lần GC kế tiếp nếu không còn gì khác tham chiếu tới giá trị đó.
- Dùng một biến đã giải phóng là lỗi (lỗi biên dịch với biến cục bộ, lỗi khi chạy với biến toàn cục). Khai báo lại bằng `let` thì dùng lại được.
- Biến cục bộ chỉ giải phóng được bên trong khối nơi nó được khai báo. Biến toàn cục giải phóng được ở bất cứ đâu.
- Không thể giải phóng hàm.
- Dù không dùng `free`, biến cục bộ cũng biến mất khi khối của nó kết thúc.

## 5. Toán tử

| Nhóm | Toán tử |
|---|---|
| Số học | `+` `-` `*` `/` `%`, `-` một ngôi |
| Nối chuỗi | `"a" + value` |
| So sánh | `==` `!=` `<` `<=` `>` `>=` |
| Phép logic | `and` `or` `not` |
| Thành viên | `value in list`, `key in map`, `character in string` |

- `==` và `!=` so sánh nội dung của danh sách và map (với map, thứ tự khóa không quan trọng).
- Không dùng được `+` và `-` với danh sách và map. Chúng chỉ được thay đổi qua phương thức.

## 6. Truy cập bằng ngoặc vuông

Thứ nằm trong ngoặc vuông là một biểu thức thông thường. Với danh sách thì viết chỉ số (bắt đầu từ 0), với map thì viết khóa.

```mynah
m["name"]                      # văn bản "name" là khóa
xs[0]   xs[-1]                 # số viết nguyên như vậy
m[key_var]   xs[i]   xs[i + 1] # giá trị của một biến hoặc một biểu thức
m["name"] = "value"            # ghi. += và các phép tương tự cũng dùng được
```

- `m[name]` dùng giá trị của biến `name` làm khóa. Khóa là văn bản nguyên văn thì đặt trong dấu nháy.
- Không có cách viết `m.name`. `${ }` không dùng ở vị trí khóa (`${ }` chỉ dùng bên trong chuỗi và prompt).
- Đọc một vị trí không tồn tại sẽ cho `nil` với cả danh sách lẫn map: `xs[99]`, `m["missing_key"]`. Đặt giá trị vào một vị trí không tồn tại của danh sách (`xs[99] = 1`) là lỗi; để thêm vào cuối, hãy dùng `xs.push(value)`.
- Không thể lấy một ký tự ra khỏi chuỗi bằng ngoặc vuông. Hãy dùng `for character in string` hoặc `list(string)`.

## 7. Điều khiển luồng

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # một khoảng
for x in a_list { ... }
for k in a_map { ... }         # duyệt qua các khóa
for c in "string" { ... }      # duyệt qua các ký tự
break
continue
```

## 8. Hàm

```mynah
fn add(a: int, b: int) -> int {        # chú thích kiểu là tùy chọn
  return a + b
}
print(add(1, 2))
```

## 9. Chú thích kiểu

| Cách viết | Ý nghĩa |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Các kiểu cơ bản |
| `[T]` | Danh sách các T |
| `{key: T, ...}` | Map có các khóa đó. Khóa được viết như tên trần: `{name: string}`. Chỉ những khóa không viết được như một tên mới cần dấu nháy: `{"final score": int}` |
| `["a", "b"]` | Một trong các chuỗi này (viết ít nhất hai chuỗi) |
| `T?` | T hoặc `nil` |

- Kiểu được viết trong `let name: type`, ở tham số của hàm và `-> return type`, và trong `ask(...) -> type`.
- Chỉ những chỗ bạn ghi kiểu mới được kiểm tra khi chạy.
- Không có cách viết `"a"|"b"`.

## 10. Chuyển đổi kiểu

Gọi tên kiểu như một hàm sẽ chuyển giá trị sang kiểu đó.

| Lời gọi | Kết quả |
|---|---|
| `string(value)` | Giá trị dưới dạng văn bản. `string(29)` → `"29"` |
| `string(list, separator)` | Các phần tử được nối bằng dấu phân cách. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Dưới dạng số. Chuỗi không đọc được thì cho `nil`; `true`/`false` cho `1`/`0` |
| `int(value)` | Dưới dạng số nguyên, bỏ phần thập phân. `int("-2.9")` → `-2` |
| `bool(value)` | Chỉ `nil` và `false` là `false`; mọi thứ khác là `true` (`0` và `""` cũng là `true`) |
| `list(value)` | Danh sách được sao chép, chuỗi thành các ký tự của nó, map thành các khóa của nó |
| `map(value)` | Map được sao chép, danh sách dạng `[[key, value], ...]` thành map |

- Giá trị thuộc loại không chuyển đổi được (`number([1])`, `list(3)`, v.v.) gây lỗi khi chạy.
- Bản sao là bản sao nông.
- `any` không có hàm chuyển đổi. Viết riêng tên kiểu mà không có ngoặc đơn là lỗi biên dịch.

## 11. Phương thức của danh sách và map

Chúng chỉ được gọi theo dạng `target.name(args)`. Tất cả, trừ `pick`, đều thay đổi trực tiếp đối tượng được gọi.

| Lời gọi | Tác dụng | Trả về |
|---|---|---|
| `xs.push(value)` | Thêm vào cuối | `xs` |
| `xs.push(list)` | Thêm các phần tử vào cuối | `xs` |
| `m.push(map)` | Gộp map. Với khóa trùng nhau, giá trị của map sau được giữ | `m` |
| `xs.remove(value)` | Xóa mọi phần tử bằng giá trị đó | `xs` |
| `xs.remove([value, ...])` | Xóa tất cả các giá trị có trong danh sách | `xs` |
| `m.remove(key)` | Xóa cặp khóa:giá trị theo khóa | `m` |
| `m.remove([key, ...])` | Xóa các khóa có trong danh sách | `m` |
| `xs.sort()` | Sắp xếp theo giá trị | `xs` |
| `m.sort()` | Sắp xếp theo khóa | `m` |
| `m.sort_by_value()` | Sắp xếp theo giá trị (giống `sort()` trên danh sách) | `m` |
| `xs.shift()` | Lấy ra từ đầu (chỉ danh sách) | Giá trị được lấy ra (`nil` nếu rỗng) |
| `xs.pop()` | Lấy ra từ cuối (chỉ danh sách) | Giá trị được lấy ra (`nil` nếu rỗng) |
| `xs.shuffle()` | Xếp các phần tử theo thứ tự ngẫu nhiên (chỉ danh sách) | `xs` |
| `xs.pick()` | Một phần tử ngẫu nhiên. Danh sách không thay đổi (chỉ danh sách) | Phần tử đó (`nil` nếu rỗng) |

- Cùng một tên làm cùng một việc trên danh sách và map: `push` thêm, `remove` xóa, `sort` sắp xếp.
- Cách duy nhất để đặt một cặp khóa:giá trị vào map là `m["key"] = value`. Không có `m.set` hay `m.add`.
- Mọi phương thức trừ `shift`, `pop` và `pick` đều trả về đối tượng được gọi, nên có thể gọi nối tiếp: `m.push({"a": 1}).remove("b")`.
- Khi `push` hoặc `remove` nhận một danh sách, nó luôn xử lý từng phần tử bên trong. Để coi chính danh sách là một phần tử duy nhất, hãy bọc thêm một lớp: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` chỉ đơn giản bỏ qua giá trị không tồn tại, khóa không tồn tại và giá trị không làm khóa được (`nil`, v.v.). Trong đối số của phương thức, khóa là một giá trị, nên hãy viết nó dưới dạng chuỗi: `m.remove("name")`.
- Thứ tự sắp xếp là boolean < số < chuỗi < mọi thứ khác, và các giá trị bằng nhau giữ nguyên thứ tự ban đầu. `nil`, danh sách, map và hàm dồn về cuối theo thứ tự ban đầu.
- Chỉ những phương thức này mới được đứng sau dấu chấm. Tên phương thức không phải từ dành riêng nên dùng được làm tên biến.
- Lấy danh sách các khóa của map bằng `list(m)`.

Các trường hợp gây lỗi khi chạy:

| Lời gọi | Lỗi khi chạy |
|---|---|
| `push` | Đối tượng không phải danh sách cũng không phải map; map nhận một giá trị không phải map |
| `remove` `sort` `sort_by_value` | Đối tượng không phải danh sách cũng không phải map |
| `shift` `pop` `shuffle` `pick` | Đối tượng không phải danh sách |

Tên phương thức không tồn tại, sai số lượng đối số, và `xs.shift` không có ngoặc đơn là lỗi biên dịch.

## 12. Hàm dựng sẵn

| Hàm | Tác dụng |
|---|---|
| `print(value, ...)` | In các giá trị trên một dòng |
| `len(value)` | Số ký tự của chuỗi, số phần tử của danh sách hoặc map |
| `type(value)` | Tên kiểu dưới dạng chuỗi |
| `split(string, separator)` | Danh sách các đoạn của chuỗi |
| `args()` | Các đối số viết sau tên script khi khởi chạy (danh sách các chuỗi) |
| `input()`, `input(prompt text)` | Đọc một dòng trong lúc chạy, dưới dạng chuỗi không có ký tự xuống dòng. Dòng trống là `""`; khi hết dữ liệu nhập là `nil` |
| `log(value, ...)` | Ghi một dòng chỉ vào tệp log, không in ra màn hình |
| `sleep(seconds)` | Tạm dừng trong khoảng thời gian đó. Cho phép số thập phân |
| `await(value, ...)` | Chờ mọi `async ask` chưa xong trong các giá trị, kể cả những cái nằm trong danh sách và map. Trả về `nil` |
| `to_json(value)`, `from_json(string)` | Chuyển sang JSON, đọc JSON |
| `gc()` | Chạy GC ngay |
| `time()` | Thời gian hiện tại tính bằng giây kể từ 1970-01-01 UTC, có phần thập phân. Vẫn chạy tiếp trong lúc `sleep` và `ask`, nên hãy dùng nó để đo một việc mất bao lâu |
| `date()`, `date(format)`, `date(format, time)` | Ngày giờ địa phương dưới dạng chuỗi, lúc này hoặc tại thời điểm đã cho (tính bằng giây, như từ `time()`): `"2026-12-21 14:05:09"`. Định dạng dùng các ký hiệu của strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (không được dùng `%Z`) |
| `datetime()`, `datetime(time)` | Ngày giờ địa phương tách thành một map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` từ 1 (thứ Hai) đến 7 (Chủ nhật); `yearday` là 1 vào ngày 1 tháng 1 |
| `timestamp(map)` | Ngược lại với `datetime`: từ map sang giây. `year` là bắt buộc; `month` và `day` mặc định là 1, còn lại là 0. Giá trị vượt phạm vi được chuyển sang đơn vị kế tiếp: `"month": 13` là tháng 1 năm sau. `weekday` và `yearday` bị bỏ qua; mọi khóa khác đều là lỗi |
| `parse_date(string)` | Đọc `"2026-12-22"`, `"2026-12-22 14:05"` hoặc `"2026-12-22 14:05:09"` (dùng `T` thay cho dấu cách cũng được) theo giờ địa phương và trả về số giây. `nil` nếu văn bản có dạng khác hoặc chỉ một ngày không tồn tại |
| `rand()`, `rand(a, b)` | Một số ngẫu nhiên từ 0 đến 1 (không gồm 1); một số nguyên ngẫu nhiên từ `a` đến `b`, gồm cả hai. Không dùng cho mật khẩu hay khóa |
| `seed(n)` | Cố định dãy ngẫu nhiên bằng một số nguyên để có thể lặp lại một lần chạy. Cùng một seed cho cùng các số trên mọi hệ điều hành. Nếu không đặt, mỗi lần chạy sẽ khác nhau |
| `clock()` `sqrt(x)` `floor(x)` | Thời gian CPU chương trình đã dùng (giây), căn bậc hai, làm tròn xuống |

Thời gian là số: số giây kể từ 1970-01-01 UTC. Cộng thêm giây để dời thời gian (`time() + 86400` là một ngày sau); để giữ nguyên giờ trên đồng hồ khi đổi giờ mùa hè, hãy đi qua một map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Dùng được thời gian từ năm 1970 đến 3000; ngoài khoảng đó là lỗi khi chạy (`parse_date` trả về `nil`).

### Tệp log

Mọi thứ đi qua màn hình trong lúc chạy cũng được ghi nguyên văn vào tệp log. Ngày giờ chỉ xuất hiện ở dòng start và dòng end.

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

| Nội dung được ghi | Hiển thị trong log |
|---|---|
| Đầu ra của `print()` | Giống trên màn hình |
| `input()` | Như trên màn hình, văn bản đã nhập nằm ngay sau lời nhắc: `Name: Minji` |
| Lỗi biên dịch, lỗi khi chạy | Giống trên màn hình (kể cả vết lời gọi) |
| `log(value, ...)` | Các giá trị trên một dòng. Không hiện trên màn hình, chỉ ghi vào log |
| Prompt gửi cho agent | `[ask] agent-name: prompt` — chỉ 100 ký tự đầu, theo sau là `…` nếu dài hơn (ký tự xuống dòng thành dấu cách) |
| Kết quả agent trả về | `[answer] agent-name: result` (đầy đủ) |
| `async ask` | Vẫn hai dòng đó kèm số thứ tự: `[ask #3] agent-name: prompt` khi bắt đầu, `[answer #3] agent-name: result` khi nó được chờ |

- Mỗi lần chạy bắt đầu bằng `# script-file-name` và `(yyyy-mm-dd hh:mm:ss start)`, kết thúc bằng `(yyyy-mm-dd hh:mm:ss end)`, ở giữa có các dòng trống. Dòng end vẫn được ghi ngay cả khi lần chạy kết thúc do lỗi.
- Bạn chỉ định tệp log bằng `--log path` khi khởi chạy. Nếu không, tệp log là tên script với `.myn` đổi thành `.log` (`a.myn` → `a.log`).
- Tệp không bị xóa trắng mỗi lần chạy; đầu ra mới được nối vào cuối.
- Tệp log mới chỉ chủ sở hữu đọc được, vì nó chứa prompt và câu trả lời. Log mặc định không được mở qua liên kết tượng trưng (nếu không, một liên kết bị cài bên cạnh script có thể chuyển đầu ra sang tệp khác); đường dẫn chỉ định bằng `--log` vẫn được theo dù là liên kết, nên `--log /dev/stderr` dùng được.
- Nếu không mở được tệp log, Mynah báo một lần rồi tiếp tục chạy mà không ghi log (khi đó gọi trực tiếp `log()` là lỗi khi chạy).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' kết thúc các tùy chọn: đối số tiếp theo là script dù nó bắt đầu bằng '-'
```

## 13. Agent

Khai báo các agent sẽ dùng bằng `agent` ở đầu tệp, và gọi chúng bằng `ask`.

```mynah
agent claude                                      # agent được khai báo đầu tiên là agent mặc định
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

| Loại | Lệnh được chạy | Cách nhận kết quả |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Đầu ra JSON; kiểu được truyền bằng `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Đầu ra chuẩn |
| `gemini` | Gemini CLI: `gemini -p prompt` | Đầu ra chuẩn |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Đầu ra chuẩn |
| `cli` | Bất kỳ chương trình nào khác: `cmd [args...] prompt` | Đầu ra chuẩn |

- Agent được khai báo trước mọi câu lệnh khác. Loại nào cũng hoạt động bằng cách chạy một chương trình dòng lệnh, không đi qua shell, nên prompt luôn an toàn dù chứa ký tự gì.
- Trên Windows, chương trình cài bằng npm (một tệp `.cmd`) được khởi chạy trực tiếp, không qua command prompt. Mọi tệp batch khác do command prompt chạy, với prompt được đặt trong dấu ngoặc kép để không ký tự nào trong đó hoạt động như một lệnh; prompt có xuống dòng không thể truyền cho tệp như vậy.
- Tùy chọn được viết dưới dạng giá trị nguyên văn (một chuỗi, `true`/`false`, hoặc một danh sách chuỗi). Dùng chung: `cmd` (tệp thực thi; bắt buộc với `cli`), `args` (đối số dòng lệnh bổ sung), `model`, `system` (system prompt), `dir` (thư mục làm việc). Chỉ dành cho `claude`: `tools` (các công cụ được phép), `permission`. `cli` không có tùy chọn `model`.
- Với các loại trả lời qua đầu ra chuẩn, `-> type` thêm một chỉ dẫn JSON Schema vào cuối prompt, và JSON được trích ra từ văn bản trả về. `system` được thêm vào đầu prompt.
- Nếu để trống tên trong `ask(name)` thì agent mặc định được dùng. Không được bỏ dấu ngoặc đơn.
- Nếu bỏ `-> type`, câu trả lời trả về dưới dạng chuỗi. Giá trị trả về được kiểm tra theo kiểu.
- Phần nằm trong `/* */` không phải chú thích mà là prompt. Nó có thể kéo dài nhiều dòng; các dòng trống ở đầu và cuối cùng phần thụt lề chung sẽ bị loại bỏ.
- `${expr}` trong prompt chèn giá trị vào vị trí đó (danh sách và map dưới dạng JSON). Viết `${` nguyên văn là `\$`, và `*/` không đóng khối là `\*/`.
- `ask` là một biểu thức nên dùng được ở bất cứ đâu: trong `let`, `if`, `return` hoặc đối số của hàm. Dùng `agent` ở chỗ cần một biểu thức là lỗi biên dịch.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Quy tắc | Chi tiết |
|---|---|
| `async ask(...)` | Khởi chạy agent và trả về ngay một giá trị đang chờ. Sau `async` chỉ có thể là một lời gọi `ask` |
| `await(value, ...)` | Chờ mọi giá trị đang chờ trong các đối số, kể cả những giá trị nằm trong danh sách và map |
| Dùng giá trị đang chờ | Phép số học, so sánh, `print`, `if`, truy cập theo chỉ số, cùng các hàm dựng sẵn và phương thức sẽ chờ nó rồi tiếp tục với kết quả |
| Di chuyển giá trị đang chờ | Phép gán, literal danh sách và map, đối số của hàm do bạn viết, `return`, `push`, `pop`, `shift` không chờ. `len(xs)` chỉ chờ khi chính `xs` là giá trị đang chờ |
| Lỗi | Agent thất bại hoặc câu trả lời không khớp `-> type` gây lỗi khi chạy tại chỗ giá trị được chờ |
| Chú thích kiểu | Giá trị đang chờ đi qua được chú thích kiểu của biến hoặc tham số; câu trả lời được kiểm tra theo `-> type` của chính ask khi nó về tới |
| Giới hạn | Tối đa 8 agent chạy cùng lúc; `async ask` tiếp theo sẽ chờ một agent kết thúc |
| Ask không dùng đến | Một ask không còn gì tham chiếu tới sẽ bị dừng khi GC giải phóng nó, và các ask vẫn đang chạy lúc script kết thúc sẽ bị dừng |
