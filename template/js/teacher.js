(async () => {
  const { $, el, slide, toast, errText, copy, demoBar } = UI;
  const app = $("#app"), S = LESSON.slides;
  const keep = new URLSearchParams(location.search);
  const link = (page) => { const u = new URL(page, location.href), q = new URLSearchParams({ c: STORE.cls }); for (const k of ["emu", "demo"]) if (keep.has(k)) q.set(k, ""); u.search = q; return u.href; };
  let db;
  try { db = await STORE.open(); } catch (e) { return card("연결하지 못했어요", errText(e)); }
  document.title = "강사 화면 · " + LESSON.title;
  if (await db.teacher()) main(); else login();

  function card(h, t, ...kids) { app.replaceChildren(el("div", { class: "gate" }, el("div", { class: "gate-card" }, el("h1", {}, h), el("p", {}, t), kids))); }
  function login(t = "강사로 등록한 Google 계정으로 로그인해 주세요.") {
    card("강사 화면", t, el("button", { class: "btn primary big", onclick: async () => {
      try { (await db.login()) ? main() : login("이 계정은 강사로 등록되어 있지 않아요. Firestore의 admins 컬렉션에 문서 ID를 이 계정의 이메일로 만들어 주세요."); } catch (e) { console.error(e); toast(errText(e)); }
    } }, "Google로 로그인"));
  }

  function main() {
    let sess = null, tab = "act", rows = [], src = null, off = [], shown = null, pubTimer;
    const stage = el("div", { class: "stage" }), side = el("section", { class: "side" }), pos = el("span", { id: "pos" });
    const put = (p) => db.setSession(p).catch((e) => { console.error(e); toast(errText(e)); });
    const cur = () => Math.max(0, S.findIndex((s) => s.id === sess?.slide));
    const go = (d) => { const n = S[cur() + d]; if (n) put({ slide: n.id }); };
    const tabs = [["act", "활동"], ["list", "목차"], ["tool", "도구"]].map(([k, t]) => el("button", { class: "tab", id: "tab-" + k, onclick: () => { tab = k; panel(); } }, t));
    app.replaceChildren(demoBar() || "", el("header", { class: "top" }, el("b", { class: "brand" }, LESSON.short || LESSON.title),
      el("select", { "aria-label": "반 고르기", onchange: (e) => { keep.set("c", e.target.value); location.search = keep; } }, CLASSES.map((c) => { const o = el("option", { value: c.id }, c.name); o.selected = c.id === STORE.cls; return o; })),
      el("a", { class: "btn small", href: link("board.html"), target: "_blank" }, "보드 열기"),
      el("nav", {}, el("button", { class: "btn small", id: "prev", onclick: () => go(-1) }, "이전"), pos, el("button", { class: "btn small primary", id: "next", onclick: () => go(1) }, "다음"))),
      el("main", { class: "teach" }, stage, el("div", { class: "sidebox" }, el("div", { class: "tabs" }, tabs), side)));
    addEventListener("keydown", (e) => { if (e.target.closest?.("input,textarea,select") || e.ctrlKey || e.metaKey || e.altKey) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); go(d); } });
    db.watchSession((s) => { if (!s?.slide) return put({ slide: S[0].id, closed: {}, open: {}, hidden: {}, result: false }); sess = s; draw(); });

    function draw() {
      const i = cur(), s = S[i];
      pos.textContent = `${i + 1} / ${S.length}`; $("#prev").disabled = i === 0; $("#next").disabled = i === S.length - 1;
      if (shown !== s.id) {
        shown = s.id; stage.replaceChildren(slide(s)); off.forEach((f) => f()); off = []; rows = []; src = null;
        if (s.act) {
          off.push(db.watchResp(s.act.id, (r) => { rows = r; republish(s.act); if (tab === "act") panel(); }));
          if (s.act.type === "gallery") off.push(db.watchResp(s.act.from, (r) => { src = ACTS.summarize(ACTS.byId(s.act.from), r, sess.hidden); if (tab === "act") panel(); }));
        }
      }
      panel();
    }
    // 공개한 결과는 새 응답이 들어오면 다시 모아 한 문서로 씁니다. 학생은 이 한 문서만 읽습니다.
    function republish(act, now) {
      clearTimeout(pubTimer);
      if (!sess?.open?.[act.id]) return;
      pubTimer = setTimeout(() => db.publish(act.id, ACTS.summarize(act, rows, sess.hidden)).catch((e) => toast(errText(e))), now ? 0 : 2000);
    }
    async function reveal(act, on) {
      try {
        if (act.type === "gallery" && on) await db.publish(act.from, ACTS.summarize(ACTS.byId(act.from), await db.getResp(act.from), sess.hidden));
        await db.publish(act.id, on ? ACTS.summarize(act, rows, sess.hidden) : null);
        await put({ open: { [act.id]: on }, result: on });
      } catch (e) { console.error(e); toast(errText(e)); }
    }

    function panel() {
      if (!sess) return;
      tabs.forEach((b) => b.setAttribute("aria-selected", String(b.id === "tab-" + tab)));
      if (tab === "list") return side.replaceChildren(el("ol", { class: "toc" }, S.map((s, i) => el("li", {}, el("button", { "aria-current": i === cur() ? "true" : null, onclick: () => put({ slide: s.id }) }, s.title.replace("\n", " "), s.act && el("em", {}, "활동"))))));
      if (tab === "tool") return side.dataset.t === "tool" && side.childElementCount ? null : tools();
      side.dataset.t = "act";
      const act = S[cur()].act;
      if (!act) return side.replaceChildren(el("p", { class: "note" }, "이 화면에는 활동이 없어요. ← → 키로 넘길 수 있습니다."));
      const closed = !!sess.closed?.[act.id], open = !!sess.open?.[act.id], sum = ACTS.summarize(act, rows, sess.hidden);
      side.replaceChildren(el("h2", {}, act.title), el("p", { class: "big-n" }, el("b", {}, rows.length), "명 제출"),
        el("div", { class: "row" }, el("button", { class: "btn primary", id: "reveal", onclick: () => reveal(act, !open) }, open ? "결과 숨기기" : act.type === "gallery" ? "작품 공개하기" : "결과 공개하기"),
          el("button", { class: "btn", id: "close", onclick: () => put({ closed: { [act.id]: !closed } }) }, closed ? "다시 받기" : "제출 마감하기"),
          open && el("button", { class: "btn", onclick: () => put({ result: !sess.result }) }, sess.result ? "보드에 슬라이드 보이기" : "보드에 결과 보이기")),
        ACTS.results(act, sum, src),
        act.type === "form" && rows.length ? el("details", {}, el("summary", {}, "부적절한 글 숨기기"), rows.map((r) => { const k = act.id + "|" + r.uid, h = !!sess.hidden?.[k];
          return el("p", { class: "row" }, el("span", {}, r.who), el("button", { class: "btn small", onclick: async () => { await put({ hidden: { [k]: !h } }); republish(act, true); } }, h ? "다시 보이기" : "숨기기")); })) : null);
    }

    function tools() {
      side.dataset.t = "tool";
      const url = link("index.html"), q = qrcode(0, "M"); q.addData(url); q.make();
      const img = el("img", { src: q.createDataURL(8, 16), alt: "학생 입장 QR 코드", class: "qr" });
      side.replaceChildren(el("h2", {}, "학생 입장"), img, el("p", { class: "url" }, url), el("button", { class: "btn small", onclick: () => copy(url) }, "주소 복사"),
        el("h2", {}, "수업이 끝나면"),
        el("ol", { class: "steps" },
          el("li", {}, el("span", {}, "응답을 파일로 받아 둡니다. ", el("button", { class: "btn small", id: "csv", onclick: csv }, "CSV 내려받기"))),
          el("li", {}, el("span", {}, "이 반의 응답과 진도를 지웁니다. ", el("button", { class: "btn small danger", id: "wipe", onclick: wipe }, "모두 지우기"))),
          !STORE.demo && el("li", {}, el("span", {}, "Firestore 규칙을 잠급니다. ", el("button", { class: "btn small", onclick: () => copy(LOCK) }, "잠금 규칙 복사")))),
        !STORE.demo && el("button", { class: "btn small", onclick: async () => { await db.logout(); location.reload(); } }, "로그아웃"));
    }
    async function csv() {
      // 엑셀이 수식으로 실행하지 않도록 =, +, -, @ 로 시작하는 글 앞에 '를 붙입니다.
      const cell = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
      const out = [["활동", "이름", "문항", "응답", "시각"]];
      try {
        for (const a of ACTS.acts) for (const r of await db.getResp(a.id)) {
          const at = new Date(r.at).toLocaleString("ko-KR");
          const pairs = a.type === "quiz" ? a.items.map((it, i) => [it.q, it.options[r.data["q" + i]]]) : a.type === "form" ? a.fields.map((f) => [f.label, r.data[f.key]]) : [["좋아요 수", (r.data.likes || []).length], ["피드백", Object.values(r.data.notes || {}).filter(Boolean).join(" / ")]];
          for (const [k, v] of pairs) out.push([a.title, r.who, k, v, at]);
        }
      } catch (e) { return toast(errText(e)); }
      const u = URL.createObjectURL(new Blob(["\ufeff" + out.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
      el("a", { href: u, download: `응답_${STORE.cls}.csv` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    }
    let armed = 0;
    async function wipe(e) {
      const b = e.target;
      if (Date.now() - armed > 5000) { armed = Date.now(); b.textContent = "한 번 더 누르면 지워집니다"; setTimeout(() => { if (b.isConnected && armed) b.textContent = "모두 지우기"; }, 5000); return; }
      armed = 0; b.disabled = true;
      try {
        for (const a of ACTS.acts) { await db.clearResp(a.id); await db.publish(a.id, null); }
        const f = Object.fromEntries(ACTS.acts.map((a) => [a.id, false]));
        await db.setSession({ slide: S[0].id, closed: f, open: f, result: false });
        toast("모두 지웠어요");
      } catch (x) { console.error(x); toast(errText(x)); }
      b.disabled = false; b.textContent = "모두 지우기";
    }
  }
  const LOCK = `rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /{document=**} { allow read, write: if false; }\n  }\n}\n`;
})();
