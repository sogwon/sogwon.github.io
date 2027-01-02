# Mynah 가이드

Mynah를 처음 쓰는 사람을 위한 안내서입니다. 위에서부터 차례로 따라 하면 됩니다.
규칙만 빠르게 찾아보려면 [문법 정리](grammar.md)를 보세요.

## 1. Mynah는 어떤 언어인가

Mynah는 **AI 에이전트에게 묻는 일을 코드 한 줄로 쓰는** 작은 스크립트 언어입니다.
에이전트의 답을 글이 아니라 숫자, 리스트, 맵 같은 값으로 바로 받아서 계산과 조건에 씁니다.

```mynah
agent claude

let 리뷰 = "배송은 느렸지만 품질은 최고예요"
let 감정 = ask() -> ["긍정", "부정", "중립"] /* 이 리뷰의 감정은? ${리뷰} */
if 감정 == "긍정" { print("좋은 리뷰") }
```

에이전트는 컴퓨터에 설치된 명령줄 프로그램(Claude Code, Codex CLI, Gemini CLI, Antigravity CLI 등)을 실행하는 방식으로 부릅니다.
Mynah는 API 키를 다루지 않고, 로그인은 각 프로그램이 맡습니다.

## 2. 설치와 첫 실행

C 컴파일러만 있으면 됩니다.

```sh
cc -O2 -o mynah mynah.c -lm
```

Windows에서는 GCC(MinGW)나 MSVC로 빌드합니다: `gcc -O2 -o mynah.exe mynah.c` 또는 `cl /O2 /std:c11 /utf-8 mynah.c`.

또는 [릴리스 페이지](https://github.com/sogwon/mynah/releases)에서 Linux, macOS, Windows용으로 미리 빌드된 프로그램을 내려받습니다.

`안녕.myn` 파일을 만들고:

```mynah
print("안녕, Mynah!")
```

실행합니다.

```sh
./mynah 안녕.myn
```

기본 규칙은 세 가지입니다.

- 한 줄에 한 문장을 씁니다. 세미콜론은 없습니다.
- `#`부터 줄 끝까지는 주석입니다.
- 이름(변수, 함수)은 영문자뿐 아니라 한글 등 어느 언어의 글자로도 지을 수 있습니다.

## 3. 값과 변수

변수는 `let`으로 만듭니다.

```mynah
let 나이 = 29
let 키 = 171.5
let 이름 = "민지"
let 학생 = true
let 없음 = nil

나이 = 30            # 값 바꾸기
나이 += 1            # += -= *= /=
print(나이, 키, 이름, 학생, 없음)
```

계산과 비교는 익숙한 모양입니다.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

값의 종류를 바꿀 때는 유형 이름을 함수처럼 부릅니다.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + "살")      # 29살
print(int(7.9), bool(0))      # 7 true
print(number("글자"))         # nil — 숫자로 읽을 수 없으면 nil
```

## 4. 문자열

문자열은 큰따옴표로 적습니다. `${ }` 안에 식을 쓰면 그 자리에 값이 들어갑니다.

```mynah
let 이름 = "민지"
let 점수 = [90, 85]
print("이름: ${이름}, 평균: ${(점수[0] + 점수[1]) / 2}")
print("글자 그대로: \${이름}")
print("줄\n바꿈", "따옴표 \"안\"")
```

자주 쓰는 문자열 도구입니다.

```mynah
let 글 = "사과,배,감"
print(len(글))                       # 6 (글자 수)
print(split(글, ","))                # ["사과", "배", "감"]
print(string(["a", "b"], "-"))       # a-b
print("배" in 글)                    # true
for 글자 in "가나" { print(글자) }
print(list("가나"))                  # ["가", "나"]
```

## 5. 리스트

리스트는 값을 순서대로 담습니다. 자리 번호는 0부터 셉니다.

```mynah
let 과일 = ["사과", "배", "감"]
print(과일[0], 과일[-1])       # 사과 감  (-1은 뒤에서 첫 번째)
print(과일[9])                 # nil — 없는 자리는 nil
과일[0] = "포도"               # 있는 자리의 값 바꾸기
print(len(과일), "배" in 과일)
```

리스트를 바꿀 때는 `리스트.이름(...)` 모양의 메서드를 씁니다.

```mynah
let 줄 = [3, 1, 2]
줄.push(5)                 # 뒤에 더하기            [3, 1, 2, 5]
줄.push([7, 1])            # 리스트의 원소들을 잇기  [3, 1, 2, 5, 7, 1]
print(줄.pop())            # 뒤에서 빼기 → 1
print(줄.shift())          # 앞에서 빼기 → 3
줄.remove(5)               # 값이 5인 원소를 모두 빼기
줄.sort()                  # 작은 값부터 정렬
print(줄)                  # [1, 2, 7]
```

모든 메서드와 각 메서드가 돌려주는 값은 [문법 정리](grammar.md)에 있습니다.

## 6. 맵

맵은 키와 값을 짝지어 담습니다. 글자 키는 따옴표를 붙입니다.

```mynah
let 사람 = {"이름": "민지", "나이": 29}
print(사람["이름"])            # 민지
print(사람["주소"])            # nil — 없는 키는 nil
사람["도시"] = "서울"          # 넣기 (있는 키면 값을 바꾼다)
사람["나이"] += 1
print("나이" in 사람, len(사람))
```

**따옴표 없는 이름은 변수**입니다. 키를 변수에 담아 쓸 수 있습니다.

```mynah
let 과목 = "수학"
let 성적 = {"국어": 90, 과목: 85}     # 변수 '과목'의 값 "수학"이 키
print(성적[과목], 성적["수학"])       # 85 85
```

맵의 메서드는 리스트와 같은 이름입니다.

```mynah
let 설정 = {"색": "파랑", "크기": 10}
설정.push({"크기": 20, "굵게": true})      # 맵 합치기. 같은 키는 뒤의 값
설정.remove("굵게")                        # 키로 빼기
설정.remove(["없는키", "색"])              # 여러 키 빼기. 없는 키는 넘어간다
print(설정)                                # {"크기": 20}

let 점수 = {"민지": 90, "가람": 75, "하늘": 82}
점수.sort()                    # 키로 정렬
print(점수)
점수.sort_by_value()           # 값으로 정렬
print(점수)
print(list(점수))              # 키 목록
```

## 7. 조건과 반복

```mynah
let 점수 = 82
if 점수 >= 90 {
  print("우수")
} else if 점수 >= 80 {
  print("보통")
} else {
  print("노력")
}
```

`for`는 범위, 리스트, 맵, 문자열을 돕니다.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let 과일 = ["사과", "배"]
for 이름 in 과일 { print(이름) }
for i in 0..len(과일) { print(i, 과일[i]) }

let 값 = {"가": 1, "나": 2}
for 키 in 값 { print(키, 값[키]) }            # 맵은 키를 돈다
```

`while`은 조건이 참인 동안 반복합니다. `break`로 나가고 `continue`로 다음 차례로 넘어갑니다.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. 함수와 유형

```mynah
fn 더하기(a, b) {
  return a + b
}
print(더하기(1, 2))
```

인자와 결과에 유형을 적어 두면 실행 중에 검사합니다. 적지 않은 곳은 검사하지 않습니다.

```mynah
fn 평균(점수들: [number]) -> number {
  let 합 = 0
  for 점 in 점수들 { 합 += 점 }
  return 합 / len(점수들)
}

let 이름: string = "민지"
let 나이: int? = nil                  # int 또는 nil
print(평균([90, 85.5]), 이름, 나이)
```

그 밖의 유형 표기는 [문법 정리](grammar.md)에 있습니다.

## 9. 에이전트에게 묻기

### 선언

쓸 에이전트를 **파일 맨 위에** 선언합니다. 처음 선언한 것이 기본 에이전트입니다.

```mynah
agent claude                                             # Claude Code
agent 검토자 = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent 코덱스 = codex                                      # Codex CLI
agent 제미니 = gemini                                     # Gemini CLI
agent 안티그래비티 = antigravity                          # Antigravity CLI
agent 내것 = cli {cmd: "my-agent", args: ["--quiet"]}     # 그 밖의 프로그램
```

### 호출

`ask(이름) -> 유형 /* 프롬프트 */` 모양으로 부릅니다.

```mynah
agent claude

let 답 = ask() /* 바다가 파란 이유를 한 문장으로 */         # 문자열로 받는다
let 합 = ask() -> int /* 1부터 100까지 3의 배수의 합은? */
print(합 + 1)                                               # 진짜 숫자라서 바로 계산

let 일정 = ask(claude) -> [{시간: string, 장소: string}] /*
  다음 메모에서 일정을 뽑아줘.

  내일 10시 회의실 A, 오후 3시 카페
*/
for 항목 in 일정 { print(항목["시간"], 항목["장소"]) }
```

- `/* */` 안은 주석이 아니라 에이전트에게 보낼 글입니다. 여러 줄을 쓸 수 있습니다.
- 글 안의 `${식}`은 값으로 바뀝니다. 리스트와 맵은 JSON으로 들어갑니다.

함수로 감싸 두면 쓰기 편합니다.

```mynah
agent claude

fn 요약(글: string) -> [string] {
  return ask() -> [string] /*
    다음 글의 핵심을 세 줄 이내로 뽑아줘.

    ${글}
  */
}
```

### 여러 에이전트에게 한꺼번에 묻기

에이전트 호출 한 번은 시간이 꽤 걸릴 수 있습니다. `ask` 앞에 `async`를 적으면 에이전트가 일을 시작하고, 스크립트는 기다리지 않고 다음 줄로 넘어갑니다. 여러 개를 시작해 놓고 `await`로 한꺼번에 기다리면 됩니다.

```mynah
agent claude

let 장점 = async ask() -> [string] /* 재택근무의 장점 세 가지 */
let 단점 = async ask() -> [string] /* 재택근무의 단점 세 가지 */
await(장점, 단점)                # 두 에이전트가 동시에 일한다. 여기서 둘 다 기다린다
print(len(장점), len(단점))      # 여기부터는 보통 리스트
```

- `async ask`가 돌려주는 것은 아직 도착하지 않은 값입니다. 변수에 담거나, 리스트에 넣거나, 직접 만든 함수에 넘길 수 있고, 그러는 동안에는 기다리지 않습니다.
- 실제로 쓰는 순간(계산하거나, 출력하거나, `if`로 검사할 때) Mynah가 먼저 답을 기다립니다. 그래서 `await`를 빠뜨려도 틀린 결과가 나오지는 않습니다. `await`는 여러 개를 한자리에서 기다리려고 쓰는 것입니다.
- `await`는 리스트와 맵 안도 살핍니다. 반복문에서는 아직 오지 않은 값들을 모아 두었다가 그 리스트를 기다리면 됩니다:

```mynah
let 설명들 = []
for 주제 in ["리스트", "맵", "문자열"] {
  설명들.push(async ask() /* ${주제}에 대해 한 문장으로 설명해줘 */)
}
await(설명들)
for 설명 in 설명들 { print(설명) }
```

- 같은 폴더의 파일을 동시에 고치는 에이전트들은 서로의 작업을 덮어쓸 수 있습니다. `async`는 읽고 생각하는 일에 쓰거나, `dir` 옵션으로 에이전트마다 폴더를 따로 주면 됩니다.

### 설치 없이 시험하기

저장소에 가짜 에이전트가 들어 있습니다. 진짜 에이전트 없이 흐름을 시험할 때 씁니다.

```mynah
agent 모의 = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* 아무 숫자 */)
```

## 10. 입력, 인자, 로그

```mynah
let 인자 = args()                    # ./mynah 파일.myn 가 3  →  ["가", "3"]
let 이름 = input("이름: ")           # 한 줄을 문자열로 입력받기
let 나이 = int(input("나이: "))      # 숫자는 바꿔서 쓴다
log("받은 값", 이름, 나이)           # 화면 없이 로그 파일에만 남기기
sleep(0.5)                           # 0.5초 멈춤
print(date())                        # "2026-12-21 14:05:09", 현지 날짜와 시각
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime 형식)
let 시작 = time()                    # 1970년부터 지난 초, 소수점 아래 포함
print("걸린 시간", time() - 시작, "초") # clock()과 달리 기다린 시간도 포함
let 기한 = parse_date("2026-12-31")  # 초. 날짜가 아니면 nil
print(date("%m/%d", 기한), floor((기한 - time()) / 86400), "일 남음")
print(datetime()["weekday"])         # 1 월요일 ... 7 일요일
let 주사위 = rand(1, 6)              # 1부터 6까지의 정수
let 팀 = ["가", "나", "다"]
팀.shuffle()                         # 그 자리에서 무작위로 섞기
print(팀.pick())                     # 무작위로 하나 고르기
```

입력이 끝나면 `input()`은 `nil`을 돌려줍니다. 파이프로 넘긴 글(`cat 메모.txt | ./mynah 세기.myn`)은 그때까지 읽으면 됩니다:

```mynah
let 개수 = 0
let 줄 = input()
while 줄 != nil {                     # 빈 줄은 ""라서 반복이 멈추지 않는다
  개수 = 개수 + 1
  줄 = input()
}
print("${개수}줄")
```

실행하는 동안 화면에 나온 것은 **로그 파일에도 자동으로 남습니다.**
로그 파일은 스크립트 옆에 같은 이름으로 생기고(`a.myn` → `a.log`), `--log`로 바꿀 수 있습니다.

## 11. 변수 해제

큰 값을 다 썼으면 `free`로 변수를 없앨 수 있습니다.

```mynah
let 로그 = []
for i in 0..1000 { 로그.push("줄 ${i}") }
let 개수 = len(로그)
free 로그                # 여기서부터 '로그'는 없는 변수
gc()                     # 바로 메모리를 돌려받고 싶을 때
print(개수)
```

`free`를 쓰지 않아도 블록 안에서 만든 변수는 블록이 끝나면 사라집니다.

## 12. Node.js나 Python에서 스크립트 실행하기

웹 서버 같은 프로그램에서 Mynah 스크립트를 쓰려면 npm의 Node.js 패키지나 PyPI의 Python 패키지를 씁니다.
스크립트는 저마다 따로 `mynah` 프로세스로 돕니다. 패키지가 입력을 넘기고, 출력을 모으고, 실패를 오류로 바꾸고, 스크립트를 그것이 띄운 에이전트와 함께 멈춥니다.

```sh
npm install mynah-node      # Node.js 18 이상
pip install mynah-python    # Python 3.8 이상
```

스크립트는 `from_json(input())`으로 입력을 읽고, 결과를 마지막 줄에 JSON으로 출력합니다.

```mynah
agent claude

let 요청 = from_json(input())
print(to_json(ask(claude) -> {"요약": string, "태그": [string]} /* 요약해 줘: ${요청["글"]} */))
```

```js
const { run } = require('mynah-node');
const { 요약, 태그 } = (await run('요약.myn', { input: { 글 } })).json();
```

```python
import mynah
요약 = mynah.run("요약.myn", input={"글": 글}).json()["요약"]
```

`stream`은 출력되는 대로 한 줄씩 넘겨 주고, `timeout`은 너무 오래 도는 스크립트를 멈춥니다.
사용자가 보낸 것은 입력으로 넘기고, 코드로는 절대 넘기지 마세요. 자세한 것은 [Node.js 패키지](../node/README.md)와 [Python 패키지](../python/README.md)를 보세요.

## 13. 더 보기

- [`examples/sample.myn`](../examples/sample.myn) — 이 가이드의 내용을 한 프로그램에 모은 성적표 예제
- [`examples/features.myn`](../examples/features.myn) — 기능별 짧은 예
- [문법 정리](grammar.md) — 모든 규칙을 표로 모은 문서
