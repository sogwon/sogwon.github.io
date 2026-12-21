/* guide.html 과 grammar.html 을 i18n/guide.en.md, i18n/grammar.en.md 에서 만든다.
 * 함께 index.html 의 SEO 태그(<!-- seo --> 사이)와 sitemap.xml 도 다시 만든다 (_tools/seo.js).
 * 영어 본문을 고친 뒤:  node _tools/build-docs.js
 * 다른 언어의 본문(i18n/*.<언어>.md)은 브라우저가 받아서 바로 바꾸므로 다시 만들 필요가 없다. */
var fs = require("fs"), path = require("path");
var i18n = require("../i18n.js");
var seo = require("./seo.js");
var LANGS = Object.keys(i18n.LANGS);
var here = path.join(__dirname, "..");   /* 사이트의 mynah 폴더 */
function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

var PAGES = { guide: "MYNAH · GUIDE", grammar: "MYNAH · REFERENCE" };

Object.keys(PAGES).forEach(function (name) {
  var doc = i18n.render(fs.readFileSync(path.join(here, "i18n", name + ".en.md"), "utf8"), "en");
  function on(n) { return n === name ? ' class="on"' : ""; }
  var html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)}</title>
<meta name="description" content="${esc(doc.desc)}">
<meta property="og:title" content="${esc(doc.title)}">
<meta property="og:description" content="${esc(doc.desc)}">
<meta property="og:type" content="article">
${seo.head({ file: name + ".html", ogTitle: doc.title, ogDesc: doc.desc, schema: seo.docSchema(name + ".html", doc.title, doc.desc) }, LANGS)}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='12' fill='%23F2B705' stroke='%231B1B18' stroke-width='5'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="docs.css">
<script src="i18n.js"></script>
</head>
<body data-doc="${name}">
<header class="top">
<a class="brand" href="./"><span class="dot"></span>Mynah Language</a>
<nav>
<a href="./" data-i18n="nav_home">Home</a>
<a href="guide.html"${on("guide")} data-i18n="nav_guide">Guide</a>
<a href="grammar.html"${on("grammar")} data-i18n="nav_grammar">Reference</a>
<a href="https://github.com/sogwon/mynah" style="font-weight:700">GitHub</a>
<select id="lang" aria-label="Language"></select>
</nav>
</header>
<div class="head">
<p class="eyebrow">${PAGES[name]}</p>
<h1 id="doc-title">${esc(doc.title)}</h1>
</div>
<div class="wrap">
<aside class="toc"><p data-i18n="toc">Contents</p>
<div id="doc-toc">
${doc.toc}</div>
</aside>
<main id="doc-main">
${doc.body}</main>
</div>
<footer><div><span>Mynah 1.3 · <a href="https://github.com/sogwon/mynah/blob/main/LICENSE" data-i18n="foot_license">MIT License</a> · © 2026 Sogwon Choé</span><span data-i18n="foot_tag">Bytecode interpreter · written in C</span></div></footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(here, name + ".html"), html);
  console.log(name + ".html", html.length);
});

/* index.html: <!-- seo --> ... <!-- /seo --> 사이를 바꾼다 */
var en = JSON.parse(fs.readFileSync(path.join(here, "i18n", "en.json"), "utf8"));
var indexPath = path.join(here, "index.html");
var index = fs.readFileSync(indexPath, "utf8");
var block = seo.head({ file: "", ogTitle: "Mynah", ogDesc: en.og_desc, schema: seo.homeSchema(en.desc) }, LANGS);
var replaced = index.replace(/<!-- seo -->[\s\S]*?<!-- \/seo -->/, function () { return block; });
if (replaced === index && index.indexOf("<!-- seo -->") < 0) throw new Error("index.html 에 <!-- seo --> 표시가 없다");
fs.writeFileSync(indexPath, replaced);
console.log("index.html (seo)");

/* sitemap.xml */
var today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(here, "sitemap.xml"), seo.sitemap([
  { file: "", priority: "1.0" }, { file: "guide.html", priority: "0.8" }, { file: "grammar.html", priority: "0.8" }
], LANGS, today));
console.log("sitemap.xml");
