#!/usr/bin/env node
/* 인스타그램 자동 게시 시험 — 가짜 인스타그램 API 와 가짜 사이트를 띄워 tools/post-instagram.js 를 돌린다.
 *
 *   node tools/test-instagram.js
 *
 * 진짜 인스타그램에는 아무것도 보내지 않는다. 임시 폴더에 promo/ 를 만들어 그 안에서만 고친다. */

const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { createReport } = require("./lib");

const report = createReport("인스타그램 자동 게시 시험");
const TOKEN = "test-token";
const NEW_TOKEN = "test-token-refreshed";
const DATE = "2099-01-05";
const CAPTION = "첫 줄.\n\n#명언 #오늘의문장";

const calls = [];
let state = {};
function reset(over = {}) {
  calls.length = 0;
  state = { username: "motimoti_page", recent: [], missingImage: false, expired: false, refreshFails: false, nextId: 1, tokens: [TOKEN, NEW_TOKEN], ...over };
}

function startServer() {
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    let body = "";
    for await (const chunk of req) body += chunk;
    const params = Object.fromEntries(new URLSearchParams(req.method === "GET" ? url.search : body));
    const send = (code, obj, type = "application/json") => {
      res.writeHead(code, { "content-type": type });
      res.end(typeof obj === "string" ? obj : JSON.stringify(obj));
    };
    // 가짜 사이트 — 배포가 그려 둔 그림
    if (url.pathname.startsWith("/site/promo/")) {
      const rest = url.pathname.replace(/^\/site\/promo\/2099-01\/01-87\//, "");
      if (rest === "post.json") return send(200, { id: 87, no: 1, slides: 5, alt: ["a1", "a2", "a3", "a4", "a5"], caption: CAPTION });
      if (/^[1-5]\.png$/.test(rest) && !(state.missingImage && rest === "3.png")) return send(200, "png", "image/png");
      return send(404, "no");
    }
    // 가짜 인스타그램 API
    const p = url.pathname.replace(/^\/v23\.0\//, "").replace(/^\//, "");
    calls.push({ method: req.method, path: p, params });
    if (!state.tokens.includes(params.access_token)) return send(400, { error: { message: "bad token", code: 190 } });
    if (p === "refresh_access_token") {
      if (state.refreshFails) return send(400, { error: { message: "token too new to refresh" } });
      return send(200, { access_token: NEW_TOKEN, token_type: "bearer", expires_in: 5184000 });
    }
    if (state.expired) return send(400, { error: { message: "Error validating access token: Session has expired", code: 190 } });
    if (p === "me") return send(200, { user_id: "17841", username: state.username });
    if (p === "17841/media" && req.method === "GET") return send(200, { data: state.recent });
    if (p === "17841/media" && req.method === "POST") return send(200, { id: `c${state.nextId++}` });
    if (p === "17841/media_publish") return send(200, { id: "m1" });
    if (req.method === "GET" && params.fields === "status_code") return send(200, { status_code: "FINISHED" });
    if (p === "m1" && params.fields === "permalink") return send(200, { permalink: "https://www.instagram.com/p/TEST123/?utm_source=x" });
    return send(404, { error: { message: `unknown ${req.method} ${p}` } });
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

function writePosts(root, entry) {
  const dir = path.join(root, "promo", "2099-01");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "posts.js"), `module.exports = [
  {
    no: 1,
    id: 87,
    pillar: "A",${entry.approved === false ? "" : "\n    approved: true,"}
    when: "${DATE}", // 메모
    caption: \`${CAPTION}\`,
  },
];
`);
  return path.join(dir, "posts.js");
}

(async () => {
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  process.env.IG_API_BASE = base;
  process.env.PROMO_SITE = `${base}/site/`;
  process.env.IG_TOKEN = TOKEN;
  const { run } = require("./post-instagram");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "moti-ig-"));
  const quiet = () => {};
  const posts = writePosts(root, {});
  const fresh = () => { delete require.cache[require.resolve(posts)]; return require(posts)[0]; };
  const attempt = async (opts) => { try { return { ok: await run({ date: DATE, root, log: quiet, ...opts }) }; } catch (e) { return { err: e.message }; } };
  const posting = () => calls.filter((c) => c.method === "POST");

  try {
    reset();
    let r = await attempt({ dryRun: true });
    report.check("dry-run — 계정 확인 · 그림 5장 준비까지만, 캐러셀·게시 없음 · 기록 그대로",
      !r.err && posting().length === 5 && posting().every((c) => c.params.is_carousel_item === "true") && !calls.some((c) => c.path.endsWith("media_publish")) && !fresh().url,
      r.err || `${posting().length}건`);

    reset();
    r = await attempt();
    const children = posting().filter((c) => c.params.is_carousel_item === "true");
    const carousel = posting().find((c) => c.params.media_type === "CAROUSEL");
    report.check("게시 — 그림 5장(순서·대체 텍스트) → 캐러셀(캡션) → 게시",
      !r.err && children.length === 5 && children.every((c, i) => c.params.image_url.endsWith(`/site/promo/2099-01/01-87/${i + 1}.png`) && c.params.alt_text === `a${i + 1}`) &&
      carousel && carousel.params.children === "c1,c2,c3,c4,c5" && carousel.params.caption === CAPTION && calls.some((c) => c.path.endsWith("media_publish") && c.params.creation_id === "c6"),
      r.err || "");
    report.check("게시 — posts.js 에 주소(꼬리 없이)를 when 아래에 적음", fresh().url === "https://www.instagram.com/p/TEST123/" && /when: .*\n {4}url: "https:\/\/www\.instagram\.com\/p\/TEST123\/",\n/.test(fs.readFileSync(posts, "utf8")));

    reset();
    r = await attempt();
    report.check("다시 돌려도 — 이미 올린 것은 건너뜀(API 호출 없음)", !r.err && r.ok.posted.length === 0 && calls.length === 0);

    writePosts(root, {});
    reset({ username: "someone_else" });
    r = await attempt();
    report.check("다른 계정의 토큰 — 멈춤, 아무것도 만들지 않음", /someone_else/.test(r.err || "") && posting().length === 0);

    reset({ missingImage: true });
    r = await attempt();
    report.check("사이트에 그림이 하나라도 없으면 — 멈춤, 아무것도 만들지 않음", /3\.png/.test(r.err || "") && posting().length === 0);

    reset({ recent: [{ caption: CAPTION, permalink: "https://www.instagram.com/p/ALREADY/?x=1" }] });
    r = await attempt();
    report.check("이미 올라가 있으면(기록만 실패했던 경우) — 다시 올리지 않고 주소만 적음",
      !r.err && posting().length === 0 && fresh().url === "https://www.instagram.com/p/ALREADY/");

    writePosts(root, { approved: false });
    reset();
    r = await attempt();
    report.check("승인(approved) 없는 게시물 — 올리지 않음", !r.err && r.ok.posted.length === 0 && calls.length === 0);

    writePosts(root, {});
    reset({ expired: true });
    r = await attempt();
    report.check("토큰 만료 — 새 토큰을 넣으라고 알리고 멈춤", /토큰이 만료/.test(r.err || "") && posting().length === 0);

    reset();
    const saved = process.env.IG_TOKEN;
    delete process.env.IG_TOKEN;
    r = await attempt();
    process.env.IG_TOKEN = saved;
    report.check("토큰이 없는데 올릴 게시물이 있으면 — 멈춤", /IG_TOKEN/.test(r.err || "") && calls.length === 0);

    // ── 토큰 자동 갱신 (tools/ig-token.js) ──
    const { refresh, loadToken } = require("./ig-token");
    const store = path.join(root, "token.enc");
    reset();
    let rr = await refresh({ out: store, store, log: quiet, now: Date.parse("2099-01-01T00:00:00Z") });
    const enc = fs.readFileSync(store, "utf8");
    report.check("토큰 갱신 — 새 토큰을 암호화해 저장(파일에 토큰 글자 없음) · 60일 뒤 만료일",
      rr.refreshed && rr.changed && rr.expiresAt === "2099-03-02" && !enc.includes(NEW_TOKEN) && !enc.includes(TOKEN) && loadToken({ store }).token === NEW_TOKEN);

    writePosts(root, {});
    reset({ tokens: [NEW_TOKEN] }); // 처음 토큰은 이제 안 된다
    process.env.IG_TOKEN_STORE = store;
    r = await attempt();
    delete process.env.IG_TOKEN_STORE;
    report.check("게시 — 갱신해 둔 토큰을 쓴다(처음 토큰이 만료돼도)", !r.err && r.ok.posted.length === 1 && calls.every((c) => c.params.access_token === NEW_TOKEN), r.err || "");

    report.check("IG_TOKEN 을 새로 바꾸면 — 예전 저장본은 무시하고 새 IG_TOKEN", loadToken({ secret: "another-token", store }).token === "another-token" && loadToken({ secret: "another-token", store }).from === "secret");

    reset();
    rr = await refresh({ out: path.join(root, "x.enc"), store: path.join(root, "none.enc"), log: quiet });
    report.check("다시 갱신 — 저장본이 없으면 IG_TOKEN 에서 시작", rr.refreshed && fs.existsSync(path.join(root, "x.enc")));

    reset({ refreshFails: true });
    rr = await refresh({ out: path.join(root, "y.enc"), log: quiet });
    report.check("갱신이 거절돼도 토큰이 아직 쓸 만하면(발급 24시간 안 등) — 조용히 넘어감", rr.refreshed === false && !fs.existsSync(path.join(root, "y.enc")));

    reset({ refreshFails: true, expired: true });
    let msg = "";
    try { await refresh({ out: path.join(root, "z.enc"), log: quiet }); } catch (e) { msg = e.message; }
    report.check("토큰이 이미 만료됐으면 — 새 토큰을 넣으라고 알림", /새 토큰/.test(msg));
  } finally {
    server.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
  process.exitCode = report.print() > 0 ? 1 : 0;
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
