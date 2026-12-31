#!/usr/bin/env node
/* 인스타그램 자동 게시 — 오늘(한국 날짜) 올릴 게시물을 공식 API 로 올린다. PROMOTION_PLAN.md
 *
 *   node tools/post-instagram.js              오늘 것을 올린다
 *   node tools/post-instagram.js --dry-run    올리기 직전까지만(토큰·계정·그림 확인, 캐러셀은 만들지 않는다)
 *   IG_DATE=2026-12-31 node tools/post-instagram.js --dry-run   다른 날짜로
 *
 * .github/workflows/instagram.yml 이 매일 한국 20:30 에 돌린다. 노트북도, Claude 세션도 필요 없다.
 *
 * 올리는 것: promo/<연-월>/posts.js 에서 when 이 오늘이고, approved: true 이고, url 이 없는 게시물.
 *   그림·대체 텍스트·캡션은 배포가 사이트에 그려 둔 그대로(motimoti.page/promo/<달>/<폴더>/post.json · 1.png …).
 *   올린 뒤 그 게시물의 url 을 posts.js 에 적는다 → 워크플로가 커밋하고 사이트를 다시 배포 → /ig 에 실린다.
 *
 * 안전장치
 *   - 승인(approved: true) 없는 게시물은 올리지 않는다. 한 번 올린 것(url 있음)은 다시 올리지 않는다.
 *   - 토큰의 계정이 IG_USERNAME(motimoti_page)이 아니면 멈춘다.
 *   - 그림이 사이트에 하나라도 없으면 아무것도 만들지 않고 멈춘다.
 *   - 같은 캡션이 계정의 최근 게시물에 이미 있으면 다시 올리지 않고 그 주소만 적는다.
 *   - 토큰은 출력하지 않는다. API 의 오류 메시지만 보인다.
 *
 * 토큰: 매주 갱신해 둔 것(ig-token 브랜치의 token.enc, tools/ig-token.js)이 있으면 그것, 없으면 IG_TOKEN.
 * 환경 변수: IG_TOKEN(필수, GitHub Secrets) · IG_TOKEN_STORE · IG_USERNAME · IG_API_VERSION · PROMO_SITE · IG_API_BASE(시험용) · IG_DATE */

const fs = require("fs");
const path = require("path");
const { ROOT } = require("./lib");
const { listPosts, postDir, todayKST } = require("./make-promo");
const { loadToken } = require("./ig-token");

const API_VERSION = process.env.IG_API_VERSION || "v23.0";
const API = `${(process.env.IG_API_BASE || "https://graph.instagram.com").replace(/\/$/, "")}/${API_VERSION}`;
const SITE = (process.env.PROMO_SITE || "https://motimoti.page/").replace(/\/?$/, "/");
const USERNAME = process.env.IG_USERNAME || "motimoti_page";

class Stop extends Error {}

let token = null; // run() 이 고른다 — 갱신해 둔 저장본(ig-token 브랜치) 또는 IG_TOKEN

async function api(method, pathname, params = {}) {
  const url = new URL(`${API}/${pathname}`);
  let body;
  if (method === "GET") {
    for (const [k, v] of Object.entries({ ...params, access_token: token })) url.searchParams.set(k, v);
  } else {
    body = new URLSearchParams({ ...params, access_token: token });
  }
  const res = await fetch(url, { method, body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const e = data.error || {};
    const expired = e.code === 190 || /expired|session has been invalidated/i.test(e.message || "");
    throw new Stop(expired
      ? "토큰이 만료됐거나 취소됐다 — 새 토큰을 GitHub Secrets 의 IG_TOKEN 에 넣어 주세요(PROMOTION_PLAN 「자동 게시」)."
      : `인스타그램 API 오류 (${res.status}${e.code ? ` · ${e.code}` : ""}): ${e.message || "응답을 읽지 못함"}`);
  }
  return data;
}

async function checkImages(base, count) {
  for (let n = 1; n <= count; n++) {
    const res = await fetch(`${base}${n}.png`, { method: "HEAD" });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/png")) throw new Stop(`그림이 사이트에 없다: ${base}${n}.png (${res.status})`);
  }
}

// 캐러셀이 다 만들어질 때까지 기다린다(보통 몇 초).
async function waitReady(id) {
  for (let i = 0; i < 30; i++) {
    const { status_code: s } = await api("GET", id, { fields: "status_code" });
    if (s === "FINISHED") return;
    if (s === "ERROR" || s === "EXPIRED") throw new Stop(`캐러셀을 만들지 못했다(${s})`);
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Stop("캐러셀이 1분 안에 준비되지 않았다");
}

// posts.js 의 그 게시물에 url 을 적는다(when 줄 바로 아래).
function recordUrl(root, post, permalink) {
  const file = path.join(root, "promo", post.month, "posts.js");
  const src = fs.readFileSync(file, "utf8");
  const start = src.search(new RegExp(`\\n\\s*no: ${post.no},`));
  if (start < 0) throw new Stop(`${post.month} 의 ${post.no}번을 posts.js 에서 찾지 못했다`);
  const whenAt = src.indexOf("when:", start);
  const lineEnd = src.indexOf("\n", whenAt);
  const indent = (src.slice(src.lastIndexOf("\n", whenAt) + 1, whenAt).match(/^\s*/) || [""])[0];
  fs.writeFileSync(file, `${src.slice(0, lineEnd + 1)}${indent}url: "${permalink}",\n${src.slice(lineEnd + 1)}`);
}

async function run({ dryRun = false, date = todayKST(), root = ROOT, log = console.log } = {}) {
  const due = listPosts(root).filter((p) => p.when === date && p.approved === true && !p.url);
  if (!due.length) {
    log(`${date} — 올릴 게시물이 없다`);
    return { posted: [] };
  }
  ({ token } = loadToken());
  if (!token) throw new Stop(`${date} 에 올릴 게시물이 ${due.length}건 있는데 IG_TOKEN 이 없다`);

  const me = await api("GET", "me", { fields: "user_id,username" });
  if (me.username !== USERNAME) throw new Stop(`토큰의 계정이 @${me.username} 이다(@${USERNAME} 이어야 한다) — 올리지 않는다`);
  log(`계정 @${me.username} 확인`);

  const posted = [];
  for (const post of due) {
    const base = `${SITE}promo/${post.month}/${postDir(post)}/`;
    const res = await fetch(`${base}post.json`);
    if (!res.ok) throw new Stop(`사이트에 그림이 아직 없다: ${base}post.json (${res.status}) — 승인한 뒤 배포가 끝났는지 본다`);
    const made = await res.json();
    if (made.id !== post.id || made.caption !== post.caption.trim()) throw new Stop(`${base} 의 그림이 지금 기록과 다르다 — 배포가 끝나기를 기다린다`);
    await checkImages(base, made.slides);

    // 이미 올라가 있으면(올린 뒤 기록만 실패했던 경우) 다시 올리지 않고 주소만 적는다.
    const recent = await api("GET", `${me.user_id}/media`, { fields: "caption,permalink", limit: "20" });
    const same = (recent.data || []).find((m) => String(m.caption || "").trim() === made.caption);
    if (same) {
      const url = String(same.permalink).replace(/\?.*$/, "");
      log(`${post.month} ${post.no}번은 이미 올라가 있다 → 주소만 기록: ${url}`);
      if (!dryRun) {
        recordUrl(root, post, url);
        posted.push({ ...post, url });
      }
      continue;
    }

    const children = [];
    for (let n = 1; n <= made.slides; n++) {
      const item = { image_url: `${base}${n}.png`, is_carousel_item: "true" };
      if (made.alt[n - 1]) item.alt_text = made.alt[n - 1];
      const { id } = await api("POST", `${me.user_id}/media`, item);
      children.push(id);
    }
    log(`${post.month} ${post.no}번(명언 ${post.id}) — 그림 ${children.length}장 준비`);
    if (dryRun) {
      log("  (dry-run — 캐러셀을 만들지 않고 멈춘다. 준비한 그림은 24시간 뒤 저절로 사라진다)");
      continue;
    }
    const { id: carousel } = await api("POST", `${me.user_id}/media`, { media_type: "CAROUSEL", children: children.join(","), caption: made.caption });
    await waitReady(carousel);
    const { id: media } = await api("POST", `${me.user_id}/media_publish`, { creation_id: carousel });
    const { permalink } = await api("GET", media, { fields: "permalink" });
    const url = String(permalink).replace(/\?.*$/, "");
    recordUrl(root, post, url);
    posted.push({ ...post, url });
    log(`  올림 → ${url}`);
  }
  return { posted };
}

module.exports = { run, recordUrl, Stop };

if (require.main === module) {
  const dryRun = process.argv.includes("--dry-run");
  run({ dryRun, date: process.env.IG_DATE || todayKST() })
    .then(({ posted }) => {
      if (process.env.GITHUB_OUTPUT) {
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `posted=${posted.length ? "true" : "false"}\n`);
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `summary=${posted.map((p) => `${p.month} #${p.no} (quote ${p.id})`).join(", ")}\n`);
      }
    })
    .catch((err) => {
      console.error(`\n✗ ${err instanceof Stop ? err.message : err.stack}\n`);
      process.exit(1);
    });
}
