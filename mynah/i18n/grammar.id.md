# Tata bahasa Mynah

Ini tata bahasa lengkap bahasa Mynah. Jika Anda baru, mulailah dari [panduan](guide.md). Instalasi, cara menjalankan, dan catatan tentang implementasi ada di [README](../README.md).

## 1. Aturan dasar

- Satu pernyataan per baris, tanpa titik koma. Blok memakai `{ }`.
- Komentar berlaku dari `#` sampai akhir baris.
- Identifier boleh ditulis dalam bahasa apa pun, tidak hanya dengan huruf bahasa Inggris.
- Pemanggilan selalu memakai tanda kurung: `f(x)`, `print(a, b)`, `ask()`.
- Tanda kurung, blok, anotasi tipe, dan string di dalam `${expr}` bisa disarangkan hingga 256 tingkat; lebih dalam dari itu adalah error kompilasi.

## 2. Kata tercadang

| Kelompok | Kata tercadang |
|---|---|
| Deklarasi dan pembebasan | `agent` `let` `fn` `free` |
| Alur | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Pemanggilan | `ask` `async` `print` |
| Nilai | `true` `false` `nil` |
| Logika | `and` `or` `not` |
| Tipe | `int` `number` `string` `bool` `any` `list` `map` |

Kata tercadang tidak bisa dipakai sebagai nama variabel atau fungsi, juga tidak sebagai kunci map.

## 3. Nilai

| Jenis | Notasi |
|---|---|
| Angka | `42`, `3.5`, `-1` |
| String | `"text"` — `${expr}` menyisipkan nilai; `${` literal ditulis `\$` |
| Boolean, kosong | `true`, `false`, `nil` |
| List | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Fungsi | Fungsi first-class yang dideklarasikan dengan `fn` (tanpa closure) |

Kunci map adalah ekspresi biasa. Kunci berupa teks literal diberi tanda kutip, dan nama tanpa tanda kutip dibaca sebagai variabel: pada `{subject: 85}` kuncinya adalah nilai variabel `subject`. Nilai yang bisa menjadi kunci adalah string, angka, dan boolean.

## 4. Variabel

```mynah
let x = 1
let name: string = "Minji"     # anotasi tipe bersifat opsional
x = 2
x += 1                         # += -= *= /=
free x                         # bebaskan. free a, b juga bisa
```

- `free` memutus hubungan antara variabel dan nilainya. Memorinya diambil kembali pada GC berikutnya jika tidak ada lagi yang merujuk ke nilai itu.
- Memakai variabel yang sudah dibebaskan adalah error (error kompilasi untuk variabel lokal, error runtime untuk variabel global). Mendeklarasikannya lagi dengan `let` membuatnya bisa dipakai kembali.
- Variabel lokal hanya bisa dibebaskan di dalam blok tempat ia dideklarasikan. Variabel global bisa dibebaskan di mana saja.
- Fungsi tidak bisa dibebaskan.
- Tanpa `free` pun, variabel lokal hilang saat bloknya berakhir.

## 5. Operator

| Kelompok | Operator |
|---|---|
| Aritmetika | `+` `-` `*` `/` `%`, `-` unary |
| Penggabungan string | `"a" + value` |
| Perbandingan | `==` `!=` `<` `<=` `>` `>=` |
| Logika | `and` `or` `not` |
| Keanggotaan | `value in list`, `key in map`, `character in string` |

- `==` dan `!=` membandingkan isi list dan map (pada map, urutan kunci tidak berpengaruh).
- `+` dan `-` tidak bisa dipakai pada list dan map. Keduanya hanya diubah lewat metode.

## 6. Akses dengan kurung siku

Isi kurung siku adalah ekspresi biasa. Untuk list tulis indeksnya (mulai dari 0), untuk map tulis kuncinya.

```mynah
m["name"]                      # teks "name" adalah kuncinya
xs[0]   xs[-1]                 # angka apa adanya
m[key_var]   xs[i]   xs[i + 1] # nilai variabel atau ekspresi
m["name"] = "value"            # menulis. += dan sejenisnya juga bisa
```

- `m[name]` memakai nilai variabel `name` sebagai kunci. Kunci berupa teks literal diberi tanda kutip.
- Tidak ada notasi `m.name`. `${ }` tidak dipakai di posisi kunci (`${ }` hanya dipakai di dalam string dan prompt).
- Membaca slot yang tidak ada menghasilkan `nil`, baik pada list maupun map: `xs[99]`, `m["missing_key"]`. Memasukkan nilai ke slot list yang tidak ada (`xs[99] = 1`) adalah error; untuk menambah di akhir, gunakan `xs.push(value)`.
- Anda tidak bisa mengambil satu karakter dari string dengan kurung siku. Gunakan `for character in string` atau `list(string)`.

## 7. Kontrol alur

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # rentang
for x in a_list { ... }
for k in a_map { ... }         # menelusuri kunci-kuncinya
for c in "string" { ... }      # menelusuri karakter-karakternya
break
continue
```

## 8. Fungsi

```mynah
fn add(a: int, b: int) -> int {        # anotasi tipe bersifat opsional
  return a + b
}
print(add(1, 2))
```

## 9. Anotasi tipe

| Notasi | Arti |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Tipe dasar |
| `[T]` | List berisi T |
| `{key: T, ...}` | Map yang memiliki kunci-kunci itu. Kunci ditulis sebagai nama polos: `{name: string}`. Hanya kunci yang tidak bisa ditulis sebagai nama yang diberi tanda kutip: `{"final score": int}` |
| `["a", "b"]` | Salah satu dari string ini (tulis minimal dua) |
| `T?` | T atau `nil` |

- Tipe ditulis pada `let name: type`, pada parameter fungsi dan `-> return type`, serta pada `ask(...) -> type`.
- Hanya bagian yang Anda beri anotasi yang diperiksa saat program berjalan.
- Tidak ada notasi `"a"|"b"`.

## 10. Konversi tipe

Memanggil nama tipe seperti fungsi mengonversi nilai ke tipe itu.

| Pemanggilan | Hasil |
|---|---|
| `string(value)` | Nilainya sebagai teks. `string(29)` → `"29"` |
| `string(list, separator)` | Elemen-elemennya digabung dengan pemisah. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Sebagai angka. String yang tidak bisa dibaca menghasilkan `nil`; `true`/`false` menghasilkan `1`/`0` |
| `int(value)` | Sebagai bilangan bulat, dengan membuang bagian pecahannya. `int("-2.9")` → `-2` |
| `bool(value)` | Hanya `nil` dan `false` yang `false`; selain itu semuanya `true` (`0` dan `""` juga `true`) |
| `list(value)` | List disalin, string menjadi karakter-karakternya, map menjadi kunci-kuncinya |
| `map(value)` | Map disalin, list berbentuk `[[key, value], ...]` menjadi map |

- Nilai dari jenis yang tidak bisa dikonversi (`number([1])`, `list(3)`, dan sebagainya) adalah error runtime.
- Salinannya dangkal (shallow).
- `any` tidak punya fungsi konversi. Menulis nama tipe saja, tanpa tanda kurung, adalah error kompilasi.

## 11. Metode list dan map

Metode hanya dipanggil dengan bentuk `target.name(args)`. Semuanya, kecuali `pick`, mengubah target secara langsung.

| Pemanggilan | Kegunaan | Mengembalikan |
|---|---|---|
| `xs.push(value)` | Menambahkan di akhir | `xs` |
| `xs.push(list)` | Menambahkan elemen-elemennya di akhir | `xs` |
| `m.push(map)` | Menggabungkan map. Untuk kunci yang sama, nilai dari map yang belakangan dipakai | `m` |
| `xs.remove(value)` | Menghapus semua elemen yang sama dengan nilai itu | `xs` |
| `xs.remove([value, ...])` | Menghapus semua nilai yang ada di list | `xs` |
| `m.remove(key)` | Menghapus pasangan kunci:nilai berdasarkan kunci | `m` |
| `m.remove([key, ...])` | Menghapus kunci-kunci yang ada di list | `m` |
| `xs.sort()` | Mengurutkan berdasarkan nilai | `xs` |
| `m.sort()` | Mengurutkan berdasarkan kunci | `m` |
| `m.sort_by_value()` | Mengurutkan berdasarkan nilai (sama seperti `sort()` pada list) | `m` |
| `xs.shift()` | Mengambil dari depan (khusus list) | Nilai yang diambil (`nil` jika kosong) |
| `xs.pop()` | Mengambil dari akhir (khusus list) | Nilai yang diambil (`nil` jika kosong) |
| `xs.shuffle()` | Mengacak urutan elemen (khusus list) | `xs` |
| `xs.pick()` | Satu elemen acak. List tidak berubah (khusus list) | Elemen itu (`nil` jika kosong) |

- Nama yang sama melakukan hal yang sama pada list dan map: `push` menambah, `remove` menghapus, `sort` mengurutkan.
- Satu-satunya cara memasukkan satu pasangan kunci:nilai ke map adalah `m["key"] = value`. Tidak ada `m.set` atau `m.add`.
- Semua metode selain `shift`, `pop`, dan `pick` mengembalikan targetnya, jadi pemanggilan bisa dirangkai: `m.push({"a": 1}).remove("b")`.
- Jika `push` atau `remove` diberi list, elemen di dalamnya selalu diproses satu per satu. Untuk memperlakukan list itu sendiri sebagai satu elemen, bungkus sekali lagi: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` melewati begitu saja nilai yang tidak ada, kunci yang tidak ada, dan nilai yang tidak bisa menjadi kunci (`nil` dan sebagainya). Dalam argumen metode, kunci adalah nilai, jadi tulis sebagai string: `m.remove("name")`.
- Urutan pengurutannya adalah boolean < angka < string < lainnya, dan nilai yang sama mempertahankan urutan aslinya. `nil`, list, map, dan fungsi berkumpul di akhir dalam urutan aslinya.
- Hanya metode-metode ini yang boleh mengikuti titik. Nama metode bukan kata tercadang, jadi bisa dipakai sebagai nama variabel.
- Dapatkan list kunci sebuah map dengan `list(m)`.

Kasus yang merupakan error runtime:

| Pemanggilan | Error runtime |
|---|---|
| `push` | Targetnya bukan list maupun map; map diberi nilai yang bukan map |
| `remove` `sort` `sort_by_value` | Targetnya bukan list maupun map |
| `shift` `pop` `shuffle` `pick` | Targetnya bukan list |

Nama metode yang tidak dikenal, jumlah argumen yang salah, dan `xs.shift` tanpa tanda kurung adalah error kompilasi.

## 12. Fungsi bawaan

| Fungsi | Kegunaan |
|---|---|
| `print(value, ...)` | Mencetak nilai-nilai dalam satu baris |
| `len(value)` | Jumlah karakter dalam string, jumlah elemen dalam list atau map |
| `type(value)` | Nama tipe sebagai string |
| `split(string, separator)` | List berisi potongan-potongan string |
| `args()` | Argumen yang ditulis setelah nama skrip saat dijalankan (list berisi string) |
| `input()`, `input(prompt text)` | Membaca satu baris saat program berjalan, sebagai string tanpa pemisah baris. Baris kosong adalah `""`; di akhir input, `nil` |
| `log(value, ...)` | Menulis satu baris hanya ke file log, tanpa mencetaknya ke layar |
| `sleep(seconds)` | Berhenti sejenak selama itu. Pecahan diperbolehkan |
| `await(value, ...)` | Menunggu setiap `async ask` yang tertunda di antara nilai-nilai itu, termasuk yang ada di dalam list dan map. Mengembalikan `nil` |
| `to_json(value)`, `from_json(string)` | Mengonversi ke JSON, membaca JSON |
| `gc()` | Langsung menjalankan GC |
| `time()` | Waktu saat ini dalam detik sejak 1970-01-01 UTC, dengan pecahan. Tetap berjalan selama `sleep` dan `ask`, jadi gunakan ini untuk mengukur lamanya sesuatu |
| `date()`, `date(format)`, `date(format, time)` | Tanggal dan waktu lokal sebagai string, saat ini atau pada waktu tersebut (dalam detik, seperti dari `time()`): `"2026-12-21 14:05:09"`. Formatnya memakai konversi strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` tidak diperbolehkan) |
| `datetime()`, `datetime(time)` | Tanggal dan waktu lokal yang dipecah menjadi map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` bernilai 1 (Senin) sampai 7 (Minggu); `yearday` bernilai 1 pada 1 Januari |
| `timestamp(map)` | Kebalikan dari `datetime`: dari map ke detik. `year` wajib; `month` dan `day` secara default 1, sisanya 0. Nilai di luar rentang diteruskan ke satuan berikutnya: `"month": 13` adalah Januari tahun berikutnya. `weekday` dan `yearday` diabaikan; kunci lain apa pun adalah error |
| `parse_date(string)` | Membaca `"2026-12-22"`, `"2026-12-22 14:05"`, atau `"2026-12-22 14:05:09"` (`T` sebagai pengganti spasi juga bisa) sebagai waktu lokal dan mengembalikan detiknya. `nil` jika teksnya berbentuk lain atau menyebut hari yang tidak ada |
| `rand()`, `rand(a, b)` | Angka acak dari 0 sampai 1 (tidak termasuk 1); bilangan bulat acak dari `a` sampai `b`, keduanya termasuk. Bukan untuk kata sandi atau kunci |
| `seed(n)` | Menetapkan urutan acak dengan sebuah bilangan bulat, agar suatu eksekusi bisa diulang. Seed yang sama memberi angka yang sama di setiap OS. Tanpa ini, setiap eksekusi berbeda |
| `clock()` `sqrt(x)` `floor(x)` | Waktu CPU yang dipakai program (detik), akar kuadrat, pembulatan ke bawah |

Waktu adalah angka: detik sejak 1970-01-01 UTC. Tambahkan detik untuk menggeser waktu (`time() + 86400` adalah satu hari kemudian); untuk mempertahankan jam yang sama saat melewati pergantian waktu musim panas, gunakan map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Waktu dari tahun 1970 sampai 3000 bisa dipakai; selain itu adalah error runtime (`parse_date` mengembalikan `nil`).

### File log

Semua yang lewat di layar selama program berjalan juga ditulis apa adanya ke file log. Tanggal dan waktu hanya muncul di baris start dan end.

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

| Yang dicatat | Tampilannya di log |
|---|---|
| Output `print()` | Sama seperti di layar |
| `input()` | Seperti di layar, teks yang dimasukkan tepat setelah prompt: `Name: Minji` |
| Error kompilasi, error runtime | Sama seperti di layar (termasuk jejak pemanggilan) |
| `log(value, ...)` | Nilai-nilainya dalam satu baris. Tidak tampil di layar, hanya dicatat di log |
| Prompt yang dikirim ke agen | `[ask] agent-name: prompt` — hanya 100 karakter pertama, diikuti `…` jika lebih panjang (baris baru menjadi spasi) |
| Hasil yang dikembalikan agen | `[answer] agent-name: result` (lengkap) |
| `async ask` | Dua baris yang sama dengan nomor urut: `[ask #3] agent-name: prompt` saat dimulai, `[answer #3] agent-name: result` saat ditunggu |

- Setiap kali dijalankan, log diawali `# script-file-name` dan `(yyyy-mm-dd hh:mm:ss start)` lalu diakhiri `(yyyy-mm-dd hh:mm:ss end)`, dengan baris kosong di antaranya. Baris end tetap ditulis meskipun program berakhir dengan error.
- File log ditentukan dengan `--log path` saat menjalankan. Jika tidak, namanya adalah nama skrip dengan `.myn` diganti `.log` (`a.myn` → `a.log`).
- File tidak dikosongkan setiap kali dijalankan; output baru ditambahkan di akhir.
- File log baru hanya bisa dibaca pemiliknya, karena berisi prompt dan jawaban. Log default tidak dibuka melalui symbolic link (jika dibuka, link yang ditanam di sebelah skrip bisa mengalihkan output ke file lain); path yang diberikan dengan `--log` tetap diikuti meskipun berupa link, jadi `--log /dev/stderr` bisa dipakai.
- Jika file log tidak bisa dibuka, Mynah melaporkannya sekali lalu tetap berjalan tanpa log (memanggil `log()` secara langsung saat itu adalah error runtime).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' mengakhiri opsi: argumen berikutnya adalah skrip meskipun diawali '-'
```

## 13. Agen

Deklarasikan agen yang Anda pakai dengan `agent` di bagian paling atas file, lalu panggil dengan `ask`.

```mynah
agent claude                                      # yang dideklarasikan pertama menjadi agen default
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

| Jenis | Perintah yang dijalankan | Cara hasil diterima |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Output JSON; tipenya diteruskan dengan `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Output standar |
| `gemini` | Gemini CLI: `gemini -p prompt` | Output standar |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Output standar |
| `cli` | Program lain apa pun: `cmd [args...] prompt` | Output standar |

- Agen dideklarasikan sebelum pernyataan lain apa pun. Setiap jenis bekerja dengan menjalankan program baris perintah, tanpa melalui shell, sehingga prompt aman apa pun karakter yang dikandungnya.
- Di Windows, program yang dipasang dengan npm (file `.cmd`) dijalankan langsung, tanpa command prompt. File batch lainnya dijalankan oleh command prompt, dengan prompt diapit tanda kutip sehingga tidak ada karakter di dalamnya yang bertindak sebagai perintah; prompt yang mengandung baris baru tidak dapat diteruskan ke file seperti itu.
- Opsi ditulis sebagai literal (string, `true`/`false`, atau list string). Umum: `cmd` (file yang dieksekusi; wajib untuk `cli`), `args` (argumen baris perintah tambahan), `model`, `system` (prompt sistem), `dir` (direktori kerja). Khusus `claude`: `tools` (tool yang diizinkan), `permission`. `cli` tidak punya opsi `model`.
- Untuk jenis yang menjawab lewat output standar, `-> type` menambahkan instruksi JSON Schema di akhir prompt, dan JSON-nya diekstrak dari teks yang dikembalikan. `system` ditambahkan di awal prompt.
- Jika nama pada `ask(name)` dikosongkan, agen default yang dipakai. Tanda kurungnya tidak boleh dihilangkan.
- Jika `-> type` dihilangkan, jawaban kembali sebagai string. Nilai yang dikembalikan diperiksa terhadap tipenya.
- Isi `/* */` bukan komentar, melainkan prompt. Boleh lebih dari satu baris; baris kosong di awal dan akhir serta indentasi bersama dibuang.
- `${expr}` di dalam prompt menyisipkan nilai di tempat itu (list dan map sebagai JSON). Tulis `${` literal sebagai `\$`, dan `*/` yang tidak menutup blok sebagai `\*/`.
- `ask` adalah ekspresi, jadi bisa dipakai di mana saja: di `let`, `if`, `return`, atau argumen fungsi. Memakai `agent` di tempat yang mengharapkan ekspresi adalah error kompilasi.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Aturan | Rincian |
|---|---|
| `async ask(...)` | Memulai agen dan langsung mengembalikan nilai tertunda. `async` hanya boleh diikuti pemanggilan `ask` |
| `await(value, ...)` | Menunggu setiap nilai tertunda di antara argumennya, termasuk yang ada di dalam list dan map |
| Memakai nilai tertunda | Aritmetika, perbandingan, `print`, `if`, pengindeksan, serta fungsi bawaan dan metode menunggunya lalu melanjutkan dengan hasilnya |
| Memindahkan nilai tertunda | Penugasan, literal list dan map, argumen fungsi Anda sendiri, `return`, `push`, `pop`, `shift` tidak menunggu. `len(xs)` hanya menunggu jika `xs` sendiri tertunda |
| Error | Agen yang gagal atau jawaban yang tidak cocok dengan `-> type` memunculkan error runtime di tempat nilainya ditunggu |
| Anotasi tipe | Nilai tertunda lolos dari anotasi variabel atau parameter; jawabannya diperiksa terhadap `-> type` milik ask itu sendiri saat tiba |
| Batas | Paling banyak 8 agen berjalan sekaligus; `async ask` berikutnya menunggu salah satunya selesai |
| Ask yang tidak terpakai | Ask yang tidak lagi dirujuk oleh apa pun dihentikan saat GC membebaskannya, dan ask yang masih berjalan di akhir skrip dihentikan |
