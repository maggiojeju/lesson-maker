(async () => {
  const { $, el, slide, toast, errText, demoBar } = UI;
  const app = $("#app"), S = LESSON.slides, KEY = `who:${STORE.cls}:${new URLSearchParams(location.search).get("s") || ""}`;
  const mem = { get: () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set: (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch {} } };
  let db;
  try { db = await STORE.open(); await db.student(); }
  catch (e) { console.error(e); app.replaceChildren(el("div", { class: "gate" }, el("div", { class: "gate-card" }, el("h1", {}, "들어가지 못했어요"), el("p", {}, errText(e))))); return; }

  let who = mem.get(), sess = null, back = null, shown = null, act = null, stop = null, turn = 0;
  document.title = LESSON.title;
  who ? start() : gate();

  function gate() {
    const no = window.JOIN === "no", cname = CLASSES.find((c) => c.id === STORE.cls).name;
    const inp = el("input", { id: "who", type: no ? "number" : "text", min: 1, max: 60, maxlength: 12, required: true, autocomplete: "off", inputmode: no ? "numeric" : null, placeholder: no ? "예: 7" : "예: 파란 연필" });
    app.replaceChildren(demoBar() || "", el("div", { class: "gate" }, el("form", { class: "gate-card", onsubmit: (e) => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; who = no ? v + "번" : v; mem.set(who); start(); } },
      el("p", { class: "eyebrow" }, cname), el("h1", {}, LESSON.title), el("label", { for: "who" }, no ? "내 번호" : "별명"), inp, !no && el("p", { class: "note" }, "실명 대신 별명을 적어 주세요."), el("button", { class: "btn primary big" }, "입장하기"))));
  }

  function start() {
    app.replaceChildren(demoBar() || "", el("header", { class: "top" }, el("b", { class: "brand" }, LESSON.short || LESSON.title),
      el("button", { class: "btn small", title: "이름 바꾸기", onclick: () => { stop?.(); act?.stop(); act = null; shown = null; mem.set(null); gate(); } }, who),
      el("nav", {}, el("button", { id: "prev", class: "btn small", onclick: () => go(-1) }, "이전"), el("span", { id: "pos" }), el("button", { id: "next", class: "btn small", onclick: () => go(1) }, "다음"), el("button", { id: "now", class: "btn small primary", hidden: true, onclick: () => { back = null; draw(); } }, "지금 화면으로"))),
      el("main", { id: "main", class: "learn" }, el("p", { class: "wait" }, "강사가 수업을 열면 시작됩니다.")));
    stop = db.watchSession((s) => { sess = s; draw(); });
  }
  const cur = () => Math.max(0, S.findIndex((s) => s.id === sess?.slide));
  function go(d) { const c = cur(), i = (back ?? c) + d; if (i < 0 || i > c) return; back = i === c ? null : i; draw(); }

  async function draw() {
    if (!$("#main") || !sess) return;
    const c = cur(); if (back != null && back >= c) back = null;
    const i = back ?? c, s = S[i];
    $("#pos").textContent = `${i + 1} / ${S.length}`; $("#prev").disabled = i === 0; $("#next").disabled = i >= c; $("#now").hidden = back == null;
    if (shown !== s.id) {
      shown = s.id; act?.stop(); act = null; const t = ++turn;
      const panel = s.act && el("section", { class: "panel", "aria-label": s.act.title });
      $("#main").replaceChildren(slide(s), panel || ""); $("#main").classList.toggle("has-act", !!panel); scrollTo(0, 0);
      if (panel) { const m = await ACTS.mount(panel, s.act, { db, who }); if (t !== turn) return m.stop(); act = m; }
    }
    act?.update(sess);
  }
})();
