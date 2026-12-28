# Tatabahasa Mynah

Ini ialah tatabahasa lengkap bahasa Mynah. Jika anda baru bermula, mulakan dengan [panduan](guide.md). Pemasangan, cara menjalankan dan nota tentang pelaksanaan terdapat dalam [README](../README.md).

## 1. Peraturan asas

- Satu pernyataan pada setiap baris, tanpa koma bernoktah. Blok menggunakan `{ }`.
- Komen bermula dari `#` hingga hujung baris.
- Pengecam boleh ditulis dalam apa-apa bahasa, bukan hanya dengan huruf Inggeris.
- Panggilan sentiasa memerlukan tanda kurung: `f(x)`, `print(a, b)`, `ask()`.
- Tanda kurung, blok, anotasi jenis dan rentetan di dalam `${expr}` boleh disarangkan sehingga 256 aras; sarangan yang lebih dalam ialah ralat kompil.

## 2. Kata simpanan

| Kumpulan | Kata simpanan |
|---|---|
| Pengisytiharan dan pembebasan | `agent` `let` `fn` `free` |
| Aliran | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Panggilan | `ask` `async` `print` |
| Nilai | `true` `false` `nil` |
| Logik | `and` `or` `not` |
| Jenis | `int` `number` `string` `bool` `any` `list` `map` |

Kata simpanan tidak boleh digunakan sebagai nama pemboleh ubah atau fungsi, dan tidak juga sebagai kunci peta.

## 3. Nilai

| Jenis nilai | Notasi |
|---|---|
| Nombor | `42`, `3.5`, `-1` |
| Rentetan | `"text"` — `${expr}` menyisipkan nilai; `${` literal ditulis `\$` |
| Boolean, tiada | `true`, `false`, `nil` |
| Senarai | `[1, 2, 3]` |
| Peta | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Fungsi | Fungsi kelas pertama yang diisytiharkan dengan `fn` (tiada closure) |

Kunci peta ialah ungkapan biasa. Kunci teks literal ditulis dalam tanda petikan, dan nama tanpa tanda petikan dibaca sebagai pemboleh ubah: dalam `{subject: 85}` kuncinya ialah nilai pemboleh ubah `subject`. Nilai yang boleh menjadi kunci ialah rentetan, nombor dan boolean.

## 4. Pemboleh ubah

```mynah
let x = 1
let name: string = "Minji"     # anotasi jenis adalah pilihan
x = 2
x += 1                         # += -= *= /=
free x                         # bebaskan. free a, b juga boleh
```

- `free` memutuskan hubungan antara pemboleh ubah dengan nilainya. Ingatan dituntut semula pada GC seterusnya jika tiada apa-apa lagi yang merujuk nilai itu.
- Menggunakan pemboleh ubah yang telah dibebaskan ialah ralat (ralat kompil bagi pemboleh ubah setempat, ralat masa larian bagi pemboleh ubah global). Mengisytiharkannya semula dengan `let` membolehkannya digunakan semula.
- Pemboleh ubah setempat hanya boleh dibebaskan di dalam blok tempat ia diisytiharkan. Pemboleh ubah global boleh dibebaskan di mana-mana.
- Fungsi tidak boleh dibebaskan.
- Walaupun tanpa `free`, pemboleh ubah setempat hilang apabila bloknya tamat.

## 5. Operator

| Kumpulan | Operator |
|---|---|
| Aritmetik | `+` `-` `*` `/` `%`, unari `-` |
| Penyambungan rentetan | `"a" + value` |
| Perbandingan | `==` `!=` `<` `<=` `>` `>=` |
| Logik | `and` `or` `not` |
| Keahlian | `value in list`, `key in map`, `character in string` |

- `==` dan `!=` membandingkan kandungan senarai dan peta (urutan kunci tidak penting bagi peta).
- `+` dan `-` tidak boleh digunakan pada senarai dan peta. Kedua-duanya diubah melalui kaedah sahaja.

## 6. Capaian kurungan siku

Kandungan di dalam kurungan siku ialah ungkapan biasa. Bagi senarai tulis indeks (bermula dari 0), bagi peta tulis kunci.

```mynah
m["name"]                      # teks "name" ialah kunci
xs[0]   xs[-1]                 # nombor seadanya
m[key_var]   xs[i]   xs[i + 1] # nilai pemboleh ubah atau ungkapan
m["name"] = "value"            # menulis. += dan seumpamanya juga boleh
```

- `m[name]` menggunakan nilai pemboleh ubah `name` sebagai kunci. Kunci teks literal ditulis dalam tanda petikan.
- Tiada notasi `m.name`. `${ }` tidak digunakan pada kedudukan kunci (`${ }` hanya digunakan di dalam rentetan dan gesaan).
- Membaca slot yang tidak wujud memberikan `nil` bagi senarai dan peta: `xs[99]`, `m["missing_key"]`. Memasukkan nilai ke slot senarai yang tidak wujud (`xs[99] = 1`) ialah ralat; untuk menambah, gunakan `xs.push(value)`.
- Anda tidak boleh mengambil aksara daripada rentetan dengan kurungan siku. Gunakan `for character in string` atau `list(string)`.

## 7. Kawalan aliran

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # julat
for x in a_list { ... }
for k in a_map { ... }         # melalui kunci
for c in "string" { ... }      # melalui aksara
break
continue
```

## 8. Fungsi

```mynah
fn add(a: int, b: int) -> int {        # anotasi jenis adalah pilihan
  return a + b
}
print(add(1, 2))
```

## 9. Anotasi jenis

| Notasi | Maksud |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Jenis asas |
| `[T]` | Senarai T |
| `{key: T, ...}` | Peta yang mempunyai kunci tersebut. Kunci ditulis sebagai nama sahaja: `{name: string}`. Hanya kunci yang tidak boleh ditulis sebagai nama memakai tanda petikan: `{"final score": int}` |
| `["a", "b"]` | Salah satu daripada rentetan ini (tulis sekurang-kurangnya dua) |
| `T?` | T atau `nil` |

- Jenis ditulis dalam `let name: type`, pada parameter fungsi dan `-> return type`, serta dalam `ask(...) -> type`.
- Hanya tempat yang anda anotasi disemak semasa larian.
- Tiada notasi `"a"|"b"`.

## 10. Penukaran jenis

Memanggil nama jenis seperti fungsi menukar nilai kepada jenis itu.

| Panggilan | Hasil |
|---|---|
| `string(value)` | Nilai sebagai teks. `string(29)` → `"29"` |
| `string(list, separator)` | Unsur-unsur dicantum dengan pemisah. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Sebagai nombor. Rentetan yang tidak dapat dibaca memberikan `nil`; `true`/`false` memberikan `1`/`0` |
| `int(value)` | Sebagai integer, dengan bahagian pecahan dibuang. `int("-2.9")` → `-2` |
| `bool(value)` | Hanya `nil` dan `false` menjadi `false`; yang lain semuanya `true` (`0` dan `""` juga `true`) |
| `list(value)` | Senarai disalin, rentetan menjadi aksara-aksaranya, peta menjadi kunci-kuncinya |
| `map(value)` | Peta disalin, senarai `[[key, value], ...]` menjadi peta |

- Nilai daripada jenis yang tidak boleh ditukar (`number([1])`, `list(3)` dan sebagainya) ialah ralat masa larian.
- Salinan adalah cetek.
- `any` tidak mempunyai fungsi penukaran. Menulis nama jenis sahaja, tanpa tanda kurung, ialah ralat kompil.

## 11. Kaedah senarai dan peta

Kaedah dipanggil dalam bentuk `target.name(args)` sahaja. Semuanya kecuali `pick` mengubah sasaran secara langsung.

| Panggilan | Fungsinya | Mengembalikan |
|---|---|---|
| `xs.push(value)` | Tambah di hujung | `xs` |
| `xs.push(list)` | Tambah unsur-unsurnya di hujung | `xs` |
| `m.push(map)` | Gabungkan peta. Untuk kunci yang sama, nilai daripada peta yang kemudian digunakan | `m` |
| `xs.remove(value)` | Buang setiap unsur yang sama dengan nilai itu | `xs` |
| `xs.remove([value, ...])` | Buang semua nilai yang ada dalam senarai | `xs` |
| `m.remove(key)` | Padam pasangan kunci:nilai mengikut kunci | `m` |
| `m.remove([key, ...])` | Padam kunci-kunci yang ada dalam senarai | `m` |
| `xs.sort()` | Isih mengikut nilai | `xs` |
| `m.sort()` | Isih mengikut kunci | `m` |
| `m.sort_by_value()` | Isih mengikut nilai (sama seperti `sort()` pada senarai) | `m` |
| `xs.shift()` | Buang dari depan (senarai sahaja) | Nilai yang dibuang (`nil` jika kosong) |
| `xs.pop()` | Buang dari hujung (senarai sahaja) | Nilai yang dibuang (`nil` jika kosong) |
| `xs.shuffle()` | Susun elemen dalam tertib rawak (senarai sahaja) | `xs` |
| `xs.pick()` | Satu elemen rawak. Senarai tidak berubah (senarai sahaja) | Elemen itu (`nil` jika kosong) |

- Nama yang sama melakukan kerja yang sama pada senarai dan peta: `push` menambah, `remove` membuang, `sort` mengisih.
- Satu-satunya cara untuk memasukkan satu pasangan kunci:nilai ke dalam peta ialah `m["key"] = value`. Tiada `m.set` atau `m.add`.
- Semua kecuali `shift`, `pop` dan `pick` mengembalikan sasaran, jadi panggilan boleh dirantaikan: `m.push({"a": 1}).remove("b")`.
- Apabila `push` atau `remove` diberi senarai, kaedah itu sentiasa mengendalikan unsur di dalamnya satu demi satu. Untuk menganggap senarai itu sendiri sebagai satu unsur, balut sekali lagi: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove` hanya melangkau nilai yang tiada, kunci yang tiada dan nilai yang tidak boleh menjadi kunci (`nil` dan sebagainya). Dalam argumen kaedah, kunci ialah nilai, jadi tulis sebagai rentetan: `m.remove("name")`.
- Urutan isihan ialah boolean < nombor < rentetan < yang lain, dan nilai yang sama mengekalkan urutan asalnya. `nil`, senarai, peta dan fungsi berkumpul di hujung mengikut urutan asalnya.
- Hanya kaedah ini boleh mengikuti titik. Nama kaedah bukan kata simpanan, jadi boleh digunakan sebagai nama pemboleh ubah.
- Dapatkan senarai kunci sesebuah peta dengan `list(m)`.

Kes yang menjadi ralat masa larian:

| Panggilan | Ralat masa larian |
|---|---|
| `push` | Sasaran bukan senarai dan bukan peta; peta diberi nilai yang bukan peta |
| `remove` `sort` `sort_by_value` | Sasaran bukan senarai dan bukan peta |
| `shift` `pop` `shuffle` `pick` | Sasaran bukan senarai |

Nama kaedah yang tidak dikenali, bilangan argumen yang salah dan `xs.shift` tanpa tanda kurung ialah ralat kompil.

## 12. Fungsi terbina dalam

| Fungsi | Fungsinya |
|---|---|
| `print(value, ...)` | Cetak nilai-nilai pada satu baris |
| `len(value)` | Bilangan aksara dalam rentetan, bilangan unsur dalam senarai atau peta |
| `type(value)` | Nama jenis sebagai rentetan |
| `split(string, separator)` | Senarai bahagian-bahagian rentetan |
| `args()` | Argumen yang ditulis selepas nama skrip semasa dilancarkan (senarai rentetan) |
| `input()`, `input(prompt text)` | Baca satu baris semasa larian, sebagai rentetan tanpa pemisah baris. Baris kosong ialah `""`; pada hujung input, `nil` |
| `log(value, ...)` | Tulis satu baris ke fail log sahaja, tanpa mencetaknya ke skrin |
| `sleep(seconds)` | Jeda selama tempoh itu. Pecahan dibenarkan |
| `await(value, ...)` | Tunggu setiap `async ask` yang tertunda antara nilai-nilai itu, termasuk yang di dalam senarai dan peta. Mengembalikan `nil` |
| `to_json(value)`, `from_json(string)` | Tukar kepada JSON, baca JSON |
| `gc()` | Jalankan GC serta-merta |
| `time()` | Masa semasa dalam saat sejak 1970-01-01 UTC, dengan pecahan. Terus berjalan semasa `sleep` dan `ask`, jadi gunakannya untuk mengukur tempoh sesuatu |
| `date()`, `date(format)`, `date(format, time)` | Tarikh dan masa tempatan sebagai rentetan, sekarang atau pada masa itu (dalam saat, seperti daripada `time()`): `"2026-12-21 14:05:09"`. Formatnya menggunakan penukaran strftime: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` tidak dibenarkan) |
| `datetime()`, `datetime(time)` | Tarikh dan masa tempatan yang dipecahkan kepada peta: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` ialah 1 (Isnin) hingga 7 (Ahad); `yearday` ialah 1 pada 1 Januari |
| `timestamp(map)` | Songsangan `datetime`: daripada peta kepada saat. `year` wajib; `month` dan `day` lalainya 1, yang lain 0. Nilai yang melebihi julat dibawa ke unit seterusnya: `"month": 13` ialah Januari tahun berikutnya. `weekday` dan `yearday` diabaikan; mana-mana kunci lain ialah ralat |
| `parse_date(string)` | Baca `"2026-12-22"`, `"2026-12-22 14:05"` atau `"2026-12-22 14:05:09"` (`T` sebagai ganti ruang juga boleh) sebagai masa tempatan dan kembalikan saatnya. `nil` jika teks dalam bentuk lain atau menamakan hari yang tidak wujud |
| `rand()`, `rand(a, b)` | Nombor rawak dari 0 hingga 1 (tidak termasuk 1); integer rawak dari `a` hingga `b`, termasuk kedua-duanya. Bukan untuk kata laluan atau kunci |
| `seed(n)` | Tetapkan jujukan rawak dengan integer supaya larian boleh diulang. Benih yang sama memberikan nombor yang sama pada setiap OS. Tanpanya, setiap larian berbeza |
| `clock()` `sqrt(x)` `floor(x)` | Masa CPU yang digunakan oleh atur cara (saat), punca kuasa dua, bundar ke bawah |

Masa ialah nombor: saat sejak 1970-01-01 UTC. Tambah saat untuk mengalihkan masa (`time() + 86400` ialah sehari kemudian); untuk mengekalkan waktu jam yang sama apabila waktu musim panas berubah, gunakan peta: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Masa dari tahun 1970 hingga 3000 boleh digunakan; yang lain ialah ralat masa larian (`parse_date` mengembalikan `nil`).

### Fail log

Semua yang melintasi skrin semasa larian juga ditulis ke fail log seadanya. Tarikh dan masa hanya muncul pada baris mula dan baris tamat.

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

| Apa yang direkodkan | Cara ia muncul dalam log |
|---|---|
| Output `print()` | Sama seperti pada skrin |
| `input()` | Seperti pada skrin, teks yang dimasukkan terus selepas gesaan: `Name: Minji` |
| Ralat kompil, ralat masa larian | Sama seperti pada skrin (termasuk jejak panggilan) |
| `log(value, ...)` | Nilai-nilai pada satu baris. Tidak dipaparkan pada skrin, direkodkan dalam log sahaja |
| Gesaan yang dihantar kepada ejen | `[ask] agent-name: prompt` — 100 aksara pertama sahaja, diikuti `…` jika lebih panjang (baris baharu menjadi ruang) |
| Hasil yang dikembalikan oleh ejen | `[answer] agent-name: result` (sepenuhnya) |
| `async ask` | Dua baris yang sama dengan nombor siri: `[ask #3] agent-name: prompt` apabila bermula, `[answer #3] agent-name: result` apabila ditunggu |

- Setiap larian bermula dengan `# script-file-name` dan `(yyyy-mm-dd hh:mm:ss start)` dan berakhir dengan `(yyyy-mm-dd hh:mm:ss end)`, dengan baris kosong di antaranya. Baris tamat ditulis walaupun larian berakhir dengan ralat.
- Anda menetapkan fail log dengan `--log path` semasa pelancaran. Jika tidak, fail itu ialah nama skrip dengan `.myn` digantikan dengan `.log` (`a.myn` → `a.log`).
- Fail tidak dikosongkan pada setiap larian; output baharu ditambah di hujung.
- Fail log baharu hanya boleh dibaca oleh pemiliknya kerana ia mengandungi prompt dan jawapan. Log lalai tidak dibuka melalui pautan simbolik (jika tidak, pautan yang diletakkan di sebelah skrip boleh melencongkan output ke fail lain); laluan yang diberikan dengan `--log` tetap diikuti walaupun ia pautan, jadi `--log /dev/stderr` berfungsi.
- Jika fail log tidak dapat dibuka, Mynah melaporkannya sekali dan terus berjalan tanpa log (memanggil `log()` secara langsung ketika itu ialah ralat masa larian).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' menamatkan pilihan: argumen seterusnya ialah skrip walaupun bermula dengan '-'
```

## 13. Ejen

Isytiharkan ejen yang anda gunakan dengan `agent` di bahagian atas fail, dan panggilnya dengan `ask`.

```mynah
agent claude                                      # yang pertama diisytiharkan ialah ejen lalai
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

| Kategori | Perintah yang dijalankan | Cara hasil diterima |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | Output JSON; jenis dihantar dengan `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Output standard |
| `gemini` | Gemini CLI: `gemini -p prompt` | Output standard |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Output standard |
| `cli` | Mana-mana atur cara lain: `cmd [args...] prompt` | Output standard |

- Ejen diisytiharkan sebelum sebarang pernyataan lain. Setiap kategori berfungsi dengan menjalankan atur cara baris perintah, tanpa melalui shell, jadi gesaan selamat tidak kira apa-apa aksara yang terkandung di dalamnya.
- Pada Windows, atur cara yang dipasang dengan npm (fail `.cmd`) dimulakan terus, tanpa command prompt. Fail kelompok lain dijalankan oleh command prompt, dengan gesaan diletakkan dalam tanda petikan supaya tiada aksara di dalamnya bertindak sebagai perintah; gesaan yang mengandungi pemisah baris tidak boleh dihantar kepada fail sedemikian.
- Pilihan ditulis sebagai literal (rentetan, `true`/`false` atau senarai rentetan). Umum: `cmd` (fail boleh laku; wajib bagi `cli`), `args` (argumen baris perintah tambahan), `model`, `system` (gesaan sistem), `dir` (folder kerja). `claude` sahaja: `tools` (alat yang dibenarkan), `permission`. `cli` tidak mempunyai pilihan `model`.
- Bagi kategori yang menjawab melalui output standard, `-> type` menambahkan arahan JSON Schema di hujung gesaan, dan JSON diekstrak daripada teks yang dikembalikan. `system` diletakkan di awal gesaan.
- Jika nama dalam `ask(name)` dibiarkan kosong, ejen lalai digunakan. Tanda kurung tidak boleh ditinggalkan.
- Jika `-> type` ditinggalkan, jawapan dikembalikan sebagai rentetan. Nilai yang dikembalikan disemak terhadap jenis itu.
- Kandungan di dalam `/* */` bukan komen tetapi gesaan. Gesaan boleh merangkumi beberapa baris; baris kosong di awal dan di akhir serta inden sepunya dibuang.
- `${expr}` di dalam gesaan menyisipkan nilai di tempat itu (senarai dan peta sebagai JSON). Tulis `${` literal sebagai `\$`, dan `*/` yang tidak menutup blok sebagai `\*/`.
- `ask` ialah ungkapan, jadi boleh digunakan di mana-mana: dalam `let`, `if`, `return` atau argumen fungsi. Menggunakan `agent` di tempat ungkapan dijangka ialah ralat kompil.

### Tak segerak

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Peraturan | Butiran |
|---|---|
| `async ask(...)` | Memulakan ejen dan terus mengembalikan nilai tertunda. `async` hanya boleh diikuti oleh panggilan `ask` |
| `await(value, ...)` | Menunggu setiap nilai tertunda antara argumennya, termasuk yang di dalam senarai dan peta |
| Menggunakan nilai tertunda | Aritmetik, perbandingan, `print`, `if`, pengindeksan, serta fungsi terbina dalam dan kaedah menunggunya dan meneruskan dengan hasilnya |
| Memindahkan nilai tertunda | Umpukan, literal senarai dan peta, argumen fungsi anda sendiri, `return`, `push`, `pop`, `shift` tidak menunggu. `len(xs)` menunggu hanya jika `xs` sendiri tertunda |
| Ralat | Ejen yang gagal atau jawapan yang tidak sepadan dengan `-> type` menimbulkan ralat masa larian di tempat nilai itu ditunggu |
| Anotasi jenis | Nilai tertunda melepasi anotasi pemboleh ubah atau parameter; jawapannya disemak terhadap `-> type` milik ask itu sendiri apabila tiba |
| Had | Paling banyak 8 ejen berjalan serentak; `async ask` yang seterusnya menunggu salah satu selesai |
| Ask yang tidak digunakan | Ask yang tidak lagi dirujuk oleh apa-apa dihentikan apabila GC membebaskannya, dan ask yang masih berjalan pada akhir skrip dihentikan |
