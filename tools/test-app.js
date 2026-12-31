#!/usr/bin/env node
/* 앱 동작 시험 — 실제 브라우저(Chromium)로 앱을 열어 눌러 본다.
 *
 *   npm run test:app
 *
 * 처음 한 번: npm install && npx playwright install chromium
 * (Chromium 이 이미 있으면 PLAYWRIGHT_CHROMIUM_PATH 로 그 경로를 알려 줘도 된다.)
 *
 * 저장소 폴더를 내주는 작은 정적 서버를 빈 포트에 띄워 앱을 열고, 끝나면 내린다.
 * 읽기만 한다 — 이 시험은 명언 데이터를 바꾸지 않는다.
 *
 * 시험하는 것
 *   화면      전체 명언 x 한/영 x 390x844 · 320x568 — 넘침 없음, 「다음」 버튼이 화면 안
 *   최근 20%  3,000번 넘김에 재등장 0 · 새로고침 뒤 첫 명언 · 저장소 쓰기 차단
 *   주르륵    짧은 탭은 페이드 · 길게 누르기 · 밀기 · Shift · 도중 멈춤(즐겨찾기 오작동 없음)
 *             · 휴대폰 메뉴 막기 · 넘김 중 언어 전환 · 동작 줄이기
 *   되돌아가기 한 장 · 반동(정점 22px) · 다시 나아갔다 돌아오기 · 새로고침 뒤 · 가장자리
 *             · 키보드 · 동작 줄이기
 *   판권면    즐겨찾기 화면에서 열기 · 데이터에서 센 숫자·엮은이·펴낸 날 · 언어 전환 · 닫기 · 320x568
 *   즐겨찾기  고친 명언은 지금 문장으로, 삭제된 명언은 저장해 둔 문장으로
 *   출처 쪽지 작가 이름으로 열기 · Esc·바깥으로 닫기 · 화살표 막기 · 넘기면 닫힘 · 모든 명언 × 세 언어의
 *             내용·링크·인용 확인 · 연도 「~년경」 · 원문 · 기울임 · 320x568 에서 화면 안
 *   앱의 목표 본 앱에는 배지·종이 없음 · 스테이징에서 STG 배지로 열기 · goal.js 문장 · Esc · 320x568
 *   방문 집계 시험·스테이징에서는 Umami 를 부르지 않음 · 스테이징은 쪽지·원전·공유·5쪽을 미리보기에만
 *             · 본 앱이었다면 붙일 스크립트의 속성 · 판권면 개인정보 한 줄
 *   의견 창구 쪽지의 메일 링크(번호·세 언어) · 판권면 한 줄 · HTML 에 주소 없음
 *   명언 주소 페이지 수·sitemap · /ko/3/ 의 글 · 그 명언이 첫 쪽(설정은 그대로) · 언어 바꾸면 주소도
 *             · 「다음」 뒤 첫 주소 · 공유 주소 · 스테이징 · 뺀 쪽 · og.png
 *   명언 카드 모든 명언이 카드에 들어감 · 이름의 지문 · 1200×630 · 캐시 · 페이지가 카드를(없으면 공용 그림)
 *   보태기    한국어 카카오페이·베트남어 VietQR(저장·복사)·영어는 둘 다 · 받는 사람 이름 없음
 *   로그인    본 앱과 스테이징이 따로 · 누르기 전에는 Firebase 요청 0건 · 세 언어 · 로그인·새로고침·로그아웃 · 취소·막힘·연결 실패
 *             · 카카오톡 안에서는 안내만 · 320x568 (Firebase 는 가짜로 바꿔 넣는다)
 *   동기화    기기 두 대와 가짜 서버 — 합치기 · 빼기 · 오프라인 · 도중에 담기 · 늦은 시계 · 다른 계정 · 계정 삭제
 *   로그인 창 아이폰 홈 화면 앱처럼 소식 없이 닫혀도 갇히지 않음 — 로그인 · 계정 삭제 확인
 *   처리방침  /privacy/ 세 언어 · 판권면과 로그인 종이의 링크
 *   글꼴      파일·라이선스 · 모든 페이지가 fonts/ 로 그려짐 · Google 글꼴 요청 0건
 *   PC 화면   스크롤 막대가 보이는 브라우저에서 가로 막대 없음 — 즐겨찾기 0·1·30편, 종이, 세 언어
 *   공통      페이지 에러 없음, 가로 스크롤 없음 */

const fs = require("fs");
const http = require("http");
const path = require("path");
const os = require("os");
const { ROOT, loadQuotes, createReport } = require("./lib");
const { build } = require("./build-pages");

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("\nplaywright 가 없습니다. 처음 한 번:\n  npm install && npx playwright install chromium\n");
  process.exit(1);
}

const report = createReport("앱 동작 시험");
const QUOTE_COUNT = loadQuotes().quotes.length;

/* ── 서버 ─────────────────────────────────────────
   앱은 정적 파일뿐이다(GitHub Pages 와 같다). 저장소 폴더를 그대로 내준다.
   명언별 페이지(/ko/42/ 등)는 배포 때처럼 tools/build-pages.js 로 임시 폴더에 만들어
   그 폴더를 먼저 찾는다. 시험용 「뺀 쪽」 하나(id 9999)도 함께 만든다. */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain" };
const PAGES = fs.mkdtempSync(path.join(os.tmpdir(), "moti-pages-"));
const RETIRED_SAMPLE = { 9999: { date: "2026-11-14", reason: { ko: "시험용으로 뺀 쪽입니다.", en: "A page taken out for the test." } } };
const BUILT = build({ out: PAGES, site: "https://motimoti.page/", retired: RETIRED_SAMPLE });

function startServer() {
  const server = http.createServer((req, res) => {
    // /staging/ 도 같은 폴더를 내준다 — 앱은 주소로 스테이징인지 안다(STG 배지·목표 종이).
    const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/staging\//, "/");
    const rel = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const built = path.join(PAGES, rel);
    const file = fs.existsSync(built) && fs.statSync(built).isFile() ? built : path.join(ROOT, rel);
    if (!(file.startsWith(ROOT) || file.startsWith(PAGES)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/` }));
  });
}

/* ── 도우미 ───────────────────────────────────────── */
const idle = (p) => p.waitForFunction(() => !turning && !isRiffling(), null, { timeout: 5000 });
const qid = (p) => p.evaluate(() => currentQuote.id);
const sheetCount = (p) => p.locator("#quote-block .sheet").count();
const hScroll = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

async function swipe(p, x0, x1, y = 400) {
  await idle(p);
  await p.mouse.move(x0, y);
  await p.mouse.down();
  await p.mouse.move(x1, y + 6, { steps: 6 });
  await p.mouse.up();
}
async function longPress(p, ms = 480) {
  await idle(p);
  const b = await p.locator("#next-btn").boundingBox();
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await p.mouse.down();
  await p.waitForTimeout(ms);
}
// 클릭이 끝났다고 페이드가 이미 시작됐다는 보장은 없다. 그 사이에 idle 을 보면
// 곧바로 통과해 버려, 다음 손짓이 페이드 한가운데 떨어진다(그러면 앱이 옳게
// 무시한다). 그래서 명언이 실제로 바뀔 때까지 기다린다.
async function tapNext(p) {
  await idle(p);
  const before = await qid(p);
  await p.click("#next-btn");
  await p.waitForFunction((b) => !turning && !isRiffling() && currentQuote.id !== b, before, { timeout: 5000 });
}
async function freshPage(browser, opts = {}, sub = "") {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => pageErrors.push(e.message));
  await page.goto(appUrl + sub, { waitUntil: "networkidle" });
  return page;
}

let appUrl;
const pageErrors = [];

/* ── 화면 ─────────────────────────────────────────── */
async function suiteRender(browser) {
  for (const [w, h] of [[390, 844], [320, 568]]) {
    for (const lang of ["ko", "en", "vi"]) {
      const p = await freshPage(browser, { viewport: { width: w, height: h } });
      const r = await p.evaluate((L) => {
        setLang(L);
        const out = [];
        for (const q of QUOTES.filter((x) => x.text[L])) {
          renderQuote(q);
          const nb = document.getElementById("next-btn").getBoundingClientRect();
          const te = document.getElementById("quote-text");
          out.push({ id: q.id, px: Math.round(parseFloat(getComputedStyle(te).fontSize)), ok: nb.bottom <= innerHeight && te.scrollWidth <= te.clientWidth + 1 });
        }
        return out;
      }, lang);
      const bad = r.filter((x) => !x.ok).map((x) => x.id);
      const sizes = r.map((x) => x.px);
      report.check(`화면 ${w}x${h} ${lang} — ${r.length}편`, bad.length === 0,
        bad.length ? `넘침: ${bad.join(", ")}` : `글자 ${Math.min(...sizes)}~${Math.max(...sizes)}px`);
      await p.context().close();
    }
  }
}

/* ── 최근 20% ─────────────────────────────────────── */
async function suiteRecent(browser) {
  const p = await freshPage(browser);
  const r = await p.evaluate(() => {
    const W = Math.floor(QUOTES.length * 0.2);
    const seen = [currentQuote.id];
    let cur = currentQuote, violations = 0;
    // 3,000번 — 1,000번이면 141편 중 한 편이 우연히 한 번도 안 나올 확률이 2% 남짓이라
    // 시험이 가끔 저절로 실패했다(2026-10-19). 3,000번이면 그 확률이 사실상 0 이다.
    for (let i = 0; i < 3000; i++) {
      cur = turnPage(cur.id);
      if (seen.slice(-W).includes(cur.id)) violations++;
      seen.push(cur.id);
    }
    let minGap = Infinity;
    const last = {};
    seen.forEach((id, i) => { if (id in last) minGap = Math.min(minGap, i - last[id]); last[id] = i; });
    return { W, violations, distinct: new Set(seen).size, minGap };
  });
  report.check("최근 20% — 3,000번 넘김에 재등장 0", r.violations === 0, `피하는 폭 ${r.W}편, 최소 간격 ${r.minGap}`);
  report.check("최근 20% — 모든 명언이 언젠가 나옴", r.distinct === QUOTE_COUNT, `${r.distinct}/${QUOTE_COUNT}`);

  let reloadOk = true;
  for (let i = 0; i < 8; i++) {
    const before = await p.evaluate(() => getRecent().slice(-Math.floor(QUOTES.length * 0.2)));
    await p.reload({ waitUntil: "networkidle" });
    if (before.includes(await qid(p))) reloadOk = false;
  }
  report.check("최근 20% — 새로고침 뒤 첫 명언도 최근을 피함", reloadOk, "8회");

  const blocked = await p.evaluate(() => {
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = () => { throw new Error("blocked"); };
    let cur = currentQuote, v = 0;
    const seen = [cur.id];
    try {
      for (let i = 0; i < 300; i++) { cur = turnPage(cur.id); if (seen.slice(-20).includes(cur.id)) v++; seen.push(cur.id); }
    } finally { Storage.prototype.setItem = orig; }
    return v;
  });
  report.check("최근 20% — 저장소 쓰기가 막혀도 동작", blocked === 0, `300회 중 위반 ${blocked}`);
  await p.context().close();
}

/* ── 주르륵 ───────────────────────────────────────── */
async function suiteRiffle(browser) {
  const p = await freshPage(browser);
  const nb = await p.locator("#next-btn").boundingBox();
  const nx = nb.x + nb.width / 2, ny = nb.y + nb.height / 2;

  let id = await qid(p);
  await idle(p);
  await p.mouse.click(nx, ny);
  await p.waitForTimeout(60);
  const tapSheets = await sheetCount(p);
  await idle(p);
  report.check("짧은 탭은 페이드 (낱장 없음)", tapSheets === 0 && (await qid(p)) !== id);

  id = await qid(p);
  await longPress(p);
  const holding = await sheetCount(p);
  const width = await p.evaluate(() => document.querySelector("#quote-block .sheet")?.offsetWidth);
  await p.mouse.up();
  await p.waitForTimeout(80);
  const afterRelease = await sheetCount(p);
  const scroll = await hScroll(p);
  await idle(p);
  const leftover = (await sheetCount(p)) + (await p.locator("#quote-block .cast").count());
  report.check("길게 누르면 손을 떼기 전에 주르륵 시작", holding >= 4 && holding <= 7, `${holding}장`);
  report.check("손을 떼도 계속 넘어감", afterRelease > 0);
  report.check("낱장이 화면 폭 전체", width === 390, `${width}px`);
  report.check("주르륵이 끝나면 찌꺼기 없음", leftover === 0 && (await qid(p)) !== id);
  report.check("주르륵 중 가로 스크롤 없음", scroll === 0);

  await longPress(p, 450);
  await p.mouse.up();
  await p.waitForTimeout(100);
  await p.mouse.click(nx, ny);
  await p.waitForTimeout(30);
  report.check("넘김 중 「다음」 탭 → 그 자리에서 멈춤", (await sheetCount(p)) === 0);

  const hb = await p.locator("#favorite-btn").boundingBox();
  const favBefore = await p.evaluate(() => localStorage.getItem("motimoti-favorites"));
  await longPress(p, 450);
  await p.mouse.up();
  await p.waitForTimeout(100);
  await p.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2);
  await p.waitForTimeout(30);
  const stopped = await sheetCount(p);
  const favAfter = await p.evaluate(() => localStorage.getItem("motimoti-favorites"));
  report.check("넘김 중 하트 자리 탭 → 멈추기만, 즐겨찾기 안 바뀜", stopped === 0 && favBefore === favAfter);

  id = await qid(p);
  await swipe(p, 330, 120);
  await p.waitForTimeout(60);
  const swipeSheets = await sheetCount(p);
  await idle(p);
  report.check("왼쪽으로 밀면 주르륵", swipeSheets > 1 && (await qid(p)) !== id);

  await swipe(p, hb.x + 20, hb.x - 200, hb.y + 20);
  await p.waitForTimeout(60);
  report.check("하트에서 시작한 밀기는 넘김이 아님", (await sheetCount(p)) === 0);

  await idle(p);
  await p.keyboard.down("Shift");
  await p.mouse.click(nx, ny);
  await p.keyboard.up("Shift");
  await p.waitForTimeout(60);
  report.check("Shift + 「다음」 → 주르륵", (await sheetCount(p)) > 1);
  await idle(p);

  const blockedMenu = await p.evaluate(() => !document.getElementById("next-btn").dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true })));
  report.check("「다음」 길게 누를 때 휴대폰 메뉴 막힘", blockedMenu);

  await longPress(p, 450);
  await p.mouse.up();
  await p.waitForTimeout(100);
  const target = (await p.evaluate(() => lang)) === "ko" ? "en" : "ko";
  await p.click(`.lang-btn[data-lang="${target}"]`);
  await p.waitForTimeout(30);
  const langOk = await p.evaluate(() => document.querySelectorAll("#quote-block .sheet").length === 0 && document.getElementById("quote-text").textContent === currentQuote.text[lang]);
  report.check("넘김 중 언어 전환 → 낱장 정리, 새 언어 문장", langOk);

  await p.emulateMedia({ reducedMotion: "reduce" });
  id = await qid(p);
  await longPress(p);
  const rm = await sheetCount(p);
  await p.mouse.up();
  await idle(p);
  report.check("동작 줄이기: 길게 눌러도 페이드", rm === 0 && (await qid(p)) !== id);
  await p.context().close();
}

/* ── 되돌아가기 · 반동 ───────────────────────────── */
async function suiteBack(browser) {
  const p = await freshPage(browser);
  await p.evaluate(() => localStorage.removeItem("motimoti-recent"));
  await p.reload({ waitUntil: "networkidle" });

  const A = await qid(p);
  await tapNext(p);
  await swipe(p, 120, 320);
  await p.waitForTimeout(120);
  const unfolding = await sheetCount(p);
  await idle(p);
  report.check("오른쪽으로 밀면 직전 명언으로 (펼쳐지며)", unfolding === 1 && (await qid(p)) === A && (await sheetCount(p)) === 0);

  // 반동: 정점(38%)에서 멈춰 세우고 잰다.
  await swipe(p, 120, 320);
  await p.waitForFunction(() => document.querySelector("#quote-block .sheet"));
  const peak = await p.evaluate(() => {
    const anims = [...document.querySelectorAll("#quote-block .sheet, #quote-block .cast")].flatMap((el) => el.getAnimations());
    anims.forEach((a) => { a.pause(); a.currentTime = 460 * 0.38; });
    const s = document.querySelector("#quote-block .sheet");
    return { x: Math.round(new DOMMatrix(getComputedStyle(s).transform).m41), scroll: document.documentElement.scrollWidth - innerWidth };
  });
  await p.evaluate(() => document.querySelectorAll("#quote-block .sheet, #quote-block .cast").forEach((el) => el.getAnimations().forEach((a) => a.play())));
  await idle(p);
  report.check("더 없으면 반동 — 정점 22px", peak.x === 22, `${peak.x}px`);
  report.check("반동 중 가로 스크롤 없음", peak.scroll === 0);
  report.check("반동 뒤 명언 그대로, 찌꺼기 없음", (await qid(p)) === A && (await sheetCount(p)) === 0);

  await tapNext(p);
  await swipe(p, 120, 320);
  await idle(p);
  report.check("다시 나아갔다 돌아오면 읽던 쪽으로", (await qid(p)) === A);

  const lastSeen = await qid(p);
  await p.reload({ waitUntil: "networkidle" });
  await swipe(p, 120, 320);
  await idle(p);
  report.check("새로고침 뒤에도 지난번 마지막 명언으로", (await qid(p)) === lastSeen);

  await tapNext(p);
  let D = await qid(p);
  await swipe(p, 10, 250);
  await p.waitForTimeout(60);
  report.check("가장자리 24px 에서 시작한 밀기는 무시", (await sheetCount(p)) === 0 && (await qid(p)) === D);

  // 글자를 선택해 둔 채 그 위를 마우스로 밀어도 밀기로 본다(선택한 글자 끌기가 아니라).
  await idle(p);
  await tapNext(p);
  await p.evaluate(() => {
    const r = document.createRange();
    r.selectNodeContents(document.getElementById("quote-text"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
  });
  const ty = (await p.locator("#quote-text").boundingBox()).y + 10;
  await swipe(p, 120, 320, ty);
  await idle(p);
  report.check("글자를 선택한 채 밀어도 되돌아감", (await qid(p)) === D);
  await tapNext(p);
  D = await qid(p);

  await idle(p);
  await p.keyboard.press("ArrowRight");
  await idle(p);
  const E = await qid(p);
  await p.keyboard.press("ArrowLeft");
  await idle(p);
  report.check("키보드 → 다음, ← 되돌아가기", E !== D && (await qid(p)) === D);
  await p.keyboard.press("ArrowLeft");
  await p.waitForTimeout(60);
  report.check("키보드 ← 로도 반동", (await sheetCount(p)) === 1);
  await idle(p);

  await p.emulateMedia({ reducedMotion: "reduce" });
  await tapNext(p);
  const F = await qid(p);
  await tapNext(p);
  await swipe(p, 120, 320);
  await p.waitForTimeout(30);
  const backSheets = await sheetCount(p), backId = await qid(p);
  await swipe(p, 120, 320);
  await p.waitForTimeout(30);
  const bounceSheets = await sheetCount(p);
  report.check("동작 줄이기: 되돌아가기 즉시, 반동 생략", backSheets === 0 && backId === F && bounceSheets === 0,
    `낱장 ${backSheets}/${bounceSheets}, 명언 ${backId} (기대 ${F})`);
  await p.context().close();
}

/* ── 즐겨찾기 ─────────────────────────────────────── */
async function suiteFavorites(browser) {
  const p = await freshPage(browser);
  // 고치기 전 문장으로 저장해 둔 즐겨찾기(59)와, 이제는 없는 명언(49)을 심는다.
  await p.evaluate(() => {
    localStorage.setItem("motimoti-lang", "ko");
    localStorage.setItem("motimoti-favorites", JSON.stringify([
      { id: 59, text: { ko: "고치기 전 문장", en: "old text" }, author: { ko: "김구", en: "Kim Ku" } },
      { id: 49, text: { ko: "삭제된 명언의 저장본", en: "deleted snapshot" }, author: { ko: "마리 퀴리", en: "Marie Curie" } },
    ]));
  });
  await p.reload({ waitUntil: "networkidle" });
  await p.click("#favorites-nav-btn");
  const items = await p.locator(".favorite-item-text").allTextContents();
  const live59 = await p.evaluate(() => QUOTES.find((q) => q.id === 59).text.ko);
  report.check("즐겨찾기: 고친 명언은 지금 문장으로 보임", items[0] === live59);
  report.check("즐겨찾기: 삭제된 명언은 저장해 둔 문장으로 보임", items[1] === "삭제된 명언의 저장본");
  await p.click("#back-btn");

  await idle(p);
  const id = await qid(p);
  await p.click("#favorite-btn");
  const saved = await p.evaluate((i) => JSON.parse(localStorage.getItem("motimoti-favorites")).some((q) => q.id === i), id);
  report.check("하트를 누르면 지금 명언이 저장됨", saved);
  await p.context().close();
}

/* ── 더 자주 펼치기 ───────────────────────────────── */
async function suiteWeight(browser) {
  const p = await freshPage(browser);
  // 즐겨찾기 10편을 심고 넘김 2만 번. 즐겨찾기 한 편과 나머지 한 편이 각각
  // 평균 몇 번 나왔는지 비교한다. 최근 20% 피하기가 자주 나온 쪽을 더 자주
  // 막으므로 실제 배율은 2보다 조금 낮다.
  const run = (on) => p.evaluate((on) => {
    const favIds = QUOTES.slice(0, 10).map((q) => q.id);
    localStorage.setItem("motimoti-favorites", JSON.stringify(favIds.map((id) => ({ id }))));
    setWeightFavorites(on);
    const W = Math.floor(QUOTES.length * 0.2);
    const fav = new Set(favIds);
    let cur = currentQuote, favHits = 0, otherHits = 0, violations = 0;
    const seen = [cur.id];
    for (let i = 0; i < 20000; i++) {
      cur = turnPage(cur.id);
      if (seen.slice(-W).includes(cur.id)) violations++;
      seen.push(cur.id);
      if (fav.has(cur.id)) favHits++; else otherHits++;
    }
    const ratio = (favHits / fav.size) / (otherHits / (QUOTES.length - fav.size));
    return { ratio: Math.round(ratio * 100) / 100, violations };
  }, on);
  const onR = await run(true);
  const offR = await run(false);
  report.check("더 자주 펼치기 켬 — 즐겨찾기가 더 자주 나옴", onR.ratio >= 1.5 && onR.ratio <= 2.05, `${onR.ratio}배`);
  report.check("더 자주 펼치기 켬 — 최근 20% 피하기는 그대로", onR.violations === 0, `2만 번 중 위반 ${onR.violations}`);
  report.check("더 자주 펼치기 끔 — 고르게 나옴", offR.ratio >= 0.85 && offR.ratio <= 1.15, `${offR.ratio}배`);

  // 기본은 켬, 누르면 꺼지고, 앱을 닫았다 열어도 기억한다.
  await p.evaluate(() => { localStorage.removeItem("motimoti-favorites-weight"); localStorage.setItem("motimoti-lang", "ko"); });
  await p.reload({ waitUntil: "networkidle" });
  await p.click("#favorites-nav-btn");
  const btn = p.locator("#weight-btn");
  const defaultOn = (await btn.getAttribute("aria-pressed")) === "true";
  const label = (await btn.textContent()).trim();
  await btn.click();
  const offNow = (await btn.getAttribute("aria-pressed")) === "false" && !(await p.evaluate(() => weightFavorites));
  await p.reload({ waitUntil: "networkidle" });
  const remembered = await p.evaluate(() => !weightFavorites && document.getElementById("weight-btn").getAttribute("aria-pressed") === "false");
  report.check("더 자주 펼치기 — 기본 켬, 누르면 끔, 다시 열어도 기억", defaultOn && offNow && remembered, `「${label}」`);
  await p.context().close();
}

/* ── 화면 안정 (iPhone 에서 실제로 겪은 두 가지) ───── */
async function suiteStable(browser) {
  const p = await freshPage(browser, { viewport: { width: 393, height: 700 }, hasTouch: true, isMobile: true });
  await p.evaluate(() => {
    localStorage.setItem("motimoti-lang", "en");
    localStorage.setItem("motimoti-favorites", JSON.stringify(QUOTES.slice(0, 12).map((q) => ({ id: q.id }))));
  });
  await p.reload({ waitUntil: "networkidle" });
  const size = () => p.evaluate(() => getComputedStyle(document.getElementById("quote-text")).fontSize);
  const base = await size();

  // 1) 즐겨찾기 화면에서 창 크기가 바뀌어도(주소창 접힘) 돌아오면 원래 크기
  await p.tap("#favorites-nav-btn");
  await p.setViewportSize({ width: 393, height: 760 });
  await p.waitForTimeout(300);
  await p.tap("#back-btn");
  const afterResize = await size();
  report.check("즐겨찾기 화면에서 창 크기 변화 → 돌아와도 글자 크기 그대로", afterResize === base, `${base} → ${afterResize}`);

  // 2) 즐겨찾기 화면에서 언어를 바꿔도 돌아오면 그 언어의 기본 크기
  await p.tap("#favorites-nav-btn");
  await p.locator("#favorites-view .lang-btn[data-lang=ko]").tap();
  await p.tap("#back-btn");
  const koExpected = await p.evaluate(() => {
    const t = document.getElementById("quote-text");
    const fit = t.style.getPropertyValue("--quote-fit");
    t.style.removeProperty("--quote-fit");
    const v = getComputedStyle(t).fontSize;
    if (fit) t.style.setProperty("--quote-fit", fit);
    return v;
  });
  const afterLang = await size();
  report.check("즐겨찾기 화면에서 언어 전환 → 돌아와도 기본 크기", afterLang === koExpected, `${afterLang} (기본 ${koExpected})`);

  // 3) 글자와 상관없는 넘침(주소창이 움직이는 도중 등)에는 줄이지 않는다
  const spurious = await p.evaluate(() => {
    const pad = document.createElement("div");
    pad.style.height = "3000px";
    document.body.appendChild(pad);
    fitQuoteText();
    const v = getComputedStyle(document.getElementById("quote-text")).fontSize;
    pad.remove();
    fitQuoteText();
    return v;
  });
  report.check("글자 탓이 아닌 넘침에는 글자를 줄이지 않음", spurious === koExpected, `${spurious}`);

  // 4) 가로로 밀린 화면이 남지 않는다. iPhone 에서 .app 의 clip 이 새는 상황을
  //    clip 을 꺼서 흉내 내고, 반동·되돌아가기 낱장이 화면 밖으로 나가게 한다.
  const sideways = await p.evaluate(async () => {
    document.querySelector(".app").style.overflowX = "visible";
    const out = [];
    let widened = 0;
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    // 손가락이 옆으로 끌었다고 치고 한 프레임 뒤에 본다(scroll 이벤트는 프레임마다 온다).
    const tryScroll = async () => { window.scrollTo(30, window.scrollY); await frame(); out.push(window.scrollX); };
    goBack(); // 직전이 없으면 반동, 있으면 되돌아가기
    for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 25)); await tryScroll(); widened = Math.max(widened, document.documentElement.scrollWidth - innerWidth); }
    await new Promise((r) => setTimeout(r, 600));
    goBack();
    for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 25)); await tryScroll(); widened = Math.max(widened, document.documentElement.scrollWidth - innerWidth); }
    await new Promise((r) => setTimeout(r, 600));
    document.querySelector(".app").style.overflowX = "";
    return { max: Math.max(...out), widened };
  });
  report.check("낱장이 화면 밖으로 새도 가로로 밀린 채 남지 않음", sideways.widened > 0 && sideways.max === 0,
    `새어 나간 폭 ${sideways.widened}px, 남은 scrollX ${sideways.max}`);
  await p.context().close();
}

/* ── 베트남어 (베타) ──────────────────────────────── */
async function suiteVietnamese(browser) {
  // 베트남어 기기라도 기본은 영어다(베타라서).
  const p = await freshPage(browser, { locale: "vi-VN" });
  report.check("베트남어 기기 — 기본은 영어", (await p.evaluate(() => lang)) === "en");
  const vi = p.locator(".app-header .lang-btn[data-lang=vi]");
  const label = await vi.getAttribute("aria-label");
  report.check("VN 버튼 — β 표시", (await vi.isVisible()) && (await vi.textContent()).replace("β", "") === "VN" && /beta/i.test(label), label);

  await vi.click();
  await idle(p);
  const r = await p.evaluate(() => ({
    html: document.documentElement.lang,
    text: document.getElementById("quote-text").textContent,
    vi: currentQuote.text.vi,
    toast: !document.getElementById("toast").classList.contains("hidden"),
  }));
  report.check("VN 으로 바꾸면 베트남어 명언, 안내문·알림 없음", r.html === "vi" && r.text === r.vi && !r.toast);

  const pool = await p.evaluate(() => {
    let cur = currentQuote, bad = 0;
    for (let i = 0; i < 200; i++) { cur = turnPage(cur.id); if (!cur.text.vi) bad++; }
    return { bad, size: QUOTES.filter((q) => q.text.vi).length };
  });
  report.check("VI 에서는 베트남어가 있는 명언만 나옴", pool.bad === 0, `베트남어 ${pool.size}편, 200번 중 없는 것 ${pool.bad}`);

  // 저장된 선택이 vi 인데 베트남어 데이터가 없으면 영어로 시작하고 버튼을 숨긴다.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route("**/quotes-vi.js*", (route) => route.fulfill({ contentType: "text/javascript", body: "const QUOTES_VI = {};" }));
  const q = await ctx.newPage();
  q.on("pageerror", (e) => pageErrors.push(e.message));
  await q.goto(appUrl, { waitUntil: "networkidle" });
  await q.evaluate(() => localStorage.setItem("motimoti-lang", "vi"));
  await q.reload({ waitUntil: "networkidle" });
  const fallback = await q.evaluate(() => ({ lang, hidden: document.querySelector(".app-header .lang-btn[data-lang=vi]").hidden }));
  report.check("베트남어 데이터가 없으면 VI 숨김, 영어로 시작", fallback.lang === "en" && fallback.hidden);
  await ctx.close();
  await p.context().close();
}

/* ── 출처 쪽지 ─────────────────────────────────────── */
async function suiteNote(browser) {
  const p = await freshPage(browser);
  await idle(p);
  const shown = () => p.evaluate(() => ({
    open: noteOpen,
    on: document.getElementById("source-note").classList.contains("on"),
    hidden: document.getElementById("source-note").hidden,
    expanded: document.getElementById("quote-author").getAttribute("aria-expanded"),
  }));

  await p.click("#quote-author");
  await p.waitForTimeout(400);
  let s = await shown();
  const focused = await p.evaluate(() => document.activeElement.id);
  report.check("작가 이름을 누르면 쪽지가 올라옴", s.open && s.on && !s.hidden && s.expanded === "true" && focused === "source-note");

  // 쪽지가 떠 있는 동안 화살표는 넘기지 않는다.
  const before = await qid(p);
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(300);
  report.check("쪽지가 떠 있으면 화살표로 넘어가지 않음", (await qid(p)) === before);

  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  s = await shown();
  const back = await p.evaluate(() => document.activeElement.id);
  report.check("Esc 로 닫히고 초점이 작가 이름으로", !s.open && s.hidden && s.expanded === "false" && back === "quote-author");

  await p.click("#quote-author");
  await p.waitForTimeout(400);
  await p.mouse.click(195, 120); // 쪽지 위쪽 — 가라앉은 바탕
  await p.waitForTimeout(400);
  s = await shown();
  report.check("바깥을 누르면 닫힘", !s.open && s.hidden);

  // 작가 이름은 겉으로 글자다 — 그 위에서 밀어도 넘어가고, 쪽지는 열리지 않는다.
  await tapNext(p);
  const ab = await p.locator("#quote-author").boundingBox();
  const id0 = await qid(p);
  // 이름이 짧아(「공자」) 왼쪽으로는 밀 거리가 없다. 오른쪽(되돌아가기)으로 민다.
  await swipe(p, ab.x + Math.min(ab.width / 2, 20), ab.x + 220, ab.y + ab.height / 2);
  await p.waitForTimeout(200);
  await idle(p);
  report.check("작가 이름 위에서 밀어도 넘어가고 쪽지는 안 열림", (await qid(p)) !== id0 && !(await p.evaluate(() => noteOpen)));

  // 「다음」·되돌아가기·즐겨찾기 화면으로 가면 닫힌다.
  const closes = await p.evaluate(async () => {
    const out = {};
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    openNote(); showNextQuote(); out.next = !noteOpen && document.getElementById("source-note").hidden;
    await wait(400);
    openNote(); openFavoritesView(); out.fav = !noteOpen && document.getElementById("source-note").hidden;
    closeFavoritesView();
    return out;
  });
  report.check("「다음」·즐겨찾기 화면으로 가면 쪽지가 닫힘", closes.next && closes.fav);

  // 모든 명언 × 세 언어: 내용이 비지 않고, 별표가 남지 않고, 링크가 맞다.
  const all = await p.evaluate(() => {
    const bad = [];
    const counts = { orig: 0, cited: 0, circa: 0 };
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      for (const q of QUOTES.filter((x) => x.text[L])) {
        currentQuote = q;
        fillNote(q);
        const g = (id) => document.getElementById(id);
        const title = g("note-title");
        const label = g("note-link-label").textContent;
        const href = g("note-link").getAttribute("href");
        const problems = [];
        if (!title.textContent.trim() || title.textContent.includes("*")) problems.push("출처");
        if (!g("note-kind").textContent.trim()) problems.push("연도");
        if (!/^https?:\/\//.test(href) || /gutenberg\.org\/(cache|files)\//.test(href)) problems.push("링크");
        if (q.cited ? label !== `${UI[L].note.links.cited} →` : label === `${UI[L].note.links.cited} →`) problems.push("인용 확인");
        if (q.kind && !g("note-kind").textContent.startsWith(UI[L].note.kinds[q.kind])) problems.push("종류");
        if (!g("note-host").textContent) problems.push("주소");
        if (problems.length) bad.push(`${L}:${q.id}(${problems.join("·")})`);
        if (L === "ko") {
          if (!g("note-orig").hidden) counts.orig++;
          if (q.cited) counts.cited++;
          if (g("note-kind").textContent.includes("경")) counts.circa++;
        }
      }
    }
    setLang("ko");
    return { bad, counts };
  });
  report.check("모든 명언 · 세 언어 — 쪽지 내용과 링크", all.bad.length === 0,
    all.bad.length ? all.bad.slice(0, 6).join(", ") : `원문 표시 ${all.counts.orig}편 · 인용 확인 ${all.counts.cited}편 · 「~년경」 ${all.counts.circa}편`);

  // 견본: 연도·원문·기울임.
  const sample = await p.evaluate(() => {
    const pick = (id, L) => {
      setLang(L);
      const q = QUOTES.find((x) => x.id === id);
      fillNote(q);
      const g = (x) => document.getElementById(x);
      return { kind: g("note-kind").textContent, orig: !g("note-orig").hidden, italic: g("note-title").querySelectorAll("i").length };
    };
    return { a: pick(177, "ko"), b: pick(177, "en"), c: pick(54, "en"), d: pick(54, "ko"), e: pick(51, "ko") };
  });
  report.check("연도 「기원전 450년경」·「c. 450 BC」, 대략이 아니면 「~경」 없음",
    sample.a.kind === "기원전 450년경" && sample.b.kind === "c. 450 BC" && sample.e.kind === "편지 · 1883년", `${sample.a.kind} / ${sample.b.kind} / ${sample.e.kind}`);
  report.check("원문은 화면 문장과 다를 때만 (처칠 영어 X, 한국어 O)", !sample.c.orig && sample.d.orig && sample.a.orig);
  report.check("영어 출처의 책 제목은 기울임", sample.b.italic === 2);

  // 문맥 해설 — 있는 명언에만, 세 언어(베트남어는 영어).
  const ctx = await p.evaluate(() => {
    if (typeof QUOTES_CONTEXT === "undefined") return null;
    const id = Number(Object.keys(QUOTES_CONTEXT)[0]);
    const without = QUOTES.find((q) => !QUOTES_CONTEXT[q.id]);
    const out = {};
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      fillNote(QUOTES.find((q) => q.id === id));
      out[L] = { shown: !document.getElementById("note-context").hidden, text: document.getElementById("note-context-text").textContent };
    }
    // 모든 명언에 해설이 있으면 「없는 명언에서는 숨김」을 볼 수 없다 — 그때는 전부 있는지 본다.
    if (without) {
      fillNote(without);
      out.without = document.getElementById("note-context").hidden;
    } else {
      out.without = QUOTES.every((q) => QUOTES_CONTEXT[q.id]);
    }
    setLang("ko");
    out.ko0 = QUOTES_CONTEXT[id].ko;
    out.en0 = QUOTES_CONTEXT[id].en.replace(/\*/g, "");
    return out;
  });
  if (ctx) report.check("문맥 해설 — 있는 명언에만(전부 있으면 전부), 한·영, 베트남어는 영어", ctx.ko.shown && ctx.ko.text === ctx.ko0 && ctx.en.text === ctx.en0 && ctx.vi.text === ctx.en0 && ctx.without);

  // 가장 작은 화면에서 쪽지가 화면 안에 있고 옆으로 넘치지 않는다.
  const q = await freshPage(browser, { viewport: { width: 320, height: 568 } });
  const fit = await q.evaluate(async () => {
    const bad = [];
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      for (const x of QUOTES.filter((y) => y.text[L])) {
        currentQuote = x;
        openNote();
        const n = document.getElementById("source-note");
        n.style.transition = "none";
        const r = n.getBoundingClientRect();
        if (n.scrollWidth > n.clientWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1) bad.push(`${L}:${x.id}`);
        closeNote(true);
      }
    }
    return { bad, wide: document.documentElement.scrollWidth - innerWidth };
  });
  report.check("320x568 — 쪽지가 화면 안, 옆 넘침 없음", fit.bad.length === 0 && fit.wide <= 0, fit.bad.slice(0, 6).join(", "));
  await q.context().close();
  await p.context().close();
}

/* ── 즐겨찾기에서 출처 쪽지 ─────────────────────────── */
async function suiteFavoriteNote(browser) {
  const p = await freshPage(browser);
  // 해설이 있는 명언 하나와, 데이터에서 지워진 명언(저장해 둔 문장만 남은 것) 하나를 저장해 둔다.
  const ids = await p.evaluate(() => {
    const withCtx = typeof QUOTES_CONTEXT !== "undefined" ? Number(Object.keys(QUOTES_CONTEXT)[0]) : QUOTES[0].id;
    const q = QUOTES.find((x) => x.id === withCtx);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([
      { id: q.id, text: q.text, author: q.author },
      { id: 999999, text: { ko: "지워진 명언", en: "A removed quote" }, author: { ko: "옛 저자", en: "Old author" } },
    ]));
    openFavoritesView();
    return { id: q.id, hasCtx: typeof QUOTES_CONTEXT !== "undefined" };
  });
  const authors = p.locator(".favorite-item-author");
  const tags = await authors.evaluateAll((els) => els.map((e) => e.tagName));
  report.check("즐겨찾기 — 실린 명언의 작가 이름만 누를 수 있음(지워진 명언은 글자)", tags[0] === "BUTTON" && tags[1] === "P", tags.join(", "));

  await authors.first().click();
  await p.waitForTimeout(400);
  const r = await p.evaluate((id) => ({
    open: noteOpen && !document.getElementById("source-note").hidden,
    same: noteQuote && noteQuote.id === id,
    title: document.getElementById("note-title").textContent,
    expected: localized(QUOTES.find((q) => q.id === id).source),
    ctx: !document.getElementById("note-context").hidden,
  }), ids.id);
  report.check("즐겨찾기에서 작가 이름을 누르면 그 명언의 쪽지(출처·해설)", r.open && r.same && r.title === r.expected.replace(/\*/g, "") && (!ids.hasCtx || r.ctx));

  const lang = await p.evaluate(() => { setLang("en"); return document.getElementById("note-title").textContent === localized(noteQuote.source).replace(/\*/g, ""); });
  report.check("쪽지가 열린 채 언어를 바꾸면 그 언어로", lang);

  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  const closed = await p.evaluate(() => ({ open: noteOpen, hidden: document.getElementById("source-note").hidden, fav: !document.getElementById("favorites-view").classList.contains("hidden") }));
  report.check("닫으면 즐겨찾기 목록 그대로", !closed.open && closed.hidden && closed.fav);
  await p.context().close();
}

/* ── 판권면 ───────────────────────────────────────── */
async function suiteColophon(browser) {
  const p = await freshPage(browser);
  await p.click("#favorites-nav-btn");
  const btn = p.locator("#about-btn");
  report.check("즐겨찾기 화면 맨 아래 「이 책에 대하여」", (await btn.isVisible()) && (await btn.textContent()) === "About this book");
  await btn.click();
  await p.waitForTimeout(400);
  const r = await p.evaluate(() => ({
    open: paperEl === colophonEl && !colophonEl.hidden,
    focus: document.activeElement.id,
    table: document.getElementById("colophon-table").textContent,
    text: document.getElementById("colophon-text-1").textContent,
    motto: document.getElementById("colophon-motto-tr").textContent,
    total: QUOTES.length,
    authors: new Set(QUOTES.map((q) => q.author.ko)).size,
    edition: EDITION,
  }));
  report.check("판권면이 올라오고 초점이 종이로", r.open && r.focus === "colophon");
  report.check("판권면 숫자는 데이터에서 — 편수·저자·엮은이·펴낸 날",
    r.text.includes(String(r.total)) && r.table.includes(`${r.authors} authors`) && r.table.includes(r.edition.editor) && r.table.includes(r.edition.date.slice(0, 4)) && r.motto.length > 0,
    `${r.total}편 · 저자 ${r.authors}명 · ${r.edition.editor} · ${r.edition.date}`);

  const ko = await p.evaluate(() => {
    setLang("ko");
    return { table: document.getElementById("colophon-table").textContent, about: document.getElementById("about-btn").textContent };
  });
  report.check("언어를 바꾸면 판권면도 바뀜", ko.table.includes("엮은이") && ko.table.includes("펴낸 날") && ko.about === "이 책에 대하여");

  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  const closed = await p.evaluate(() => ({ paper: paperEl, hidden: colophonEl.hidden, veil: document.getElementById("note-veil").hidden, focus: document.activeElement.id }));
  report.check("Esc 로 닫히고 초점이 「이 책에 대하여」로", !closed.paper && closed.hidden && closed.veil && closed.focus === "about-btn");

  const back = await p.evaluate(() => {
    openColophon();
    closeFavoritesView();
    return !paperEl && colophonEl.hidden && document.getElementById("note-veil").hidden;
  });
  report.check("메인으로 돌아가면 판권면이 닫힘", back);

  // 끌어내리기 — 손가락을 따라오고, 조금 끌다 놓으면 제자리, 튕기면 닫힌다.
  const t = await freshPage(browser, { hasTouch: true, isMobile: true });
  await t.evaluate(() => { openFavoritesView(); openColophon(); });
  await t.waitForTimeout(400);
  const cdp = await t.context().newCDPSession(t);
  const touch = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 200, y }] });
  const ty = () => t.evaluate(() => new DOMMatrix(getComputedStyle(colophonEl).transform).m42);
  await touch("touchStart", 200);
  for (let y = 205; y <= 260; y += 5) { await touch("touchMove", y); await t.waitForTimeout(30); }
  const follow = await ty();
  await touch("touchEnd");
  await t.waitForTimeout(400);
  const settled = await t.evaluate(() => ({ open: paperEl === colophonEl, y: new DOMMatrix(getComputedStyle(colophonEl).transform).m42 }));
  report.check("끌면 종이가 손가락을 따라오고, 조금 끌다 놓으면 제자리", follow > 30 && settled.open && settled.y === 0, `끈 거리 ${Math.round(follow)}px`);
  await touch("touchStart", 200);
  for (let y = 210; y <= 330; y += 30) { await touch("touchMove", y); await t.waitForTimeout(8); }
  await touch("touchEnd");
  await t.waitForTimeout(450);
  const flung = await t.evaluate(() => ({ paper: paperEl, hidden: colophonEl.hidden, veil: document.getElementById("note-veil").hidden, style: colophonEl.getAttribute("style") }));
  report.check("빠르게 튕기면 이어서 떨어져 닫힘", !flung.paper && flung.hidden && flung.veil && !flung.style);
  await t.context().close();

  const q = await freshPage(browser, { viewport: { width: 320, height: 568 } });
  const fit = await q.evaluate(() => {
    openFavoritesView();
    const out = [];
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      openColophon();
      colophonEl.style.transition = "none";
      const rect = colophonEl.getBoundingClientRect();
      if (colophonEl.scrollWidth > colophonEl.clientWidth + 1 || rect.top < 0 || rect.bottom > innerHeight + 1) out.push(L);
      closePaper(true);
    }
    return { out, wide: document.documentElement.scrollWidth - innerWidth };
  });
  report.check("320x568 — 판권면이 화면 안, 옆 넘침 없음", fit.out.length === 0 && fit.wide <= 0, fit.out.join(", "));
  await q.context().close();
  await p.context().close();
}

async function suiteGoal(browser) {
  const m = await freshPage(browser);
  const main = await m.evaluate(() => ({
    badge: document.querySelectorAll(".stg-badge").length,
    sheet: !!document.getElementById("goal-sheet"),
    key: FAVORITES_KEY,
  }));
  report.check("본 앱 — STG 배지도 목표 종이도 없음", main.badge === 0 && !main.sheet && main.key === "motimoti-favorites");
  await m.context().close();

  const p = await freshPage(browser, {}, "staging/");
  const badge = p.locator(".stg-badge");
  report.check("스테이징 — 로고 옆 STG 배지", (await badge.count()) === 1 && (await badge.isVisible()) && (await badge.textContent()) === "STG");
  await badge.click();
  await p.waitForTimeout(400);
  const r = await p.evaluate(() => ({
    open: paperEl === goalEl && !goalEl.hidden,
    focus: document.activeElement.id,
    sentence: document.getElementById("goal-sentence").textContent,
    items: [...goalEl.querySelectorAll(".goal-not li")].map((li) => li.textContent),
    first: goalEl.querySelector(".goal-first-text")?.textContent,
    goal: GOAL,
  }));
  report.check("STG 배지를 누르면 목표 종이가 올라오고 초점이 종이로", r.open && r.focus === "goal-sheet");
  report.check("목표 문장과 「하지 않는 것」은 goal.js 그대로",
    r.sentence === r.goal.sentence && r.items.join("|") === r.goal.notDoing.join("|"), r.sentence);
  report.check("첫 목표가 따로 보임 — goal.js 그대로", r.first === r.goal.firstGoal, r.first);
  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  const closed = await p.evaluate(() => ({ paper: paperEl, hidden: goalEl.hidden, veil: document.getElementById("note-veil").hidden, focus: document.activeElement.className }));
  report.check("Esc 로 닫히고 초점이 배지로", !closed.paper && closed.hidden && closed.veil && closed.focus === "stg-badge");
  await p.context().close();

  const q = await freshPage(browser, { viewport: { width: 320, height: 568 } }, "staging/");
  const fit = await q.evaluate(() => {
    openGoal();
    goalEl.style.transition = "none";
    const rect = goalEl.getBoundingClientRect();
    const header = document.querySelector(".app-header");
    return {
      inside: goalEl.scrollWidth <= goalEl.clientWidth + 1 && rect.top >= 0 && rect.bottom <= innerHeight + 1,
      header: header.scrollWidth <= header.clientWidth + 1,
      wide: document.documentElement.scrollWidth - innerWidth,
    };
  });
  report.check("320x568 — 목표 종이가 화면 안, 머리줄·옆 넘침 없음", fit.inside && fit.header && fit.wide <= 0);
  await q.context().close();
}

async function suiteFeedback(browser) {
  const p = await freshPage(browser);
  const r = await p.evaluate(() => {
    const out = {};
    const q = QUOTES.find((x) => x.source && x.author);
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      openNoteFor(q, quoteAuthorEl);
      const a = document.getElementById("note-feedback");
      const u = new URL(a.href);
      out[L] = { text: a.textContent, to: u.pathname, subject: u.searchParams.get("subject"), body: u.searchParams.get("body") };
      closePaper(true);
    }
    openFavoritesView();
    openColophon();
    const link = document.querySelector("#colophon-feedback a");
    return { id: q.id, author: q.author, out, colophon: link && link.getAttribute("href"), colophonText: document.getElementById("colophon-feedback").textContent };
  });
  const ok = ["ko", "en", "vi"].every((L) => r.out[L].to === "hello@motimoti.page" && r.out[L].text && r.out[L].subject.includes(String(r.id)) && !r.out[L].body.includes("*"));
  report.check("쪽지의 의견 보내기 — hello@motimoti.page, 제목에 명언 번호, 세 언어", ok, r.out.ko.subject);
  report.check("판권면에 의견 창구 한 줄과 메일 링크", r.colophon === "mailto:hello@motimoti.page" && r.colophonText.includes("hello@motimoti.page"));
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  report.check("메일 주소는 HTML 에 그대로 적지 않는다", !html.includes("hello@motimoti.page"));
  await p.context().close();
}

async function suiteAnalytics(browser) {
  // 시험 주소(127.0.0.1)에서는 본 앱이든 스테이징이든 Umami 로 아무것도 나가면 안 된다.
  // (아래에서 일부러 붙여 보는 스크립트 요청은 막고, 여기서도 세지 않는다.)
  const umamiCalls = [];
  let probing = false;
  const watch = (p) => p.on("request", (r) => { if (r.url().includes("umami") && !probing) umamiCalls.push(r.url()); });

  const m = await freshPage(browser);
  watch(m);
  const main = await m.evaluate(() => {
    openNoteFor(currentQuote, quoteAuthorEl);
    closePaper(true);
    return {
      on: ANALYTICS_ON,
      script: !!document.querySelector('script[src*="umami"]'),
      log: trackLog.length,
    };
  });
  report.check("시험 주소의 본 앱 — Umami 스크립트 없음, 아무것도 쌓지 않음", !main.on && !main.script && main.log === 0);

  // 본 앱이었다면 붙였을 스크립트 — 실제 요청은 막고 속성만 본다.
  await m.route(/umami/, (route) => route.abort());
  probing = true;
  const attrs = await m.evaluate(() => {
    startAnalytics();
    const s = document.querySelector('script[src*="umami"]');
    return s && { src: s.src, id: s.dataset.websiteId, domains: s.dataset.domains, dnt: s.dataset.doNotTrack };
  });
  report.check("본 앱의 집계 스크립트 — 사이트 ID · motimoti.page 에서만 · 「추적 안 함」 존중",
    attrs && attrs.src === "https://cloud.umami.is/script.js" && attrs.id === "24dd5e2b-477b-4e99-97ee-21c85adf0867" && attrs.domains === "motimoti.page" && attrs.dnt === "true");
  const colophon = await m.evaluate(() => {
    openFavoritesView();
    openColophon();
    const out = {};
    for (const L of ["ko", "en", "vi"]) {
      setLang(L);
      out[L] = document.getElementById("colophon-text-3").textContent;
    }
    return out;
  });
  report.check("판권면에 개인정보 한 줄 — 세 언어",
    colophon.ko.includes("쿠키") && colophon.en.includes("cookies") && colophon.vi.includes("cookie"));
  await m.context().close();
  probing = false;

  const s = await freshPage(browser, {}, "staging/");
  watch(s);
  const stg = await s.evaluate(() => {
    const before = trackLog.length;
    for (let i = 0; i < 4; i++) {
      currentQuote = turnPage(currentQuote.id);
      renderQuote(currentQuote);
    }
    openNoteFor(currentQuote, quoteAuthorEl);
    const link = document.getElementById("note-link");
    link.addEventListener("click", (e) => e.preventDefault(), { once: true });
    link.click();
    closePaper(true);
    shareCurrentQuote();
    return { on: ANALYTICS_ON, before, names: trackLog.map((e) => e.name), id: currentQuote.id, ids: trackLog.map((e) => e.data && e.data.id) };
  });
  report.check("스테이징 — 보내지 않고 쌓기만: 5쪽 · 쪽지 열기 · 원전 링크 · 공유",
    !stg.on && stg.before === 0 && stg.names.join(",") === "pages-5,note-open,source-click,share" && stg.ids.slice(1).every((id) => id === stg.id),
    stg.names.join(", "));
  await s.click(".stg-badge");
  await s.waitForTimeout(400);
  const preview = await s.evaluate(() => [...document.querySelectorAll("#goal-track-list li")].map((li) => li.textContent));
  report.check("STG 종이의 집계 미리보기에 보임", preview[0] === `share · 명언 ${stg.id}` && preview.includes("pages-5"), preview.join(" / "));
  await s.context().close();

  // ?me — 엮은이의 기기는 세지 않는다. 한 번 열면 기억하고, 주소에서는 지운다.
  const me = await freshPage(browser, {}, "ko/42/?me");
  watch(me);
  const on = await me.evaluate(() => ({
    isMe: IS_ME,
    key: localStorage.getItem("motimoti-me"),
    umami: localStorage.getItem("umami.disabled"),
    search: location.search,
    path: location.pathname,
    toast: document.getElementById("toast").textContent,
  }));
  report.check("?me — 이 기기를 기억(umami.disabled 도) · 주소에서 지움 · 알림",
    on.isMe && on.key === "1" && on.umami === "1" && on.search === "" && /\/ko\/42\/$/.test(on.path) && on.toast.includes("세지 않습니다"),
    JSON.stringify(on));
  await me.goto(appUrl, { waitUntil: "networkidle" });
  const again = await me.evaluate(() => ({ isMe: IS_ME, asked: ME_ASKED }));
  await me.goto(`${appUrl}?me=off`, { waitUntil: "networkidle" });
  const off = await me.evaluate(() => ({ isMe: IS_ME, key: localStorage.getItem("motimoti-me"), umami: localStorage.getItem("umami.disabled") }));
  report.check("?me — 다음 방문에도 세지 않고, ?me=off 로 되돌림", again.isMe && again.asked === null && !off.isMe && off.key === null && off.umami === null);
  await me.context().close();

  report.check("시험 중 Umami 로 나간 요청 없음", umamiCalls.length === 0, umamiCalls.slice(0, 2).join(" | "));
}

async function suiteAddress(browser) {
  // 만든 페이지 — 명언 × 언어마다 하나, sitemap 에는 그 전부와 첫 주소, 뺀 쪽은 sitemap 밖.
  const sitemap = fs.readFileSync(path.join(PAGES, "sitemap.xml"), "utf8");
  const locs = sitemap.match(/<loc>/g).length;
  report.check("명언별 페이지 — 명언 × 언어마다 하나, sitemap 에 모두", BUILT.pages >= QUOTE_COUNT * 2 && locs === BUILT.pages + 1 && !sitemap.includes("/9999/"),
    `${BUILT.pages}쪽 · sitemap ${locs}`);

  // /ig/ — 인스타그램에 올린 명언들(프로필 링크). 누르면 그 명언의 주소로.
  const ig = await freshPage(browser, {}, "ig/");
  const igInfo = await ig.evaluate(() => ({ items: document.querySelectorAll("ol li a").length, first: document.querySelector("ol li a") && document.querySelector("ol li a").href, umami: !!document.querySelector('script[src*="umami"]') }));
  if (igInfo.items) {
    await ig.click("ol li a");
    await ig.waitForFunction(() => typeof currentQuote !== "undefined" && currentQuote);
  }
  const landed = igInfo.items ? await ig.evaluate(() => ({ id: currentQuote.id, path: location.pathname })) : null;
  report.check("/ig/ — 올린 게시물 수만큼 · 누르면 그 명언이 첫 쪽 · 시험 주소에서는 집계 없음",
    igInfo.items === BUILT.ig && !igInfo.umami && (!landed || /\/ko\/\d+\/$/.test(landed.path) && igInfo.first.endsWith(landed.path)),
    `${igInfo.items}건 ${landed ? `→ ${landed.path}` : ""}`);
  await ig.context().close();

  // 페이지의 글 — 자바스크립트를 돌리지 않는 미리보기·검색이 읽는 것.
  const raw = fs.readFileSync(path.join(PAGES, "ko", "3", "index.html"), "utf8");
  const q3 = loadQuotes().quotes.find((q) => q.id === 3);
  const has = (s) => raw.includes(s);
  report.check("/ko/3/ 의 글 — 언어·첫 쪽 표시·base·미리보기·주소·번역 주소·명언 미리 적기",
    has('<html lang="ko" data-start-quote="3" data-start-lang="ko">') && has('<base href="../../" />') &&
    has(`<meta property="og:title" content="${q3.text.ko}" />`) && has('<link rel="canonical" href="https://motimoti.page/ko/3/" />') &&
    has('hreflang="en" href="https://motimoti.page/en/3/"') && has('hreflang="x-default"') &&
    has('<meta property="og:image" content="https://motimoti.page/og.png" />') && has(`id="quote-text">${q3.text.ko}</p>`) && !has("noindex"));

  // 브라우저로 열기 — 그 명언이 첫 쪽, 링크의 언어, 저장된 언어 설정은 그대로.
  const p = await freshPage(browser, {}, "ko/3/");
  const first = await p.evaluate(() => ({ id: currentQuote.id, lang, saved: localStorage.getItem(LANG_KEY), text: document.getElementById("quote-text").textContent, recent: JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"), path: location.pathname }));
  report.check("/ko/3/ 로 열면 3번이 첫 쪽, 한국어 — 저장된 언어 설정은 건드리지 않음",
    first.id === 3 && first.lang === "ko" && first.saved === null && first.text === q3.text.ko && first.recent.includes(3) && first.path === "/ko/3/");
  await p.evaluate(() => setLang("en"));
  const switched = await p.evaluate(() => ({ path: location.pathname, saved: localStorage.getItem(LANG_KEY) }));
  report.check("그 쪽에서 언어를 바꾸면 주소도 그 언어로(직접 바꾼 설정은 저장)", switched.path === "/en/3/" && switched.saved === "en");
  await tapNext(p);
  const moved = await p.evaluate(() => ({ id: currentQuote.id, path: location.pathname, share: shareMessage(currentQuote) }));
  report.check("「다음」부터는 책이 고르고 주소창은 앱의 첫 주소로", moved.id !== 3 && moved.path === "/");
  report.check("공유에 그 명언의 주소가 붙음", moved.share.url === `${appUrl}en/${moved.id}/` && moved.share.text.length > 0, moved.share.url);
  await p.context().close();

  // 스테이징에서도 같은 길 — 앱의 첫 주소는 /staging/.
  const s = await freshPage(browser, {}, "staging/vi/3/");
  const stg = await s.evaluate(() => ({ id: currentQuote.id, lang, staging: IS_STAGING, base: APP_BASE.pathname, share: shareMessage(currentQuote).url }));
  report.check("스테이징 /staging/vi/3/ — 3번, 베트남어, 공유 주소도 스테이징", stg.id === 3 && stg.lang === "vi" && stg.staging && stg.base === "/staging/" && stg.share.endsWith("/staging/vi/3/"));
  await s.context().close();

  // 앱의 첫 주소로 들어온 사람은 주소가 바뀌지 않는다. 미리보기 글도 있다.
  const r = await freshPage(browser);
  await tapNext(r);
  const root = await r.evaluate(() => ({ path: location.pathname, og: document.querySelector('meta[property="og:image"]').content, desc: !!document.querySelector('meta[name="description"]') }));
  report.check("첫 주소로 들어오면 주소는 그대로 · 첫 화면 미리보기 글과 그림", root.path === "/" && root.og === "https://motimoti.page/og.png" && root.desc);
  await r.context().close();

  // 뺀 쪽 — 이유와 함께 열리고 검색에서는 빠진다.
  const t = await freshPage(browser, {}, "ko/9999/");
  const gone = await t.evaluate(() => ({ text: document.body.textContent, robots: document.querySelector('meta[name="robots"]').content, back: document.querySelector("a").href }));
  report.check("뺀 쪽 /ko/9999/ — 이유와 앱으로 가는 길, 검색 제외", gone.text.includes("시험용으로 뺀 쪽") && gone.robots === "noindex" && gone.back === appUrl);
  await t.context().close();
  report.check("og.png 가 있음(1200×630 미리보기 그림)", fs.existsSync(path.join(ROOT, "og.png")));
}

async function suiteSupport(browser) {
  const p = await freshPage(browser);
  const r = await p.evaluate(async () => {
    openFavoritesView();
    const out = {};
    for (const L of ["ko", "vi", "en"]) {
      setLang(L);
      closePaper(true);
      openColophon();
      const box = document.getElementById("colophon-support");
      const img = box.querySelector(".support-qr");
      if (img && !img.complete) await new Promise((ok) => { img.onload = ok; img.onerror = ok; });
      out[L] = {
        hidden: box.hidden,
        link: box.querySelector(".support-link") && box.querySelector(".support-link").getAttribute("href"),
        links: [...box.querySelectorAll(".support-link")].map((a) => a.getAttribute("href")),
        qrLoaded: !!img && img.naturalWidth > 0,
        copy: !!box.querySelector(".support-copy"),
        text: box.textContent,
      };
    }
    return out;
  });
  report.check("한국어 판권면 — 카카오페이로 보태기(링크·QR)", !r.ko.hidden && r.ko.link === "https://qr.kakaopay.com/Ej7mmPMLm" && r.ko.qrLoaded);
  report.check("베트남어 판권면 — VietQR · 그림 저장 · 계좌번호 복사", !r.vi.hidden && r.vi.link === "support/vietqr.png" && r.vi.qrLoaded && r.vi.copy && r.vi.text.includes("Techcombank"));
  report.check("영어 판권면 — 한국·베트남 두 길을 함께", !r.en.hidden && r.en.links.join(" ") === "https://qr.kakaopay.com/Ej7mmPMLm support/vietqr.png" && r.en.copy && r.en.text.includes("In Korea") && r.en.text.includes("In Vietnam"));
  const anywhere = ["index.html", "app.js", "support.js"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n") + JSON.stringify(r);
  report.check("받는 사람 이름은 앱 어디에도 적지 않음", !/KANG|SUMOK|강수목/i.test(anywhere));
  await p.context().close();
}

async function suiteCards(browser) {
  const { renderCards, allSpecs } = require("./render-cards");
  const { cardSpec } = require("./cards");

  // 모든 명언 × 언어가 바닥 크기 위에서 들어가는지(찍지 않고 재기만).
  const fit = await renderCards({ browser, measureOnly: true });
  report.check("명언 카드 — 모든 명언 × 언어가 카드에 들어감", fit.overflow.length === 0 && fit.total === BUILT.pages,
    fit.overflow.length ? fit.overflow.join(", ") : `${fit.total}장 · 가장 작은 글자 ${fit.smallest}px`);

  // 지문 — 같은 내용이면 같은 이름, 명언이 바뀌면 다른 이름(메신저가 옛 그림을 붙들지 않게).
  const q = loadQuotes().quotes.find((x) => x.id === 3);
  const a = cardSpec(q, "ko"), b = cardSpec(q, "ko");
  const c = cardSpec({ ...q, text: { ...q.text, ko: `${q.text.ko}!` } }, "ko");
  report.check("카드 이름의 지문 — 같으면 같고, 바뀌면 다르다", a.file === b.file && a.file !== c.file && /^og\/ko\/3-[0-9a-f]{10}\.png$/.test(a.file), a.file);

  // 한 장을 실제로 그려 크기를 보고, 페이지가 그 카드를 쓰는지 · 없는 카드는 공용 그림인지.
  const cache = fs.mkdtempSync(path.join(os.tmpdir(), "moti-cards-"));
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "moti-pages-cards-"));
  try {
    const spec = allSpecs("og").find((s) => s.lang === "ko" && s.id === 3);
    const r = await renderCards({ cache, browser, specs: [spec] });
    const png = fs.readFileSync(path.join(cache, spec.file));
    const size = [png.readUInt32BE(16), png.readUInt32BE(20)];
    report.check("카드 그림 1200×630", r.rendered === 1 && size[0] === 1200 && size[1] === 630, size.join("×"));
    const again = await renderCards({ cache, browser, specs: [spec] });
    report.check("이미 그린 카드는 다시 그리지 않음(캐시)", again.rendered === 0 && again.skipped === 1);

    const built = build({ out, site: "https://motimoti.page/", cards: cache });
    const ko = fs.readFileSync(path.join(out, "ko", "3", "index.html"), "utf8");
    const en = fs.readFileSync(path.join(out, "en", "3", "index.html"), "utf8");
    report.check("페이지는 그 명언의 카드를, 카드가 없으면 공용 그림을",
      built.cards === 1 && ko.includes(`content="https://motimoti.page/${spec.file}"`) && fs.existsSync(path.join(out, spec.file)) &&
      en.includes('content="https://motimoti.page/og.png"'));
  } finally {
    fs.rmSync(cache, { recursive: true, force: true });
    fs.rmSync(out, { recursive: true, force: true });
  }
}

/* ── 로그인 (sync.js, 스테이징의 시험판) ─────────────
   진짜 구글 로그인은 여기서 할 수 없다. Firebase 파일을 가짜로 바꿔 넣고 앱의 동작만 본다. */
const FAKE_AUTH = `
  const KEY = "fake-user";
  const wrap = (u) => u && { ...u, metadata: { lastSignInTime: new Date(u.at).toUTCString() },
    reload: async () => { if (await window.fakeServer("gone", u.uid)) throw { code: "auth/user-token-expired" }; } };
  let user = wrap(JSON.parse(localStorage.getItem(KEY))), tell = () => {};
  const set = (u) => { user = wrap(u); u ? localStorage.setItem(KEY, JSON.stringify(u)) : localStorage.removeItem(KEY); tell(user); };
  export const getAuth = () => ({ authStateReady: async () => {} });
  export class GoogleAuthProvider { setCustomParameters() {} }
  export const onAuthStateChanged = (_, fn) => { tell = fn; fn(user); };
  // 아이폰 홈 화면 앱처럼 — 창을 닫아도 아무 소식이 없다. 새 창을 열면 앞의 것은 취소된다.
  let cancel = null;
  const popupWindow = async () => {
    window.popups = (window.popups || 0) + 1;
    if (cancel) cancel({ code: "auth/cancelled-popup-request" });
    cancel = null;
    if (!window.hangPopup) return;
    await new Promise((done, fail) => { window.finishPopup = done; cancel = fail; });
    cancel = null;
  };
  export const signInWithPopup = async () => {
    window.popupInGesture = navigator.userActivation.isActive;
    if (window.failWith) throw { code: window.failWith };
    await popupWindow();
    const name = window.fakeAccount || "reader";
    set({ uid: name + "-uid", email: name + "@example.com", at: Date.now() - (window.signedInAgo || 0) });
  };
  export const reauthenticateWithPopup = async () => { window.reauthed = navigator.userActivation.isActive; await popupWindow(); };
  export const deleteUser = async (u) => { await window.fakeServer("kill", u.uid); set(null); };
  export const signOut = async () => set(null);`;
const FAKE_DB = `
  const call = async (...a) => { if (window.dbFail) throw { code: window.dbFail }; return window.fakeServer(...a); };
  export const getFirestore = () => ({});
  export const doc = (_, col, id) => id;
  export const deleteDoc = (id) => call("delete", id);
  export const runTransaction = async (_, fn) => {
    let write = null;
    const out = await Promise.resolve(fn({
      get: async (id) => { const d = await call("get", id); return { exists: () => Boolean(d), data: () => d }; },
      set: (id, data) => { write = [id, data]; },
    })).catch((err) => {
      // 진짜 SDK 처럼 — 로그인 쪽 오류가 거래 안에서 나면 페이지 에러를 내고 끝나지 않는다
      if (!String(err.code).startsWith("auth/")) throw err;
      setTimeout(() => { throw new Error("INTERNAL ASSERTION FAILED " + err.code); });
      return new Promise(() => {});
    });
    if (window.slowDb) await new Promise((r) => setTimeout(r, window.slowDb));
    if (write) await call("set", ...write);
    return out;
  };`;

// 서버 하나 — 여러 기기(context)가 함께 쓴다.
function fakeServer() {
  const docs = new Map();
  const gone = new Set();
  const run = (op, id, data) => {
    if (op === "get") return docs.get(id) || null;
    if (op === "set") docs.set(id, JSON.parse(JSON.stringify(data)));
    if (op === "delete") docs.delete(id);
    if (op === "kill") gone.add(id);
    if (op === "gone") return gone.has(id);
    return null;
  };
  return { docs, gone, run };
}

async function openDevice(browser, { server = fakeServer(), sub = "staging/", offline = false, ...opts } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "ko-KR", ...opts });
  const calls = [];
  await ctx.exposeFunction("fakeServer", server.run);
  await ctx.route(/gstatic\.com\/firebasejs|googleapis\.com\/(?!css)|firebaseapp\.com/, (route) => {
    const url = route.request().url();
    calls.push(url);
    if (offline) return route.abort();
    return route.fulfill({ contentType: "text/javascript", headers: { "access-control-allow-origin": "*" },
      body: /firebase-auth/.test(url) ? FAKE_AUTH : /firestore-lite/.test(url) ? FAKE_DB : "export const initializeApp = (c) => (window.fakeConfig = c);" });
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => pageErrors.push(e.message));
  await page.goto(appUrl + sub, { waitUntil: "networkidle" });
  return { page, calls, server };
}

async function suiteLogin(browser) {
  const open = (opts = {}, sub = "staging/", offline = false) => openDevice(browser, { ...opts, sub, offline });
  const label = (p) => p.locator("#login-btn").textContent();
  const action = (p, name) => p.locator("#login-action", { hasText: name });

  // 본 앱 — 자기 프로젝트와 자기 저장 키를 쓴다. 스테이징과 섞이면 안 된다.
  const m = await open({}, "");
  await m.page.click("#favorite-btn");
  await m.page.click("#favorites-nav-btn");
  report.check("본 앱 — 「로그인」 한 줄, 누르기 전에는 Firebase 요청 0건", (await label(m.page)) === "로그인" && m.calls.length === 0, m.calls[0]);
  await m.page.click("#login-btn");
  await action(m.page, "Google로 계속하기").click();
  await m.page.locator("#login-small", { hasText: "즐겨찾기 1편 · 동기화됨" }).waitFor({ timeout: 5000 });
  const own = await m.page.evaluate(() => ({ project: window.fakeConfig.projectId, keys: Object.keys(localStorage) }));
  report.check("본 앱 — 로그인과 동기화, 프로젝트와 저장 키가 스테이징과 따로",
    own.project === "motimoti-page" && own.keys.includes("motimoti-sync") && !own.keys.some((k) => k.startsWith("stg-")) && m.server.docs.size === 1, JSON.stringify(own));
  await m.page.context().close();

  const { page: p, calls } = await open();
  await p.click("#favorite-btn");
  await tapNext(p);
  await p.click("#favorites-nav-btn");
  const labels = [];
  for (const code of ["ko", "en", "vi", "ko"]) {
    await p.click(`#favorites-view .lang-btn[data-lang="${code}"]`);
    labels.push(await label(p));
  }
  report.check("스테이징 — 즐겨찾기 화면에 「로그인」 한 줄(세 언어)", labels.join("|") === "로그인|Log in|Đăng nhập|로그인", labels.join("|"));
  report.check("누르기 전에는 Firebase 요청 0건", calls.length === 0, calls[0]);
  const saved = await p.evaluate(() => localStorage.getItem(FAVORITES_KEY));

  await p.click("#login-btn");
  await action(p, "Google로 계속하기").waitFor({ timeout: 5000 });
  report.check("스테이징은 스테이징 프로젝트로", (await p.evaluate(() => window.fakeConfig.projectId)) === "motimoti-staging");
  report.check("종이가 올라오고 초점이 종이로", await p.evaluate(() => paperEl?.id === "login-sheet" && document.activeElement.id === "login-sheet"));
  await p.keyboard.press("Tab");
  report.check("Tab 으로 버튼에 닿음", (await p.evaluate(() => document.activeElement.id)) === "login-action");

  for (const [code, words] of [["auth/popup-closed-by-user", "마치지 않았습니다"], ["auth/popup-blocked", "막았습니다"], ["auth/internal-error", "auth/internal-error"]]) {
    await p.evaluate((c) => { window.failWith = c; }, code);
    await p.click("#login-action");
    await p.locator("#login-status", { hasText: words }).waitFor({ timeout: 3000 });
  }
  report.check("취소·막힘·오류를 한 줄로 알리고 다시 누를 수 있음", await p.locator("#login-action").isEnabled() && (await label(p)) === "로그인");

  await p.evaluate(() => { window.failWith = null; });
  await p.click("#login-action");
  await action(p, "로그아웃").waitFor({ timeout: 3000 });
  await p.locator("#login-small", { hasText: "동기화됨" }).waitFor({ timeout: 3000 });
  const inn = await p.evaluate(() => ({ email: document.getElementById("login-text").textContent, gesture: window.popupInGesture, status: document.getElementById("login-status").hidden }));
  report.check("로그인 — 이메일과 「계정」, 팝업은 누른 그 순간에", inn.email === "reader@example.com" && inn.gesture && inn.status && (await label(p)) === "계정");

  await p.reload({ waitUntil: "networkidle" });
  await p.click("#favorites-nav-btn");
  await p.click("#login-btn");
  await action(p, "로그아웃").waitFor({ timeout: 3000 });
  report.check("새로고침해도 로그인되어 있음", (await p.locator("#login-text").textContent()) === "reader@example.com");
  await p.click("#login-action");
  await action(p, "Google로 계속하기").waitFor({ timeout: 3000 });
  report.check("로그아웃 — 「로그인」으로 돌아가고 즐겨찾기는 그대로",
    (await label(p)) === "로그인" && saved !== null && (await p.evaluate(() => localStorage.getItem(FAVORITES_KEY))) === saved);
  const before = calls.length;
  await p.reload({ waitUntil: "networkidle" });
  report.check("로그아웃한 기기는 다시 Firebase 에 접속하지 않음", calls.length === before);
  await p.context().close();

  const f = await open({}, "staging/", true);
  await f.page.click("#favorites-nav-btn");
  await f.page.click("#login-btn");
  await action(f.page, "다시 시도").waitFor({ timeout: 5000 });
  report.check("연결 실패 — 알리고 「다시 시도」", (await f.page.locator("#login-status").textContent()).includes("연결하지 못했습니다"));
  await f.page.context().close();

  const k = await open({ userAgent: "Mozilla/5.0 (iPhone) AppleWebKit/605 KAKAOTALK 11.0", viewport: { width: 320, height: 568 } });
  await k.page.click("#favorites-nav-btn");
  await k.page.click("#login-btn");
  await k.page.waitForTimeout(400);
  const kakao = await k.page.evaluate(() => {
    const r = document.getElementById("login-sheet").getBoundingClientRect();
    return { text: document.getElementById("login-status").textContent, hidden: document.getElementById("login-action").hidden, inside: r.top >= 0 && r.bottom <= innerHeight + 1 };
  });
  report.check("카카오톡 안 — 버튼 대신 바깥 브라우저 안내, 320x568 화면 안",
    kakao.hidden && kakao.text.includes("Safari나 Chrome") && kakao.inside && k.calls.length === 0 && (await hScroll(k.page)) <= 0);
  await k.page.context().close();
}

/* ── 즐겨찾기 동기화 (sync.js) — 기기 두 대, 서버 하나 ─────── */
async function suiteSync(browser) {
  const ids = (p) => p.evaluate(() => getFavorites().map((f) => f.id));
  const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const toggle = (p, id) => p.evaluate((n) => toggleFavorite(QUOTES.find((q) => q.id === n)), id);
  const button = (p, which, name) => p.locator(`#login-${which}`, { hasText: name });
  const login = async (p, account = "reader", extra = {}) => {
    await p.evaluate(([a, x]) => Object.assign(window, { fakeAccount: a }, x), [account, extra]);
    if (await p.locator("#favorites-view").isHidden()) await p.click("#favorites-nav-btn");
    if (!(await p.evaluate(() => paperEl))) await p.click("#login-btn");
    await button(p, "action", "Google로 계속하기").click();
  };
  const synced = (p) => p.waitForFunction(() => {
    const s = JSON.parse(localStorage.getItem("stg-motimoti-sync"));
    return s && s.synced && !s.dirty && /동기화됨/.test(document.getElementById("login-small").textContent);
  }, null, { timeout: 6000 });
  // 다른 앱에 다녀온 것처럼
  const comeBack = async (p) => { await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await p.waitForTimeout(250); };
  const server = fakeServer();
  const cloud = (uid = "reader-uid") => server.docs.get(uid)?.items || {};

  const { page: a } = await openDevice(browser, { server });
  const { page: b } = await openDevice(browser, { server });
  await toggle(a, 3); await toggle(a, 4);
  await toggle(b, 4); await toggle(b, 6);
  report.check("로그인한 적 없는 기기에는 동기화 기록이 없음", (await a.evaluate(() => localStorage.getItem("stg-motimoti-sync"))) === null);
  await login(a); await synced(a);
  await login(b); await synced(b);
  await comeBack(a);
  report.check("처음 로그인 — 두 기기의 목록을 합치고 아무것도 잃지 않음", same(await ids(a), [3, 4, 6]) && same(await ids(b), [3, 4, 6]), `${await ids(a)} / ${await ids(b)}`);
  report.check("서버에는 번호와 시각만", Object.values(cloud()).every((it) => Object.keys(it).sort().join() === "at,on") && Object.keys(server.docs.get("reader-uid")).sort().join() === "items,v");
  report.check("즐겨찾기 화면도 바로 다시 그려짐", (await a.locator(".favorite-item").count()) === 3);

  await toggle(a, 4); await toggle(a, 21); await synced(a);
  await comeBack(b);
  report.check("한쪽에서 빼고 담으면 다른 쪽도 — 뺀 것이 되살아나지 않음", same(await ids(b), [3, 6, 21]) && cloud()[4].on === false, `${await ids(b)}`);
  await toggle(b, 4); await synced(b); await comeBack(a);
  report.check("뺐던 것을 다시 담음", same(await ids(a), [3, 4, 6, 21]));

  await b.context().setOffline(true);
  await toggle(b, 3); await toggle(b, 30);
  await b.locator("#login-status", { hasText: "연결되면 맞춥니다" }).waitFor({ timeout: 4000 });
  await toggle(a, 37); await synced(a);
  await b.context().setOffline(false);
  await synced(b); await comeBack(a);
  report.check("오프라인에서 담고 뺀 것이 연결된 뒤 맞춰짐", same(await ids(a), [4, 6, 21, 30, 37]) && same(await ids(b), [4, 6, 21, 30, 37]), `${await ids(a)} / ${await ids(b)}`);

  await a.evaluate(() => { window.slowDb = 600; });
  await toggle(a, 37); await a.waitForTimeout(1700);
  await toggle(a, 45);
  await a.evaluate(() => { window.slowDb = 0; });
  await synced(a); await comeBack(b);
  report.check("맞추는 도중에 담은 것도 잃지 않음", same(await ids(a), [4, 6, 21, 30, 45]) && same(await ids(b), [4, 6, 21, 30, 45]), `${await ids(a)} / ${await ids(b)}`);

  // 기기의 시계가 1시간 늦어도 방금 한 일이 이긴다
  await b.evaluate(() => { const real = Date.now; Date.now = () => real() - 3600e3; });
  await toggle(b, 45); await synced(b); await comeBack(a);
  report.check("시계가 늦은 기기에서 뺀 것도 통함", same(await ids(a), [4, 6, 21, 30]));

  // 이 기기의 데이터가 모르는 새 명언
  server.docs.get("reader-uid").items[99999] = { on: true, at: Date.now() };
  server.docs.get("reader-uid").items.junk = "x";
  await comeBack(a); await toggle(a, 42); await synced(a);
  report.check("모르는 명언은 목록에 안 보이지만 서버 기록은 지우지 않음", !(await ids(a)).includes(99999) && cloud()[99999].on === true);

  await a.evaluate(() => { window.dbFail = "permission-denied"; });
  await toggle(a, 42);
  await a.locator("#login-status", { hasText: "permission-denied" }).waitFor({ timeout: 4000 });
  report.check("서버가 거절해도 기기의 목록은 그대로", same(await ids(a), [4, 6, 21, 30]));
  await a.evaluate(() => { window.dbFail = null; });
  await comeBack(a); await synced(a);

  // 로그아웃한 동안 한 일
  await button(a, "action", "로그아웃").click();
  await button(a, "action", "Google로 계속하기").waitFor();
  await toggle(a, 6);
  await a.waitForTimeout(1700);
  const out = cloud()[6].on;
  await login(a); await synced(a);
  report.check("로그아웃하면 동기화를 멈추고, 같은 계정으로 돌아오면 이어서 맞춤", out === true && cloud()[6].on === false && same(await ids(a), [4, 21, 30]));

  // 다른 계정
  server.docs.set("other-uid", { v: 1, items: { 41: { on: true, at: 5 } } });
  await button(a, "action", "로그아웃").click();
  await login(a, "other");
  await a.locator("#login-text", { hasText: "즐겨찾기 3편을 이 계정에 더할까요" }).waitFor({ timeout: 3000 });
  await comeBack(a);
  report.check("다른 계정 — 대답하기 전에는 섞지 않음", Object.keys(cloud("other-uid")).join() === "41" && same(await ids(a), [4, 21, 30]));
  await button(a, "second", "더하지 않기").click(); await synced(a);
  report.check("「더하지 않기」 — 그 계정의 목록으로, 앞 계정은 그대로, 기기에 한 벌 남김",
    same(await ids(a), [41]) && Object.keys(cloud("other-uid")).join() === "41" && cloud()[4].on === true &&
    (await a.evaluate(() => JSON.parse(localStorage.getItem("stg-motimoti-favorites-backup")).length)) === 3);
  await button(a, "action", "로그아웃").click();
  await login(a, "reader");
  await button(a, "action", "더하기").click(); await synced(a);
  report.check("「더하기」 — 합침", same(await ids(a), [4, 21, 30, 41]) && cloud()[41].on === true);

  // 계정 삭제
  await button(a, "second", "계정 삭제").click();
  await button(a, "second", "취소").click();
  report.check("계정 삭제 — 취소하면 그대로", server.docs.has("reader-uid") && await button(a, "action", "로그아웃").isVisible());
  await button(a, "action", "로그아웃").click();
  await login(a, "reader", { signedInAgo: 3600e3 }); await synced(a);
  await button(a, "second", "계정 삭제").click();
  await button(a, "action", "삭제하기").click();
  await a.locator("#login-status", { hasText: "계정을 삭제했습니다" }).waitFor({ timeout: 4000 });
  report.check("계정 삭제 — 오래된 로그인은 다시 확인, 서버의 목록과 계정이 사라지고 기기의 목록은 남음",
    !server.docs.has("reader-uid") && server.gone.has("reader-uid") && same(await ids(a), [4, 21, 30, 41]) && (await a.evaluate(() => window.reauthed)) &&
    (await a.evaluate(() => localStorage.getItem("stg-motimoti-sync"))) === null);
  const bList = await ids(b);
  await comeBack(b); await b.waitForTimeout(300);
  report.check("다른 기기가 지운 계정의 문서를 되살리지 않고 로그아웃됨", !server.docs.has("reader-uid") && (await b.locator("#login-btn").textContent()) === "로그인" && same(await ids(b), bList));
  await a.context().close();
  await b.context().close();

  // 작은 화면에서 가장 긴 모습 — 세 언어
  const { page: s } = await openDevice(browser, { viewport: { width: 320, height: 568 } });
  await login(s); await synced(s);
  await button(s, "second", "계정 삭제").click();
  await s.waitForTimeout(400);
  const fits = await s.evaluate(() => ["ko", "en", "vi"].map((code) => {
    setLang(code);
    const el = document.getElementById("login-sheet");
    const r = el.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight + 1 && el.scrollWidth <= el.clientWidth + 1;
  }));
  report.check("320x568 — 계정 삭제 종이가 화면 안(세 언어)", fits.every(Boolean) && (await hScroll(s)) <= 0);
  await s.context().close();
}

/* ── 로그인 창이 소식 없이 닫힐 때 (아이폰 홈 화면 앱) ─────── */
async function suitePopup(browser) {
  const act = (p, name) => p.locator("#login-action", { hasText: name });
  const says = (p, words) => p.locator("#login-status", { hasText: words }).waitFor({ timeout: 7000 });
  const { page: p, server } = await openDevice(browser);
  await p.evaluate(() => { toggleFavorite(QUOTES[0]); window.hangPopup = true; });
  await p.click("#favorites-nav-btn");
  await p.click("#login-btn");
  await act(p, "Google로 계속하기").click();
  report.check("창이 뜬 동안 잠깐은 두 번 눌리지 않음", await act(p, "로그인하는 중").isDisabled());
  await says(p, "창을 닫았다면 다시 눌러 주세요");
  report.check("소식이 없으면 5초 뒤 버튼이 풀림", await act(p, "Google로 계속하기").isEnabled());

  await p.click("#login-action");
  await p.waitForTimeout(200);
  report.check("다시 누르면 새 창 — 앞 창의 취소가 화면을 건드리지 않음",
    (await p.evaluate(() => window.popups)) === 2 && await act(p, "로그인하는 중").isDisabled() && await p.locator("#login-status").isHidden());
  await says(p, "창을 닫았다면 다시 눌러 주세요");
  await p.evaluate(() => window.finishPopup());
  await p.locator("#login-small", { hasText: "즐겨찾기 1편 · 동기화됨" }).waitFor({ timeout: 4000 });
  report.check("늦게 끝난 로그인도 그대로 받고, 안내는 사라짐", await act(p, "로그아웃").isEnabled() && await p.locator("#login-status").isHidden());

  await p.click("#login-action");
  await act(p, "Google로 계속하기").waitFor({ timeout: 3000 });
  await p.evaluate(() => { window.hangPopup = false; window.signedInAgo = 3600e3; });
  await p.click("#login-action");
  await p.locator("#login-small", { hasText: "동기화됨" }).waitFor({ timeout: 4000 });

  // 계정 삭제의 확인 창
  await p.evaluate(() => { window.hangPopup = true; });
  await p.click("#login-second");
  await act(p, "삭제하기").click();
  await says(p, "창을 닫았다면 다시 눌러 주세요");
  report.check("계정 삭제 확인 창도 갇히지 않음", await act(p, "삭제하기").isEnabled());
  await p.locator("#login-second", { hasText: "취소" }).click();
  await p.evaluate(() => window.finishPopup());
  await p.waitForTimeout(400);
  report.check("취소한 뒤 확인 창을 마쳐도 계정을 지우지 않음", server.docs.size === 1 && server.gone.size === 0 && await act(p, "로그아웃").isVisible());
  await p.locator("#login-second", { hasText: "계정 삭제" }).click();
  await act(p, "삭제하기").click();
  await p.evaluate(() => window.finishPopup());
  await says(p, "계정을 삭제했습니다");
  report.check("확인을 마치면 지움", server.docs.size === 0 && server.gone.size === 1);
  await p.context().close();
}

/* ── 개인정보 처리방침 (/privacy/) ─────────────────── */
async function suitePrivacy(browser) {
  const p = await freshPage(browser, { viewport: { width: 320, height: 568 }, locale: "ko-KR" }, "privacy/");
  const looks = [];
  for (const code of ["ko", "en", "vi"]) {
    await p.click(`nav a[href="#${code}"]`);
    await p.waitForFunction((c) => document.documentElement.lang === c, code, { timeout: 3000 });
    looks.push(await p.evaluate((c) => {
      const open = [...document.querySelectorAll("article")].filter((a) => !a.hidden);
      return { only: open.length === 1 && open[0].id === c && document.documentElement.lang === c, h2: open[0].querySelectorAll("h2").length, dt: open[0].querySelectorAll("dt").length,
        links: open[0].querySelectorAll("a[href^=https]").length, mail: open[0].querySelector(".mail a")?.getAttribute("href"), wide: document.documentElement.scrollWidth - innerWidth };
    }, code));
  }
  report.check("처리방침 — 고른 언어 하나만, 320px 에서 옆 넘침 없음", looks.every((l) => l.only && l.wide <= 0), JSON.stringify(looks.map((l) => [l.only, l.wide])));
  report.check("처리방침 — 세 언어의 항목 수가 같고 연락처가 있음", looks.every((l) => l.h2 === 7 && l.dt === 14 && l.links === 3 && l.mail === "mailto:hello@motimoti.page"), JSON.stringify(looks.map((l) => [l.h2, l.dt, l.links])));
  await p.context().close();
  const raw = fs.readFileSync(path.join(ROOT, "privacy", "index.html"), "utf8");
  report.check("처리방침 — HTML 에 메일 주소 없음, 스크립트가 꺼져도 읽힘", !/hello@/.test(raw) && !/<article[^>]*hidden/.test(raw));

  const m = await freshPage(browser, { locale: "ko-KR" });
  const mainLine = await m.evaluate(() => {
    fillColophon();
    const el = document.getElementById("colophon-text-3");
    return { line: el.textContent, href: new URL(el.querySelector("a").href).pathname, want: `${LOGIN_UI.ko.privacyLine} 개인정보 처리방침` };
  });
  report.check("본 앱 — 판권면에 계정 이야기와 처리방침 링크", mainLine.line === mainLine.want && mainLine.href === "/privacy/", mainLine.line);
  await m.context().close();

  const { page: s } = await openDevice(browser, { sub: "staging/ko/3/", viewport: { width: 320, height: 568 } });
  const lines = await s.evaluate(() => ["en", "vi", "ko"].map((code) => {
    setLang(code); fillColophon();
    const el = document.getElementById("colophon-text-3");
    return el.textContent.startsWith(LOGIN_UI[code].privacyLine) && new URL(el.querySelector("a").href).pathname + new URL(el.querySelector("a").href).hash === `/staging/privacy/#${code}`;
  }));
  report.check("스테이징 — 판권면에 계정 이야기와 처리방침 링크(명언 주소에서도, 세 언어)", lines.every(Boolean));
  await s.click("#favorites-nav-btn");
  await s.click("#login-btn");
  await s.locator("#login-action", { hasText: "Google로 계속하기" }).waitFor({ timeout: 5000 });
  await s.waitForTimeout(400);
  const legal = await s.evaluate(() => { const r = document.getElementById("login-sheet").getBoundingClientRect(); return { text: document.getElementById("login-legal").textContent, inside: r.top >= 0 && r.bottom <= innerHeight + 1 }; });
  report.check("로그인 종이 — 만 14세 이상 한 줄과 처리방침 링크, 화면 안", legal.text === "만 14세 이상만 로그인할 수 있습니다. 개인정보 처리방침" && legal.inside, legal.text);
  const [policy] = await Promise.all([s.context().waitForEvent("page"), s.click("#login-legal a")]);
  await policy.waitForLoadState();
  report.check("링크를 누르면 처리방침이 열림", (await policy.locator("article:visible h1").textContent()) === "motimoti 개인정보 처리방침");
  await s.locator("#login-action").click();
  await s.locator("#login-action", { hasText: "로그아웃" }).waitFor({ timeout: 3000 });
  report.check("로그인한 뒤에는 그 줄이 사라짐", await s.locator("#login-legal").isHidden());
  await s.context().close();
}

/* ── 글꼴 (fonts/) — Google 에서 부르지 않는다 ─────────── */
async function suiteFonts(browser) {
  const css = fs.readFileSync(path.join(ROOT, "fonts", "hahmlet.css"), "utf8");
  const files = [...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]);
  const missing = files.filter((f) => !fs.existsSync(path.join(ROOT, "fonts", f)));
  report.check("글꼴 파일이 모두 있고 라이선스도 함께", files.length === 184 && missing.length === 0 && fs.existsSync(path.join(ROOT, "fonts", "OFL.txt")), missing[0]);
  const ctx = await browser.newContext({ locale: "ko-KR" });
  const google = [];
  const bad = [];
  ctx.on("request", (r) => { if (/googleapis|gstatic/.test(r.url())) google.push(r.url()); });
  ctx.on("response", (r) => { if (/\/fonts\//.test(r.url()) && r.status() !== 200) bad.push(r.url()); });
  const page = await ctx.newPage();
  const drawn = [];
  for (const sub of ["", "ko/3/", "staging/", "staging/en/3/", "privacy/", "ig/"]) {
    const res = await page.goto(appUrl + sub, { waitUntil: "networkidle" });
    drawn.push([sub || "/", res.status(), await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((f) => f.status === "loaded").length;
    })]);
  }
  report.check("모든 페이지가 사이트 안의 글꼴로 그려짐", bad.length === 0 && drawn.every(([, status, n]) => status === 200 && n > 0), drawn.map((d) => `${d[0]} ${d[2]}`).join(" · "));
  report.check("Google 글꼴 요청 0건", google.length === 0, google[0]);
  await ctx.close();
}

/* ── PC 화면 — 스크롤 막대가 보이는 브라우저 ─────────────
   Playwright 는 막대를 숨기고 돈다. 그래서 Windows 에서만 보이던 즐겨찾기의 가로 막대를
   놓쳤다(2026-12-29). 여기서는 막대를 켜고 본다. */
async function suiteDesktop() {
  const pc = await chromium.launch({ ...(process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}), ignoreDefaultArgs: ["--hide-scrollbars"] });
  try {
    // 옆으로 스크롤되는 상자(막대가 생기는 곳)를 모두 찾는다
    const sideways = (p) => p.evaluate(() => [document.scrollingElement, ...document.querySelectorAll("body *")]
      .filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth && (e === document.scrollingElement || /auto|scroll/.test(getComputedStyle(e).overflowX)))
      .map((e) => e.id || e.className || e.tagName));
    const found = [];
    const seen = [];
    for (const [w, h] of [[1920, 870], [1366, 650], [390, 844], [320, 568]]) {
      const { page: p } = await openDevice(pc, { viewport: { width: w, height: h } });
      const look = async (where) => { for (const e of await sideways(p)) found.push(`${w} ${where}: ${e}`); seen.push(where); };
      await look("첫 화면");
      await p.click("#favorites-nav-btn");
      for (const n of [0, 1, 30]) {
        await p.evaluate((k) => { saveFavorites(QUOTES.slice(0, k).map(({ id, text, author }) => ({ id, text, author }))); renderFavoritesList(); }, n);
        for (const code of ["en", "vi", "ko"]) {
          await p.evaluate((c) => setLang(c), code);
          await look(`즐겨찾기 ${n}편 ${code}`);
        }
      }
      if (w === 1920) {
        const bar = await p.evaluate(() => ({ v: innerWidth - document.documentElement.clientWidth, h: innerHeight - document.documentElement.clientHeight }));
        report.check("막대가 보이는 브라우저로 시험하고 있음 — 30편이면 페이지에 세로 막대만", bar.v > 0 && bar.h === 0, JSON.stringify(bar));
      }
      for (const [name, sel] of [["출처 쪽지", ".favorite-item-author"], ["판권면", "#about-btn"], ["로그인 종이", "#login-btn"]]) {
        await p.locator(sel).first().click();
        await p.waitForTimeout(380);
        await look(name);
        await p.keyboard.press("Escape");
        await p.waitForTimeout(300);
      }
      if (w === 1920 || w === 390) {
        await p.evaluate(() => { saveFavorites(getFavorites().slice(0, 1)); renderFavoritesList(); });
        const edge = await p.evaluate(() => {
          const btn = document.querySelector(".remove-btn").getBoundingClientRect();
          const list = document.getElementById("favorites-count-row").getBoundingClientRect();
          return { text: Math.round(btn.right - 10 - list.right), width: Math.round(btn.width), height: Math.round(btn.height), right: btn.right - 2, y: btn.top + btn.height / 2 };
        });
        await p.mouse.click(edge.right, edge.y); // 튀어나와 있던 가장자리를 누른다
        report.check(`${w}px — 「삭제」 글자는 오른쪽 끝에 맞고, 가장자리까지 눌림`, Math.abs(edge.text) <= 1 && edge.height >= 36 && (await p.evaluate(() => getFavorites().length)) === 0, JSON.stringify(edge));
      }
      await p.context().close();
    }
    report.check(`가로 막대 없음 — 네 화면 크기 × 화면 ${seen.length / 4}가지`, found.length === 0, found.slice(0, 4).join(" | "));
  } finally {
    await pc.close();
  }
}

/* ── 실행 ─────────────────────────────────────────── */
(async () => {
  const { server, url } = await startServer();
  appUrl = url;
  const launchOpts = process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {};
  let browser;
  try {
    browser = await chromium.launch(launchOpts);
    const only = process.argv.slice(2); // 이름을 주면 그것만: node tools/test-app.js 로그인 동기화
    for (const [name, suite] of [["화면", suiteRender], ["최근 20%", suiteRecent], ["주르륵", suiteRiffle], ["되돌아가기", suiteBack], ["즐겨찾기", suiteFavorites], ["더 자주 펼치기", suiteWeight], ["화면 안정", suiteStable], ["베트남어", suiteVietnamese], ["출처 쪽지", suiteNote], ["즐겨찾기 쪽지", suiteFavoriteNote], ["판권면", suiteColophon], ["앱의 목표", suiteGoal], ["의견 창구", suiteFeedback], ["방문 집계", suiteAnalytics], ["명언 주소", suiteAddress], ["명언 카드", suiteCards], ["책 한 권 값 보태기", suiteSupport], ["로그인", suiteLogin], ["동기화", suiteSync], ["로그인 창", suitePopup], ["처리방침", suitePrivacy], ["글꼴", suiteFonts], ["PC 화면", suiteDesktop]]) {
      if (only.length && !only.includes(name)) continue;
      try {
        await suite(browser);
      } catch (err) {
        report.fail(`${name} 시험 도중 멈춤`, err.message.split("\n")[0]);
      }
    }
    report.check("페이지 에러 없음", pageErrors.length === 0, pageErrors.slice(0, 3).join(" | "));
  } finally {
    if (browser) await browser.close();
    server.close();
    fs.rmSync(PAGES, { recursive: true, force: true });
  }
  process.exitCode = report.print() > 0 ? 1 : 0;
})();
