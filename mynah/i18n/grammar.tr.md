# Mynah dil bilgisi

Bu belge, Mynah dilinin eksiksiz dil bilgisidir. Dile yeniyseniz [kılavuzla](guide.md) başlayın. Kurulum, çalıştırma ve gerçekleştirimle ilgili notlar [README](../README.md) dosyasındadır.

## 1. Temel kurallar

- Her satırda bir deyim bulunur, noktalı virgül yoktur. Bloklar `{ }` ile yazılır.
- Yorum, `#` işaretinden satır sonuna kadar sürer.
- Tanımlayıcılar yalnızca İngilizce harflerle değil, herhangi bir dilde yazılabilir.
- Çağrılar her zaman parantez alır: `f(x)`, `print(a, b)`, `ask()`.
- Parantezler, bloklar, tür belirtimleri ve `${expr}` içindeki dizeler en fazla 256 düzey iç içe geçebilir; daha derini derleme hatasıdır.

## 2. Ayrılmış sözcükler

| Grup | Ayrılmış sözcükler |
|---|---|
| Bildirme ve serbest bırakma | `agent` `let` `fn` `free` |
| Akış | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Çağrılar | `ask` `async` `print` |
| Değerler | `true` `false` `nil` |
| Mantık | `and` `or` `not` |
| Türler | `int` `number` `string` `bool` `any` `list` `map` |

Ayrılmış bir sözcük değişken veya fonksiyon adı olarak da, eşlem anahtarı olarak da kullanılamaz.

## 3. Değerler

| Çeşit | Gösterim |
|---|---|
| Sayı | `42`, `3.5`, `-1` |
| Dize | `"text"` — `${expr}` bir değer ekler; `${` karakterlerinin kendisi `\$` ile yazılır |
| Mantıksal değer, hiçlik | `true`, `false`, `nil` |
| Liste | `[1, 2, 3]` |
| Eşlem | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Fonksiyon | `fn` ile bildirilen birinci sınıf fonksiyon (kapanış yoktur) |

Eşlem anahtarları sıradan ifadelerdir. Düz metin olan anahtarlar tırnak içine alınır, tırnaksız bir ad ise değişken olarak okunur: `{subject: 85}` içinde anahtar, `subject` değişkeninin değeridir. Anahtar olabilen değerler dizeler, sayılar ve mantıksal değerlerdir.

## 4. Değişkenler

```mynah
let x = 1
let name: string = "Minji"     # tür bildirimi isteğe bağlıdır
x = 2
x += 1                         # += -= *= /=
free x                         # serbest bırak. free a, b de çalışır
```

- `free`, bir değişken ile değeri arasındaki bağı koparır. Değere başka hiçbir şey başvurmuyorsa bellek bir sonraki GC çalışmasında geri alınır.
- Serbest bırakılmış bir değişkeni kullanmak hatadır (yerel değişkenlerde derleme hatası, genel değişkenlerde çalışma zamanı hatası). Değişken `let` ile yeniden bildirilirse tekrar kullanılabilir.
- Yerel bir değişken yalnızca bildirildiği blok içinde serbest bırakılabilir. Genel değişkenler her yerde serbest bırakılabilir.
- Fonksiyonlar serbest bırakılamaz.
- `free` kullanılmasa bile yerel değişkenler blokları bittiğinde yok olur.

## 5. İşleçler

| Grup | İşleçler |
|---|---|
| Aritmetik | `+` `-` `*` `/` `%`, tekli `-` |
| Dize birleştirme | `"a" + value` |
| Karşılaştırma | `==` `!=` `<` `<=` `>` `>=` |
| Mantık | `and` `or` `not` |
| Üyelik | `value in list`, `key in map`, `character in string` |

- `==` ve `!=`, listelerin ve eşlemlerin içeriğini karşılaştırır (eşlemlerde anahtar sırası önemli değildir).
- `+` ve `-`, listelerde ve eşlemlerde kullanılamaz. Bunlar yalnızca metotlarla değiştirilir.

## 6. Köşeli parantezle erişim

Köşeli parantezin içine sıradan bir ifade yazılır. Liste için indis (0'dan başlar), eşlem için anahtar yazın.

```mynah
m["name"]                      # "name" metni anahtardır
xs[0]   xs[-1]                 # sayılar olduğu gibi
m[key_var]   xs[i]   xs[i + 1] # bir değişkenin veya ifadenin değeri
m["name"] = "value"            # yazma. += ve benzerleri de çalışır
```

- `m[name]`, `name` değişkeninin değerini anahtar olarak kullanır. Düz metin olan anahtarlar tırnak içine alınır.
- `m.name` gösterimi yoktur. `${ }` anahtar konumunda kullanılmaz (`${ }` yalnızca dizelerin ve istemlerin içinde kullanılır).
- Var olmayan bir konumu okumak hem listelerde hem eşlemlerde `nil` verir: `xs[99]`, `m["missing_key"]`. Listenin var olmayan bir konumuna değer koymak (`xs[99] = 1`) hatadır; sona eklemek için `xs.push(value)` kullanın.
- Köşeli parantezle bir dizeden karakter alınamaz. `for character in string` veya `list(string)` kullanın.

## 7. Akış denetimi

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # bir aralık
for x in a_list { ... }
for k in a_map { ... }         # anahtarların üzerinden geçer
for c in "string" { ... }      # karakterlerin üzerinden geçer
break
continue
```

## 8. Fonksiyonlar

```mynah
fn add(a: int, b: int) -> int {        # tür bildirimleri isteğe bağlıdır
  return a + b
}
print(add(1, 2))
```

## 9. Tür bildirimleri

| Gösterim | Anlamı |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Temel türler |
| `[T]` | T öğelerinden oluşan bir liste |
| `{key: T, ...}` | Bu anahtarları içeren bir eşlem. Anahtarlar yalın ad olarak yazılır: `{name: string}`. Yalnızca ad olarak yazılamayan anahtarlar tırnak alır: `{"final score": int}` |
| `["a", "b"]` | Bu dizelerden biri (en az iki tane yazın) |
| `T?` | T veya `nil` |

- Türler `let name: type` içinde, fonksiyon parametrelerinde ve `-> return type` kısmında, ayrıca `ask(...) -> type` içinde yazılır.
- Çalışma zamanında yalnızca tür yazdığınız yerler denetlenir.
- `"a"|"b"` gösterimi yoktur.

## 10. Tür dönüşümü

Bir tür adını fonksiyon gibi çağırmak, değeri o türe dönüştürür.

| Çağrı | Sonuç |
|---|---|
| `string(value)` | Değerin metin hâli. `string(29)` → `"29"` |
| `string(list, separator)` | Ayırıcıyla birleştirilmiş öğeler. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Sayı olarak. Okunamayan bir dize `nil` verir; `true`/`false` ise `1`/`0` verir |
| `int(value)` | Kesirli kısmı atılarak tam sayı olarak. `int("-2.9")` → `-2` |
| `bool(value)` | Yalnızca `nil` ve `false`, `false` olur; geri kalan her şey `true` olur (`0` ve `""` da `true` olur) |
| `list(value)` | Liste kopyalanır, dize karakterlerine ayrılır, eşlem anahtarlarına dönüşür |
| `map(value)` | Eşlem kopyalanır, `[[key, value], ...]` biçimindeki liste eşleme dönüşür |

- Dönüştürülemeyen çeşitten değerler (`number([1])`, `list(3)` vb.) çalışma zamanı hatasıdır.
- Kopyalar sığdır.
- `any` için dönüşüm fonksiyonu yoktur. Bir tür adını parantezsiz, tek başına yazmak derleme hatasıdır.

## 11. Liste ve eşlem metotları

Yalnızca `target.name(args)` biçiminde çağrılırlar. `pick` dışındakilerin hepsi hedefi yerinde değiştirir.

| Çağrı | Ne yapar | Döndürdüğü |
|---|---|---|
| `xs.push(value)` | Sona ekler | `xs` |
| `xs.push(list)` | Öğeleri sona ekler | `xs` |
| `m.push(map)` | Eşlemi birleştirir. Aynı anahtarlarda sonraki eşlemin değeri geçerli olur | `m` |
| `xs.remove(value)` | Bu değere eşit bütün öğeleri çıkarır | `xs` |
| `xs.remove([value, ...])` | Listedeki değerlerin hepsini çıkarır | `xs` |
| `m.remove(key)` | Anahtar:değer çiftini anahtara göre siler | `m` |
| `m.remove([key, ...])` | Listedeki anahtarları siler | `m` |
| `xs.sort()` | Değere göre sıralar | `xs` |
| `m.sort()` | Anahtara göre sıralar | `m` |
| `m.sort_by_value()` | Değere göre sıralar (listedeki `sort()` ile aynıdır) | `m` |
| `xs.shift()` | Baştan çıkarır (yalnızca listeler) | Çıkarılan değer (boşsa `nil`) |
| `xs.pop()` | Sondan çıkarır (yalnızca listeler) | Çıkarılan değer (boşsa `nil`) |
| `xs.shuffle()` | Öğeleri rastgele sıraya koyar (yalnızca listeler) | `xs` |
| `xs.pick()` | Rastgele bir öğe. Liste değişmez (yalnızca listeler) | Öğe (boşsa `nil`) |

- Aynı ad, listelerde ve eşlemlerde aynı işi yapar: `push` ekler, `remove` çıkarır, `sort` sıralar.
- Bir eşleme tek bir anahtar:değer çifti koymanın tek yolu `m["key"] = value` yazmaktır. `m.set` veya `m.add` yoktur.
- `shift`, `pop` ve `pick` dışındakilerin hepsi hedefi döndürür, bu yüzden çağrılar zincirlenebilir: `m.push({"a": 1}).remove("b")`.
- `push` veya `remove` metoduna bir liste verildiğinde her zaman içindeki öğeler tek tek işlenir. Listenin kendisini tek bir öğe olarak ele almak için onu bir kez daha sarın: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- `remove`; olmayan değerleri, olmayan anahtarları ve anahtar olamayan değerleri (`nil` vb.) atlar. Metot argümanında anahtar bir değerdir, bu yüzden onu dize olarak yazın: `m.remove("name")`.
- Sıralama düzeni şöyledir: mantıksal değerler < sayılar < dizeler < geri kalan her şey; eşit değerler özgün sıralarını korur. `nil`, listeler, eşlemler ve fonksiyonlar özgün sıralarıyla sonda toplanır.
- Noktadan sonra yalnızca bu metotlar gelebilir. Metot adları ayrılmış sözcük değildir, bu yüzden değişken adı olarak kullanılabilirler.
- Bir eşlemin anahtar listesini `list(m)` ile alın.

Çalışma zamanı hatası olan durumlar:

| Çağrı | Çalışma zamanı hatası |
|---|---|
| `push` | Hedef ne liste ne de eşlemdir; bir eşleme eşlem olmayan bir değer verilmiştir |
| `remove` `sort` `sort_by_value` | Hedef ne liste ne de eşlemdir |
| `shift` `pop` `shuffle` `pick` | Hedef bir liste değildir |

Bilinmeyen bir metot adı, yanlış sayıda argüman ve parantezsiz `xs.shift` derleme hatasıdır.

## 12. Yerleşik fonksiyonlar

| Fonksiyon | Ne yapar |
|---|---|
| `print(value, ...)` | Değerleri tek satırda yazdırır |
| `len(value)` | Bir dizedeki karakter sayısı, bir listedeki veya eşlemdeki öğe sayısı |
| `type(value)` | Dize olarak tür adı |
| `split(string, separator)` | Dizenin parçalarından oluşan bir liste |
| `args()` | Başlatma sırasında betik adından sonra yazılan argümanlar (dizelerden oluşan bir liste) |
| `input()`, `input(prompt text)` | Çalışma sırasında bir satırı, satır sonu olmadan dize olarak okur. Boş satır `""`; girdinin sonunda `nil` |
| `log(value, ...)` | Ekrana yazdırmadan yalnızca günlük dosyasına bir satır yazar |
| `sleep(seconds)` | O süre kadar bekler. Kesirli değerler kullanılabilir |
| `await(value, ...)` | Listelerin ve eşlemlerin içindekiler de dâhil, değerler arasındaki beklemedeki her `async ask` çağrısını bekler. `nil` döndürür |
| `to_json(value)`, `from_json(string)` | JSON'a dönüştürür, JSON okur |
| `gc()` | GC'yi hemen çalıştırır |
| `time()` | 1970-01-01 UTC'den bu yana geçen saniye olarak şu anki zaman, ondalık kısmıyla. `sleep` ve `ask` sırasında da ilerler; bir şeyin ne kadar sürdüğünü ölçmek için bunu kullanın |
| `date()`, `date(format)`, `date(format, time)` | Şu anki veya verilen zamandaki (`time()` gibi, saniye) yerel tarih ve saat, dize olarak: `"2026-12-21 14:05:09"`. Biçim, strftime dönüşümlerini kullanır: `date("%Y/%m/%d")` → `"2026/12/21"` (`%Z` kullanılamaz) |
| `datetime()`, `datetime(time)` | Yerel tarih ve saati bir eşleme ayırır: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. `weekday` 1 (pazartesi) ile 7 (pazar) arasındadır; `yearday` 1 Ocak'ta 1'dir |
| `timestamp(map)` | `datetime` işleminin tersi: eşlemi saniyeye çevirir. `year` zorunludur; `month` ve `day` için varsayılan 1, diğerleri için 0'dır. Aralığı aşan değerler sonraki birime aktarılır: `"month": 13` ertesi yılın ocak ayıdır. `weekday` ve `yearday` yok sayılır; başka her anahtar hatadır |
| `parse_date(string)` | `"2026-12-22"`, `"2026-12-22 14:05"` veya `"2026-12-22 14:05:09"` biçimini (boşluk yerine `T` de olur) yerel saat olarak okur ve saniyeyi döndürür. Metin başka bir biçimdeyse veya var olmayan bir günü gösteriyorsa `nil` |
| `rand()`, `rand(a, b)` | 0 ile 1 arasında (1 hariç) rastgele bir sayı; `a` ile `b` arasında, ikisi de dâhil, rastgele bir tam sayı. Parola veya anahtar için uygun değildir |
| `seed(n)` | Çalıştırma tekrarlanabilsin diye rastgele diziyi bir tam sayıyla sabitler. Aynı tohum her işletim sisteminde aynı sayıları verir. Belirlenmezse her çalıştırma farklıdır |
| `clock()` `sqrt(x)` `floor(x)` | Programın kullandığı CPU süresi (saniye), karekök, aşağı yuvarlama |

Zamanlar sayıdır: 1970-01-01 UTC'den bu yana geçen saniyeler. Bir zamanı kaydırmak için saniye ekleyin (`time() + 86400` bir gün sonrasıdır); yaz saati değişiminde saatin gösterdiği zamanı korumak için bir eşlem üzerinden gidin: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. 1970 ile 3000 arasındaki zamanlar çalışır; diğerleri çalışma zamanı hatasıdır (`parse_date` ise `nil` döndürür).

### Günlük dosyası

Çalışma sırasında ekrandan geçen her şey olduğu gibi günlük dosyasına da yazılır. Tarih ve saat yalnızca başlangıç ve bitiş satırlarında görünür.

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

| Kaydedilen | Günlükte nasıl görünür |
|---|---|
| `print()` çıktısı | Ekrandakiyle aynı |
| `input()` | Ekrandaki gibi, girilen metin istemin hemen ardında: `Name: Minji` |
| Derleme hataları, çalışma zamanı hataları | Ekrandakiyle aynı (çağrı izi dâhil) |
| `log(value, ...)` | Değerler tek satırda. Ekranda gösterilmez, yalnızca günlüğe kaydedilir |
| Bir ajana gönderilen istem | `[ask] agent-name: prompt` — yalnızca ilk 100 karakter, daha uzunsa ardından `…` gelir (satır sonları boşluğa dönüşür) |
| Bir ajanın döndürdüğü sonuç | `[answer] agent-name: result` (tamamı) |
| `async ask` | Aynı iki satır, bir sıra numarasıyla: başladığında `[ask #3] agent-name: prompt`, beklendiğinde `[answer #3] agent-name: result` |

- Her çalıştırma `# script-file-name` ve `(yyyy-mm-dd hh:mm:ss start)` ile başlar, `(yyyy-mm-dd hh:mm:ss end)` ile biter; aralarında boş satırlar bulunur. Bitiş satırı, çalışma bir hatayla sonlansa bile yazılır.
- Günlük dosyasını başlatırken `--log path` ile belirlersiniz. Belirlemezseniz betik adındaki `.myn` yerine `.log` konarak elde edilen ad kullanılır (`a.myn` → `a.log`).
- Dosya her çalıştırmada temizlenmez; yeni çıktı sona eklenir.
- Yeni bir günlük dosyasını yalnızca sahibi okuyabilir, çünkü içinde istemler ve yanıtlar vardır. Varsayılan günlük, sembolik bağlantı üzerinden açılmaz (aksi hâlde betiğin yanına yerleştirilen bir bağlantı çıktıyı başka bir dosyaya yönlendirebilirdi); `--log` ile verilen yol bağlantı olsa bile izlenir, bu yüzden `--log /dev/stderr` çalışır.
- Günlük dosyası açılamazsa Mynah bunu bir kez bildirir ve günlük tutmadan çalışmayı sürdürür (bu durumda `log()` fonksiyonunu doğrudan çağırmak çalışma zamanı hatasıdır).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # '--' seçenekleri bitirir: sonraki argüman '-' ile başlasa bile betiktir
```

## 13. Ajanlar

Kullandığınız ajanları dosyanın en başında `agent` ile bildirin ve `ask` ile çağırın.

```mynah
agent claude                                      # ilk bildirilen, varsayılan ajandır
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

| Çeşit | Çalıştırdığı komut | Sonucun nasıl alındığı |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON çıktısı; tür `--json-schema` ile iletilir |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standart çıktı |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standart çıktı |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standart çıktı |
| `cli` | Başka herhangi bir program: `cmd [args...] prompt` | Standart çıktı |

- Ajanlar diğer bütün deyimlerden önce bildirilir. Her çeşit, shell üzerinden geçmeden bir komut satırı programı çalıştırarak işler; bu yüzden istem, hangi karakterleri içerirse içersin güvenlidir.
- Windows'ta npm ile kurulan bir program (bir `.cmd` dosyası) komut istemi olmadan doğrudan başlatılır. Diğer toplu iş dosyalarını komut istemi çalıştırır; istem, içindeki hiçbir karakter komut gibi davranmayacak şekilde tırnak içine alınır. Satır sonu içeren bir istem böyle bir dosyaya geçirilemez.
- Seçenekler değişmez değer olarak yazılır (bir dize, `true`/`false` veya dizelerden oluşan bir liste). Ortak: `cmd` (çalıştırılabilir dosya; `cli` için zorunludur), `args` (ek komut satırı argümanları), `model`, `system` (sistem istemi), `dir` (çalışma dizini). Yalnızca `claude`: `tools` (izin verilen araçlar), `permission`. `cli` için `model` seçeneği yoktur.
- Standart çıktıdan yanıt veren çeşitlerde `-> type`, istemin sonuna bir JSON Schema yönergesi ekler ve JSON, dönen metinden ayıklanır. `system` ise istemin başına eklenir.
- `ask(name)` içinde adı boş bırakırsanız varsayılan ajan kullanılır. Parantezler atlanamaz.
- `-> type` yazılmazsa yanıt dize olarak döner. Dönen değer türe göre denetlenir.
- `/* */` içindeki kısım yorum değil, istemdir. Birden çok satıra yayılabilir; baştaki ve sondaki boş satırlar ile ortak girinti atılır.
- Bir istemin içindeki `${expr}`, değeri o konuma ekler (listeler ve eşlemler JSON olarak). `${` karakterlerinin kendisini `\$`, bloğu kapatmayan bir `*/` işaretini de `\*/` olarak yazın.
- `ask` bir ifadedir, bu yüzden her yerde kullanılabilir: `let`, `if`, `return` içinde veya fonksiyon argümanı olarak. İfade beklenen bir yerde `agent` kullanmak derleme hatasıdır.

### Eşzamansız çağrılar

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Kural | Ayrıntılar |
|---|---|
| `async ask(...)` | Ajanı başlatır ve hemen beklemedeki bir değer döndürür. `async` sözcüğünden sonra yalnızca bir `ask` çağrısı gelebilir |
| `await(value, ...)` | Listelerin ve eşlemlerin içindekiler de dâhil, argümanlar arasındaki beklemedeki her değeri bekler |
| Beklemedeki bir değeri kullanmak | Aritmetik, karşılaştırma, `print`, `if`, indisleme, yerleşik fonksiyonlar ve metotlar değeri bekler ve sonuçla devam eder |
| Beklemedeki bir değeri taşımak | Atama, liste ve eşlem değişmezleri, kendi fonksiyonlarınızın argümanları, `return`, `push`, `pop`, `shift` beklemez. `len(xs)` yalnızca `xs` kendisi beklemedeyse bekler |
| Hatalar | Başarısız olan bir ajan veya `-> type` ile uyuşmayan bir yanıt, çalışma zamanı hatasını değerin beklendiği yerde verir |
| Tür bildirimleri | Beklemedeki bir değer, değişken veya parametre tür bildiriminden geçer; yanıt geldiğinde ask çağrısının kendi `-> type` türüne göre denetlenir |
| Sınır | Aynı anda en çok 8 ajan çalışır; fazladan bir `async ask`, birinin bitmesini bekler |
| Kullanılmayan ask çağrıları | Artık hiçbir şeyin başvurmadığı bir ask çağrısı, GC onu serbest bıraktığında durdurulur; betiğin sonunda hâlâ çalışan ask çağrıları da durdurulur |
