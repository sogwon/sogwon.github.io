# Panduan Mynah

Ini panduan bagi yang baru pertama kali memakai Mynah. Ikuti berurutan dari atas.
Untuk sekadar mencari aturannya dengan cepat, lihat [referensi tata bahasa](grammar.md).

## 1. Bahasa seperti apa Mynah itu

Mynah adalah bahasa skrip kecil yang membuat **bertanya ke agen AI cukup dengan satu baris kode**.
Jawaban agen tidak datang sebagai prosa, melainkan sebagai nilai seperti angka, list, atau map yang siap dipakai dalam perhitungan dan kondisi.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Agen dipanggil dengan menjalankan program baris perintah yang terpasang di komputer Anda (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, dan sebagainya).
Mynah tidak mengurus kunci API; setiap program menangani login-nya sendiri.

## 2. Instalasi dan menjalankan untuk pertama kali

Yang Anda butuhkan hanya kompiler C.

```sh
cc -O2 -o mynah mynah.c -lm
```

Di Windows, build dengan GCC (MinGW) atau MSVC: `gcc -O2 -o mynah.exe mynah.c` atau `cl /O2 /std:c11 /utf-8 mynah.c`.

Atau unduh program siap pakai untuk Linux, macOS, atau Windows dari [halaman rilis](https://github.com/sogwon/mynah/releases).

Buat file bernama `hello.myn`:

```mynah
print("Hello, Mynah!")
```

Lalu jalankan.

```sh
./mynah hello.myn
```

Ada tiga aturan dasar.

- Tulis satu pernyataan per baris. Tidak ada titik koma.
- Dari `#` sampai akhir baris adalah komentar.
- Nama (variabel, fungsi) boleh ditulis dalam bahasa apa pun, tidak hanya dengan huruf bahasa Inggris.

## 3. Nilai dan variabel

Variabel dibuat dengan `let`.

```mynah
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # ubah nilainya
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetika dan perbandingan bekerja seperti yang Anda perkirakan.

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Untuk mengubah jenis sebuah nilai, panggil nama tipe seperti fungsi.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — nil jika tidak bisa dibaca sebagai angka
```

## 4. String

String ditulis di dalam tanda kutip ganda. Ekspresi di dalam `${ }` menaruh nilainya di tempat itu.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

Berikut alat string yang paling sering Anda pakai.

```mynah
let text = "crème,brûlée"
print(len(text))                     # 12 (jumlah karakter)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. List

List menyimpan nilai secara berurutan. Indeks dihitung dari 0.

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 adalah yang pertama dari belakang)
print(fruits[9])               # nil — slot yang tidak ada bernilai nil
fruits[0] = "grape"            # ubah nilai slot yang sudah ada
print(len(fruits), "pear" in fruits)
```

Untuk mengubah list, gunakan metode berbentuk `list.name(...)`.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # tambahkan di akhir                [3, 1, 2, 5]
queue.push([7, 1])         # tambahkan elemen-elemen list      [3, 1, 2, 5, 7, 1]
print(queue.pop())         # ambil dari akhir → 1
print(queue.shift())       # ambil dari depan → 3
queue.remove(5)            # hapus semua elemen yang nilainya 5
queue.sort()               # urutkan dari nilai terkecil
print(queue)               # [1, 2, 7]
```

Semua metode, beserta apa yang dikembalikannya, tercantum di [referensi tata bahasa](grammar.md).

## 6. Map

Map menyimpan kunci yang berpasangan dengan nilai. Kunci berupa teks literal diberi tanda kutip.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — kunci yang tidak ada bernilai nil
person["city"] = "Seoul"       # masukkan nilai (jika kuncinya sudah ada, nilainya berubah)
person["age"] += 1
print("age" in person, len(person))
```

**Nama tanpa tanda kutip adalah variabel.** Anda bisa menyimpan kunci di variabel lalu memakainya.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # nilai variabel 'subject', yaitu "math", menjadi kuncinya
print(grades[subject], grades["math"])     # 85 85
```

Metode map bernama sama dengan metode list.

```mynah
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # gabungkan map. Untuk kunci yang sama, nilai yang belakangan dipakai
settings.remove("bold")                    # hapus berdasarkan kunci
settings.remove(["missing_key", "color"])  # hapus beberapa kunci. Kunci yang tidak ada dilewati
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # urutkan berdasarkan kunci
print(scores)
scores.sort_by_value()         # urutkan berdasarkan nilai
print(scores)
print(list(scores))            # list kuncinya
```

## 7. Kondisi dan perulangan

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

`for` menelusuri rentang, list, map, atau string.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # map menelusuri kunci-kuncinya
```

`while` mengulang selama kondisinya benar. `break` keluar dari perulangan dan `continue` lanjut ke putaran berikutnya.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fungsi dan tipe

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Jika Anda menulis tipe pada parameter dan hasil, tipe itu diperiksa saat program berjalan. Bagian yang tidak diberi anotasi tidak diperiksa.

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

Notasi tipe lainnya tercantum di [referensi tata bahasa](grammar.md).

## 9. Bertanya ke agen

### Deklarasi

Deklarasikan agen yang Anda pakai **di bagian paling atas file**. Agen yang dideklarasikan pertama menjadi agen default.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # program lain apa pun
```

### Pemanggilan

Panggil dengan bentuk `ask(name) -> type /* prompt */`.

```mynah
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # diterima sebagai string
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # angka sungguhan, jadi bisa langsung dihitung

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Isi `/* */` bukan komentar, melainkan teks yang dikirim ke agen. Boleh lebih dari satu baris.
- `${expr}` di dalam teks diganti dengan nilainya. List dan map masuk sebagai JSON.

Membungkus pemanggilan dalam fungsi membuatnya praktis dipakai.

```mynah
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Bertanya ke beberapa agen sekaligus

Satu pemanggilan agen bisa makan waktu. Jika Anda menulis `async` di depan `ask`, agen mulai bekerja dan skrip Anda lanjut ke baris berikutnya tanpa menunggu. Mulai beberapa agen, lalu tunggu semuanya dengan `await`.

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # kedua agen bekerja bersamaan; tunggu keduanya di sini
print(len(pros), len(cons))      # mulai dari sini keduanya adalah list biasa
```

- Yang diberikan `async ask` adalah nilai yang belum tiba. Anda bisa menyimpannya di variabel, memasukkannya ke list, atau meneruskannya ke fungsi Anda sendiri, dan semua itu tidak menunggu.
- Begitu Anda benar-benar memakainya (menghitung dengannya, mencetaknya, mengujinya di `if`), Mynah menunggu jawabannya lebih dulu. Jadi lupa menulis `await` tidak memberi hasil yang salah; `await` berguna untuk menunggu beberapa nilai di satu tempat.
- `await` juga memeriksa isi list dan map. Untuk perulangan, kumpulkan nilai-nilai tertunda lalu await list-nya:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Agen yang mengubah file di folder yang sama pada waktu bersamaan bisa saling menimpa. Pakai `async` untuk membaca dan berpikir, atau beri tiap agen folder sendiri dengan opsi `dir`.

### Mencoba tanpa memasang apa pun

Repositori ini menyertakan agen tiruan. Pakailah untuk mencoba alurnya tanpa agen sungguhan.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Input, argumen, dan log

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # baca satu baris sebagai string
let age = int(input("Age: "))        # konversi agar bisa dipakai sebagai angka
log("received", name, age)           # tulis hanya ke file log, tidak ke layar
sleep(0.5)                           # jeda selama 0.5 detik
print(date())                        # "2026-12-21 14:05:09", tanggal dan waktu lokal
print(date("%Y/%m/%d"))              # "2026/12/21" (format strftime)
let started = time()                 # detik sejak 1970, dengan pecahan
print("took", time() - started, "s") # berbeda dari clock(), waktu menunggu ikut dihitung
let due = parse_date("2026-12-31")   # detik, atau nil jika bukan tanggal
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 Senin ... 7 Minggu
let dice = rand(1, 6)                # bilangan bulat dari 1 sampai 6
let team = ["A", "B", "C"]
team.shuffle()                       # urutan acak, langsung pada list-nya
print(team.pick())                   # satu elemen acak
```

Saat input habis, `input()` mengembalikan `nil`. Untuk membaca teks yang dikirim lewat pipe (`cat notes.txt | ./mynah count.myn`), baca sampai saat itu:

```mynah
let count = 0
let line = input()
while line != nil {                  # baris kosong adalah "", jadi tidak menghentikan perulangan
  count = count + 1
  line = input()
}
print("${count} lines")
```

Semua yang muncul di layar selama program berjalan **juga ditulis otomatis ke file log.**
File log dibuat di samping skrip dengan nama yang sama (`a.myn` → `a.log`), dan bisa diganti dengan `--log`.

## 11. Membebaskan variabel

Setelah selesai memakai nilai yang besar, Anda bisa menghapus variabelnya dengan `free`.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # mulai dari sini, 'lines' bukan lagi variabel
gc()                     # jika ingin memorinya langsung kembali
print(count)
```

Tanpa `free` pun, variabel yang dibuat di dalam blok hilang saat blok berakhir.

## 12. Menjalankan skrip dari Node.js atau Python

Untuk memakai skrip Mynah dari sebuah program, misalnya server web, gunakan paket Node.js dari npm atau paket Python dari PyPI.
Setiap skrip berjalan dalam proses `mynah`-nya sendiri. Paket ini memberinya input, mengumpulkan output-nya, mengubah kegagalan menjadi error, dan menghentikan skrip bersama agen yang dijalankannya.

```sh
npm install mynah-node      # Node.js 18 atau lebih baru
pip install mynah-python    # Python 3.8 atau lebih baru
```

Skrip membaca input-nya dengan `from_json(input())` dan mencetak hasilnya sebagai JSON di baris terakhir.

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

`stream` menyerahkan setiap baris begitu dicetak, dan `timeout` menghentikan skrip yang berjalan terlalu lama.
Teruskan apa yang dikirim pengguna sebagai input, jangan pernah sebagai kode. Untuk detailnya, lihat [paket Node.js](../node/README.md) dan [paket Python](../python/README.md).

## 13. Lihat juga

- [`examples/sample.myn`](../examples/sample.myn) — contoh rapor yang merangkum isi panduan ini dalam satu program
- [`examples/features.myn`](../examples/features.myn) — contoh singkat untuk tiap fitur
- [referensi tata bahasa](grammar.md) — semua aturan dirangkum dalam tabel
