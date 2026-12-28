# Mynah kılavuzu

Bu kılavuz, Mynah'yı ilk kez kullananlar içindir. Baştan başlayıp sırayla ilerleyin.
Yalnızca kurallara hızlıca bakmak için [dil bilgisi başvurusuna](grammar.md) göz atın.

## 1. Mynah nasıl bir dil

Mynah, **bir yapay zekâ ajanına soru sormanın tek satır kod tuttuğu** küçük bir betik dilidir.
Ajanın yanıtı düz metin olarak değil; sayı, liste veya eşlem gibi bir değer olarak gelir ve hesaplamalarda, koşullarda hemen kullanılabilir.

```mynah
agent claude

let review = "Shipping was slow, but the quality is the best"
let sentiment = ask() -> ["positive", "negative", "neutral"] /* What is the sentiment of this review? ${review} */
if sentiment == "positive" { print("Good review") }
```

Ajanlar, bilgisayarınızda kurulu komut satırı programları (Claude Code, Codex CLI, Gemini CLI, Antigravity CLI vb.) çalıştırılarak çağrılır.
Mynah, API anahtarlarıyla ilgilenmez; oturum açma işini her program kendisi halleder.

## 2. Kurulum ve ilk çalıştırma

Tek gereken bir C derleyicisi.

```sh
cc -O2 -o mynah mynah.c -lm
```

Windows'ta GCC (MinGW) veya MSVC ile derleyin: `gcc -O2 -o mynah.exe mynah.c` veya `cl /O2 /std:c11 /utf-8 mynah.c`.

Ya da Linux, macOS veya Windows için hazır derlenmiş programı [sürümler sayfasından](https://github.com/sogwon/mynah/releases) indirin.

`hello.myn` adında bir dosya oluşturun:

```mynah
print("Hello, Mynah!")
```

Ve çalıştırın.

```sh
./mynah hello.myn
```

Üç temel kural vardır.

- Her satıra bir deyim yazın. Noktalı virgül yoktur.
- `#` işaretinden satır sonuna kadar olan kısım yorumdur.
- Adlar (değişkenler, fonksiyonlar) yalnızca İngilizce harflerle değil, herhangi bir dilde yazılabilir.

## 3. Değerler ve değişkenler

Değişkenler `let` ile oluşturulur.

```mynah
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

```mynah
print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2)     # 9 5 14 3.5 1
print(1 < 2, 1 == 1, 1 != 2)                 # true true true
print(true and false, true or false, not true)
```

Bir değerin çeşidini değiştirmek için tür adını fonksiyon gibi çağırın.

```mynah
print(int("42") + 1)          # 43
print(number("3.5") * 2)      # 7
print(string(29) + " years")  # 29 years
print(int(7.9), bool(0))      # 7 true
print(number("abc"))          # nil — sayı olarak okunamıyorsa nil
```

## 4. Dizeler

Dizeler çift tırnak içinde yazılır. `${ }` içindeki bir ifade, değerini o konuma yerleştirir.

```mynah
let name = "Minji"
let scores = [90, 85]
print("name: ${name}, average: ${(scores[0] + scores[1]) / 2}")
print("literally: \${name}")
print("line\nbreak", "quotes \"inside\"")
```

En çok kullanacağınız dize araçları şunlardır.

```mynah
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

```mynah
let fruits = ["apple", "pear", "fig"]
print(fruits[0], fruits[-1])   # apple fig  (-1 sondan birincidir)
print(fruits[9])               # nil — var olmayan bir konum nil'dir
fruits[0] = "grape"            # var olan bir konumun değerini değiştir
print(len(fruits), "pear" in fruits)
```

Bir listeyi değiştirmek için `list.name(...)` biçimindeki metotları kullanın.

```mynah
let queue = [3, 1, 2]
queue.push(5)              # sona ekle                          [3, 1, 2, 5]
queue.push([7, 1])         # bir listenin öğelerini sona ekle   [3, 1, 2, 5, 7, 1]
print(queue.pop())         # sondan çıkar → 1
print(queue.shift())       # baştan çıkar → 3
queue.remove(5)            # değeri 5 olan bütün öğeleri çıkar
queue.sort()               # küçükten büyüğe sırala
print(queue)               # [1, 2, 7]
```

Bütün metotlar, döndürdükleri değerlerle birlikte [dil bilgisi başvurusunda](grammar.md) listelenmiştir.

## 6. Eşlemler

Eşlem, anahtarları değerlerle eşleştirerek tutar. Düz metin olan anahtarlar tırnak içine alınır.

```mynah
let person = {"name": "Minji", "age": 29}
print(person["name"])          # Minji
print(person["address"])       # nil — olmayan bir anahtar nil'dir
person["city"] = "Seoul"       # bir değer koy (anahtar varsa değeri değişir)
person["age"] += 1
print("age" in person, len(person))
```

**Tırnaksız bir ad, değişkendir.** Bir anahtarı değişkende tutup kullanabilirsiniz.

```mynah
let subject = "math"
let grades = {"Korean": 90, subject: 85}   # 'subject' değişkeninin değeri olan "math" anahtardır
print(grades[subject], grades["math"])     # 85 85
```

Eşlem metotları, liste metotlarıyla aynı adları taşır.

```mynah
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

## 7. Koşullar ve döngüler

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

`for`; bir aralığın, listenin, eşlemin veya dizenin üzerinden geçer.

```mynah
for i in 0..3 { print(i) }                    # 0 1 2

let fruits = ["apple", "pear"]
for name in fruits { print(name) }
for i in 0..len(fruits) { print(i, fruits[i]) }

let values = {"a": 1, "b": 2}
for key in values { print(key, values[key]) } # eşlemde anahtarların üzerinden geçilir
```

`while`, koşul doğru olduğu sürece yineler. `break` döngüden çıkar, `continue` ise sonraki tura geçer.

```mynah
let n = 0
while true {
  n += 1
  if n % 2 == 0 { continue }
  if n > 7 { break }
  print(n)                                    # 1 3 5 7
}
```

## 8. Fonksiyonlar ve türler

```mynah
fn add(a, b) {
  return a + b
}
print(add(1, 2))
```

Parametrelere ve sonuca tür yazarsanız bunlar çalışma zamanında denetlenir. Tür yazmadığınız yerler denetlenmez.

```mynah
fn average(points: [number]) -> number {
  let sum = 0
  for p in points { sum += p }
  return sum / len(points)
}

let name: string = "Minji"
let age: int? = nil                   # int veya nil
print(average([90, 85.5]), name, age)
```

Diğer tür gösterimleri [dil bilgisi başvurusunda](grammar.md) listelenmiştir.

## 9. Ajana soru sormak

### Bildirim

Kullandığınız ajanları **dosyanın en başında** bildirin. İlk bildirilen, varsayılan ajandır.

```mynah
agent claude                                             # Claude Code
agent reviewer = claude {model: "sonnet", tools: ["Read", "Grep"], dir: "."}
agent coder = codex                                      # Codex CLI
agent gem = gemini                                       # Gemini CLI
agent agy = antigravity                                  # Antigravity CLI
agent mine = cli {cmd: "my-agent", args: ["--quiet"]}    # başka herhangi bir program
```

### Çağırma

Çağrı `ask(name) -> type /* prompt */` biçiminde yapılır.

```mynah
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

- `/* */` içindeki kısım yorum değil, ajana gönderilen metindir. Birden çok satıra yayılabilir.
- Metnin içindeki `${expr}`, değeriyle değiştirilir. Listeler ve eşlemler JSON olarak eklenir.

Bir çağrıyı fonksiyonla sarmak kullanımı kolaylaştırır.

```mynah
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

```mynah
agent claude

let pros = async ask() -> [string] /* Three advantages of remote work */
let cons = async ask() -> [string] /* Three disadvantages of remote work */
await(pros, cons)                # iki ajan aynı anda çalışır; burada ikisini de bekle
print(len(pros), len(cons))      # buradan sonra sıradan listelerdir
```

- `async ask` size henüz gelmemiş bir değer verir. Onu bir değişkende tutabilir, bir listeye koyabilir veya kendi fonksiyonunuza geçirebilirsiniz; bunların hiçbiri beklemez.
- Değeri gerçekten kullandığınız anda (onunla hesap yapmak, yazdırmak, bir `if` içinde sınamak) Mynah önce yanıtı bekler. Bu yüzden `await` yazmayı unutmak yanlış sonuç vermez; `await`, birkaç değeri tek bir yerde beklemek içindir.
- `await` listelerin ve eşlemlerin içine de bakar. Döngüde, beklemedeki değerleri bir listede toplayın ve listeyi bekleyin:

```mynah
let summaries = []
for topic in ["lists", "maps", "strings"] {
  summaries.push(async ask() /* Explain ${topic} in one sentence */)
}
await(summaries)
for s in summaries { print(s) }
```

- Aynı klasördeki dosyaları aynı anda değiştiren ajanlar birbirinin yazdıklarının üzerine yazabilir. `async` özelliğini okuma ve düşünme işleri için kullanın ya da `dir` seçeneğiyle her ajana kendi klasörünü verin.

### Hiçbir şey kurmadan denemek

Depoda sahte ajanlar bulunur. Gerçek bir ajan olmadan akışı denemek için bunları kullanın.

```mynah
agent mock = claude {cmd: "test/mock_claude.py"}
print(ask() -> int /* any number */)
```

## 10. Girdi, argümanlar ve günlük kaydı

```mynah
let argv = args()                    # ./mynah file.myn a 3  →  ["a", "3"]
let name = input("Name: ")           # bir satırı dize olarak oku
let age = int(input("Age: "))        # sayı olarak kullanmak için dönüştür
log("received", name, age)           # ekrana değil, yalnızca günlük dosyasına yaz
sleep(0.5)                           # 0.5 saniye bekle
print(date())                        # "2026-12-21 14:05:09", yerel tarih ve saat
print(date("%Y/%m/%d"))              # "2026/12/21" (strftime biçimi)
let started = time()                 # 1970'ten bu yana geçen saniye, ondalıklı
print("took", time() - started, "s") # clock() işlevinden farklı olarak bekleme süresini de sayar
let due = parse_date("2026-12-31")   # saniye; tarih değilse nil
print(date("%m/%d", due), floor((due - time()) / 86400), "days left")
print(datetime()["weekday"])         # 1 pazartesi ... 7 pazar
let dice = rand(1, 6)                # 1 ile 6 arasında bir tam sayı
let team = ["A", "B", "C"]
team.shuffle()                       # yerinde, rastgele sıra
print(team.pick())                   # rastgele bir öğe
```

Girdi bittiğinde `input()` `nil` döndürür. Boru ile gönderilen metni (`cat notes.txt | ./mynah count.myn`) okumak için o ana kadar okuyun:

```mynah
let count = 0
let line = input()
while line != nil {                  # boş satır "" olduğu için döngüyü durdurmaz
  count = count + 1
  line = input()
}
print("${count} lines")
```

Çalışma sırasında ekranda görünen her şey **otomatik olarak günlük dosyasına da yazılır.**
Günlük dosyası, betiğin yanında aynı adla oluşturulur (`a.myn` → `a.log`); bunu `--log` ile değiştirebilirsiniz.

## 11. Değişkenleri serbest bırakmak

Büyük bir değerle işiniz bittiğinde değişkeni `free` ile kaldırabilirsiniz.

```mynah
let lines = []
for i in 0..1000 { lines.push("line ${i}") }
let count = len(lines)
free lines               # buradan sonra 'lines' artık bir değişken değildir
gc()                     # belleği hemen geri almak istediğinizde
print(count)
```

`free` kullanılmasa bile bir blok içinde oluşturulan değişkenler blok bittiğinde yok olur.

## 12. Betikleri Node.js veya Python'dan çalıştırmak

Bir Mynah betiğini bir programdan, örneğin bir web sunucusundan kullanmak için npm'deki Node.js paketini veya PyPI'daki Python paketini kullanın.
Her betik kendi `mynah` sürecinde çalışır. Paket ona girdiyi verir, çıktısını toplar, başarısızlıkları hataya çevirir ve betiği başlattığı ajanlarla birlikte durdurur.

```sh
npm install mynah-node      # Node.js 18 veya üstü
pip install mynah-python    # Python 3.8 veya üstü
```

Betik girdisini `from_json(input())` ile okur ve sonucunu son satırda JSON olarak yazdırır.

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

`stream` her satırı yazdırıldığı anda iletir, `timeout` ise çok uzun süren bir betiği durdurur.
Kullanıcıların gönderdiğini girdi olarak verin, asla kod olarak değil. Ayrıntılar için [Node.js paketine](../node/README.md) ve [Python paketine](../python/README.md) bakın.

## 13. Ayrıca bakın

- [`examples/sample.myn`](../examples/sample.myn) — bu kılavuzda anlatılanları tek bir programda toplayan bir karne örneği
- [`examples/features.myn`](../examples/features.myn) — her özellik için kısa örnekler
- [dil bilgisi başvurusu](grammar.md) — bütün kurallar tablolar hâlinde
