// 저장소. Firebase 설정이 있으면 Firestore를, 없으면 이 브라우저(데모 모드)를 씁니다.
// 화면 코드는 아래 여덟 가지 함수만 부르므로, 다른 데이터베이스로 바꿀 때도 이 파일만 고치면 됩니다.
(() => {
  const SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
  const params = new URLSearchParams(location.search);
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const EMU = local && params.has("emu");
  const cfg = window.FIREBASE_CONFIG || {};
  const demo = !EMU && (!cfg.apiKey || params.has("demo"));
  const cid = params.get("c");
  const cls = (window.CLASSES.find((c) => c.id === cid) || window.CLASSES[0]).id;

  // ---------- 데모 모드 ----------
  function demoStore() {
    const K = "lesson-demo:" + cls + ":";
    let mem = {};
    const read = (k) => { try { return JSON.parse(localStorage.getItem(K + k)); } catch { return mem[k] ?? null; } };
    const subs = new Set();
    const ping = () => subs.forEach((f) => f());
    const write = (k, v) => {
      try { v == null ? localStorage.removeItem(K + k) : localStorage.setItem(K + k, JSON.stringify(v)); }
      catch { mem[k] = v; }
      ping();
    };
    addEventListener("storage", ping);
    setInterval(ping, 1000);
    const watch = (get, cb) => {
      let last;
      const f = () => { const v = get(), s = JSON.stringify(v); if (s !== last) { last = s; cb(v); } };
      subs.add(f); f();
      return () => subs.delete(f);
    };
    let uid = params.get("s");
    if (!uid) {
      try { uid = sessionStorage.getItem("demo-uid"); } catch {}
      if (!uid) { uid = "d" + Math.random().toString(36).slice(2, 10); try { sessionStorage.setItem("demo-uid", uid); } catch {} }
    }
    return {
      uid,
      student: async () => uid,
      teacher: async () => true,
      login: async () => true,
      logout: async () => {},
      watchSession: (cb) => watch(() => read("session"), cb),
      setSession: async (p) => write("session", merge(read("session") || {}, p)),
      getMine: async (act) => read("resp:" + act)?.[uid] || null,
      saveMine: async (act, who, data) => {
        if (read("session")?.closed?.[act]) throw new Error("closed");
        write("resp:" + act, { ...read("resp:" + act), [uid]: { who, data, at: Date.now() } });
      },
      watchResp: (act, cb) => watch(() => list(read("resp:" + act)), cb),
      getResp: async (act) => list(read("resp:" + act)),
      clearResp: async (act) => write("resp:" + act, null),
      publish: async (act, v) => write("pub:" + act, v),
      watchPub: (act, cb) => watch(() => read("pub:" + act), cb)
    };
  }
  const list = (o) => Object.entries(o || {}).map(([uid, v]) => ({ uid, ...v })).sort((a, b) => a.at - b.at);
  function merge(a, b) {
    const o = { ...a };
    for (const [k, v] of Object.entries(b)) o[k] = v && typeof v === "object" && !Array.isArray(v) ? merge(o[k] || {}, v) : v;
    return o;
  }

  // ---------- Firebase ----------
  async function fireStore() {
    const [A, U, F] = await Promise.all(["app", "auth", "firestore"].map((m) => import(SDK + "firebase-" + m + ".js")));
    const app = A.initializeApp(EMU ? { apiKey: "demo-key", projectId: "demo-lesson", appId: "demo" } : cfg);
    const auth = U.getAuth(app), db = F.getFirestore(app);
    if (EMU) { U.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); F.connectFirestoreEmulator(db, "127.0.0.1", 8080); }
    await auth.authStateReady();
    const sess = F.doc(db, "sessions", cls);
    const col = (act) => F.collection(db, "resp", cls + "__" + act, "u");
    const mine = (act) => F.doc(col(act), auth.currentUser.uid);
    const pub = (act) => F.doc(db, "pub", cls + "__" + act);
    const rows = (q) => q.docs.map((d) => {
      const v = d.data();
      let data = {}; try { data = JSON.parse(v.data); } catch {}
      return { uid: d.id, who: v.who, data, at: v.at?.toMillis?.() || Date.now() };
    }).sort((a, b) => a.at - b.at);
    const fail = (e) => { console.error(e); window.UI?.toast(window.UI.errText(e)); };
    const isTeacher = async () => {
      const u = auth.currentUser;
      if (!u || u.isAnonymous || !u.email) return false;
      try { return (await F.getDoc(F.doc(db, "admins", u.email))).exists(); } catch { return false; }
    };
    return {
      get uid() { return auth.currentUser?.uid; },
      student: async () => (auth.currentUser || (await U.signInAnonymously(auth)).user).uid,
      teacher: isTeacher,
      login: async () => {
        if (EMU) await U.signInWithCredential(auth, U.GoogleAuthProvider.credential(JSON.stringify({ sub: "t", email: "teacher@example.com", email_verified: true })));
        else { const p = new U.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); await U.signInWithPopup(auth, p); }
        return isTeacher();
      },
      logout: () => U.signOut(auth),
      watchSession: (cb) => F.onSnapshot(sess, (d) => { if (d.exists() || !d.metadata.fromCache) cb(d.data() || null); }, fail),
      setSession: (p) => F.setDoc(sess, p, { merge: true }),
      getMine: async (act) => { const d = await F.getDoc(mine(act)); return d.exists() ? { ...d.data(), data: JSON.parse(d.data().data) } : null; },
      saveMine: (act, who, data) => F.setDoc(mine(act), { who, data: JSON.stringify(data), at: F.serverTimestamp() }),
      watchResp: (act, cb) => F.onSnapshot(col(act), (q) => cb(rows(q)), fail),
      getResp: async (act) => rows(await F.getDocs(col(act))),
      clearResp: async (act) => {
        const q = await F.getDocs(col(act));
        for (let i = 0; i < q.docs.length; i += 400) {
          const b = F.writeBatch(db); q.docs.slice(i, i + 400).forEach((d) => b.delete(d.ref)); await b.commit();
        }
      },
      publish: (act, v) => (v ? F.setDoc(pub(act), { json: JSON.stringify(v) }) : F.deleteDoc(pub(act))),
      watchPub: (act, cb) => F.onSnapshot(pub(act), (d) => cb(d.exists() ? JSON.parse(d.data().json) : null), fail)
    };
  }

  window.STORE = { demo, cls, open: async () => (demo ? demoStore() : fireStore()) };
})();
