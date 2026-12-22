/* 로그인 — 「어느 기기에서든 즐겨찾기」 (FAVORITES_SYNC_PLAN.md)
 *
 * 지금은 로그인만 되는 시험판이다(기획서 9장 2단계). 즐겨찾기는 아직 맞추지 않는다.
 *
 * - 설정이 있는 곳에서만 보인다. 본 앱(main)은 null 이라 버튼도 종이도 만들지 않는다.
 * - Firebase 는 「로그인」을 누르거나 이미 로그인한 기기에서만 불러온다. 나머지 사람은
 *   Firebase 에 접속하지 않는다.
 * - firebaseConfig 는 공개되는 값이다(비밀 키가 아니다). 데이터는 접근 규칙이 지킨다.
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
  main: null,
};
const FIREBASE_SDK = "https://www.gstatic.com/firebasejs/13.5.1";
// 이 기기에서 로그인했다는 표시. 이것이 있을 때만 앱을 열며 Firebase 를 불러온다.
const SIGNED_IN_KEY = `${KEY_PREFIX}motimoti-signed-in`;

const LOGIN_UI = {
  ko: {
    login: "로그인",
    account: "계정",
    why: "구글 계정으로 로그인하면 즐겨찾기를 다른 기기에서도 볼 수 있습니다.",
    optional: "로그인하지 않아도 모든 기능을 그대로 쓸 수 있습니다.",
    trial: "시험판 — 지금은 로그인만 됩니다. 즐겨찾기는 아직 맞춰지지 않습니다.",
    google: "Google로 계속하기",
    loading: "준비하는 중…",
    working: "로그인하는 중…",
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
    account: "Account",
    why: "Log in with Google to see your favorites on your other devices.",
    optional: "Everything here works without logging in.",
    trial: "Trial — only logging in works for now. Favorites are not synced yet.",
    google: "Continue with Google",
    loading: "Getting ready…",
    working: "Logging in…",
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
    account: "Tài khoản",
    why: "Đăng nhập bằng Google để xem mục yêu thích trên các thiết bị khác.",
    optional: "Không đăng nhập vẫn dùng được mọi tính năng.",
    trial: "Bản thử — hiện chỉ đăng nhập được. Mục yêu thích chưa được đồng bộ.",
    google: "Tiếp tục với Google",
    loading: "Đang chuẩn bị…",
    working: "Đang đăng nhập…",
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

(function startLogin() {
  const config = IS_STAGING ? FIREBASE_CONFIG.staging : FIREBASE_CONFIG.main;
  if (!config) return;

  let auth = null;     // { api, instance } — Firebase 를 불러온 뒤에만 있다
  let loading = null;  // 불러오는 중인 약속. 두 번 불러오지 않는다
  let user = null;
  let working = false; // 로그인 창이 떠 있다
  let problem = null;  // 화면에 보일 한 줄을 만드는 함수(언어가 바뀌면 다시 만든다)

  const ui = () => LOGIN_UI[lang] || LOGIN_UI.en;
  const wasSignedIn = () => readStored(SIGNED_IN_KEY) === "1";
  // 앱 안의 브라우저(카카오톡·인스타그램 등) — 구글이 여기서의 로그인을 막는다.
  const inAppBrowser = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Zalo/i.test(navigator.userAgent);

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
  action.type = "button";
  const trial = make("p", "note-line", "login-trial");
  sheet.append(grip, title, text, small, action, status, trial);
  document.body.append(sheet);
  wirePaper(sheet);

  function render() {
    const s = ui();
    const signedIn = Boolean(user);
    btn.textContent = signedIn || (!auth && wasSignedIn()) ? s.account : s.login;
    title.textContent = signedIn ? s.signedInAs : s.login;
    text.textContent = signedIn ? user.email || "" : s.why;
    small.textContent = s.optional;
    small.hidden = signedIn;
    trial.textContent = s.trial;
    status.textContent = !signedIn && inAppBrowser ? s.inApp : problem ? problem(s) : "";
    status.hidden = !status.textContent;
    action.hidden = !signedIn && inAppBrowser;
    // 불러오지 못했을 때는 같은 버튼이 「다시 시도」가 된다.
    action.disabled = working || Boolean(loading && !auth);
    action.textContent = signedIn ? s.logout
      : working ? s.working
      : auth ? s.google
      : loading ? s.loading
      : problem ? s.retry : s.loading;
  }

  function loadAuth() {
    if (loading) return loading;
    problem = null;
    loading = (async () => {
      const [{ initializeApp }, api] = await Promise.all([
        import(`${FIREBASE_SDK}/firebase-app.js`),
        import(`${FIREBASE_SDK}/firebase-auth.js`),
      ]);
      const instance = api.getAuth(initializeApp(config));
      await instance.authStateReady();
      auth = { api, instance };
      api.onAuthStateChanged(instance, (next) => {
        user = next;
        try {
          if (user) localStorage.setItem(SIGNED_IN_KEY, "1");
          else localStorage.removeItem(SIGNED_IN_KEY);
        } catch {
          // 저장소가 막혀도 이번에 연 동안은 로그인되어 있다
        }
        render();
      });
    })().catch(() => {
      loading = null; // 다음에 다시 불러온다
      problem = (s) => s.network;
    }).finally(render);
    render();
    return loading;
  }

  /* 팝업은 누른 그 순간에 열어야 한다 — 사이에 기다림(await)이 끼면 Safari 가 막는다.
     그래서 Firebase 는 종이를 열 때 미리 불러 두고, 여기서는 곧바로 연다. */
  async function signIn() {
    const { api, instance } = auth;
    const provider = new api.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    instance.languageCode = lang;
    working = true;
    problem = null;
    const popup = api.signInWithPopup(instance, provider);
    render();
    try {
      await popup;
      track("login");
    } catch (err) {
      const code = (err && err.code) || "unknown";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") problem = (s) => s.cancelled;
      else if (code === "auth/popup-blocked") problem = (s) => s.blocked;
      else if (code === "auth/network-request-failed") problem = (s) => s.network;
      else problem = (s) => s.failed(code);
    } finally {
      working = false;
      render();
    }
  }

  async function signOut() {
    problem = null;
    try {
      await auth.api.signOut(auth.instance);
    } catch (err) {
      problem = (s) => s.failed((err && err.code) || "unknown");
      render();
    }
  }

  action.addEventListener("click", () => {
    if (!auth) loadAuth();
    else if (user) signOut();
    else signIn();
  });

  btn.addEventListener("click", () => {
    if (paperEl) return;
    if (!working) problem = null;
    if (!inAppBrowser) loadAuth();
    render();
    openPaper(sheet, btn);
  });

  document.addEventListener("motimoti:lang", render);
  render();
  if (wasSignedIn()) loadAuth();
})();
