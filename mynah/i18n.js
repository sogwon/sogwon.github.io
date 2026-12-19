/* Mynah 사이트 다국어 지원 (index.html, guide.html, grammar.html 공용)
 *
 * 문구가 있는 곳
 *   i18n/<언어>.json           화면 문구 (메뉴, 첫 페이지 본문)
 *   i18n/guide.<언어>.md       가이드 본문
 *   i18n/grammar.<언어>.md     문법 정리 본문
 * 각 페이지에 적혀 있는 영어 문구는 i18n/en.json, i18n/*.en.md 와 같은 내용이다.
 *
 * 언어 고르기: 주소의 ?lang= → 전에 고른 언어 → 브라우저 언어 → 영어
 */
(function () {
  var LANGS = {
    "en": "English", "ko": "한국어", "ja": "日本語", "zh-CN": "简体中文", "zh-TW": "繁體中文",
    "es": "Español", "fr": "Français", "de": "Deutsch", "pt": "Português", "it": "Italiano",
    "nl": "Nederlands", "sv": "Svenska", "pl": "Polski", "cs": "Čeština", "ro": "Română",
    "hu": "Magyar", "el": "Ελληνικά", "tr": "Türkçe", "ru": "Русский", "uk": "Українська",
    "ar": "العربية", "he": "עברית", "fa": "فارسی", "hi": "हिन्दी", "bn": "বাংলা",
    "id": "Bahasa Indonesia", "ms": "Bahasa Melayu", "fil": "Filipino", "vi": "Tiếng Việt", "th": "ไทย"
  };
  var RTL = { ar: 1, he: 1, fa: 1 };
  var ALIAS = { tl: "fil", iw: "he", "in": "id" };
  var NOSPACE = { ja: 1, "zh-CN": 1, "zh-TW": 1 };   /* 낱말 사이를 띄우지 않는 언어 */
  var REPO = "https://github.com/sogwon/mynah";

  /* ---------- 마크다운 → HTML (문서에 쓰는 표기만 다룬다) ---------- */
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var KEYWORD = /^(agent|let|fn|free|if|else|while|for|in|break|continue|return|ask|async|print|true|false|nil|and|or|not)$/;
  function idStart(c) { return /[A-Za-z_\u0080-￿]/.test(c); }
  function idChar(c) { return /[A-Za-z0-9_\u0080-￿]/.test(c); }

  /* Mynah 코드에 색 입히기: 예약어, 문자열, 주석. 프롬프트 블록 안은 건드리지 않는다 */
  function highlight(src) {
    var out = "", i = 0, n = src.length, j;
    while (i < n) {
      var c = src[i];
      if (c === "#") {
        j = src.indexOf("\n", i);
        if (j < 0) j = n;
        out += '<span class="c">' + esc(src.slice(i, j)) + "</span>";
      } else if (c === '"') {
        j = i + 1;
        while (j < n && src[j] !== '"' && src[j] !== "\n") j += src[j] === "\\" ? 2 : 1;
        j = Math.min(j + 1, n);
        out += '<span class="s">' + esc(src.slice(i, j)) + "</span>";
      } else if (c === "/" && src[i + 1] === "*") {
        j = src.indexOf("*/", i + 2);
        j = j < 0 ? n : j + 2;
        out += esc(src.slice(i, j));
      } else if (idStart(c)) {
        j = i + 1;
        while (j < n && idChar(src[j])) j++;
        var w = src.slice(i, j);
        out += KEYWORD.test(w) ? '<span class="k">' + w + "</span>" : esc(w);
      } else {
        out += esc(c);
        j = i + 1;
      }
      i = j;
    }
    return out;
  }

  /* 셸 명령: 줄 맨 앞이나 빈칸 뒤의 # 부터를 주석으로 */
  function highlightShell(src) {
    return src.split("\n").map(function (line) {
      var m = /(^|\s)#/.exec(line);
      if (!m) return esc(line);
      var at = m.index + m[1].length;
      return esc(line.slice(0, at)) + '<span class="c">' + esc(line.slice(at)) + "</span>";
    }).join("\n");
  }

  /* 문서 안의 링크를 사이트 주소로: grammar.md → grammar.html, ../examples/x → 저장소의 파일 */
  function href(url) {
    if (/^[a-z]+:|^#/i.test(url)) return url;
    if (/^\.\.\/README\.md$/i.test(url)) return REPO + "#readme";
    if (url.indexOf("../") === 0) return REPO + "/blob/main/" + url.slice(3);
    return url.replace(/\.md(#.*)?$/, ".html$1");
  }

  function inline(s) {
    var re = /`([^`]*)`|\[((?:[^\]`]|`[^`]*`)*)\]\(([^)\s]*)\)|\*\*(.+?)\*\*/g, out = "", last = 0, m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index));
      if (m[1] !== undefined) out += "<code>" + esc(m[1]) + "</code>";
      else if (m[3] !== undefined) out += '<a href="' + esc(href(m[3])) + '">' + inline(m[2]) + "</a>";
      else out += "<strong>" + inline(m[4]) + "</strong>";
      last = re.lastIndex;
    }
    return out + esc(s.slice(last));
  }

  /* 여러 줄에 걸친 문단을 한 줄로. 띄어쓰기가 없는 언어에서는 글자 사이에 빈칸을 넣지 않는다 */
  function join(lines, lang) {
    var s = lines[0];
    for (var i = 1; i < lines.length; i++) {
      var a = s.charCodeAt(s.length - 1), b = lines[i].charCodeAt(0);
      s += (NOSPACE[lang] && (a > 0x2000 || b > 0x2000) ? "" : " ") + lines[i];
    }
    return s;
  }

  function cells(row) {
    var parts = row.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/);
    return parts.map(function (c) { return c.trim().replace(/\\\|/g, "|"); });
  }

  /* 결과: { title, desc, toc(HTML), body(HTML) } */
  function render(md, lang) {
    var lines = md.replace(/\r/g, "").split("\n"), i = 0, n = lines.length;
    var doc = { title: "", desc: "", toc: "", body: "" }, sections = 0;
    function block(l) { return /^(#{1,3} |```|- |\|)/.test(l); }

    while (i < n) {
      var l = lines[i], m;
      if (!l.trim()) { i++; continue; }
      if ((m = /^```(\w*)/.exec(l))) {
        var code = [];
        for (i++; i < n && !/^```/.test(lines[i]); i++) code.push(lines[i]);
        i++;
        var text = code.join("\n");
        doc.body += '<pre class="code">' +
          (m[1] === "mynah" ? highlight(text) : m[1] === "sh" ? highlightShell(text) : esc(text)) + "</pre>\n";
      } else if ((m = /^# (.*)/.exec(l))) {
        doc.title = m[1].trim();
        i++;
      } else if ((m = /^## (.*)/.exec(l))) {
        var id = "s" + (++sections), h = inline(m[1].trim());
        doc.body += '<h2 id="' + id + '">' + h + "</h2>\n";
        doc.toc += '<a href="#' + id + '">' + h + "</a>\n";
        i++;
      } else if ((m = /^### (.*)/.exec(l))) {
        doc.body += "<h3>" + inline(m[1].trim()) + "</h3>\n";
        i++;
      } else if (/^- /.test(l)) {
        doc.body += "<ul>";
        for (; i < n && /^- /.test(lines[i]); i++) doc.body += "<li>" + inline(lines[i].slice(2).trim()) + "</li>";
        doc.body += "</ul>\n";
      } else if (/^\|/.test(l)) {
        var rows = [];
        for (; i < n && /^\|/.test(lines[i]); i++) rows.push(lines[i]);
        doc.body += '<div class="tw"><table><thead><tr>' +
          cells(rows[0]).map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
        for (var r = 2; r < rows.length; r++)
          doc.body += "<tr>" + cells(rows[r]).map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>";
        doc.body += "</tbody></table></div>\n";
      } else {
        var para = [];
        for (; i < n && lines[i].trim() && !block(lines[i]); i++) para.push(lines[i].trim());
        var p = inline(join(para, lang));
        if (!doc.desc) doc.desc = p.replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
        doc.body += "<p>" + p + "</p>\n";
      }
    }
    return doc;
  }

  if (typeof document === "undefined") {          /* 사이트를 만들 때(Node)는 변환 기능만 내보낸다 */
    module.exports = { render: render, LANGS: LANGS };
    return;
  }

  /* ---------- 언어 고르기 ---------- */
  var root = document.documentElement;

  /* 브라우저가 알려 준 언어 표기(예: pt-BR, zh-Hant-HK)를 지원 언어로 맞춘다. 없으면 null */
  function match(tag) {
    if (!tag) return null;
    var parts = String(tag).toLowerCase().split(/[-_]/), base = ALIAS[parts[0]] || parts[0];
    if (base === "zh") {
      var hant = parts.indexOf("hant") > 0 || parts.indexOf("tw") > 0 || parts.indexOf("hk") > 0 || parts.indexOf("mo") > 0;
      return hant ? "zh-TW" : "zh-CN";
    }
    return LANGS[base] ? base : null;
  }
  function stored() { try { return localStorage.getItem("mynah-lang") || localStorage.getItem("myna-lang"); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem("mynah-lang", lang); } catch (e) {} }
  function pick() {
    var q = /[?&]lang=([^&#]+)/.exec(location.search), asked = match(q && decodeURIComponent(q[1]));
    if (asked) { remember(asked); return asked; }   /* 링크로 정한 언어는 다른 페이지로 가도 이어진다 */
    var chosen = match(stored());
    if (chosen) return chosen;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) { var m = match(list[i]); if (m) return m; }
    return "en";
  }

  /* ---------- 화면에 넣기 ---------- */
  function each(sel, fn) {
    var els = document.querySelectorAll(sel), attr = sel.slice(1, -1);
    for (var i = 0; i < els.length; i++) fn(els[i], els[i].getAttribute(attr));
  }
  function meta(name) { return document.querySelector('meta[name="' + name + '"],meta[property="' + name + '"]'); }
  function $(id) { return document.getElementById(id); }

  var page = null;                          /* 어느 문서 페이지인지: "guide", "grammar", 첫 페이지는 null */
  var english = null;                       /* 처음 화면의 영어 문구 */
  function capture() {
    if (english) return;
    english = { ui: {}, doc: null, desc: meta("description").content, og: meta("og:description").content, title: document.title };
    each("[data-i18n]", function (el, k) { english.ui[k] = el.innerHTML; });
    each("[data-t]", function (el, k) { english.ui[k] = el.textContent; });
    var sec = document.querySelector("[data-sec]");
    if (sec) english.ui.unit_s = sec.getAttribute("data-unit");
    english.ui.lang_label = $("lang").getAttribute("aria-label");
    if (page) english.doc = { title: $("doc-title").textContent, desc: english.desc, toc: $("doc-toc").innerHTML, body: $("doc-main").innerHTML };
  }

  /* 코드 조각 넣기. 오른쪽에서 왼쪽으로 쓰는 글이 코드의 순서를 뒤집지 않게 한다:
     문장(주석, 프롬프트, 문자열)은 조각 전체를 한 덩어리로, 문법 표기(agent 이름 = 종류 ...)는 낱말마다 따로 묶는다 */
  function code(el, text) {
    el.dir = "auto";
    var parts = el.classList.contains("code-title") ? text.split(/([֐-ࣿ‌יִ-ﻼ]+)/) : [text];
    if (parts.length === 1) { el.textContent = text; return; }
    el.dir = "ltr";
    el.textContent = "";
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2) { var b = document.createElement("bdi"); b.textContent = parts[i]; el.appendChild(b); }
      else el.appendChild(document.createTextNode(parts[i]));
    }
  }

  function apply(lang, ui, doc) {
    function t(k) { return ui && typeof ui[k] === "string" ? ui[k] : english.ui[k]; }
    each("[data-i18n]", function (el, k) { el.innerHTML = t(k); });
    each("[data-t]", function (el, k) { code(el, t(k)); });
    each("[data-sec]", function (el, v) { el.textContent = t("unit_s").replace("{n}", v); });
    var desc = ui && ui.desc || english.desc, og = ui && ui.og_desc || english.og;
    if (page) {
      doc = doc || english.doc;
      $("doc-title").textContent = doc.title;
      $("doc-toc").innerHTML = doc.toc;
      $("doc-main").innerHTML = doc.body;
      document.title = doc.title;
      desc = og = doc.desc;
    } else {
      document.title = (ui && ui.title || "Mynah") + " — " + og;
    }
    meta("description").content = desc;
    meta("og:description").content = og;
    meta("og:title").content = document.title;
    seo(lang, og);
    root.lang = lang;
    root.dir = RTL[lang] ? "rtl" : "ltr";
    $("lang").value = lang;
    $("lang").setAttribute("aria-label", t("lang_label"));
    root.classList.remove("i18n-wait");
    if (page && location.hash.length > 1) {          /* 본문을 바꾼 뒤 #s3 같은 자리로 다시 간다 */
      var target = $(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  /* 검색 엔진용 태그를 지금 언어의 주소에 맞춘다 (영어는 ?lang= 없는 주소) */
  var LOCALE = { en: "en_US", ko: "ko_KR", ja: "ja_JP", "zh-CN": "zh_CN", "zh-TW": "zh_TW", es: "es_ES", fr: "fr_FR",
    de: "de_DE", pt: "pt_BR", it: "it_IT", nl: "nl_NL", sv: "sv_SE", pl: "pl_PL", cs: "cs_CZ", ro: "ro_RO", hu: "hu_HU",
    el: "el_GR", tr: "tr_TR", ru: "ru_RU", uk: "uk_UA", ar: "ar_AR", he: "he_IL", fa: "fa_IR", hi: "hi_IN", bn: "bn_IN",
    id: "id_ID", ms: "ms_MY", fil: "tl_PH", vi: "vi_VN", th: "th_TH" };
  function seo(lang, og) {
    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) return;
    var base = canon.href.split("?")[0], u = lang === "en" ? base : base + "?lang=" + lang;
    canon.href = u;
    var set = function (name, v) { var m = meta(name); if (m) m.content = v; };
    set("og:url", u);
    set("og:locale", LOCALE[lang] || "en_US");
    set("twitter:title", document.title);
    set("twitter:description", og);
  }

  function get(url, json) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return json ? r.json() : r.text();
    });
  }
  var shown = 0;
  function show(lang) {
    capture();
    var turn = ++shown;                     /* 빨리 여러 번 바꾸면 마지막에 고른 언어만 보여 준다 */
    if (lang === "en") { apply("en", null, null); return; }
    Promise.all([
      get("i18n/" + lang + ".json", true),
      page ? get("i18n/" + page + "." + lang + ".md", false) : null
    ]).then(function (got) {
      if (turn === shown) apply(lang, got[0], got[1] ? render(got[1], lang) : null);
    }).catch(function () {
      if (turn === shown) apply("en", null, null);     /* 번역을 못 받으면 영어로 */
    });
  }

  var first = pick();
  if (first !== "en") {
    root.classList.add("i18n-wait");        /* 영어가 잠깐 보였다 바뀌지 않게 */
    setTimeout(function () { root.classList.remove("i18n-wait"); }, 2500);
  }
  document.addEventListener("DOMContentLoaded", function () {
    page = document.body.getAttribute("data-doc");
    var sel = $("lang");
    for (var c in LANGS) {
      var o = document.createElement("option");
      o.value = c; o.textContent = LANGS[c]; o.lang = c;
      sel.appendChild(o);
    }
    sel.addEventListener("change", function () {
      remember(sel.value);
      try { history.replaceState(null, "", "?lang=" + sel.value + location.hash); } catch (e) {}
      show(sel.value);
    });
    show(first);
  });
})();
