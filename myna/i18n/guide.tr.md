# Myna kılavuzu

Bu kılavuz, Myna'yı ilk kez kullananlar içindir. Baştan başlayıp sırayla ilerleyin.
Yalnızca kurallara hızlıca bakmak için [dil bilgisi başvurusuna](grammar.md) göz atın.

## 1. Myna nasıl bir dil

Myna, **bir yapay zekâ ajanına soru sormanın tek satır kod tuttuğu** küçük bir betik dilidir.
Ajanın yanıtı düz metin olarak değil; sayı, liste veya eşlem gibi bir değer olarak gelir ve hesaplamalarda, koşullarda hemen kullanılabilir.

```myna
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Ajanlar, bilgisayarınızda kurulu komut satırı programları (Claude Code, Codex CLI, Gemini CLI vb.) çalıştırılarak çağrılır.
Myna, API anahtarlarıyla ilgilenmez; oturum açma işini her program kendisi halleder.

## 2. Kurulum ve ilk çalıştırma

Tek gereken bir C derleyicisi.

```sh
cc -O2 -o myna myna.c -lm
```

`hello.myn` adında bir dosya oluşturun:

```myna
print("Hello, Myna!")
```

Ve çalıştırın.

```sh
./myna hello.myn
```

Üç temel kural vardır.

- Her satıra bir deyim yazın. Noktalı virgül yoktur.
- `#` işaretinden satır sonuna kadar olan kısım yorumdur.
- Adlar (değişkenler, fonksiyonlar) yalnızca İngilizce harflerle değil, herhangi bir dilde yazılabilir.

## 3. Değerler ve değişkenler

Değişkenler `let` ile oluşturulur.

```myna
let age = 29
let height = 171.5
let name = "Minji"
let student = true
let nothing = nil

age = 30             # değeri değiştir
age += 1             # += -= *= /=
print(age, height, name, student, nothing)
```

Aritmetik ve karşılaştırma, beklediğiniz gibi çalışır.

```myna
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Bir değerin çeşidini değiştirmek için tür adını fonksiyon gibi çağırın.

```myna
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — sayı olarak okunamıyorsa nil
```

## 4. Dizeler

Dizeler çift tırnak içinde yazılır. `${ }` içindeki bir ifade, değerini o konuma yerleştirir.

```myna
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

En çok kullanacağınız dize araçları şunlardır.

```myna
let text = "crème,brûlée"
print(len(text))                     # 12 (karakter sayısı)
print(split(text, ","))              # ["crème", "brûlée"]
print(string(["a", "b"], "-"))       # a-b
print("brûlée" in text)              # true
for ch in "éü" { print(ch) }
print(list("éü"))                    # ["é", "ü"]
```

## 5. Listeler

Liste, değerleri sırayla tutar. İndisler 0'dan başlar.

```myna
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 sondan birincidir)
print(fruits[9])               # nil — var olmayan bir konum nil'dir
fruits[0] = "grape"            # var olan bir konumun değerini değiştir
print(len(fruits), "pear" in fruits)
```

Bir listeyi değiştirmek için `list.name(...)` biçimindeki metotları kullanın.

```myna
let queue = [3, 1, 2]
queue.push(5)              # sona ekle                          [3, 1, 2, 5]
queue.push([7, 1])         # bir listenin öğelerini sona ekle   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # sondan çıkar → 1
print(queue.shift())       # baştan çıkar → 3
queue.remove(5)            # değeri 5 olan bütün öğeleri çıkar
queue.sort()               # küçükten büyüğe sırala
print(queue)               # [1, 2, 7]
```

Bilinmesi gerekenler:

- Listeler `+` ile birleştirilemez. `push` kullanın.
- `push` metoduna bir liste verildiğinde içindeki öğeler tek tek eklenir. Listenin tamamını tek bir öğe olarak eklemek için onu bir kez daha sarın: `table.push([[1, 2]])`.
- Boş bir listede `pop()` veya `shift()` çağrısı `nil` verir.

## 6. Eşlemler

Eşlem, anahtarları değerlerle eşleştirerek tutar. Düz metin olan anahtarlar tırnak içine alınır.

```myna
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — olmayan bir anahtar nil'dir
person["city"] = "Seoul"       # bir değer koy (anahtar varsa değeri değişir)
person["age"] += 1
print("age" in person, len(person))
```

**Tırnaksız bir ad, değişkendir.** Bir anahtarı değişkende tutup kullanabilirsiniz.

```myna
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 'subject' değişkeninin değeri olan "math" anahtardır
print(grades[subject], grades["math"])     # 85 85
```

Eşlem metotları, liste metotlarıyla aynı adları taşır.

```myna
let settings = {"color": "blue", "size": 10}
settings.push({"size": 20, "bold": true})  # eşlemleri birleştir. Aynı anahtarlarda sonraki değer geçerli olur
settings.remove("bold")                    # anahtara göre çıkar
settings.remove(["missing_key", "color"])  # birden çok anahtarı çıkar. Olmayan anahtarlar atlanır
print(settings)                            # {"size": 20}

let scores = {"Minji": 90, "Garam": 82, "Haneul": 75}
scores.sort()                  # anahtara göre sırala
print(scores)
scores.sort_by_value()         # değere göre sırala
print(scores)
print(list(scores))            # anahtarların listesi
```

`if`, `list` veya `string` gibi bir ayrılmış sözcükle aynı olan metin, anahtar olarak kullanılamaz.

## 7. Koşullar ve döngüler

```myna
let score = 82
if score >= 90 {
  print("excellent")
} else if score >= 80 {
  print("average")
} else {
  print("needs work")
}
```

`for`; bir aralığın, listenin, eşlemin veya dizenin üzerinden geçer.

```myna
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # eşlemde anahtarların üzerinden geçilir
```

`while`, koşul doğru olduğu sürece yineler. `break` döngüden çıkar, `continue` ise sonraki tura geçer.

```myna
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fonksiyonlar ve türler

```myna
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Parametrelere ve sonuca tür yazarsanız bunlar çalışma zamanında denetlenir. Tür yazmadığınız yerler denetlenmez.

```myna
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int veya nil
print(average([90, 85.5]), name, age)
```

| Tür bildirimi | Anlamı |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Temel türler |
| `[string]` | Dizelerden oluşan bir liste |
| `{name: string, age: int}` | Bu anahtarları içeren bir eşlem (türde anahtarlar tırnak almaz) |
| `["positive", "negative"]` | Bu dizelerden biri |
| `int?` | `int` veya `nil` |

Bir tür uyuşmazsa çalışma durur ve neyin yanlış olduğu bildirilir.

## 9. Ajana soru sormak

### Bildirim

Kullandığınız ajanları **dosyanın en başında** bildirin. İlk bildirilen, varsayılan ajandır.

```myna
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # başka herhangi bir program
```

Seçenekler şunlardır: `cmd` (çalıştırılabilir dosya), `args`, `model`, `system` (sistem istemi) ve `dir` (çalışma klasörü);
`claude` için ayrıca `tools`, `permission` ve `bare` vardır.

### Çağırma

Çağrı `ask(name) -> type /* prompt */` biçiminde yapılır.

```myna
agent claude

let answer = ask() /* Why the sea is blue, in one sentence */    # dize olarak alınır
let sum = ask() -> int /* What is the sum of the multiples of 3 from 1 to 100? */
print(sum + 1)                                                   # gerçek bir sayı olduğu için hemen hesaplamada kullanılabilir

let schedule = ask(claude) -> [{time: string, place: string}] /*
  Pull the appointments out of the following memo.

  Tomorrow 10 o'clock meeting room A, 3 in the afternoon at the cafe
*/
for item in schedule { print(item["time"], item["place"]) }
```

- Adı `ask()` örneğindeki gibi boş bırakırsanız varsayılan ajana sorulur.
- `-> type` yazarsanız o biçimde bir değer alırsınız; yazmazsanız bir dize alırsınız.
- `/* */` içindeki kısım yorum değil, ajana gönderilen metindir. Birden çok satıra yayılabilir.
- Metnin içindeki `${expr}`, değeriyle değiştirilir. Listeler ve eşlemler JSON olarak eklenir.
- `ask`, değer gereken her yerde kullanılabilir: `if ask() -> bool /* ... */ { ... }`.

Bir çağrıyı fonksiyonla sarmak kullanımı kolaylaştırır.

```myna
agent claude

fn summarize(text: string) -> [string] {
  return ask() -> [string] /*
    Pull out the key points of the following text in at most three lines.

    ${text}
  */
}
```

### Birkaç ajana aynı anda sormak

Tek bir ajan çağrısı uzun sürebilir. `async` sözcüğünü `ask` önüne yazarsanız ajan başlar ve betiğiniz beklemeden sonraki satıra geçer. Birkaç tane başlatın, sonra hepsini `await` ile bekleyin.

```myna
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # iki ajan aynı anda çalışır; burada ikisini de bekle
print(len(pros), len(cons))      # buradan sonra sıradan listelerdir
```

- `async ask` size henüz gelmemiş bir değer verir. Onu bir değişkende tutabilir, bir listeye koyabilir veya kendi fonksiyonunuza geçirebilirsiniz; bunların hiçbiri beklemez.
- Değeri gerçekten kullandığınız anda (onunla hesap yapmak, yazdırmak, bir `if` içinde sınamak) Myna önce yanıtı bekler. Bu yüzden `await` yazmayı unutmak yanlış sonuç vermez; `await`, birkaç değeri tek bir yerde beklemek içindir.
- `await` listelerin ve eşlemlerin içine de bakar. Döngüde, beklemedeki değerleri bir listede toplayın ve listeyi bekleyin:

```myna
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Bir değişkeni yeniden kullanmak için `let` olmadan yeniden atamanız yeterlidir: `pros = async ask() -> [string] /* ... */`.
- Bir ajan başarısız olursa hata, değerinin beklendiği satırda ortaya çıkar.
- Aynı anda en çok 8 ajan çalışır; sonraki `async ask` boş bir yer açılmasını bekler. Betik bittiğinde hâlâ çalışan ajanlar durdurulur.
- Aynı klasördeki dosyaları aynı anda değiştiren ajanlar birbirinin yazdıklarının üzerine yazabilir. `async` özelliğini okuma ve düşünme işleri için kullanın ya da `dir` seçeneğiyle her ajana kendi klasörünü verin.

### Hiçbir şey kurmadan denemek

Depoda sahte ajanlar bulunur. Gerçek bir ajan olmadan akışı denemek için bunları kullanın.

```myna
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Girdi, argümanlar ve günlük kaydı

```myna
let argv = args()                    # ./myna file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # bir satır oku. Her zaman bir dizedir
let age = int(input("Age: "))        # sayı olarak kullanmak için dönüştür
log("received", name, age)           # ekrana değil, yalnızca günlük dosyasına yaz
sleep(0.5)                           # 0.5 saniye bekle
```

Çalışma sırasında ekranda görünen her şey **otomatik olarak günlük dosyasına da yazılır.**
Günlük dosyası, betiğin yanında aynı adla oluşturulur (`a.myn` → `a.log`); bunu `--log` ile değiştirebilirsiniz.

```sh
./myna --log run.log script.myn arg1 arg2
```

```
# script.myn

(2026-01-02 03:04:05 start)

Name: Minji
received Minji 29
[ask] claude: Pull out the key points of the following text in at most three lines. …
[answer] claude: ["first", "second"]

(2026-01-02 03:04:12 end)
```

- `print` çıktısı, `input` için gösterilen istem metni ile girilen girdi ve hata iletileri, ekranda göründükleri gibi kaydedilir.
- Bir ajana gönderilen istem, en fazla 100 karakter olacak şekilde `[ask]` olarak, dönen sonuç ise `[answer]` olarak kaydedilir.
- Dosya her çalıştırmada temizlenmez; yeni çıktı sona eklenir.

## 11. Değişkenleri serbest bırakmak

Büyük bir değerle işiniz bittiğinde değişkeni `free` ile kaldırabilirsiniz.

```myna
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # buradan sonra 'lines' artık bir değişken değildir
gc()                     # belleği hemen geri almak istediğinizde
print(count)
```

`free` kullanılmasa bile bir blok içinde oluşturulan değişkenler blok bittiğinde yok olur.

## 12. Ayrıca bakın

- [`examples/sample.myn`](../examples/sample.myn) — bu kılavuzda anlatılanları tek bir programda toplayan bir karne örneği
- [`examples/features.myn`](../examples/features.myn) — her özellik için kısa örnekler
- [dil bilgisi başvurusu](grammar.md) — bütün kurallar tablolar hâlinde
