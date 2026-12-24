// 활동: form(글·링크 제출), quiz(퀴즈·투표), gallery(둘러보기와 좋아요)
(() => {
  const { el, rich, safeUrl, toast, errText } = UI;
  const acts = LESSON.slides.filter((s) => s.act).map((s) => s.act);
  const byId = (id) => acts.find((a) => a.id === id);

  // 응답을 모아 '모두에게 보여 줄 내용'으로 만듭니다. 강사 화면만 부릅니다.
  function summarize(act, rows, hidden = {}) {
    rows = rows.filter((r) => !hidden[act.id + "|" + r.uid]);
    if (act.type === "quiz") return { n: rows.length, counts: act.items.map((it, i) => it.options.map((_, o) => rows.filter((r) => r.data["q" + i] === o).length)) };
    if (act.type === "gallery") {
      const likes = {}, notes = {};
      for (const r of rows) {
        for (const id of r.data.likes || []) likes[id] = (likes[id] || 0) + 1;
        for (const [id, t] of Object.entries(r.data.notes || {})) if (t) (notes[id] ||= []).push(String(t).slice(0, 200));
      }
      return { n: rows.length, likes, notes };
    }
    return { n: rows.length, items: rows.map((r) => ({ id: r.uid, who: r.who, data: Object.fromEntries(act.fields.map((f) => [f.key, String(r.data[f.key] ?? "").slice(0, 800)])) })) };
  }

  const value = (f, v) => { const u = f.kind === "url" && safeUrl(v); return u ? el("a", { href: u, target: "_blank", rel: "noopener" }, "열어 보기") : el("span", {}, v); };
  const itemCard = (act, it, extra) => el("div", { class: "resp" }, el("b", { class: "who" }, it.who),
    act.fields.filter((f) => it.data[f.key]).map((f) => el("p", {}, act.fields.length > 1 && el("small", {}, f.label), value(f, it.data[f.key]))), extra);

  // 결과 화면. pub은 summarize의 결과입니다.
  function results(act, pub, src) {
    if (act.type === "quiz") return el("div", { class: "bars" }, act.items.map((it, i) => el("div", { class: "q" }, el("h4", {}, it.q),
      it.options.map((o, j) => { const n = pub.counts[i][j], p = pub.n ? Math.round((n / pub.n) * 100) : 0;
        return el("div", { class: "bar" + (it.answer === j ? " ok" : "") }, el("i", { style: `width:${p}%` }), el("span", {}, o, it.answer === j && el("em", {}, "정답")), el("b", {}, n + "명")); }))),
      act.explain && el("p", { class: "note" }, act.explain));
    if (act.type === "gallery") {
      const from = byId(act.from);
      const items = [...(src?.items || [])].sort((a, b) => (pub?.likes?.[b.id] || 0) - (pub?.likes?.[a.id] || 0));
      return items.length ? el("div", { class: "resps" }, items.map((it) => itemCard(from, it, [el("p", { class: "like" }, "좋아요 " + (pub?.likes?.[it.id] || 0)), (pub?.notes?.[it.id] || []).map((t) => el("p", { class: "fb" }, t))]))) : el("p", { class: "note" }, "아직 올라온 작품이 없어요.");
    }
    return pub.items.length ? el("div", { class: "resps" }, pub.items.map((it) => itemCard(act, it))) : el("p", { class: "note" }, "아직 낸 사람이 없어요.");
  }

  // 학생 활동 칸. 반환값의 update(session)로 마감 상태를, stop()으로 정리합니다.
  async function mount(host, act, ctx) {
    const { db, who } = ctx;
    const key = `draft:${STORE.demo ? "demo" : "fb"}:${STORE.cls}:${db.uid}:${act.id}`;
    const draft = { get: () => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }, set: (v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} } };
    const saved = await db.getMine(act.id).catch(() => null);
    let data = draft.get() || saved?.data || {}, closed = false, dirty = false;
    const msg = el("p", { class: "note", role: "status" }, saved ? "제출했어요. 고쳐서 다시 낼 수 있어요." : "");
    const shown = el("div", { class: "shown" });
    const body = el("form", { class: "act", onsubmit: (e) => { e.preventDefault(); send(); } });
    const btn = el("button", { class: "btn primary", type: "submit" }, saved ? "다시 제출하기" : "제출하기");
    const off = [];
    const set = (k, v) => { data = { ...data, [k]: v }; dirty = true; draft.set(data); };

    async function send() {
      if (closed) return toast("마감된 활동이에요.");
      if (act.type === "quiz" && act.items.some((_, i) => data["q" + i] == null)) return toast("아직 고르지 않은 문항이 있어요.");
      if (act.type === "form") {
        for (const f of act.fields) {
          const v = String(data[f.key] ?? "").trim();
          if (f.required && !v) return toast(`‘${f.label}’ 칸을 채워 주세요.`);
          if (f.kind === "url" && v && !safeUrl(v)) return toast("주소는 https://로 시작해야 해요.");
        }
        if (!act.fields.some((f) => String(data[f.key] ?? "").trim())) return toast("한 칸 이상 적어 주세요.");
      }
      btn.disabled = true;
      try { await db.saveMine(act.id, who, data); dirty = false; msg.textContent = "제출했어요. 고쳐서 다시 낼 수 있어요."; btn.textContent = "다시 제출하기"; }
      catch (e) { console.error(e); toast(errText(e)); }
      btn.disabled = closed;
    }

    if (act.type === "form") body.append(...act.fields.map((f, i) => {
      const id = `f-${act.id}-${i}`, p = { id, value: data[f.key] || "", maxlength: f.long ? 1500 : f.kind === "url" ? 500 : 300, placeholder: f.hint || "", oninput: (e) => set(f.key, e.target.value) };
      return el("div", { class: "field" }, el("label", { for: id }, f.label), f.long ? el("textarea", { ...p, rows: 5 }) : el("input", { ...p, type: "text", inputmode: f.kind === "url" ? "url" : null }));
    }));
    if (act.type === "quiz") body.append(...act.items.map((it, i) => el("fieldset", {}, el("legend", {}, `${i + 1}. ${it.q}`), it.options.map((o, j) => el("label", { class: "opt" },
      el("input", { type: "radio", name: `${act.id}-${i}`, checked: data["q" + i] === j, onchange: () => set("q" + i, j) }), el("span", {}, o))))));

    if (act.type === "gallery") {
      const from = byId(act.from), grid = el("div", { class: "resps" });
      body.append(grid);
      off.push(db.watchPub(act.from, (src) => {
        const items = src?.items || [];
        grid.replaceChildren(...(items.length ? items.map((it) => {
          const on = () => (data.likes || []).includes(it.id);
          const like = el("button", { type: "button", class: "btn small", "aria-pressed": String(on()), onclick: () => { set("likes", on() ? data.likes.filter((x) => x !== it.id) : [...(data.likes || []), it.id]); like.setAttribute("aria-pressed", String(on())); } }, "좋아요");
          return itemCard(from, it, el("div", { class: "fbk" }, like, el("input", { type: "text", maxlength: 100, "aria-label": `${it.who}에게 ${act.ask || "한 줄 피드백"}`, placeholder: act.ask || "한 줄 피드백", value: data.notes?.[it.id] || "", oninput: (e) => set("notes", { ...data.notes, [it.id]: e.target.value }) })));
        }) : [el("p", { class: "note" }, "강사가 작품을 공개하면 여기에 나타나요.")]));
      }));
    } else {
      off.push(db.watchPub(act.id, (pub) => shown.replaceChildren(...(pub ? [el("h3", {}, "함께 보기"), results(act, pub)] : []))));
    }
    host.replaceChildren(el("h2", {}, act.title), body, shown);
    body.append(btn, msg);
    return {
      update(s) { const c = !!s?.closed?.[act.id]; if (c === closed) return; closed = c; body.classList.toggle("closed", c); btn.disabled = c; msg.textContent = c ? (dirty ? "마감되었어요. 마지막에 고친 내용은 제출되지 않았어요." : "마감된 활동이에요.") : ""; },
      stop() { off.forEach((f) => f()); }
    };
  }
  window.ACTS = { acts, byId, summarize, results, mount };
})();
