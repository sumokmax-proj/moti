/* 로그인과 즐겨찾기 동기화 — 「어느 기기에서든 즐겨찾기」 (FAVORITES_SYNC_PLAN.md)
 *
 * - 본 앱과 스테이징은 Firebase 프로젝트가 다르다 — 시험 데이터가 섞이지 않는다. 설정을
 *   null 로 바꾸면 그곳에서는 버튼도 종이도 사라진다(급히 닫아야 할 때).
 * - Firebase 는 「로그인」을 누르거나 이미 로그인한 기기에서만 불러온다. 나머지 사람은
 *   Firebase 에 접속하지 않는다.
 * - firebaseConfig 는 공개되는 값이다(비밀 키가 아니다). 데이터는 접근 규칙이 지킨다.
 *
 * - 기기의 목록(motimoti-favorites)이 먼저다. 모양을 바꾸지 않고, 언제 담고 뺐는지만
 *   motimoti-sync 에 따로 적는다. 이 파일을 떼어 내도 즐겨찾기는 멀쩡하다.
 * - 서버에는 사람마다 문서 하나: users/{uid} = { v: 1, items: { "42": { on, at } } }.
 *   뺀 것도 on: false 로 남긴다 — 지우면 다른 기기 때문에 되살아난다.
 *
 * app.js 다음에 불러온다 — 종이(openPaper·wirePaper)와 언어(lang)를 함께 쓴다. */
const FIREBASE_CONFIG = {
  staging: {
    apiKey: "AIzaSyB5KoZqAuPZAKRQXN4qAcOvXCyYMQcNVTI",
    authDomain: "motimoti-staging.firebaseapp.com",
    projectId: "motimoti-staging",
    storageBucket: "motimoti-staging.firebasestorage.app",
    messagingSenderId: "790354383516",
    appId: "1:790354383516:web:37585f1762fe3537fb5359",
  },
  main: {
    apiKey: "AIzaSyDqmL_e_r5Ha2qhA02XX2G25GofbZ0E9LQ",
    authDomain: "motimoti-page.firebaseapp.com",
    projectId: "motimoti-page",
    storageBucket: "motimoti-page.firebasestorage.app",
    messagingSenderId: "769774842690",
    appId: "1:769774842690:web:35916e47a2c229f6420edb",
  },
};
const FIREBASE_SDK = "https://www.gstatic.com/firebasejs/13.5.1";
// 이 기기에서 로그인했다는 표시. 이것이 있을 때만 앱을 열며 Firebase 를 불러온다.
const SIGNED_IN_KEY = `${KEY_PREFIX}motimoti-signed-in`;
// { uid, synced, items: { id: { on, at } }, seen: [id] } — 로그인한 적이 있는 기기에만 있다.
// seen 은 마지막으로 적을 때의 목록이다. 지금 목록과 견줘 무엇을 담고 뺐는지 안다.
const SYNC_KEY = `${KEY_PREFIX}motimoti-sync`;
// 목록을 합치거나 바꾸기 직전의 한 벌. 화면에는 없다 — 잘못됐을 때 손으로 되살리려고 둔다.
const BACKUP_KEY = `${KEY_PREFIX}motimoti-favorites-backup`;

const LOGIN_UI = {
  ko: {
    login: "로그인",
    age: "만 14세 이상만 로그인할 수 있습니다.",
    privacy: "개인정보 처리방침",
    privacyLine: "즐겨찾기와 설정은 이 기기에 저장됩니다. 로그인하면 즐겨찾기는 계정에도 저장됩니다. 방문은 쿠키 없이, 누구인지 모르게 셉니다.",
    account: "계정",
    why: "구글 계정으로 로그인하면 즐겨찾기를 다른 기기에서도 볼 수 있습니다.",
    optional: "로그인하지 않아도 모든 기능을 그대로 쓸 수 있습니다.",
    synced: (n) => `즐겨찾기 ${n}편 · 동기화됨`,
    syncing: "즐겨찾기를 맞추는 중…",
    offline: "이 기기에는 저장되어 있습니다. 연결되면 맞춥니다.",
    syncFailed: (code) => `즐겨찾기를 맞추지 못했습니다. 이 기기에는 저장되어 있습니다. (${code})`,
    ask: (n) => `이 기기의 즐겨찾기 ${n}편을 이 계정에 더할까요?`,
    askNote: "더하지 않으면 이 기기의 목록이 이 계정의 목록으로 바뀝니다.",
    askYes: "더하기",
    askNo: "더하지 않기",
    remove: "계정 삭제",
    removeAsk: "계정을 삭제할까요?",
    removeNote: "서버에 저장된 즐겨찾기와 계정이 지워집니다. 이 기기의 즐겨찾기는 남습니다. 확인을 위해 구글 로그인 창이 한 번 더 뜰 수 있습니다.",
    removeYes: "삭제하기",
    removing: "삭제하는 중…",
    removed: "계정을 삭제했습니다.",
    removeFailed: (code) => `계정을 삭제하지 못했습니다. 다시 해 주세요. (${code})`,
    keep: "취소",
    google: "Google로 계속하기",
    loading: "준비하는 중…",
    working: "로그인하는 중…",
    waiting: "구글 창에서 계속해 주세요. 창을 닫았다면 다시 눌러 주세요.",
    logout: "로그아웃",
    signedInAs: "로그인한 계정",
    inApp: "이 앱 안의 브라우저에서는 구글 로그인이 막힐 수 있습니다. Safari나 Chrome에서 motimoti.page를 열어 로그인해 주세요.",
    cancelled: "로그인을 마치지 않았습니다. 다시 해 볼 수 있습니다.",
    blocked: "브라우저가 로그인 창을 막았습니다. 팝업을 허용하고 다시 눌러 주세요.",
    network: "연결하지 못했습니다. 잠시 뒤 다시 해 주세요.",
    failed: (code) => `로그인하지 못했습니다. (${code})`,
    retry: "다시 시도",
  },
  en: {
    login: "Log in",
    age: "You must be 14 or older to log in.",
    privacy: "Privacy policy",
    privacyLine: "Favorites and settings are stored on this device. If you log in, favorites are also stored in your account. We count visits without cookies and without knowing who you are.",
    account: "Account",
    why: "Log in with Google to see your favorites on your other devices.",
    optional: "Everything here works without logging in.",
    synced: (n) => `${n} ${n === 1 ? "favorite" : "favorites"} · synced`,
    syncing: "Syncing favorites…",
    offline: "Saved on this device. It will sync when you’re back online.",
    syncFailed: (code) => `Couldn’t sync. Your favorites are still saved on this device. (${code})`,
    ask: (n) => `Add the ${n} ${n === 1 ? "favorite" : "favorites"} on this device to this account?`,
    askNote: "If you don’t, the list on this device is replaced with this account’s list.",
    askYes: "Add",
    askNo: "Don’t add",
    remove: "Delete account",
    removeAsk: "Delete your account?",
    removeNote: "Your account and the favorites stored on the server will be deleted. Favorites on this device stay. Google may ask you to log in once more to confirm.",
    removeYes: "Delete",
    removing: "Deleting…",
    removed: "Your account was deleted.",
    removeFailed: (code) => `Couldn’t delete the account. Please try again. (${code})`,
    keep: "Cancel",
    google: "Continue with Google",
    loading: "Getting ready…",
    working: "Logging in…",
    waiting: "Continue in the Google window. If you closed it, tap again.",
    logout: "Log out",
    signedInAs: "Logged in as",
    inApp: "Google may block logging in from inside this app. Open motimoti.page in Safari or Chrome to log in.",
    cancelled: "You didn’t finish logging in. You can try again.",
    blocked: "Your browser blocked the login window. Allow pop-ups and try again.",
    network: "Couldn’t connect. Please try again in a moment.",
    failed: (code) => `Couldn’t log in. (${code})`,
    retry: "Try again",
  },
  vi: {
    login: "Đăng nhập",
    age: "Bạn phải từ 14 tuổi trở lên để đăng nhập.",
    privacy: "Chính sách quyền riêng tư",
    privacyLine: "Mục yêu thích và cài đặt được lưu trên thiết bị này. Nếu bạn đăng nhập, mục yêu thích cũng được lưu trong tài khoản. Chúng tôi đếm lượt truy cập không dùng cookie và không biết bạn là ai.",
    account: "Tài khoản",
    why: "Đăng nhập bằng Google để xem mục yêu thích trên các thiết bị khác.",
    optional: "Không đăng nhập vẫn dùng được mọi tính năng.",
    synced: (n) => `${n} câu yêu thích · đã đồng bộ`,
    syncing: "Đang đồng bộ mục yêu thích…",
    offline: "Đã lưu trên thiết bị này. Khi có mạng sẽ tự đồng bộ.",
    syncFailed: (code) => `Không đồng bộ được. Mục yêu thích vẫn được lưu trên thiết bị này. (${code})`,
    ask: (n) => `Thêm ${n} câu yêu thích trên thiết bị này vào tài khoản này?`,
    askNote: "Nếu không, danh sách trên thiết bị này sẽ được thay bằng danh sách của tài khoản này.",
    askYes: "Thêm",
    askNo: "Không thêm",
    remove: "Xóa tài khoản",
    removeAsk: "Xóa tài khoản của bạn?",
    removeNote: "Tài khoản và mục yêu thích lưu trên máy chủ sẽ bị xóa. Mục yêu thích trên thiết bị này vẫn còn. Google có thể yêu cầu đăng nhập lại một lần để xác nhận.",
    removeYes: "Xóa",
    removing: "Đang xóa…",
    removed: "Đã xóa tài khoản.",
    removeFailed: (code) => `Không xóa được tài khoản. Vui lòng thử lại. (${code})`,
    keep: "Hủy",
    google: "Tiếp tục với Google",
    loading: "Đang chuẩn bị…",
    working: "Đang đăng nhập…",
    waiting: "Hãy tiếp tục trong cửa sổ Google. Nếu đã đóng, hãy chạm lại.",
    logout: "Đăng xuất",
    signedInAs: "Đang đăng nhập bằng",
    inApp: "Google có thể chặn đăng nhập trong ứng dụng này. Hãy mở motimoti.page bằng Safari hoặc Chrome để đăng nhập.",
    cancelled: "Bạn chưa hoàn tất đăng nhập. Bạn có thể thử lại.",
    blocked: "Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại.",
    network: "Không kết nối được. Vui lòng thử lại sau.",
    failed: (code) => `Không đăng nhập được. (${code})`,
    retry: "Thử lại",
  },
};

// 로그인을 연 곳인가 — 판권면(app.js)도 이것을 보고 개인정보 한 줄을 고른다.
function loginOpen() {
  return Boolean(IS_STAGING ? FIREBASE_CONFIG.staging : FIREBASE_CONFIG.main);
}

function privacyLink() {
  const a = document.createElement("a");
  a.href = new URL(`privacy/#${lang}`, APP_BASE).href;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = LOGIN_UI[lang].privacy;
  return a;
}

(function startLogin() {
  const config = IS_STAGING ? FIREBASE_CONFIG.staging : FIREBASE_CONFIG.main;
  if (!config) return;

  let app = null;
  let auth = null;     // { api, instance } — Firebase 를 불러온 뒤에만 있다
  let loading = null;  // 불러오는 중인 약속. 두 번 불러오지 않는다
  let db = null;       // Firestore. 로그인한 뒤에만 불러온다
  let user = null;
  let working = false; // 로그인 창이나 계정 삭제 확인 창이 떠 있다
  /* 아이폰의 홈 화면 앱에서는 Firebase 가 로그인 창이 닫힌 것을 모른다(창을 붙잡아 두지
     못한다). 닫으면 약속이 영영 끝나지 않아 버튼이 잠긴 채 갇혔다(2026-12-29, Thao 의 폰).
     그래서 5초가 지나면 창이 어떻게 됐든 버튼을 푼다. 늦게 끝난 로그인도 그대로 받는다. */
  const POPUP_WAIT_MS = 5000;
  let waiting = false;  // 5초가 지났다 — 다시 누를 수 있다
  let waitTimer = null;
  let attempt = 0;      // 몇 번째 창인가. 버려진 창의 결과가 새 창의 화면을 건드리지 않게
  let confirming = false; // 「계정을 삭제할까요?」
  let removing = false;
  let problem = null;  // 화면에 보일 한 줄을 만드는 함수(언어가 바뀌면 다시 만든다)
  let syncProblem = null;

  const ui = () => LOGIN_UI[lang] || LOGIN_UI.en;
  const wasSignedIn = () => readStored(SIGNED_IN_KEY) === "1";
  const codeOf = (err) => (err && err.code) || "unknown";
  // 앱 안의 브라우저(카카오톡·인스타그램 등) — 구글이 여기서의 로그인을 막는다.
  const inAppBrowser = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Zalo/i.test(navigator.userAgent);

  /* ── 기기에 적는 것 ────────────────────────────────── */

  function store(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
    } catch {
      // 저장소가 막히면 다음에 열 때 처음 로그인처럼 합친다
    }
  }

  // 늘 저장소에서 읽는다 — 다른 탭에서도 바뀔 수 있다.
  function readState() {
    try {
      const s = JSON.parse(localStorage.getItem(SYNC_KEY));
      return s && s.uid && s.items && Array.isArray(s.seen) ? s : null;
    } catch {
      return null;
    }
  }

  // 화면에 보여 줄 수 있는 명언. 이 기기의 데이터가 옛것이면 새 명언을 모를 수 있다 —
  // 그때는 기록만 간직하고, 데이터가 새로워지면 그때 목록에 나타난다.
  function known(id) {
    const live = QUOTES.find((q) => q.id === id);
    if (live) return live;
    const gone = typeof QUOTES_RETIRED !== "undefined" && QUOTES_RETIRED[id];
    return gone && gone.text ? { id, text: gone.text, author: gone.author } : null;
  }

  /* 지금 목록과 마지막으로 본 목록을 견줘, 담고 뺀 것에 시각을 적는다.
     시각은 이미 아는 시각보다 늘 뒤다 — 기기의 시계가 늦어도 방금 한 일이 이긴다. */
  function record(state) {
    const now = Date.now();
    const list = getFavorites().map((f) => f.id);
    const stamp = (id, on) => {
      const prev = state.items[id];
      state.items[id] = { on, at: Math.max(now, prev ? prev.at + 1 : 0) };
      state.dirty = true;
    };
    // 문장을 모르는 옛 명언은 다른 기기에서 보여 줄 수 없다. 이 기기에만 둔다.
    list.forEach((id) => { if (!state.seen.includes(id) && known(id)) stamp(id, true); });
    state.seen.forEach((id) => { if (!list.includes(id) && state.items[id]) stamp(id, false); });
    state.seen = list;
    return state;
  }

  function beginState(uid) {
    backup();
    const state = record({ uid, synced: false, items: {}, seen: [] });
    store(SYNC_KEY, state);
    return state;
  }

  function backup() {
    const list = getFavorites();
    if (list.length) store(BACKUP_KEY, list);
  }

  // 기록대로 목록을 맞춘다. 원래 있던 것의 차례는 그대로 두고, 새로 온 것은 담은 차례로 붙인다.
  let applying = false;
  function applyToList(state) {
    const before = getFavorites();
    const list = before.filter((f) => !state.items[f.id] || state.items[f.id].on);
    Object.keys(state.items).map(Number)
      .filter((id) => state.items[id].on && !list.some((f) => f.id === id) && known(id))
      .sort((a, b) => state.items[a].at - state.items[b].at)
      .forEach((id) => {
        const q = known(id);
        list.push({ id, text: q.text, author: q.author });
      });
    state.seen = list.map((f) => f.id);
    if (JSON.stringify(list.map((f) => f.id)) === JSON.stringify(before.map((f) => f.id))) return;
    applying = true;
    try {
      saveFavorites(list);
    } finally {
      applying = false;
    }
    updateFavoriteButton();
    if (!favoritesView.classList.contains("hidden")) renderFavoritesList();
  }

  /* ── 합치기 ────────────────────────────────────────── */

  // 서버에서 온 것은 모양을 확인하고 받는다.
  function cleanItems(raw) {
    const out = {};
    for (const [id, it] of Object.entries(raw || {})) {
      if (/^\d+$/.test(id) && it && typeof it.on === "boolean" && Number.isFinite(it.at)) out[id] = { on: it.on, at: it.at };
    }
    return out;
  }

  /* 명언마다 나중에 한 일이 이긴다. 처음 맞출 때(first)만은 이 기기에 담긴 것이 늘
     이긴다 — 처음 로그인은 합치기만 하고 아무것도 잃지 않는다. */
  function merge(mine, theirs, first = false) {
    const out = { ...theirs };
    for (const [id, a] of Object.entries(mine)) {
      const b = theirs[id];
      if (!b) out[id] = a;
      else if (first && a.on && !b.on) out[id] = { on: true, at: Math.max(a.at, b.at + 1) };
      else if (a.at > b.at || (a.at === b.at && a.on)) out[id] = a;
    }
    return out;
  }

  const sameItems = (a, b) => {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => b[k] && a[k].on === b[k].on && a[k].at === b[k].at);
  };

  /* ── 서버와 맞추기 ─────────────────────────────────── */

  const needsAnswer = () => {
    const state = readState();
    return Boolean(user && state && state.uid !== user.uid && getFavorites().length);
  };

  async function loadDb() {
    if (!db) {
      const api = await import(`${FIREBASE_SDK}/firebase-firestore-lite.js`);
      db = { api, store: api.getFirestore(app) };
    }
    return db;
  }

  let syncing = null;
  let again = false;
  let syncTimer = null;

  function syncNow() {
    clearTimeout(syncTimer);
    syncTimer = null;
    if (!user || removing || needsAnswer()) return Promise.resolve();
    if (syncing) {
      again = true;
      return syncing;
    }
    if (!navigator.onLine) {
      syncProblem = (s) => s.offline;
      render();
      return Promise.resolve();
    }
    syncing = syncOnce(user).then(() => {
      syncProblem = null;
    }, (err) => {
      const code = codeOf(err);
      syncProblem = /unavailable|network|deadline/.test(code) || (err instanceof TypeError) || !navigator.onLine
        ? (s) => s.offline
        : (s) => s.syncFailed(code);
    }).finally(() => {
      syncing = null;
      render();
      if (again) {
        again = false;
        if (!syncProblem) syncNow();
      }
    });
    render();
    return syncing;
  }

  async function syncOnce(me) {
    const { api, store: fs } = await loadDb();
    let state = readState();
    if (!state || state.uid !== me.uid) state = beginState(me.uid);
    else {
      record(state);
      store(SYNC_KEY, state);
    }
    const ref = api.doc(fs, "users", me.uid);
    // Firestore 는 거래 안에서 자기 것이 아닌 오류를 만나면 멈춰 버린다. 그래서 던지지 않고 들고 나온다.
    let accountError = null;
    const merged = await api.runTransaction(fs, async (tx) => {
      const snap = await tx.get(ref);
      // 맞춘 적이 있는데 문서가 없다 — 다른 기기에서 계정을 지웠을 수 있다. 지운 계정의
      // 문서를 되살리지 않게, 계정이 살아 있는지 먼저 본다(지웠으면 여기서 실패한다).
      accountError = null;
      if (!snap.exists() && state.synced) await me.reload().catch((err) => { accountError = err || {}; });
      if (accountError) return null;
      const theirs = cleanItems(snap.exists() ? snap.data().items : null);
      const next = merge(state.items, theirs, !state.synced);
      if (!snap.exists() || !sameItems(next, theirs)) tx.set(ref, { v: 1, items: next });
      return next;
    });
    if (accountError) {
      if (/user-token-expired|user-not-found|user-disabled/.test(codeOf(accountError))) await auth.api.signOut(auth.instance);
      throw accountError;
    }
    // 기다리는 동안 이 기기에서 또 바꿨을 수 있다. 그것까지 얹어 적는다.
    if (removing || !user || user.uid !== me.uid) return;
    const latest = readState();
    if (latest && latest.uid !== me.uid) return;
    const now = record(latest || state);
    now.items = merge(now.items, merged);
    now.synced = true;
    now.dirty = !sameItems(now.items, merged);
    if (now.dirty) again = true;
    applyToList(now);
    store(SYNC_KEY, now);
  }

  // 하트를 누를 때마다 보내지 않고 잠깐 모은다. 로그인한 적 없는 기기에서는 아무것도 하지 않는다.
  document.addEventListener("motimoti:favorites", () => {
    if (applying) return;
    const state = readState();
    if (!state) return;
    store(SYNC_KEY, record(state)); // 로그아웃한 동안 한 일도 시각을 적어 둔다
    if (!user) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 1500);
  });
  document.addEventListener("visibilitychange", () => {
    // 떠날 때는 모아 둔 것을 바로 보내고, 돌아오면 다른 기기에서 한 일을 가져온다.
    if (!document.hidden || syncTimer) syncNow();
  });
  window.addEventListener("online", () => syncNow());

  /* ── 화면 ──────────────────────────────────────────── */

  const make = (tag, cls, id) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (id) node.id = id;
    return node;
  };

  /* 즐겨찾기 화면 맨 아래의 한 줄 — 「이 책에 대하여」 바로 위. 권하지 않는다. */
  const btn = make("button", "about-btn login-btn", "login-btn");
  btn.type = "button";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-controls", "login-sheet");
  btn.setAttribute("aria-expanded", "false");
  aboutBtn.before(btn);

  const sheet = make("section", "source-note login-sheet", "login-sheet");
  sheet.tabIndex = -1;
  sheet.hidden = true;
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-labelledby", "login-title");
  const grip = make("div", "note-grip");
  grip.setAttribute("aria-hidden", "true");
  const title = make("p", "note-kind", "login-title");
  const text = make("p", "login-text", "login-text");
  const small = make("p", "note-line", "login-small");
  const status = make("p", "note-line login-status", "login-status");
  status.setAttribute("role", "status");
  const action = make("button", "login-action", "login-action");
  const second = make("button", "login-second", "login-second");
  const third = make("button", "login-second", "login-third");
  [action, second, third].forEach((b) => { b.type = "button"; });
  const links = make("div", "login-links");
  links.append(second, third);
  const legal = make("p", "login-legal", "login-legal");
  sheet.append(grip, title, text, small, status, action, links, legal);
  document.body.append(sheet);
  wirePaper(sheet);

  /* 종이의 다섯 모습. 버튼은 [글자, 하는 일, 눌리지 않음]. */
  function face(s) {
    if (!user) {
      return {
        title: s.login, text: s.why, small: s.optional,
        status: inAppBrowser ? s.inApp : problem ? problem(s) : waiting ? s.waiting : "",
        action: inAppBrowser ? null
          : working && !waiting ? [s.working, null, true]
          : auth ? [s.google, signIn]
          : loading ? [s.loading, null, true]
          : [problem ? s.retry : s.loading, loadAuth, !problem],
      };
    }
    const email = user.email || "";
    if (removing) return { title: email, text: s.removeAsk, small: s.removeNote, action: [s.removing, null, true] };
    if (confirming) {
      return {
        title: email, text: s.removeAsk, small: s.removeNote, status: problem ? problem(s) : waiting ? s.waiting : "",
        action: working && !waiting ? [s.removing, null, true] : [s.removeYes, removeAccount],
        // 취소하면 떠 있던 확인 창도 버린다 — 나중에 그 창을 마쳐도 지우지 않는다.
        second: [s.keep, () => { dropPopup(); confirming = false; problem = null; render(); }],
      };
    }
    if (needsAnswer()) {
      return {
        title: email, text: s.ask(getFavorites().length), small: s.askNote,
        action: [s.askYes, () => answer(true)],
        second: [s.askNo, () => answer(false)],
        third: [s.logout, signOut],
      };
    }
    const state = readState();
    const synced = state && state.uid === user.uid && state.synced && !state.dirty;
    return {
      title: s.signedInAs, text: email,
      small: syncProblem ? "" : syncing || !synced ? s.syncing : s.synced(getFavorites().length),
      status: problem ? problem(s) : syncProblem ? syncProblem(s) : "",
      action: [s.logout, signOut],
      second: [s.remove, () => { confirming = true; problem = null; render(); }],
    };
  }

  let shown = {};
  function render() {
    const s = ui();
    shown = face(s);
    btn.textContent = user || (!auth && wasSignedIn()) ? s.account : s.login;
    const put = (node, words) => {
      if (node.textContent !== (words || "")) node.textContent = words || "";
      node.hidden = !words;
    };
    put(title, shown.title);
    put(text, shown.text);
    put(small, shown.small);
    put(status, shown.status);
    [[action, shown.action], [second, shown.second], [third, shown.third]].forEach(([node, b]) => {
      put(node, b && b[0]);
      node.disabled = Boolean(b && b[2]);
    });
    links.hidden = !shown.second;
    legal.hidden = Boolean(user) || inAppBrowser;
    if (legal.lang !== lang) {
      legal.lang = lang;
      legal.replaceChildren(`${s.age} `, privacyLink());
    }
  }

  const press = (which) => () => {
    const b = shown[which];
    if (b && b[1] && !b[2]) b[1]();
  };
  action.addEventListener("click", press("action"));
  second.addEventListener("click", press("second"));
  third.addEventListener("click", press("third"));

  /* ── 로그인·로그아웃·계정 삭제 ─────────────────────── */

  function loadAuth() {
    if (loading) return loading;
    problem = null;
    loading = (async () => {
      const [{ initializeApp }, api] = await Promise.all([
        import(`${FIREBASE_SDK}/firebase-app.js`),
        import(`${FIREBASE_SDK}/firebase-auth.js`),
      ]);
      app = app || initializeApp(config);
      const instance = api.getAuth(app);
      await instance.authStateReady();
      auth = { api, instance };
      api.onAuthStateChanged(instance, (next) => {
        user = next;
        confirming = false;
        dropPopup();
        syncProblem = null;
        store(SIGNED_IN_KEY, user ? "1" : null);
        render();
        syncNow();
      });
    })().catch(() => {
      loading = null; // 다음에 다시 불러온다
      problem = (s) => s.network;
    }).finally(render);
    render();
    return loading;
  }

  function newProvider() {
    const provider = new auth.api.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    auth.instance.languageCode = lang;
    return provider;
  }

  // 창을 열 때마다 부른다. 돌려준 번호가 attempt 와 다르면 그 창은 버려진 것이다.
  function startPopup() {
    dropPopup();
    working = true;
    problem = null;
    waitTimer = setTimeout(() => {
      waiting = true;
      render();
    }, POPUP_WAIT_MS);
    return attempt;
  }

  function dropPopup() {
    attempt += 1;
    working = false;
    waiting = false;
    clearTimeout(waitTimer);
  }

  function popupProblem(err, otherwise) {
    const code = codeOf(err);
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return (s) => s.cancelled;
    if (code === "auth/popup-blocked") return (s) => s.blocked;
    if (code === "auth/network-request-failed" || code === "unavailable") return (s) => s.network;
    return (s) => s[otherwise](code);
  }

  /* 팝업은 누른 그 순간에 열어야 한다 — 사이에 기다림(await)이 끼면 Safari 가 막는다.
     그래서 Firebase 는 종이를 열 때 미리 불러 두고, 여기서는 곧바로 연다. */
  async function signIn() {
    const mine = startPopup();
    const popup = auth.api.signInWithPopup(auth.instance, newProvider());
    render();
    try {
      await popup;
      track("login");
    } catch (err) {
      if (mine !== attempt) return; // 다시 눌러 새 창을 열었다
      problem = popupProblem(err, "failed");
    }
    if (mine === attempt) dropPopup();
    render();
  }

  async function signOut() {
    problem = null;
    try {
      // 방금 담은 것이 남아 있으면 보내고 나간다. 오래 걸리면 기다리지 않는다 — 기록은
      // 기기에 있으니 같은 계정으로 다시 들어오면 이어서 맞춘다.
      if (syncTimer) await Promise.race([syncNow(), new Promise((done) => setTimeout(done, 3000))]);
      await auth.api.signOut(auth.instance);
    } catch (err) {
      const code = codeOf(err);
      problem = (s) => s.failed(code);
      render();
    }
  }

  // 다른 계정이 쓰던 기기다. 더하면 처음 로그인처럼 합치고, 아니면 이 계정의 목록으로 바꾼다.
  function answer(add) {
    if (add) beginState(user.uid);
    else {
      backup();
      store(SYNC_KEY, { uid: user.uid, synced: false, items: {}, seen: [] });
      applying = true;
      try {
        saveFavorites([]);
      } finally {
        applying = false;
      }
      updateFavoriteButton();
      renderFavoritesList();
    }
    render();
    syncNow();
  }

  /* 서버의 목록을 먼저, 계정을 나중에 지운다 — 거꾸로 하면 목록을 지울 자격이 없어진다.
     Firebase 는 로그인한 지 5분이 지난 계정은 지워 주지 않아, 그때는 한 번 더 확인한다. */
  async function removeAccount() {
    const me = user;
    const { api } = auth;
    const age = Date.now() - Date.parse(me.metadata.lastSignInTime);
    if (age >= 3 * 60 * 1000) {
      const mine = startPopup();
      const check = api.reauthenticateWithPopup(me, newProvider());
      render();
      try {
        await check;
      } catch (err) {
        if (mine !== attempt) return;
        dropPopup();
        problem = popupProblem(err, "removeFailed");
        render();
        return;
      }
      if (mine !== attempt || user !== me) return; // 그사이 취소했다 — 지우지 않는다
      dropPopup();
    }
    problem = null;
    removing = true;
    render();
    let gone = false;
    try {
      await syncing;
      const { api: fsApi, store: fs } = await loadDb();
      await fsApi.deleteDoc(fsApi.doc(fs, "users", me.uid));
      await api.deleteUser(me);
      gone = true;
    } catch (err) {
      problem = popupProblem(err, "removeFailed");
    }
    removing = false;
    if (gone) {
      store(SYNC_KEY, null);
      confirming = false;
      problem = (s) => s.removed;
    } else if (user) {
      syncNow(); // 목록만 지워졌을 수 있다 — 기기의 것으로 되살린다
    }
    render();
  }

  btn.addEventListener("click", () => {
    if (paperEl) return;
    if (!working && !removing) {
      problem = null;
      confirming = false;
    }
    if (!inAppBrowser) loadAuth();
    render();
    openPaper(sheet, btn);
  });

  document.addEventListener("motimoti:lang", render);
  render();
  if (wasSignedIn()) loadAuth();
})();
