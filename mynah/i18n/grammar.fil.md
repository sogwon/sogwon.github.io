# Grammar ng Mynah

Ito ang kumpletong grammar ng wikang Mynah. Kung bago ka pa lang, magsimula sa [gabay](guide.md). Nasa [README](../README.md) ang pag-install, kung paano magpatakbo, at mga tala tungkol sa implementation.

## 1. Mga pangunahing panuntunan

- Isang statement bawat linya, walang semicolon. Gumagamit ng `{ }` ang mga block.
- Ang comment ay mula sa `#` hanggang sa dulo ng linya.
- Ang mga identifier ay puwedeng isulat sa anumang wika, hindi lang sa mga letrang Ingles.
- Laging may parentheses ang mga tawag: `f(x)`, `print(a, b)`, `ask()`.
- Puwedeng mag-nest nang hanggang 256 antas ang mga bracket, block, type annotation, at string sa loob ng `${expr}`; compile error ang mas malalim pa rito.

## 2. Mga reserved word

| Grupo | Mga reserved word |
|---|---|
| Pag-declare at pag-free | `agent` `let` `fn` `free` |
| Daloy | `if` `else` `while` `for` `in` `break` `continue` `return` |
| Mga tawag | `ask` `async` `print` |
| Mga value | `true` `false` `nil` |
| Lohika | `and` `or` `not` |
| Mga type | `int` `number` `string` `bool` `any` `list` `map` |

Hindi puwedeng gamitin ang reserved word bilang pangalan ng variable o function, o bilang key ng map.

## 3. Mga value

| Uri | Notasyon |
|---|---|
| Numero | `42`, `3.5`, `-1` |
| String | `"text"` — nagsisingit ng value ang `${expr}`; ang literal na `${` ay `\$` |
| Boolean, wala | `true`, `false`, `nil` |
| List | `[1, 2, 3]` |
| Map | `{"name": "Minji", 1: "a", key_var: 85, "final " + subject: 70}` |
| Function | First-class function na dine-declare gamit ang `fn` (walang closure) |

Mga ordinaryong expression ang mga key ng map. Nilalagyan ng quotes ang mga key na literal na teksto, at binabasa bilang variable ang pangalang walang quotes: sa `{subject: 85}`, ang key ay ang value ng variable na `subject`. Ang mga value na puwedeng maging key ay mga string, numero, at boolean.

## 4. Mga variable

```mynah
let x = 1
let name: string = "Minji"     # opsiyonal ang type annotation
x = 2
x += 1                         # += -= *= /=
free x                         # i-free ito. Gumagana rin ang free a, b
```

- Pinuputol ng `free` ang ugnayan ng variable at ng value nito. Nababawi ang memory sa susunod na GC kung wala nang ibang tumutukoy sa value.
- Error ang paggamit ng variable na na-free na (compile error para sa mga local variable, runtime error para sa mga global variable). Magagamit ito ulit kapag dineclare ulit gamit ang `let`.
- Mafi-free lang ang local variable sa loob ng block kung saan ito dineclare. Mafi-free ang mga global variable kahit saan.
- Hindi puwedeng i-free ang mga function.
- Kahit walang `free`, nawawala ang mga local variable kapag natapos ang block nila.

## 5. Mga operator

| Grupo | Mga operator |
|---|---|
| Arithmetic | `+` `-` `*` `/` `%`, unary na `-` |
| Pagdudugtong ng string | `"a" + value` |
| Paghahambing | `==` `!=` `<` `<=` `>` `>=` |
| Lohika | `and` `or` `not` |
| Pagiging kasapi | `value in list`, `key in map`, `character in string` |

- Inihahambing ng `==` at `!=` ang laman ng mga list at map (hindi mahalaga ang pagkakasunod ng mga key sa map).
- Hindi magagamit ang `+` at `-` sa mga list at map. Nababago lang ang mga ito sa pamamagitan ng mga method.

## 6. Access gamit ang square bracket

Ordinaryong expression ang inilalagay sa loob ng square bracket. Para sa list, isulat ang index (nagsisimula sa 0); para sa map, isulat ang key.

```mynah
m["name"]                      # ang tekstong "name" ang key
xs[0]   xs[-1]                 # mga numero, kung ano sila
m[key_var]   xs[i]   xs[i + 1] # ang value ng variable o ng expression
m["name"] = "value"            # pagsulat. Gumagana rin ang += at mga katulad nito
```

- Ginagamit ng `m[name]` ang value ng variable na `name` bilang key. Nilalagyan ng quotes ang mga key na literal na teksto.
- Walang notasyong `m.name`. Hindi ginagamit ang `${ }` sa puwesto ng key (ginagamit lang ang `${ }` sa loob ng mga string at prompt).
- Ang pagbasa sa slot na wala ay nagbibigay ng `nil` para sa list at sa map: `xs[99]`, `m["missing_key"]`. Error ang paglalagay ng value sa slot ng list na wala (`xs[99] = 1`); para magdagdag sa dulo, gamitin ang `xs.push(value)`.
- Hindi ka makakakuha ng character mula sa string gamit ang square bracket. Gamitin ang `for character in string` o `list(string)`.

## 7. Kontrol ng daloy

```mynah
if condition { ... } else if condition { ... } else { ... }
while condition { ... }
for i in 0..10 { ... }         # isang range
for x in a_list { ... }
for k in a_map { ... }         # dinadaanan ang mga key
for c in "string" { ... }      # dinadaanan ang mga character
break
continue
```

## 8. Mga function

```mynah
fn add(a: int, b: int) -> int {        # opsiyonal ang mga type annotation
  return a + b
}
print(add(1, 2))
```

## 9. Mga type annotation

| Notasyon | Kahulugan |
|---|---|
| `int` `number` `string` `bool` `any` `list` `map` `fn` | Mga pangunahing type |
| `[T]` | List ng T |
| `{key: T, ...}` | Map na may ganoong mga key. Isinusulat ang mga key bilang pangalan lang: `{name: string}`. Ang mga key lang na hindi maisusulat bilang pangalan ang nilalagyan ng quotes: `{"final score": int}` |
| `["a", "b"]` | Isa sa mga string na ito (sumulat ng hindi bababa sa dalawa) |
| `T?` | T o `nil` |

- Isinusulat ang mga type sa `let name: type`, sa mga parameter ng function at sa `-> return type`, at sa `ask(...) -> type`.
- Ang mga lugar lang na nilagyan mo ng annotation ang tsine-check sa run time.
- Walang notasyong `"a"|"b"`.

## 10. Pag-convert ng type

Kapag tinawag ang pangalan ng type na parang function, kino-convert nito ang value sa type na iyon.

| Tawag | Resulta |
|---|---|
| `string(value)` | Ang value bilang teksto. `string(29)` → `"29"` |
| `string(list, separator)` | Ang mga element na pinagdugtong gamit ang separator. `string(["a", "b"], ", ")` → `"a, b"` |
| `number(value)` | Bilang numero. Ang string na hindi mabasa ay nagbibigay ng `nil`; ang `true`/`false` ay nagbibigay ng `1`/`0` |
| `int(value)` | Bilang integer, tinatanggal ang fractional na bahagi. `int("-2.9")` → `-2` |
| `bool(value)` | Ang `nil` at `false` lang ang `false`; lahat ng iba pa ay `true` (pati ang `0` at `""` ay `true`) |
| `list(value)` | Kinokopya ang list, nagiging mga character nito ang string, nagiging mga key nito ang map |
| `map(value)` | Kinokopya ang map, nagiging map ang list na `[[key, value], ...]` |

- Runtime error ang mga value na may uring hindi mako-convert (`number([1])`, `list(3)`, at iba pa).
- Shallow ang mga kopya.
- Walang conversion function ang `any`. Compile error ang pagsulat ng pangalan ng type nang mag-isa, walang parentheses.

## 11. Mga method ng list at map

Tinatawag lang ang mga ito sa anyong `target.name(args)`. Lahat maliban sa `pick` ay direktang binabago ang target.

| Tawag | Ginagawa | Ibinabalik |
|---|---|---|
| `xs.push(value)` | Idagdag sa dulo | `xs` |
| `xs.push(list)` | Idagdag ang mga element sa dulo | `xs` |
| `m.push(map)` | I-merge ang map. Sa magkaparehong key, ang value mula sa mas huling map ang mananaig | `m` |
| `xs.remove(value)` | Alisin ang bawat element na katumbas ng value na iyon | `xs` |
| `xs.remove([value, ...])` | Alisin ang lahat ng value na nasa list | `xs` |
| `m.remove(key)` | Burahin ang pares na key:value ayon sa key | `m` |
| `m.remove([key, ...])` | Burahin ang mga key na nasa list | `m` |
| `xs.sort()` | I-sort ayon sa value | `xs` |
| `m.sort()` | I-sort ayon sa key | `m` |
| `m.sort_by_value()` | I-sort ayon sa value (kapareho ng `sort()` sa list) | `m` |
| `xs.shift()` | Alisin mula sa unahan (para sa list lang) | Ang inalis na value (`nil` kung walang laman) |
| `xs.pop()` | Alisin mula sa dulo (para sa list lang) | Ang inalis na value (`nil` kung walang laman) |
| `xs.shuffle()` | Ilagay ang mga element sa random na ayos (para sa list lang) | `xs` |
| `xs.pick()` | Isang random na element. Hindi nagbabago ang list (para sa list lang) | Ang element (`nil` kung walang laman) |

- Pareho ang ginagawa ng parehong pangalan sa list at sa map: nagdadagdag ang `push`, nag-aalis ang `remove`, nagso-sort ang `sort`.
- Ang tanging paraan para maglagay ng iisang pares na key:value sa map ay `m["key"] = value`. Walang `m.set` o `m.add`.
- Lahat maliban sa `shift`, `pop`, at `pick` ay nagbabalik ng target, kaya puwedeng i-chain ang mga tawag: `m.push({"a": 1}).remove("b")`.
- Kapag list ang ibinigay sa `push` o `remove`, lagi nitong pinoproseso nang isa-isa ang mga element sa loob. Para ituring ang mismong list bilang iisang element, balutin pa ito nang isang beses: `xs.push([[1, 2]])`, `xs.remove([[1, 2]])`.
- Nilalaktawan lang ng `remove` ang mga value na wala, mga key na wala, at mga value na hindi puwedeng maging key (`nil` at iba pa). Sa argument ng method, value ang key, kaya isulat ito bilang string: `m.remove("name")`.
- Ang pagkakasunod sa sort ay mga boolean < mga numero < mga string < lahat ng iba pa, at nananatili sa orihinal na pagkakasunod ang magkakaparehong value. Napupunta sa dulo ang `nil`, mga list, mga map, at mga function ayon sa orihinal nilang pagkakasunod.
- Ang mga method lang na ito ang puwedeng sumunod sa tuldok. Hindi reserved word ang mga pangalan ng method, kaya magagamit ang mga ito bilang pangalan ng variable.
- Kunin ang list ng mga key ng map gamit ang `list(m)`.

Mga kasong runtime error:

| Tawag | Runtime error |
|---|---|
| `push` | Hindi list at hindi rin map ang target; binigyan ang map ng value na hindi map |
| `remove` `sort` `sort_by_value` | Hindi list at hindi rin map ang target |
| `shift` `pop` `shuffle` `pick` | Hindi list ang target |

Compile error ang hindi kilalang pangalan ng method, maling bilang ng argument, at `xs.shift` na walang parentheses.

## 12. Mga built-in function

| Function | Ginagawa |
|---|---|
| `print(value, ...)` | I-print ang mga value sa isang linya |
| `len(value)` | Ang bilang ng character sa string, ang bilang ng element sa list o map |
| `type(value)` | Ang pangalan ng type bilang string |
| `split(string, separator)` | List ng mga piraso ng string |
| `args()` | Ang mga argument na isinulat pagkatapos ng pangalan ng script noong pinatakbo (list ng mga string) |
| `input()`, `input(prompt text)` | Magbasa ng isang linya habang tumatakbo, bilang string na walang line break. Ang walang-lamang linya ay `""`; sa dulo ng input, `nil` |
| `log(value, ...)` | Sumulat ng isang linya sa log file lang, nang hindi ito pini-print sa screen |
| `sleep(seconds)` | Huminto nang ganoon katagal. Puwede ang fraction |
| `await(value, ...)` | Hintayin ang bawat pending na `async ask` sa mga value, kasama ang nasa loob ng mga list at map. Nagbabalik ng `nil` |
| `to_json(value)`, `from_json(string)` | I-convert sa JSON, basahin ang JSON |
| `gc()` | Patakbuhin agad ang GC |
| `time()` | Ang kasalukuyang oras sa segundo mula 1970-01-01 UTC, may fraction. Tuloy ang bilang habang may `sleep` at `ask`, kaya gamitin ito para sukatin kung gaano katagal ang isang bagay |
| `date()`, `date(format)`, `date(format, time)` | Lokal na petsa at oras bilang string, ngayon o sa ibinigay na oras (segundo, gaya ng mula sa `time()`): `"2026-12-21 14:05:09"`. Gumagamit ang format ng mga strftime conversion: `date("%Y/%m/%d")` → `"2026/12/21"` (hindi puwede ang `%Z`) |
| `datetime()`, `datetime(time)` | Lokal na petsa at oras na hinati sa isang map: `{"year": 2026, "month": 12, "day": 22, "hour": 14, "minute": 5, "second": 9, "weekday": 2, "yearday": 356}`. Ang `weekday` ay 1 (Lunes) hanggang 7 (Linggo); ang `yearday` ay 1 sa Enero 1 |
| `timestamp(map)` | Kabaligtaran ng `datetime`: mula map tungong segundo. Kailangan ang `year`; 1 ang default ng `month` at `day`, at 0 ang iba. Lumilipat sa susunod na yunit ang mga value na lampas sa saklaw: ang `"month": 13` ay Enero ng susunod na taon. Hindi pinapansin ang `weekday` at `yearday`; error ang anumang ibang key |
| `parse_date(string)` | Basahin ang `"2026-12-22"`, `"2026-12-22 14:05"`, o `"2026-12-22 14:05:09"` (puwede rin ang `T` kapalit ng space) bilang lokal na oras at ibalik ang segundo. `nil` kung iba ang anyo ng text o kung tumutukoy ito sa araw na wala naman |
| `rand()`, `rand(a, b)` | Random na numero mula 0 hanggang 1 (hindi kasama ang 1); random na integer mula `a` hanggang `b`, kasama ang dalawa. Hindi para sa mga password o key |
| `seed(n)` | Itakda ang random na pagkakasunod-sunod gamit ang isang integer, para maulit ang isang pagtakbo. Pareho ang mga numerong ibinibigay ng parehong seed sa bawat OS. Kung wala ito, iba-iba ang bawat pagtakbo |
| `clock()` `sqrt(x)` `floor(x)` | CPU time na nagamit ng program (segundo), square root, round down |

Mga numero ang oras: segundo mula 1970-01-01 UTC. Magdagdag ng segundo para iusog ang oras (ang `time() + 86400` ay makalipas ang isang araw); para mapanatili ang parehong oras sa orasan kahit magpalit ang daylight saving time, dumaan sa isang map: `let d = datetime()`, `d["day"] += 1`, `timestamp(d)`. Gumagana ang mga oras mula 1970 hanggang 3000; runtime error ang iba (`nil` ang ibinabalik ng `parse_date`).

### Ang log file

Lahat ng dumadaan sa screen habang tumatakbo ay isinusulat din sa log file nang walang pagbabago. Sa mga linya ng simula at wakas lang lumalabas ang petsa at oras.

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

| Ang nire-record | Paano ito lumalabas sa log |
|---|---|
| Output ng `print()` | Kapareho ng nasa screen |
| `input()` | Gaya ng nasa screen, ang inilagay na teksto kasunod mismo ng prompt: `Name: Minji` |
| Mga compile error, mga runtime error | Kapareho ng nasa screen (kasama ang call trace) |
| `log(value, ...)` | Ang mga value sa isang linya. Hindi ipinapakita sa screen, sa log lang nire-record |
| Prompt na ipinadala sa agent | `[ask] agent-name: prompt` — ang unang 100 character lang, sinusundan ng `…` kung mas mahaba (nagiging space ang mga newline) |
| Resultang ibinalik ng agent | `[answer] agent-name: result` (buo) |
| `async ask` | Ang parehong dalawang linya na may serial number: `[ask #3] agent-name: prompt` kapag nagsimula ito, `[answer #3] agent-name: result` kapag hinintay ito |

- Nagsisimula ang bawat pagtakbo sa `# script-file-name` at `(yyyy-mm-dd hh:mm:ss start)` at nagtatapos sa `(yyyy-mm-dd hh:mm:ss end)`, na may mga blangkong linya sa pagitan. Isinusulat ang linya ng wakas kahit natapos sa error ang pagtakbo.
- Itinatakda mo ang log file gamit ang `--log path` sa pagpapatakbo. Kung hindi, ito ang pangalan ng script na ang `.myn` ay pinalitan ng `.log` (`a.myn` → `a.log`).
- Hindi binubura ang laman ng file sa bawat pagtakbo; idinadagdag sa dulo ang bagong output.
- Ang may-ari lang ang makakabasa ng bagong log file, dahil laman nito ang mga prompt at sagot. Hindi binubuksan ang default na log sa pamamagitan ng symbolic link (kung hindi, puwedeng ilihis ng isang link na itinanim sa tabi ng script ang output papunta sa ibang file); sinusundan ang path na ibinigay sa `--log` kahit link ito, kaya gumagana ang `--log /dev/stderr`.
- Kapag hindi mabuksan ang log file, iuulat ito ng Mynah nang isang beses at magpapatuloy nang walang pag-log (runtime error na sa puntong iyon ang direktang pagtawag sa `log()`).

```sh
./mynah --log run.log script.myn arg1 arg2
./mynah -- -odd-name.myn arg1         # tinatapos ng '--' ang mga option: ang susunod na argument ang script kahit nagsisimula ito sa '-'
```

## 13. Mga agent

I-declare ang mga agent na gagamitin mo gamit ang `agent` sa itaas ng file, at tawagin ang mga ito gamit ang `ask`.

```mynah
agent claude                                      # ang unang na-declare ang default na agent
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

| Uri | Command na pinapatakbo nito | Paano tinatanggap ang resulta |
|---|---|---|
| `claude` | [Claude Code](https://claude.com/claude-code): `claude -p --output-format json ... -- prompt` | JSON output; ipinapasa ang type gamit ang `--json-schema` |
| `codex` | Codex CLI: `codex exec --skip-git-repo-check -- prompt` | Standard na output |
| `gemini` | Gemini CLI: `gemini -p prompt` | Standard na output |
| `antigravity` | [Antigravity CLI](https://antigravity.google/product/antigravity-cli): `agy -p prompt` | Standard na output |
| `cli` | Anumang ibang program: `cmd [args...] prompt` | Standard na output |

- Dine-declare ang mga agent bago ang anumang ibang statement. Gumagana ang bawat uri sa pamamagitan ng pagpapatakbo ng command-line program, nang hindi dumadaan sa shell, kaya ligtas ang prompt anuman ang mga character na laman nito.
- Sa Windows, ang program na na-install gamit ang npm (isang `.cmd` file) ay direktang pinapatakbo, nang hindi dumadaan sa command prompt. Ang anumang ibang batch file ay pinapatakbo ng command prompt, at naka-quote ang prompt para walang character dito ang kumilos bilang command; hindi maipapasa sa ganoong file ang prompt na may line break.
- Isinusulat ang mga opsyon bilang literal (string, `true`/`false`, o list ng mga string). Para sa lahat: `cmd` (ang executable; kailangan para sa `cli`), `args` (mga dagdag na command-line argument), `model`, `system` (system prompt), `dir` (working directory). Para sa `claude` lang: `tools` (mga pinapayagang tool), `permission`. Ang `cli` ay walang opsyong `model`.
- Para sa mga uring sumasagot sa standard na output, nagdadagdag ang `-> type` ng JSON Schema na instruction sa dulo ng prompt, at kinukuha ang JSON mula sa ibinalik na text. Inilalagay ang `system` sa unahan ng prompt.
- Kapag iniwan mong walang laman ang pangalan sa `ask(name)`, ang default na agent ang gagamitin. Hindi puwedeng alisin ang parentheses.
- Kapag inalis mo ang `-> type`, string ang babalik na sagot. Tsine-check ang ibinalik na value laban sa type.
- Ang nasa loob ng `/* */` ay hindi comment kundi ang prompt. Puwede itong umabot ng maraming linya; tinatanggal ang mga blangkong linya sa unahan at dulo at ang common indentation.
- Ang `${expr}` sa loob ng prompt ay nagsisingit ng value sa puwestong iyon (mga list at map bilang JSON). Isulat ang literal na `${` bilang `\$`, at ang `*/` na hindi nagsasara ng block bilang `\*/`.
- Expression ang `ask`, kaya magagamit ito kahit saan: sa `let`, `if`, `return`, o sa argument ng function. Compile error ang paggamit ng `agent` kung saan expression ang inaasahan.

### Async

```mynah
let a = async ask(reviewer) -> [string] /* Review file A */
let b = async ask(coder) -> int /* Count the tests */
await(a, b)
```

| Panuntunan | Mga detalye |
|---|---|
| `async ask(...)` | Sinisimulan ang agent at agad na nagbabalik ng pending na value. Ang `async` ay puwede lang sundan ng tawag sa `ask` |
| `await(value, ...)` | Hinihintay ang bawat pending na value sa mga argument, kasama ang nasa loob ng mga list at map |
| Paggamit ng pending na value | Hinihintay ito ng arithmetic, paghahambing, `print`, `if`, pag-index, at ng mga built-in function at method, saka nagpapatuloy gamit ang resulta |
| Paglilipat ng pending na value | Hindi naghihintay ang assignment, mga list at map literal, mga argument ng sarili mong function, `return`, `push`, `pop`, `shift`. Naghihintay lang ang `len(xs)` kung ang `xs` mismo ang pending |
| Mga error | Ang pumalyang agent o sagot na hindi tumutugma sa `-> type` ay naglalabas ng runtime error kung saan hinihintay ang value |
| Mga type annotation | Pumapasa ang pending na value sa annotation ng variable o parameter; tsine-check ang sagot laban sa sariling `-> type` ng ask pagdating nito |
| Limitasyon | Hanggang 8 agent ang sabay-sabay na tumatakbo; ang kasunod na `async ask` ay maghihintay na may matapos |
| Mga ask na hindi nagamit | Ihinihinto ang ask na wala nang tumutukoy kapag ni-free ito ng GC, at ihinihinto ang mga ask na tumatakbo pa sa dulo ng script |
