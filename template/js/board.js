// 교실 큰 화면. 공개된 내용만 읽으므로 강사 로그인이 필요 없습니다.
(async () => {
  const { $, el, slide, errText, demoBar } = UI, app = $("#app"), S = LESSON.slides;
  document.title = "보드 · " + LESSON.title;
  try {
    const db = await STORE.open(); await db.student();
    const view = el("div", { class: "board" }, el("p", { class: "wait" }, "강사가 수업을 열면 시작됩니다."));
    app.replaceChildren(demoBar() || "", view);
    let off = [], key = null;
    db.watchSession((s) => {
      if (!s) return;
      const sl = S.find((x) => x.id === s.slide) || S[0], res = !!(sl.act && s.result && s.open?.[sl.act.id]), k = sl.id + res;
      if (k === key) return; key = k; off.forEach((f) => f()); off = [];
      if (!res) return view.replaceChildren(slide(sl));
      const box = el("div", {}); let pub = null, src = null;
      const draw = () => pub && box.replaceChildren(ACTS.results(sl.act, pub, src));
      view.replaceChildren(el("section", { class: "result" }, el("p", { class: "eyebrow" }, "함께 보기"), el("h1", {}, sl.act.title), box));
      off.push(db.watchPub(sl.act.id, (p) => { pub = p; draw(); }));
      if (sl.act.from) off.push(db.watchPub(sl.act.from, (p) => { src = p; draw(); }));
    });
  } catch (e) { console.error(e); app.replaceChildren(el("p", { class: "wait" }, errText(e))); }
})();
