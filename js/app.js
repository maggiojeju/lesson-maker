(() => {
  const $ = (s) => document.querySelector(s);
  function el(tag, a = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(a || {})) { if (v == null || v === false) continue; if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (["value", "checked", "disabled"].includes(k)) n[k] = v; else n.setAttribute(k, v === true ? "" : v); }
    n.append(...kids.flat(9).filter((x) => x != null && x !== false).map((x) => (x instanceof Node ? x : String(x)))); return n;
  }
  const KEY = "lesson-maker-v1", BLANK = { step: 0, acts: ["quiz", "form"], join: "no", ai: "chat", host: "pages", done: {} };
  let s = { ...BLANK };
  try { s = { ...BLANK, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  const set = (p, redraw = true) => { s = { ...s, ...p }; save(); if (redraw) draw(); };
  const STEPS = ["수업 모습", "수업 정보", "만들 도구", "AI에 보낼 글", "마무리"];

  let timer;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), 2600); }
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); } catch { const a = el("textarea", { value: t }); document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
    toast("복사했어요");
  }
  function download(name, text) { const u = URL.createObjectURL(new Blob([text], { type: "text/plain" })); el("a", { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

  function guess() { if (s.q1 === "no") return "A"; if (s.q1 && s.q2 === "no") return "B"; if (s.q1 && s.q2 && s.q3) return s.q3 === "yes" ? "D" : "C"; return null; }
  function answer(k, v) {
    const p = { [k]: v }; if (k === "q1" && v === "no") p.q2 = p.q3 = null; if (k === "q2" && v === "no") p.q3 = null;
    s = { ...s, ...p }; set({ type: guess() });
  }
  const radios = (name, items, val, on) => el("div", { class: "opts" }, items.map((o) => el("label", { class: "opt" }, el("input", { type: "radio", name, id: `${name}-${o.id}`, checked: val === o.id, onchange: () => on(o.id) }), el("span", {}, el("b", {}, o.name), o.t && el("small", {}, o.t)))));
  const field = (k, label, hint, big) => el("div", { class: "field" }, el("label", { for: k }, label), el(big ? "textarea" : "input", { id: k, value: s[k] || "", placeholder: hint, maxlength: big ? 600 : 120, rows: big ? 3 : null, oninput: (e) => set({ [k]: e.target.value }, false) }));

  const VIEW = [
    () => {
      const show = QUESTIONS.filter((_, i) => i === 0 || (i === 1 && s.q1 === "yes") || (i === 2 && s.q1 === "yes" && s.q2 === "yes"));
      return [el("h1", {}, "수업에서 어떻게 쓰나요?"), el("p", { class: "lead" }, "질문에 답하면 알맞은 방식을 골라 드립니다. 컴퓨터 용어는 몰라도 됩니다."),
        show.map((q) => el("fieldset", {}, el("legend", {}, q.q), el("div", { class: "yn" }, ["yes", "no"].map((v) => el("button", { type: "button", id: `${q.key}-${v}`, class: "pick", "aria-pressed": String(s[q.key] === v), onclick: () => answer(q.key, v) }, q[v]))))),
        el("div", { class: "types", role: "group", "aria-label": "만들 수 있는 도구" }, Object.entries(TYPES).map(([k, t]) => el("button", { type: "button", id: "type-" + k, class: "type", "aria-pressed": String(s.type === k), onclick: () => set({ type: k }) },
          el("b", {}, t.name), el("span", {}, "예: " + t.ex), el("small", {}, el("i", {}, "여는 방법"), t.open), el("small", {}, el("i", {}, "학생이 쓴 내용"), t.data)))),
        s.type ? el("div", { class: "tpl", id: "how" }, el("h2", {}, "이렇게 만들어요"), el("p", {}, TYPES[s.type].how), el("small", {}, "AI에게 말할 때 쓰는 이름: " + TYPES[s.type].tech)) : el("p", { class: "hint" }, "질문에 답하지 않고 원하는 카드를 바로 눌러도 됩니다.")];
    },
    () => [el("h1", {}, "어떤 수업인가요?"), el("p", { class: "lead" }, "아는 것만 적어도 됩니다. 적은 내용은 이 브라우저에만 저장됩니다."),
      el("div", { class: "grid" }, field("grade", "학년이나 대상", "예: 초등학교 5학년"), field("subject", "과목", "예: 과학"), field("time", "수업 시간", "예: 40분 2차시"), field("people", "인원", "예: 28")),
      field("topic", "주제", "예: 태양계 행성의 특징"), field("goal", "학습 목표", "예: 행성의 크기와 거리를 비교해 설명할 수 있다", true),
      s.type === "D" && [el("fieldset", {}, el("legend", {}, "넣고 싶은 활동"), el("div", { class: "opts" }, ACTIVITIES.map((a) => el("label", { class: "opt" }, el("input", { type: "checkbox", id: "act-" + a.id, checked: s.acts.includes(a.id), onchange: (e) => set({ acts: e.target.checked ? [...s.acts, a.id] : s.acts.filter((x) => x !== a.id) }, false) }), el("span", {}, el("b", {}, a.name), el("small", {}, a.t)))))),
        field("classes", "반 이름", "쉼표로 구분합니다. 예: 3학년 1반, 3학년 2반"),
        el("fieldset", {}, el("legend", {}, "학생이 입장할 때 적는 것"), radios("join", [{ id: "no", name: "번호만", t: "학교 수업에 알맞습니다." }, { id: "nick", name: "별명", t: "연수나 여러 기관이 모인 수업에 알맞습니다." }], s.join, (v) => set({ join: v }, false)))],
      field("note", "더 알려 줄 것", "예: 학교 태블릿을 씁니다. 색은 파란색 계열로", true)],
    () => {
      const host = s.type === "B" || s.type === "D";
      return [el("h1", {}, "무엇으로 만드나요?"), el("p", { class: "lead" }, "고른 것에 맞춰 AI에 보낼 글과 준비 순서가 달라집니다."),
        el("fieldset", {}, el("legend", {}, "어떤 AI를 쓰나요?"), radios("ai", AIS, s.ai, (v) => set({ ai: v }, false))),
        host && el("fieldset", {}, el("legend", {}, "웹앱을 어디에 올릴까요?"), el("p", { class: "hint" }, "학생이 링크로 들어오려면 웹앱을 인터넷에 올려야 합니다. 잘 모르겠으면 GitHub Pages를 고르세요."), radios("host", HOSTS, s.host, (v) => set({ host: v }, false))),
        host && el("div", { class: "field" }, el("label", { for: "repo" }, "주소에 쓸 이름"), el("input", { id: "repo", value: s.repo || "", placeholder: "예: solar-system", maxlength: 60, autocapitalize: "off", oninput: (e) => set({ repo: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") }, false), onchange: () => draw() }), el("small", {}, "영어 소문자, 숫자, 붙임표만 쓸 수 있습니다."))];
    },
    () => {
      const list = MAKE.prompts(s);
      return [el("h1", {}, "순서대로 AI에 보내세요"), el("p", { class: "lead" }, "AI에게 부탁하는 글(프롬프트)입니다. 같은 대화에서 하나씩 보내고, 결과를 확인한 다음 넘어갑니다."),
        s.type === "D" && templateBox(),
        el("ol", { class: "prompts" }, list.map((p, i) => el("li", {}, el("div", { class: "ph" }, el("h2", {}, p.title), el("button", { class: "btn primary", id: "copy-" + i, onclick: () => copy(p.text) }, "복사")), el("p", { class: "hint" }, p.why), el("pre", {}, p.text)))),
        el("button", { class: "btn", id: "dl", onclick: () => download("프롬프트.txt", list.map((p, i) => `[${i + 1}. ${p.title}]\n\n${p.text}`).join("\n\n\n")) }, "모두 파일로 받기")];
    },
    () => {
      const L = MAKE.checklist(s), n = L.filter((x) => s.done[x.id]).length;
      return [el("h1", {}, "하나씩 확인하며 마무리하세요"), el("p", { class: "lead", id: "prog" }, `${L.length}개 중 ${n}개를 마쳤습니다.`), el("div", { class: "meter" }, el("i", { style: `width:${(n / L.length) * 100}%` })),
        [...new Set(L.map((x) => x.group))].map((g) => el("section", { class: "grp" }, el("h2", {}, g), el("ul", {}, L.filter((x) => x.group === g).map((x) => el("li", {},
          el("label", {}, el("input", { type: "checkbox", id: "ck-" + x.id, checked: !!s.done[x.id], onchange: (e) => set({ done: { ...s.done, [x.id]: e.target.checked } }) }), el("span", {}, el("b", {}, x.t), el("small", {}, x.d))),
          x.link && el("a", { class: "btn small", href: x.link[1], target: /^https/.test(x.link[1]) ? "_blank" : null, rel: "noopener", download: x.link[1].endsWith(".zip") ? "" : null }, x.link[0]),
          x.id === "Dcfg" && configBox(), x.id === "Drules" && el("button", { class: "btn small", id: "copy-rules", onclick: () => copy(window.RULES) }, "규칙 복사"))))))];
    }
  ];
  const templateBox = () => el("div", { class: "tpl" }, el("div", {}, el("h2", {}, "미리 만들어 둔 틀(템플릿)"), el("p", {}, "화면 연결, 제출, 결과 공개가 이미 들어 있습니다. AI에게는 수업 내용만 맡기면 됩니다.")),
    el("div", { class: "row" }, el("a", { class: "btn", href: "template/demo.html", target: "_blank" }, "미리 보기"), el("a", { class: "btn", href: "template-live.zip", download: "" }, "템플릿 받기"), SITE.templateRepo && el("a", { class: "btn", href: SITE.templateRepo + "/generate", target: "_blank", rel: "noopener" }, "GitHub로 복사하기")));
  function configBox() {
    const msg = el("p", { class: "hint", role: "status", id: "cfg-msg" });
    const out = el("div", { class: "row" });
    const show = () => { const ok = s.fb?.apiKey; msg.textContent = ok ? `프로젝트 ${s.fb.projectId}의 설정을 읽었습니다. 받은 파일로 템플릿의 js/config.js를 바꾸세요.` : msg.textContent;
      out.replaceChildren(...(ok ? [el("button", { class: "btn small primary", id: "cfg-dl", onclick: () => download("config.js", MAKE.configJs(s)) }, "config.js 받기"), el("button", { class: "btn small", onclick: () => copy(MAKE.configJs(s)) }, "내용 복사")] : [])); };
    const ta = el("textarea", { id: "cfg", rows: 4, spellcheck: "false", "aria-label": "firebaseConfig 값", placeholder: 'const firebaseConfig = { apiKey: "...", ... };', oninput: () => {
      const { cfg, missing } = MAKE.parseConfig(ta.value);
      if (missing.length) { set({ fb: null }, false); msg.textContent = ta.value.trim() ? `빠진 값이 있어요: ${missing.join(", ")}. 콘솔에서 firebaseConfig 전체를 복사했는지 확인하세요.` : ""; } else set({ fb: cfg }, false);
      show();
    } });
    show(); return el("div", { class: "cfg" }, ta, msg, out);
  }

  function draw() {
    if (s.step > 0 && !s.type) s.step = 0;
    const id = document.activeElement?.id;
    $("#steps").replaceChildren(...STEPS.map((t, i) => el("button", { type: "button", id: "step-" + i, "aria-current": i === s.step ? "step" : null, disabled: i > 0 && !s.type, onclick: () => move(i) }, el("b", {}, i + 1), t)));
    $("#view").replaceChildren(...VIEW[s.step]().flat(9).filter(Boolean));
    $("#back").hidden = s.step === 0; const nx = $("#next"); nx.hidden = s.step === STEPS.length - 1; nx.disabled = !s.type; nx.textContent = s.step === 0 && !s.type ? "위에서 하나를 골라 주세요" : `다음: ${STEPS[s.step + 1] || ""}`;
    $("#picked").textContent = s.type ? TYPES[s.type].name : "";
    if (id) document.getElementById(id)?.focus({ preventScroll: true });
  }
  function move(i) { set({ step: i }); scrollTo(0, 0); }
  $("#back").onclick = () => move(s.step - 1); $("#next").onclick = () => move(s.step + 1);
  let armed = 0;
  $("#reset").onclick = (e) => { if (Date.now() - armed > 4000) { armed = Date.now(); e.target.textContent = "한 번 더 누르면 지웁니다"; setTimeout(() => (e.target.textContent = "처음부터"), 4000); return; } armed = 0; s = { ...BLANK, done: {} }; save(); e.target.textContent = "처음부터"; draw(); };
  draw();
})();
