// 화면을 그리는 도구와 슬라이드 모양
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "value" || k === "checked" || k === "disabled") n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...kids.flat(9).filter((x) => x != null && x !== false).map((x) => (x instanceof Node ? x : String(x))));
    return n;
  }
  // **굵게** 와 줄바꿈만 바꿉니다. 나머지는 모두 글자로 다룹니다.
  const rich = (t) => String(t ?? "").split("\n").flatMap((line, i) => [i ? el("br") : null,
    ...line.split(/\*\*(.+?)\*\*/).map((x, j) => (j % 2 ? el("b", {}, x) : x))]);
  const safeUrl = (u) => { try { const x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) ? x.href : null; } catch { return null; } };

  let timer;
  function toast(msg) {
    let t = $("#toast"); if (!t) document.body.append((t = el("div", { id: "toast", role: "status" })));
    t.textContent = msg; t.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), 3200);
  }
  const errText = (e) => {
    const c = String(e?.code || e?.message || e);
    if (c.includes("closed") || c.includes("permission-denied")) return "저장하지 못했어요. 마감되었거나 권한이 없습니다.";
    if (c.includes("resource-exhausted")) return "오늘 쓸 수 있는 무료 사용량을 넘었어요.";
    if (c.includes("unauthorized-domain")) return "Firebase의 승인된 도메인에 이 주소를 추가해 주세요.";
    if (c.includes("operation-not-allowed") || c.includes("configuration-not-found")) return "Firebase에서 익명 로그인과 Google 로그인을 켜 주세요.";
    return "연결하지 못했어요. 인터넷을 확인하고 새로고침해 주세요.";
  };
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const a = el("textarea", { value: text }); document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
    toast("복사했어요");
  }

  const card = (c) => el("div", { class: "card" + (c.hot ? " hot" : "") }, c.tag && el("span", { class: "tag" }, c.tag), el("h3", {}, rich(c.h)), c.t && el("p", {}, rich(c.t)));
  const table = (t) => el("div", { class: "tbl" }, el("table", {},
    el("thead", {}, el("tr", {}, t.head.map((h) => el("th", {}, h)))),
    el("tbody", {}, t.rows.map((r) => el("tr", {}, r.map((c) => el("td", {}, rich(c))))))));
  const BLOCK = {
    cards: (v) => el("div", { class: "cards n" + v.length }, v.map(card)),
    flow: (v) => el("div", { class: "flow" }, v.map((c, i) => [i ? el("span", { class: "arrow", "aria-hidden": "true" }, "→") : null, card(c)])),
    steps: (v) => el("ol", { class: "steps" }, v.map((s) => el("li", {}, el("span", {}, rich(s))))),
    table,
    prompt: (v) => el("div", { class: "prompt" }, el("p", {}, v), el("button", { class: "btn small", onclick: () => copy(v) }, "프롬프트 복사")),
    say: (v) => el("p", { class: "say" }, rich(v)),
    note: (v) => el("p", { class: "note" }, rich(v)),
    link: (v) => el("p", {}, el("a", { class: "btn small", href: safeUrl(v.url), target: "_blank", rel: "noopener" }, v.text))
  };
  const slide = (s) => el("article", { class: "slide " + (s.tone || "light") }, el("div", { class: "in" },
    s.eyebrow && el("p", { class: "eyebrow" }, s.eyebrow), el("h1", {}, rich(s.title)), s.lead && el("p", { class: "lead" }, rich(s.lead)),
    (s.blocks || []).map((b) => { const k = Object.keys(b)[0]; return BLOCK[k] ? BLOCK[k](b[k]) : null; })));

  const demoBar = () => STORE.demo && el("p", { class: "demo" }, "데모 모드입니다. 같은 브라우저의 탭끼리만 연결됩니다.");
  window.UI = { $, el, rich, safeUrl, toast, errText, copy, slide, demoBar };
})();
