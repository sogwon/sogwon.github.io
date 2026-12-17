/* mynah 저장소의 docs/ 를 사이트로 가져온다. 원본은 docs/, 사이트는 복제.
 * (_ 로 시작하는 폴더는 GitHub Pages 가 내보내지 않는다.)
 *
 *   node _tools/sync-docs.js [docs 폴더]     가져오기   (기본: 사이트 저장소 옆의 mynah/docs)
 *   node _tools/sync-docs.js --check         번역이 남은 줄 보기
 *
 * 가져오기가 하는 일
 *   1. docs/guide.md, docs/grammar.md 를 i18n/guide.en.md, i18n/grammar.en.md 와 줄 단위로 비교한다.
 *   2. 나머지 언어 본문(i18n/*.<언어>.md)에 같은 변경을 적용한다:
 *      지워진 줄은 지우고, 새로 생기거나 바뀐 줄은 일단 영어 그대로 넣는다.
 *   3. 영어 본문을 복사하고 guide.html, grammar.html 을 다시 만든다.
 *   4. 번역해야 할 줄 번호를 i18n/pending.json 에 적는다.
 * 그 줄들을 각 언어로 번역한 뒤 --check 로 확인한다. 남은 줄이 없으면 pending.json 은 지워진다.
 *
 * 첫 페이지 문구 가운데 아래 HOME 표에 있는 것은 가이드의 문장을 그대로 가져다 쓴다
 * (i18n/<언어>.json 과 index.html 을 고친다). 가져오기와 --check 때마다 다시 맞춘다.
 * 그 밖의 첫 페이지 문구(제목, 소개 문단 등)는 여기서 다루지 않는다.
 */
var fs = require("fs"), path = require("path");
var here = path.join(__dirname, ".."), dir = path.join(here, "i18n");   /* here: 사이트의 mynah 폴더 */
var DOCS = ["guide", "grammar"];
var PENDING = path.join(dir, "pending.json");

/* 첫 페이지 문구 ← 가이드의 문장. 영어 본문에서 이 글로 시작하는 줄을 찾아, 각 언어 본문의 같은 줄을 쓴다 */
var HOME = {
  llm_p: ["Agents are called by running command-line programs", "Mynah does not handle API keys"],
  card1_p: ["Declare the agents you use"],
  card2_p: ["- What is inside `/* */` is not a comment", "- `${expr}` inside the text is replaced"],
  card3_p: ["The agent's answer arrives not as prose"],
  card4_p: ["One agent call can take a while."],
  types_p: ["If you write types on the parameters and the result"]
};

function read(file) { return fs.readFileSync(file, "utf8").split("\n"); }
function write(file, lines) { fs.writeFileSync(file, lines.join("\n")); }
function languages(name) {
  var re = new RegExp("^" + name + "\\.(.+)\\.md$");
  return fs.readdirSync(dir).map(function (f) { var m = re.exec(f); return m && m[1]; })
    .filter(function (l) { return l && l !== "en"; }).sort();
}

/* 줄 단위 비교: [{same, a0, a1, b0, b1}] — a 의 [a0, a1) 이 b 의 [b0, b1) 로 바뀐다 */
function diff(a, b) {
  var n = a.length, m = b.length, i, j;
  var lcs = [];
  for (i = 0; i <= n; i++) lcs.push(new Uint16Array(m + 1));
  for (i = n - 1; i >= 0; i--)
    for (j = m - 1; j >= 0; j--)
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  var ops = [];
  function push(same, a0, a1, b0, b1) {
    var last = ops[ops.length - 1];
    if (last && last.same === same) { last.a1 = a1; last.b1 = b1; }
    else ops.push({ same: same, a0: a0, a1: a1, b0: b0, b1: b1 });
  }
  i = 0; j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { push(true, i, i + 1, j, j + 1); i++; j++; }
    else if (j < m && (i === n || lcs[i][j + 1] >= lcs[i + 1][j])) { push(false, i, i, j, j + 1); j++; }
    else { push(false, i, i + 1, j, j); i++; }
  }
  return ops;
}

/* 줄마다 코드 블록 안인지 */
function inCode(lines) {
  var open = false;
  return lines.map(function (l) {
    if (/^```/.test(l)) { open = !open; return true; }
    return open;
  });
}
/* 번역이 필요한 줄인가: 빈 줄, 코드 울타리, 표 구분선은 아니다.
   코드 안에서는 주석이 있는 줄만 (한국어 본문은 코드의 이름과 문자열도 한글이라 코드 줄 전부) */
function needsTranslation(line, code, lang) {
  if (!line.trim() || /^```/.test(line) || /^\|[-| :]+\|?$/.test(line)) return false;
  if (!code) return true;
  return lang === "ko" || /(^|\s)#.*[A-Za-z]{2}/.test(line);
}

function load() { return fs.existsSync(PENDING) ? JSON.parse(fs.readFileSync(PENDING, "utf8")) : {}; }
function save(pending) {
  var left = 0;
  Object.keys(pending).forEach(function (f) { if (pending[f].length) left += pending[f].length; else delete pending[f]; });
  if (left) fs.writeFileSync(PENDING, JSON.stringify(pending, null, 1) + "\n");
  else if (fs.existsSync(PENDING)) fs.unlinkSync(PENDING);
  return left;
}

function sync(docs) {
  var pending = load(), changed = false;
  DOCS.forEach(function (name) {
    var source = path.join(docs, name + ".md");
    if (!fs.existsSync(source)) { console.error("없는 파일: " + source); process.exit(1); }
    var oldEn = read(path.join(dir, name + ".en.md")), newEn = read(source);
    var ops = diff(oldEn, newEn);
    if (ops.every(function (o) { return o.same; })) { console.log(name + ": 바뀐 것 없음"); return; }
    changed = true;
    var code = inCode(newEn), added = 0, removed = 0;
    ops.forEach(function (o) { if (!o.same) { added += o.b1 - o.b0; removed += o.a1 - o.a0; } });
    console.log(name + ": 지워진 줄 " + removed + ", 새로 생기거나 바뀐 줄 " + added);

    languages(name).forEach(function (lang) {
      var file = name + "." + lang + ".md", old = read(path.join(dir, file));
      if (old.length !== oldEn.length) {
        console.error(file + ": 줄 수가 영어 본문과 다릅니다 (" + old.length + " / " + oldEn.length + "). 먼저 맞춰야 합니다.");
        process.exit(1);
      }
      var out = [], todo = [], was = pending[file] || [], carried = [];
      ops.forEach(function (o) {
        var k;
        if (o.same) {
          for (k = 0; k < o.a1 - o.a0; k++) {
            if (was.indexOf(o.a0 + k + 1) >= 0) carried.push(o.b0 + k + 1);   /* 아직 번역 안 된 줄은 새 줄 번호로 */
            out.push(old[o.a0 + k]);
          }
        } else {
          for (k = o.b0; k < o.b1; k++) {
            out.push(newEn[k]);
            if (needsTranslation(newEn[k], code[k], lang)) todo.push(k + 1);
          }
        }
      });
      write(path.join(dir, file), out);
      pending[file] = carried.concat(todo).sort(function (x, y) { return x - y; });
    });
    fs.copyFileSync(source, path.join(dir, name + ".en.md"));
  });
  if (!changed) { home(); return; }
  var left = save(pending);
  require("./build-docs.js");
  home();
  console.log(left ? "번역할 줄 " + left + "개 → i18n/pending.json  (번역 후: node _tools/sync-docs.js --check)" : "번역할 줄 없음");
}

function check() {
  var pending = load(), bad = 0;
  DOCS.forEach(function (name) {
    var en = read(path.join(dir, name + ".en.md")), fences = inCode(en);
    languages(name).forEach(function (lang) {
      var file = name + "." + lang + ".md", lines = read(path.join(dir, file)), problems = [];
      if (lines.length !== en.length) problems.push("줄 수 " + lines.length + " (영어 " + en.length + ")");
      else {
        var code = inCode(lines), where = [];
        for (var i = 0; i < en.length; i++)
          if (code[i] !== fences[i] || /^```/.test(en[i]) !== /^```/.test(lines[i]) || !en[i].trim() !== !lines[i].trim()) where.push(i + 1);
        if (where.length) problems.push("구조가 다른 줄: " + where.slice(0, 8).join(", ") + (where.length > 8 ? " …" : ""));
        var still = (pending[file] || []).filter(function (n) { return lines[n - 1] === en[n - 1]; });
        pending[file] = still;
        if (still.length) problems.push("번역 안 된 줄: " + still.join(", "));
      }
      if (problems.length) { bad++; console.log(file + ": " + problems.join("; ")); }
    });
  });
  save(pending);
  home();
  console.log(bad ? "문제가 있는 파일 " + bad + "개" : "모든 언어가 영어 본문과 맞습니다.");
  process.exit(bad ? 1 : 0);
}

/* 첫 페이지 문구를 가이드의 문장으로 맞춘다 */
function home() {
  var render = require("../i18n.js").render;
  var en = read(path.join(dir, "guide.en.md")), where = {}, changed = 0;
  Object.keys(HOME).forEach(function (key) {
    where[key] = HOME[key].map(function (start) {
      var found = [];
      en.forEach(function (l, i) { if (l.indexOf(start) === 0) found.push(i); });
      if (found.length !== 1) { console.error("첫 페이지 문구 " + key + ": 가이드에서 이 줄을 하나로 찾지 못했습니다: " + start); process.exit(1); }
      return found[0];
    });
  });
  ["en"].concat(languages("guide")).forEach(function (lang) {
    var guide = read(path.join(dir, "guide." + lang + ".md"));
    var file = path.join(dir, lang + ".json"), ui = JSON.parse(fs.readFileSync(file, "utf8")), before = JSON.stringify(ui);
    Object.keys(HOME).forEach(function (key) {
      var text = where[key].map(function (i) { return guide[i].replace(/^- /, ""); }).join("\n");
      ui[key] = render(text, lang).body.trim().replace(/^<p>|<\/p>$/g, "");
    });
    if (JSON.stringify(ui) !== before) { fs.writeFileSync(file, JSON.stringify(ui, null, 1) + "\n"); changed++; }
    if (lang === "en") {                       /* index.html 에 적힌 영어 문구도 같이 */
      var page = path.join(here, "index.html"), html = fs.readFileSync(page, "utf8"), was = html;
      Object.keys(HOME).forEach(function (key) {
        var re = new RegExp('(data-i18n="' + key + '">)[^\\n]*(</p>)'), n = 0;
        html = html.replace(re, function (all, a, b) { n++; return a + ui[key] + b; });
        if (n !== 1) { console.error("index.html 에서 " + key + " 자리를 찾지 못했습니다."); process.exit(1); }
      });
      if (html !== was) { fs.writeFileSync(page, html); changed++; }
    }
  });
  console.log(changed ? "첫 페이지 문구를 가이드에 맞춤: 파일 " + changed + "개" : "첫 페이지 문구: 바뀐 것 없음");
}

var arg = process.argv[2];
if (arg === "--check") check();
else sync(path.resolve(arg || path.join(here, "..", "..", "mynah", "docs")));
