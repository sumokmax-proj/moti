#!/usr/bin/env node
/* 필사 견본 PDF 만들기 — 앱의 명언 데이터에서 「우리말과 원문을 나란히 옮겨 쓰는」 A4 묶음을 만든다.
 *
 *   node tools/make-copybook.js [만들 파일]     기본: docs/drafts/copybook-sample.pdf
 *
 * 명언·출처·해설은 quotes.js 와 quotes-context.js 를 그대로 쓴다(여기서 고치지 않는다).
 * 쪽마다: 명언 → 우리말 쓰는 자리 → 원문 쓰는 자리 → 「이 문장이 나온 자리」와 QR.
 * 집에서 인쇄할 것을 생각해 바탕은 희게 둔다. 쪽에 날짜나 순서(1일차)를 적지 않는다 —
 * 아무 데나 펼쳐 쓰는 책이다.
 * 처음 한 번: npm install && npx playwright install chromium */

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { ROOT, loadQuotes, loadContext } = require("./lib");

// 견본에 싣는 명언과 원문의 말. hun 은 한문의 우리 음(데이터에 없어 여기에만 적는다).
const PAGES = [
  { id: 80, hun: "삼인행 필유아사언" },
  { id: 249 },
  { id: 46 },
  { id: 112 },
  { id: 60, hun: "무다언 무폭노" },
  { id: 301 },
  { id: 114 },
  { id: 30 },
  { id: 266 },
  { id: 67 },
];
const LANG_NAME = { lzh: "한문", en: "영어", la: "라틴어", es: "스페인어", fr: "프랑스어", ko: "한국어", de: "독일어", it: "이탈리아어", grc: "고대 그리스어" };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const asset = (p) => pathToFileURL(path.join(ROOT, p)).href;

const STYLE = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; color: #33302b; font-family: "Hahmlet", "Noto Serif", "Noto Serif KR", serif; word-break: keep-all; -webkit-print-color-adjust: exact; }
/* Hahmlet 에 없는 글자만 다른 글꼴로 섞이지 않게, 한문과 그리스어는 통째로 바꾼다. */
[lang="lzh"] { font-family: "Noto Serif KR", serif; }
[lang="grc"] { font-family: "Noto Serif", serif; }
p, h1, h2 { margin: 0; font-weight: 400; }
.page { position: relative; width: 210mm; height: 297mm; padding: 20mm 20mm 15mm; display: flex; flex-direction: column; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.rule { width: 14mm; height: 0.8mm; background: #b4593a; flex: none; }
.quote { margin-top: 8mm; font-size: 17pt; line-height: 1.6; text-wrap: pretty; }
.original { margin-top: 3mm; font-size: 12pt; line-height: 1.6; color: #6f604f; }
.who { margin-top: 4mm; font-size: 10pt; line-height: 1.6; color: #6f604f; }
.who b { font-weight: 600; color: #33302b; }
.write { flex: 1; min-height: 0; margin-top: 7mm; display: flex; flex-direction: column; gap: 6mm; }
.label { font-size: 8.5pt; color: #9c4529; letter-spacing: 0.06em; margin-bottom: 1mm; }
.label span { color: #6f604f; letter-spacing: 0; margin-left: 2mm; }
/* 줄: 한 줄 높이 안에서 글자의 밑선이 줄 바로 위에 온다. 첫 줄들의 옅은 글자는 덧쓰는 본이다. */
.lines { position: relative; }
.lines i { position: absolute; left: 0; right: 0; border-bottom: 0.25mm solid #cfc4b3; }
.lines i.mid { border-bottom: 0.2mm dotted #ddd3c4; }
.trace { position: absolute; left: 0; right: 0; top: 0; color: #c9c1b6; font-size: 19pt; overflow-wrap: break-word; }
.cells { display: grid; justify-content: start; }
.cells div { position: relative; border: 0.2mm solid #cfc4b3; margin: 0 -0.2mm -0.2mm 0; display: flex; align-items: center; justify-content: center; font-family: "Noto Serif KR", serif; color: #c9c1b6; line-height: 1; }
.cells div::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; border-left: 0.15mm dotted #ddd3c4; }
.cells div::after { content: ""; position: absolute; top: 50%; left: 0; right: 0; border-top: 0.15mm dotted #ddd3c4; }
.foot { flex: none; margin-top: 7mm; padding-top: 4mm; border-top: 0.25mm solid #e0d6c6; display: flex; gap: 7mm; align-items: flex-start; }
.foot .ctx { flex: 1; font-size: 9pt; line-height: 1.75; }
.foot .ctx h2 { font-size: 8.5pt; color: #9c4529; letter-spacing: 0.06em; margin-bottom: 1mm; }
.foot a { flex: none; width: 21mm; text-align: center; font-size: 6.5pt; line-height: 1.5; color: #6f604f; text-decoration: none; }
.foot svg { display: block; width: 21mm; height: 21mm; }
.cover { padding: 52mm 30mm 24mm; }
.cover h1 { margin-top: 12mm; font-size: 30pt; line-height: 1.45; }
.cover .sub { margin-top: 7mm; font-size: 12pt; line-height: 1.8; color: #6f604f; }
.cover .how { margin-top: auto; font-size: 10.5pt; line-height: 2; }
.cover .name { margin-top: 20mm; font-size: 9pt; color: #6f604f; display: flex; justify-content: space-between; }
.cover .name b { letter-spacing: 0.3em; font-weight: 600; color: #33302b; }
`;

const cover = () => `<section class="page cover"><div class="rule"></div>
<h1>한 줄을 옮겨 쓰고,<br>그 문장이 나온 책으로</h1>
<p class="sub">우리말과 원문을 나란히 쓰는 필사 열 쪽 · 견본</p>
<div class="how"><p>아무 쪽이나 펼쳐 쓴다. 순서는 없다.</p><p>옅은 글자는 덧쓰고, 빈 줄에는 보고 옮겨 쓴다.</p><p>원문은 읽을 줄 몰라도 괜찮다. 그림을 따라 그리듯 천천히.</p><p>QR 을 찍으면 그 문장의 쪽이 열리고, 거기서 원문으로 이어진다.</p></div>
<p class="name"><b>MOTIMOTI</b><span>motimoti.page</span></p></section>`;

function page(entry, q, context, qr) {
  const isHan = q.lang === "lzh";
  const same = q.lang === "ko";
  const url = `https://motimoti.page/ko/${q.id}/`;
  const original = q.original.replace(/\s*\/\s*/g, " ");
  const plainSource = q.source.ko.replace(/\*/g, "");
  const section = (label, note, body) => `<div class="sec"><p class="label">${label}${note ? `<span>${esc(note)}</span>` : ""}</p>${body}</div>`;
  const lines = (text, lang) => `<div class="lines" lang="${lang}" data-latin="${lang !== "ko"}"><p class="trace">${esc(text)}</p></div>`;
  // 한문은 문장부호를 빼고 네모 칸에 쓴다.
  const han = [...original].filter((c) => /\p{Script=Han}/u.test(c)).join("");
  return `<section class="page" data-id="${q.id}"><div class="rule"></div>
<p class="quote">${esc(q.text.ko)}</p>
${same ? "" : `<p class="original" lang="${q.lang}">${esc(original)}</p>`}
<p class="who"><b>${esc(q.author.ko)}</b> · ${esc(plainSource)}</p>
<div class="write">${section(same ? "옮겨 쓰기" : "우리말로", "", lines(q.text.ko, "ko"))}${
    same ? "" : section("원문으로", LANG_NAME[q.lang] + (entry.hun ? ` · ${entry.hun}` : ""), isHan ? `<div class="cells" lang="lzh" data-han="${han}"></div>` : lines(original, q.lang))
  }</div>
<div class="foot"><div class="ctx"><h2>이 문장이 나온 자리</h2><p>${esc(context)}</p></div><a href="${url}">${qr}motimoti.page<br>/ko/${q.id}/</a></div></section>`;
}

/* 브라우저 안에서: 남은 높이를 줄과 칸으로 채운다. 우리말과 원문이 고르게 나눠 갖는다. */
function layout() {
  const MM = 96 / 25.4;
  const ROW = 12 * MM;
  const problems = [];
  for (const pageEl of document.querySelectorAll(".page[data-id]")) {
    const write = pageEl.querySelector(".write");
    const areas = [...write.querySelectorAll(".lines, .cells")];
    let free = write.clientHeight - 6 * MM * (areas.length - 1);
    for (const l of write.querySelectorAll(".label")) free -= l.getBoundingClientRect().height + 1 * MM;
    // 한문은 여섯~열 칸씩 너비에 맞춘다. 본 한 줄에 빈 줄이 이어진다.
    const plan = areas.map((el) => {
      if (el.dataset.han) {
        const n = [...el.dataset.han].length;
        const size = Math.min(20 * MM, el.clientWidth / n);
        return { el, n, size, need: 1, count: 1 };
      }
      const t = el.querySelector(".trace");
      t.style.lineHeight = ROW + "px";
      const need = Math.round(t.getBoundingClientRect().height / ROW);
      return { el, size: ROW, need, count: need };
    });
    free -= plan.reduce((s, p) => s + p.size * p.count, 0);
    if (free < 0) problems.push(`#${pageEl.dataset.id} 본이 넘친다`);
    for (;;) {
      // 본에 견주어 빈 줄이 가장 모자란 쪽부터 한 줄씩.
      const next = plan.filter((p) => p.size <= free).sort((a, b) => a.count / a.need - b.count / b.need)[0];
      if (!next) break;
      next.count++;
      free -= next.size;
    }
    for (const p of plan) {
      if (p.n) {
        p.el.style.gridTemplateColumns = `repeat(${p.n}, ${p.size}px)`;
        p.el.style.gridAutoRows = p.size + "px";
        p.el.style.fontSize = p.size * 0.68 + "px";
        for (let r = 0; r < p.count; r++) for (const c of p.el.dataset.han) p.el.append(Object.assign(document.createElement("div"), { textContent: r ? "" : c }));
        continue;
      }
      if (p.count < p.need * 2) problems.push(`#${pageEl.dataset.id} 빈 줄이 모자란다(${p.need}줄 본, 모두 ${p.count}줄)`);
      p.el.style.height = p.size * p.count + "px";
      // 첫 줄의 밑선을 재어 글자가 줄 바로 위에 앉게 옮긴다.
      const t = p.el.querySelector(".trace");
      const probe = Object.assign(document.createElement("span"), { style: "display:inline-block;width:0;height:0" });
      t.prepend(probe);
      const base = probe.getBoundingClientRect().bottom - p.el.getBoundingClientRect().top;
      probe.remove();
      const latin = p.el.dataset.latin === "true";
      const line = ROW * (latin ? 0.74 : 0.9); // 라틴 글자는 밑으로 내려가는 획의 자리를 둔다
      t.style.top = line - base - (latin ? 0 : 1.1 * MM) + "px";
      for (let r = 0; r < p.count; r++) {
        const add = (cls, y) => { const i = document.createElement("i"); i.className = cls; i.style.top = y + "px"; p.el.append(i); };
        add("", r * ROW + line);
        if (latin) add("mid", r * ROW + line - 19 * (96 / 72) * 0.5);
      }
    }
    if (pageEl.scrollHeight > pageEl.clientHeight + 1) problems.push(`#${pageEl.dataset.id} 쪽이 넘친다`);
  }
  return problems;
}

async function main() {
  const { chromium } = require("playwright");
  const QRCode = require("qrcode");
  const out = path.resolve(process.argv[2] || path.join(ROOT, "docs/drafts/copybook-sample.pdf"));
  const byId = new Map(loadQuotes().quotes.map((q) => [q.id, q]));
  const contexts = loadContext();
  const html = [cover()];
  for (const entry of PAGES) {
    const q = byId.get(entry.id);
    if (!q || !contexts[entry.id]) throw new Error(`명언이나 해설이 없다: #${entry.id}`);
    const qr = await QRCode.toString(`https://motimoti.page/ko/${q.id}/`, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#33302b", light: "#ffffff" } });
    html.push(page(entry, q, contexts[entry.id].ko, qr));
  }
  const css = ["fonts/hahmlet.css", "node_modules/@fontsource/noto-serif-kr/400.css", "node_modules/@fontsource/noto-serif/400.css"];
  const tmp = path.join(ROOT, "dist", "copybook.html");
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(tmp, `<!doctype html><html lang="ko"><head><meta charset="UTF-8"><title>motimoti 필사 견본</title>${css.map((f) => `<link rel="stylesheet" href="${asset(f)}">`).join("")}<style>${STYLE}</style></head><body>${html.join("\n")}</body></html>`);
  const exe = process.env.PLAYWRIGHT_CHROMIUM_PATH;
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  try {
    const tab = await browser.newPage();
    await tab.goto(pathToFileURL(tmp).href);
    await tab.evaluate(() => document.fonts.ready);
    const problems = await tab.evaluate(layout);
    await tab.evaluate(() => document.fonts.ready);
    if (problems.length) throw new Error(problems.join("\n"));
    await tab.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  } finally {
    await browser.close();
  }
  console.log(`${path.relative(ROOT, out)} — 표지와 ${PAGES.length}쪽, ${Math.round(fs.statSync(out).size / 1024)}KB`);
}

main().catch((err) => { console.error(`\n✗ ${err.message}\n`); process.exit(1); });
