#!/usr/bin/env node
/* 인스타그램 토큰을 처음 한 번만 넣고 계속 쓰기 — PROMOTION_PLAN.md 14장
 *
 *   node tools/ig-token.js refresh --out <파일>   토큰을 갱신해 암호화한 파일로 쓴다(매주, instagram-token.yml)
 *   node tools/ig-token.js status                 지금 쓸 토큰이 어디서 왔고 언제까지인지(토큰 값은 보이지 않는다)
 *
 * 인스타그램 토큰은 60일 쓴다. 만료 전에 갱신하면 그날부터 다시 60일이다(Meta refresh_access_token).
 * 갱신하면 토큰 문자열이 바뀔 수 있어서, 새 토큰을 AES-256-GCM 으로 암호화해 저장소의 ig-token 브랜치에
 * 둔다(token.enc). 암호 키는 GitHub Secrets 의 IG_TOKEN(처음 넣은 토큰)에서 만든다 — 키가 Secrets 밖으로
 * 나가지 않으므로 공개 저장소에 둔 암호문만으로는 아무것도 할 수 없다.
 *
 * 쓸 토큰 고르기(loadToken): token.enc 가 지금의 IG_TOKEN 으로 풀리면 그것(가장 최근 갱신본), 아니면
 * IG_TOKEN 그대로. 그래서 토큰을 새로 받아 IG_TOKEN 을 바꾸면 예전 저장본은 저절로 무시된다.
 *
 * 환경 변수: IG_TOKEN(필수) · IG_TOKEN_STORE(token.enc 경로) · IG_API_BASE(시험용) */

const crypto = require("crypto");
const fs = require("fs");

const BASE = (process.env.IG_API_BASE || "https://graph.instagram.com").replace(/\/$/, "");

const keyFrom = (secret) => Buffer.from(crypto.hkdfSync("sha256", Buffer.from(secret, "utf8"), Buffer.from("motimoti/ig-token"), Buffer.from("v1"), 32));

function seal(token, secret, meta = {}) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", keyFrom(secret), iv);
  const data = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return `${JSON.stringify({ v: 1, ...meta, iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), data: data.toString("base64") }, null, 2)}\n`;
}

function open(text, secret) {
  const box = JSON.parse(text);
  const decipher = crypto.createDecipheriv("aes-256-gcm", keyFrom(secret), Buffer.from(box.iv, "base64"));
  decipher.setAuthTag(Buffer.from(box.tag, "base64"));
  const token = Buffer.concat([decipher.update(Buffer.from(box.data, "base64")), decipher.final()]).toString("utf8");
  return { token, meta: box };
}

// 지금 쓸 토큰. 저장본이 풀리지 않으면(없거나, IG_TOKEN 을 바꿨거나) IG_TOKEN 그대로.
function loadToken({ secret = process.env.IG_TOKEN, store = process.env.IG_TOKEN_STORE } = {}) {
  if (!secret) return { token: null, from: "none" };
  if (store && fs.existsSync(store)) {
    try {
      const { token, meta } = open(fs.readFileSync(store, "utf8"), secret);
      return { token, from: "store", expiresAt: meta.expires_at, refreshedAt: meta.refreshed_at };
    } catch {
      // 다른 IG_TOKEN 으로 만든 저장본이거나 깨졌다 — 무시한다
    }
  }
  return { token: secret, from: "secret" };
}

async function call(pathname, params) {
  const url = new URL(`${BASE}/${pathname}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok && !data.error, data };
}

/* 갱신해서 out 에 암호화해 쓴다. 갱신이 거절되어도 토큰이 아직 쓸 만하면(발급 24시간 안 등) 조용히 넘어간다. */
async function refresh({ out, secret = process.env.IG_TOKEN, store = process.env.IG_TOKEN_STORE, now = Date.now(), log = console.log } = {}) {
  const current = loadToken({ secret, store });
  if (!current.token) throw new Error("IG_TOKEN 이 없다 — GitHub Secrets 에 넣어 주세요");
  const r = await call("refresh_access_token", { grant_type: "ig_refresh_token", access_token: current.token });
  if (!r.ok) {
    const me = await call(`${process.env.IG_API_VERSION || "v23.0"}/me`, { fields: "username", access_token: current.token });
    if (me.ok) {
      log(`갱신은 이번엔 넘어간다(${(r.data.error && r.data.error.message) || "거절"}) — 토큰은 아직 쓸 수 있다(@${me.data.username})`);
      return { refreshed: false };
    }
    throw new Error(`토큰을 갱신할 수 없고 이미 쓸 수도 없다 — 새 토큰을 GitHub Secrets 의 IG_TOKEN 에 넣어 주세요(${(r.data.error && r.data.error.message) || "거절"})`);
  }
  const expiresAt = new Date(now + Number(r.data.expires_in || 0) * 1000).toISOString().slice(0, 10);
  fs.writeFileSync(out, seal(r.data.access_token, secret, { refreshed_at: new Date(now).toISOString().slice(0, 10), expires_at: expiresAt }));
  log(`토큰을 갱신했다 — ${expiresAt} 까지(${current.from === "store" ? "저장본" : "처음 넣은 토큰"}에서). 토큰 문자열은 ${r.data.access_token === current.token ? "그대로" : "바뀌었다"}`);
  return { refreshed: true, expiresAt, changed: r.data.access_token !== current.token };
}

module.exports = { loadToken, refresh, seal, open };

if (require.main === module) {
  const [cmd, ...args] = process.argv.slice(2);
  const arg = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
  (async () => {
    if (cmd === "refresh") {
      const out = arg("--out");
      if (!out) throw new Error("--out <파일> 이 필요하다");
      const r = await refresh({ out });
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `refreshed=${r.refreshed}\n`);
    } else if (cmd === "status") {
      const t = loadToken();
      console.log(t.from === "none" ? "IG_TOKEN 이 없다" : t.from === "store" ? `갱신해 둔 토큰 — ${t.refreshedAt} 갱신, ${t.expiresAt} 까지` : "처음 넣은 토큰(아직 갱신 전)");
    } else {
      console.error("\n사용법: node tools/ig-token.js refresh --out <파일> | status\n");
      process.exit(1);
    }
  })().catch((err) => {
    console.error(`\n✗ ${err.message}\n`);
    process.exit(1);
  });
}
