/* 검색 엔진과 링크 미리보기에 쓰는 <head> 태그, sitemap.xml 을 만든다.
 * build-docs.js 가 부른다:  node _tools/build-docs.js
 *   - guide.html, grammar.html 은 통째로 다시 만들면서 넣는다
 *   - index.html 은 <!-- seo --> ... <!-- /seo --> 사이만 바꾼다
 *
 * 언어는 주소의 ?lang= 로 고르므로, 언어마다 ?lang=<언어> 주소를 hreflang 으로 알린다.
 * 영어는 ?lang= 없는 주소가 기본이다 (x-default 도 같은 주소). */
var SITE = "https://sogwon.github.io/mynah/";
var REPO = "https://github.com/sogwon/mynah";
var AUTHOR = "Sogwon Choé";

function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function url(file, lang) { return SITE + (file || "") + (lang && lang !== "en" ? "?lang=" + lang : ""); }

/* hreflang 링크: 모든 언어 + x-default */
function alternates(file, langs) {
  return langs.map(function (l) {
    return '<link rel="alternate" hreflang="' + l + '" href="' + esc(url(file, l)) + '">';
  }).concat('<link rel="alternate" hreflang="x-default" href="' + esc(url(file)) + '">').join("\n");
}

/* page: { file: "" | "guide.html" | "grammar.html", title, desc, ogTitle, ogDesc, type, schema } */
function head(page, langs) {
  var u = url(page.file);
  return [
    "<!-- seo -->",
    '<link rel="canonical" href="' + esc(u) + '">',
    alternates(page.file, langs),
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="author" content="' + esc(AUTHOR) + '">',
    '<meta name="theme-color" content="#F6F4EE">',
    '<meta property="og:site_name" content="Mynah">',
    '<meta property="og:url" content="' + esc(u) + '">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:image" content="' + SITE + 'og-image.png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Mynah Language: call AI agents between lines of code">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(page.ogTitle) + '">',
    '<meta name="twitter:description" content="' + esc(page.ogDesc) + '">',
    '<meta name="twitter:image" content="' + SITE + 'og-image.png">',
    '<script type="application/ld+json">',
    JSON.stringify(page.schema, null, 1).replace(/</g, "\\u003c"),
    "</script>",
    "<!-- /seo -->"
  ].join("\n");
}

var website = { "@type": "WebSite", "@id": SITE + "#website", name: "Mynah", url: SITE, inLanguage: "en" };
var author = { "@type": "Person", name: AUTHOR, url: "https://sogwon.github.io/" };

function homeSchema(desc) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      {
        "@type": "SoftwareSourceCode",
        "@id": SITE + "#software",
        name: "Mynah",
        alternateName: "Mynah Language",
        description: desc,
        url: SITE,
        codeRepository: REPO,
        programmingLanguage: "C",
        license: REPO + "/blob/main/LICENSE",
        version: "1.4",
        author: author,
        image: SITE + "og-image.png"
      }
    ]
  };
}

function docSchema(file, title, desc) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: title,
        description: desc,
        url: url(file),
        inLanguage: "en",
        image: SITE + "og-image.png",
        author: author,
        isPartOf: { "@id": SITE + "#website" },
        about: { "@id": SITE + "#software" }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Mynah", item: SITE },
          { "@type": "ListItem", position: 2, name: title, item: url(file) }
        ]
      }
    ]
  };
}

/* sitemap.xml: 페이지마다 언어별 주소를 모두 싣고, 서로를 hreflang 으로 묶는다 */
function sitemap(files, langs, lastmod) {
  var out = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  files.forEach(function (f) {
    var links = langs.map(function (l) {
      return '    <xhtml:link rel="alternate" hreflang="' + l + '" href="' + esc(url(f.file, l)) + '"/>';
    }).concat('    <xhtml:link rel="alternate" hreflang="x-default" href="' + esc(url(f.file)) + '"/>');
    langs.forEach(function (l) {
      out.push("  <url>", "    <loc>" + esc(url(f.file, l)) + "</loc>", "    <lastmod>" + lastmod + "</lastmod>");
      if (l === "en") out.push("    <priority>" + f.priority + "</priority>");
      out.push.apply(out, links);
      out.push("  </url>");
    });
  });
  out.push("</urlset>", "");
  return out.join("\n");
}

module.exports = { head: head, homeSchema: homeSchema, docSchema: docSchema, sitemap: sitemap, url: url };
