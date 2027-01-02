# Panduan Mynah

Ini ialah panduan untuk orang yang baru pertama kali menggunakan Mynah. Ikuti mengikut urutan dari atas.
Untuk menyemak peraturan sahaja dengan cepat, lihat [rujukan tatabahasa](grammar.md).

## 1. Bahasa jenis apakah Mynah

Mynah ialah bahasa skrip kecil yang membolehkan anda **bertanya kepada ejen AI dengan satu baris kod**.
Jawapan ejen tidak tiba sebagai teks biasa tetapi sebagai nilai seperti nombor, senarai atau peta, sedia digunakan dalam pengiraan dan syarat.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Ejen dipanggil dengan menjalankan atur cara baris perintah yang dipasang pada komputer anda (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI dan sebagainya).
Mynah tidak mengendalikan kunci API; setiap atur cara menguruskan log masuknya sendiri.

## 2. Pemasangan dan larian pertama

Anda hanya memerlukan pengkompil C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Pada Windows, bina dengan GCC (MinGW) atau MSVC: `gcc -O2 -o mynah.exe mynah.c` atau `cl /O2 /std:c11 /utf-8 mynah.c`.

Atau muat turun atur cara siap bina untuk Linux, macOS atau Windows dari [halaman keluaran](https://github.com/sogwon/mynah/releases).

Cipta fail bernama `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Kemudian jalankannya.

```sh
./mynah hello.myn
```

Ada tiga peraturan asas.

- Tulis satu pernyataan pada setiap baris. Tiada koma bernoktah.
- Dari `#` hingga hujung baris ialah komen.
- Nama (pemboleh ubah, fungsi) boleh ditulis dalam apa-apa bahasa, bukan hanya dengan huruf Inggeris.

## 3. Nilai dan pemboleh ubah

Pemboleh ubah dicipta dengan `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # tukar nilai
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetik dan perbandingan berfungsi seperti yang anda jangkakan.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Untuk menukar jenis sesuatu nilai, panggil nama jenis seperti fungsi.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil apabila tidak dapat dibaca sebagai nombor
```

## 4. Rentetan

Rentetan ditulis dalam tanda petikan berganda. Ungkapan di dalam `${ }` meletakkan nilainya di tempat itu.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Inilah alat rentetan yang paling kerap anda gunakan.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (bilangan aksara)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Senarai

Senarai menyimpan nilai mengikut urutan. Indeks dikira dari 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 ialah yang pertama dari hujung)
print(fruits[9])               # nil — slot yang tidak wujud ialah nil
fruits[0] = "grape"            # tukar nilai slot yang sedia ada
print(len(fruits), "pear" in fruits)
```

Untuk mengubah senarai, gunakan kaedah berbentuk `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # tambah di hujung                     [3, 1, 2, 5]
queue.push([7, 1])         # tambah unsur-unsur sebuah senarai    [3, 1, 2, 5, 7, 1]
print(queue.pop())         # buang dari hujung → 1
print(queue.shift())       # buang dari depan → 3
queue.remove(5)            # buang setiap unsur yang nilainya 5
queue.sort()               # isih dari nilai terkecil
print(queue)               # [1, 2, 7]
```

Setiap kaedah, bersama apa yang dikembalikannya, disenaraikan dalam [rujukan tatabahasa](grammar.md).

## 6. Peta

Peta (map) menyimpan kunci yang dipasangkan dengan nilai. Kunci teks literal ditulis dalam tanda petikan.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — kunci yang tiada ialah nil
person["city"] = "Seoul"       # masukkan nilai (jika kunci wujud, nilainya berubah)
person["age"] += 1
print("age" in person, len(person))
```

**Nama tanpa tanda petikan ialah pemboleh ubah.** Anda boleh menyimpan kunci dalam pemboleh ubah dan menggunakannya.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # nilai pemboleh ubah 'subject', iaitu "math", menjadi kunci
print(grades[subject], grades["math"])     # 85 85
```

Kaedah peta mempunyai nama yang sama dengan kaedah senarai.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # gabungkan peta. Untuk kunci yang sama, nilai yang kemudian digunakan
settings.remove("bold")                    # buang mengikut kunci
settings.remove(["missing_key", "color"])  # buang beberapa kunci. Kunci yang tiada dilangkau
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # isih mengikut kunci
print(scores)
scores.sort_by_value()         # isih mengikut nilai
print(scores)
print(list(scores))            # senarai kunci
```

## 7. Syarat dan gelung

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

`for` melalui julat, senarai, peta atau rentetan.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # peta dilalui mengikut kuncinya
```

`while` mengulang selagi syarat benar. `break` keluar dari gelung dan `continue` beralih ke pusingan seterusnya.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fungsi dan jenis

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Jika anda menulis jenis pada parameter dan hasil, jenis itu disemak semasa larian. Tempat yang tidak dianotasi tidak disemak.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int atau nil
print(average([90, 85.5]), name, age)
```

Notasi jenis yang lain disenaraikan dalam [rujukan tatabahasa](grammar.md).

## 9. Bertanya kepada ejen

### Pengisytiharan

Isytiharkan ejen yang anda gunakan **di bahagian atas fail**. Ejen pertama yang diisytiharkan ialah ejen lalai.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # mana-mana atur cara lain
```

### Panggilan

Panggil dalam bentuk `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # diterima sebagai rentetan
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # nombor sebenar, jadi anda boleh terus mengira

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Kandungan di dalam `/* */` bukan komen tetapi teks yang dihantar kepada ejen. Teks itu boleh merangkumi beberapa baris.
- `${expr}` di dalam teks digantikan dengan nilainya. Senarai dan peta dimasukkan sebagai JSON.

Membalut panggilan dalam fungsi menjadikannya mudah digunakan.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Bertanya kepada beberapa ejen serentak

Satu panggilan ejen boleh mengambil masa. Jika anda menulis `async` di hadapan `ask`, ejen bermula dan skrip anda terus ke baris seterusnya tanpa menunggu. Mulakan beberapa ejen, kemudian tunggu kesemuanya dengan `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # kedua-dua ejen bekerja serentak; tunggu kedua-duanya di sini
print(len(pros), len(cons))      # dari sini kedua-duanya senarai biasa
```

- Apa yang diberikan oleh `async ask` ialah nilai yang belum tiba. Anda boleh menyimpannya dalam pemboleh ubah, memasukkannya ke dalam senarai, atau menghantarnya kepada fungsi anda sendiri, dan semua itu tidak menunggu.
- Sebaik sahaja anda benar-benar menggunakannya (mengira dengannya, mencetaknya, mengujinya dalam `if`), Mynah menunggu jawapannya dahulu. Jadi terlupa `await` tidak memberikan hasil yang salah; `await` adalah untuk menunggu beberapa nilai di satu tempat.
- `await` juga melihat ke dalam senarai dan peta. Bagi gelung, kumpulkan nilai tertunda itu dan tunggu senarainya:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Ejen yang mengubah fail dalam folder yang sama pada masa yang sama boleh saling menimpa. Gunakan `async` untuk membaca dan berfikir, atau berikan setiap ejen foldernya sendiri dengan pilihan `dir`.

### Mencuba tanpa memasang apa-apa

Repositori ini menyertakan ejen olok-olok (mock). Gunakannya untuk mencuba aliran kerja tanpa ejen sebenar.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Input, argumen dan log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # baca satu baris sebagai rentetan
let age = int(input("Age: "))        # tukar untuk digunakan sebagai nombor
log("received", name, age)           # tulis ke fail log sahaja, bukan ke skrin
sleep(0.5)                           # jeda selama 0.5 saat
print(date())                        # "2026-12-21 14:05:09", tarikh dan masa tempatan
print(date("%Y/%m/%d"))              # "2026/12/21" (format strftime)
let started = time()                 # saat sejak 1970, dengan pecahan
print("took", time() - started, "s") # tidak seperti clock(), masa menunggu turut dikira
let due = parse_date("2026-12-31")   # saat, atau nil jika bukan tarikh
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 Isnin ... 7 Ahad
let dice = rand(1, 6)                # integer dari 1 hingga 6
let team = ["A", "B", "C"]
team.shuffle()                       # tertib rawak, terus pada senarai
print(team.pick())                   # satu elemen rawak
```

Apabila input habis, `input()` memulangkan `nil`. Untuk membaca teks yang dihantar melalui paip (`cat notes.txt | ./mynah count.myn`), baca sehingga itu:

```mynah
let count = 0
let line = input()
while line != nil {                  # baris kosong ialah "", jadi ia tidak menghentikan gelung
  count = count + 1
  line = input()
}
print("${count} lines")
```

Semua yang muncul pada skrin semasa larian **juga ditulis ke fail log secara automatik.**
Fail log dicipta di sebelah skrip dengan nama yang sama (`a.myn` → `a.log`), dan anda boleh menukarnya dengan `--log`.

## 11. Membebaskan pemboleh ubah

Apabila anda selesai dengan nilai yang besar, anda boleh membuang pemboleh ubah itu dengan `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # mulai dari sini, 'lines' bukan lagi pemboleh ubah
gc()                     # apabila anda mahu memori dikembalikan serta-merta
print(count)
```

Walaupun tanpa `free`, pemboleh ubah yang dicipta di dalam blok hilang apabila blok itu tamat.

## 12. Menjalankan skrip dari Node.js atau Python

Untuk menggunakan skrip Mynah daripada sebuah program, contohnya pelayan web, gunakan pakej Node.js daripada npm atau pakej Python daripada PyPI.
Setiap skrip berjalan dalam proses `mynah` tersendiri. Pakej itu menghantar input kepadanya, mengumpul outputnya, menukar kegagalan menjadi ralat, dan menghentikan skrip bersama ejen yang dimulakannya.

```sh
npm install mynah-node      # Node.js 18 atau lebih baharu
pip install mynah-python    # Python 3.8 atau lebih baharu
```

Skrip membaca inputnya dengan `from_json(input())` dan mencetak hasilnya sebagai JSON pada baris terakhir.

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

`stream` menyerahkan setiap baris sebaik sahaja ia dicetak, dan `timeout` menghentikan skrip yang berjalan terlalu lama.
Hantar apa yang dihantar pengguna sebagai input, jangan sekali-kali sebagai kod. Untuk butiran, lihat [pakej Node.js](../node/README.md) dan [pakej Python](../python/README.md).

## 13. Lihat juga

- [`examples/sample.myn`](../examples/sample.myn) — contoh kad laporan yang menghimpunkan kandungan panduan ini dalam satu atur cara
- [`examples/features.myn`](../examples/features.myn) — contoh ringkas bagi setiap ciri
- [rujukan tatabahasa](grammar.md) — semua peraturan dikumpulkan dalam jadual
