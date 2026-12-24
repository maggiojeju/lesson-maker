// 선택한 내용으로 프롬프트와 체크리스트를 만듭니다.
(() => {
  const line = (k, v) => (v ? `- ${k}: ${v}\n` : "");
  const basics = (s) => line("대상", [s.grade, s.subject].filter(Boolean).join(" ")) + line("주제", s.topic) + line("학습 목표", s.goal) + line("수업 시간", s.time) + line("인원", s.people && s.people + "명");
  const acts = (s) => ACTIVITIES.filter((a) => s.acts?.includes(a.id)).map((a) => a.name).join(", ");
  const SAFE = "학생의 실명, 연락처, 성적은 예시로도 넣지 마세요.";
  const how = { chat: "고친 파일은 일부가 아니라 전체를 코드 블록 하나로 주세요.", folder: "이 폴더의 파일을 직접 고치고, 무엇을 바꿨는지 짧게 알려 주세요.", repo: "연결된 저장소의 파일을 직접 고치고, 무엇을 바꿨는지 짧게 알려 주세요." };

  const SCHEMA = `슬라이드 하나의 모양:
{ id: "영어소문자숫자", tone: "light|sand|dark", eyebrow: "작은 제목", title: "큰 제목", lead: "설명 한 문장", blocks: [...], act: {...} }

blocks에 쓸 수 있는 것:
{ cards: [{ tag, h, t, hot }] }  카드 2~4개, hot: true는 강조
{ flow: [{ tag, h, t, hot }] }  화살표로 이어진 흐름
{ steps: ["...", "..."] }  번호 순서
{ table: { head: [...], rows: [[...]] } }
{ prompt: "복사 버튼이 붙는 글" }  { say: "강조 문장" }  { note: "작은 글" }  { link: { text, url } }

act에 쓸 수 있는 것 (id는 서로 겹치지 않게):
{ id, type: "form", title, fields: [{ key, label, hint, required: true, long: true, kind: "url" }] }
{ id, type: "quiz", title, items: [{ q, options: [...], answer: 정답번호(0부터) }], explain }  answer를 빼면 투표
{ id, type: "gallery", title, from: "제출 활동의 id", ask: "한 줄 피드백" }`;

  const plan = (s, last) => ({ title: "수업 흐름 정리하기", why: "슬라이드나 수업 자료가 있으면 함께 첨부하세요.", text:
`수업에 쓸 웹앱을 만들려고 합니다. 코드는 아직 쓰지 말고 수업 흐름부터 정리해 주세요.

${basics(s)}${line("넣고 싶은 활동", acts(s))}${line("더 알려 줄 것", s.note)}
첨부한 자료가 있으면 그 내용을 기준으로 하고, 없는 내용은 지어내지 말고 물어봐 주세요.

1. 화면 순서를 번호로 정리해 주세요. 화면마다 제목과 핵심 문장 하나를 적습니다.
2. ${last}
3. 수업 시간에 비해 많거나 빠진 부분이 있으면 알려 주세요.` });

  const review = (s, extra) => ({ title: "점검하고 고치기", why: "직접 눌러 본 뒤, 고칠 점을 한 번에 하나씩 적으세요.", text:
`아래 순서로 점검하고, 문제가 있으면 고쳐 주세요.

1. 태블릿을 세로로 들었을 때와 노트북 화면에서 글자가 잘리거나 옆으로 밀리지 않는지
2. 버튼을 두 번 누르거나 새로고침해도 문제가 없는지
3. 사실, 수치, 정답이 맞는지. 확실하지 않은 것은 고치지 말고 목록으로 알려 주세요.
${extra}
고칠 점: [여기에 한 가지를 적으세요]

${how[s.ai]}` });

  function prompts(s) {
    const name = s.repo || "my-lesson";
    if (s.type === "D") return [
      plan(s, "학생이 활동하는 화면은 표로 정리해 주세요. 열은 화면 번호, 활동 종류(글 제출, 퀴즈, 투표, 링크 제출, 갤러리), 학생이 하는 일, 저장되는 내용입니다."),
      { title: "수업 내용 넣기", why: s.ai === "chat" ? "받은 코드로 템플릿의 js/content.js 전체를 바꿉니다." : "템플릿 폴더나 GitHub 저장소를 연 상태에서 보내세요.", text:
`정리한 수업 흐름으로 실시간 수업 웹앱 템플릿의 내용을 바꿔 주세요. 고칠 파일은 js/content.js 하나입니다. 다른 파일은 고치지 마세요.

${basics(s)}
파일은 window.LESSON = { title: "수업 제목", short: "짧은 제목", slides: [ ... ] }; 모양입니다.

${SCHEMA}

지킬 것:
- 한 화면에는 한 가지 내용만 넣고, 문장은 짧게 씁니다.
- 글 안에서 강조는 **굵게**로만 합니다. HTML 태그는 쓰지 않습니다.
- 위에 없는 모양은 만들지 않습니다. 필요하면 코드에 넣지 말고 따로 알려 주세요.
- ${SAFE}

${how[s.ai]}` },
      review(s, "4. js/content.js의 모든 id가 서로 겹치지 않고, 갤러리의 from이 실제 제출 활동의 id인지\n"),
      ...(s.ai === "chat" ? [] : [deploy(s, name)])
    ];
    if (s.type === "C") return [
      plan(s, "학생이 입력할 항목을 표로 정리해 주세요. 열은 항목 이름, 입력 방법(글, 숫자, 목록에서 선택), 필수 여부입니다."),
      { title: "Apps Script 코드 받기", why: "구글 시트에서 확장 프로그램 → Apps Script를 열고 붙여 넣습니다.", text:
`정리한 내용으로 구글 Apps Script 웹앱을 만들어 주세요. 구글 시트에 붙어 있는 스크립트입니다.

${basics(s)}
- Code.gs와 index.html로 나눠서 파일마다 전체 코드를 주세요.
- 제출하면 이 스프레드시트의 ‘응답’ 시트에 제출 시각과 함께 한 줄씩 저장합니다. 시트가 없으면 제목 줄과 함께 만듭니다.
- 여러 학생이 동시에 제출해도 빠지지 않도록 LockService를 씁니다.
- =, +, -, @로 시작하는 입력은 수식으로 실행되지 않게 글자로 저장합니다.
- 제출 중에는 버튼을 잠그고, 저장되면 ‘제출 완료’를 보여 줍니다. 실패하면 입력한 내용을 지우지 말고 다시 누르게 합니다.
- 다른 학생의 응답은 학생 화면에 보이지 않게 합니다.
- 노트북, 데스크탑, 태블릿에서 쓰기 편하게, 글자와 버튼은 크게, 한국어로 만듭니다.
- ${SAFE}

마지막에 배포 방법을 순서대로 알려 주세요.` },
      { title: "오류 해결하기", why: "오류 메시지를 그대로 붙여 넣으세요.", text:
`Apps Script 웹앱에서 아래 문제가 생겼습니다. 원인을 쉬운 말로 설명하고, 고친 파일 전체를 다시 주세요. 새 버전으로 배포하는 방법도 알려 주세요.

한 일: [무엇을 눌렀는지]
오류 메시지: [그대로 붙여 넣기]` }];
    const file = s.type === "A";
    return [
      plan(s, "사용하는 사람이 누르거나 바꾸는 것을 표로 정리해 주세요. 열은 화면 번호, 누르는 것, 일어나는 일입니다."),
      { title: file ? "HTML 파일 만들기" : "웹앱 만들기", why: file ? "받은 코드를 index.html로 저장해 더블클릭하면 열립니다." : "받은 파일을 한 폴더에 모읍니다.", text:
`정리한 내용으로 ${file ? "교실 화면에 띄울 웹페이지" : "학생이 각자 기기로 여는 웹앱"}을 만들어 주세요.

${basics(s)}
- ${file ? "index.html 파일 하나에 모두 넣습니다. 더블클릭으로 열어도 작동해야 합니다." : "index.html 하나로 만들고, 설치나 빌드가 필요한 도구는 쓰지 않습니다."}
- ${file ? "교실 뒤에서도 보이도록 글자와 버튼을 크게 합니다." : "노트북, 데스크탑, 태블릿에서 모두 쓰기 편하게 만듭니다."}
- 서버나 데이터베이스는 쓰지 않습니다. ${file ? "설정은" : "진행 기록은"} 이 기기의 브라우저에만 저장하고, 지우는 버튼을 둡니다.
- 자주 바꿀 내용(문항, 이름, 숫자)은 코드 맨 위에 모으고 설명을 붙입니다.
- 화면은 한국어로 합니다. ${SAFE}

${how[s.ai]}` },
      review(s, file ? "4. 인터넷이 끊겨도 핵심 기능이 되는지\n" : "4. 처음 온 학생이 설명 없이 시작할 수 있는지\n"),
      ...(file || s.ai === "chat" ? [] : [deploy(s, name)])
    ];
  }
  function deploy(s, name) {
    const h = HOSTS.find((x) => x.id === s.host).name;
    const D = s.type === "D";
    return { title: "인터넷에 올리기 맡기기", why: "AI가 실행하려는 명령을 읽어 보고 허용하세요.", text:
`이 웹앱을 ${h}에 배포해 주세요. 이름은 ${name}입니다.

- 빌드 과정이 없는 정적 웹앱입니다. 폴더의 맨 위를 그대로 올리면 됩니다.
${D ? "- js/config.js에 Firebase 설정이 들어 있는지 먼저 확인하고, 비어 있으면 멈추고 알려 주세요.\n- firestore.rules의 내용은 느슨하게 바꾸지 마세요. 규칙을 게시하기 전에 저에게 물어봐 주세요.\n" : ""}- 저장소에 비밀번호, 학생 명단, 이메일이 들어 있지 않은지 확인해 주세요.
- 제가 직접 눌러야 하는 단계가 있으면 거기서 멈추고 순서대로 알려 주세요.
- 끝나면 접속 주소를 알려 주고, 다음에 고칠 때 어떻게 다시 배포하는지 한 줄로 적어 주세요.` };
  }

  const FB = "https://console.firebase.google.com/";
  function checklist(s) {
    const L = [], add = (group, id, t, d, link) => L.push({ group, id: s.type + id, t, d, link });
    const D = s.type === "D", name = s.repo || "my-lesson", p = s.fb?.projectId, fb = (x) => (p ? `${FB}project/${encodeURIComponent(p)}/${x}` : FB);
    if (D) add("준비", "tpl", "템플릿 내려받기", "압축을 풀고 demo.html을 더블클릭하면 강사와 학생 화면을 함께 볼 수 있습니다.", ["템플릿 받기", "template-live.zip"]);
    if (D) add("준비", "content", "수업 내용 넣기", "2번 프롬프트로 js/content.js를 바꾸고 demo.html로 확인합니다.");
    if (s.type === "A") {
      add("완성하기", "save", "index.html로 저장하기", "메모장에 코드를 붙여 넣고 파일 이름을 index.html로 저장합니다.");
      add("완성하기", "open", "교실 컴퓨터에서 열어 보기", "수업할 컴퓨터에서 더블클릭해 글자 크기와 소리를 확인합니다.");
    }
    if (s.type === "C") {
      add("시트와 코드", "sheet", "새 구글 시트 만들기", "시트에서 확장 프로그램 → Apps Script를 엽니다.", ["구글 시트", "https://sheets.new"]);
      add("시트와 코드", "code", "코드 붙여 넣기", "Code.gs를 바꾸고, + → HTML로 index 파일을 추가해 붙여 넣은 뒤 저장합니다.");
      add("학생이 들어올 주소 만들기", "dep", "주소 만들기", "오른쪽 위 ‘배포’ → ‘새 배포’ → ‘웹 앱’을 누르면 학생이 들어올 주소가 생깁니다. 실행 계정은 ‘나’로 합니다. 학생이 로그인하지 않으면 액세스 권한을 ‘모든 사용자’로 합니다.");
      add("학생이 들어올 주소 만들기", "try", "시험 제출하기", "로그인하지 않은 창에서 제출하고 시트에 한 줄이 생기는지 봅니다. 코드를 고친 뒤에는 ‘배포’ → ‘배포 관리’에서 새 버전으로 바꿔야 학생에게 보입니다.");
      add("학생이 들어올 주소 만들기", "many", "동시에 제출해 보기", "한 계정으로 동시에 실행되는 스크립트는 30개까지입니다. 인원이 많으면 모둠별로 나눠 제출하게 합니다.");
    }
    if (D || s.type === "B") {
      const G = "인터넷에 올리기";
      if (s.host === "pages") {
        add(G, "repo", "GitHub 저장소 만들기", `저장소는 웹앱 파일을 담는 온라인 폴더입니다. 이름은 ${name}, Public(공개)으로 만듭니다.`, ["새 저장소", "https://github.com/new?name=" + encodeURIComponent(name)]);
        if (s.ai !== "repo") add(G, "up", "파일 올리기", "Add file → Upload files에 폴더 안의 파일을 모두 끌어다 놓고 Commit(저장)을 누릅니다.");
        add(G, "pages", "학생이 들어올 주소 켜기", "Settings → Pages에서 Branch를 main으로 고르고 Save를 누릅니다. 1~2분 뒤 주소가 나옵니다.");
      }
      if (s.host === "netlify") add(G, "drop", "Netlify에 폴더 올리기", "폴더를 끌어다 놓고 가입하면 주소가 유지됩니다. 고칠 때는 새로 만들지 말고 그 프로젝트의 Deploys 화면에 다시 놓습니다.", ["Netlify Drop", "https://app.netlify.com/drop"]);
      if (s.host === "vercel") add(G, "drop", "Vercel에 폴더 올리기", "로그인한 뒤 폴더를 놓고 이름을 정합니다. 고칠 때는 그 프로젝트 화면에 폴더를 다시 놓습니다. 강사료를 받는 수업이면 요금제 조건을 먼저 확인하세요.", ["Vercel Drop", "https://vercel.com/drop"]);
      if (s.host === "firebase") add(G, "host", "Firebase Hosting에 올리기", `PC에 Node.js를 설치하고 템플릿 폴더에서 npx firebase-tools login, 이어서 npx firebase-tools deploy --only hosting --project 프로젝트ID 를 실행합니다.${D ? "" : " 처음에는 npx firebase-tools init hosting이 필요합니다."}`, ["Node.js", "https://nodejs.org/"]);
    }
    if (D) {
      const G = "학생이 낸 것을 모으는 곳(Firebase) 연결하기", dom = HOSTS.find((h) => h.id === s.host).domain(name);
      add(G, "proj", "프로젝트 만들기", "수업마다 따로 만들면 무료 사용량과 데이터가 섞이지 않습니다.", ["Firebase 콘솔", FB]);
      add(G, "cfg", "내 웹앱과 이어 주기", "프로젝트 설정 → 내 앱에서 웹 앱을 등록하고, firebaseConfig 값을 아래 칸에 붙여 넣습니다.", ["프로젝트 설정", fb("settings/general")]);
      add(G, "auth", "로그인 방법 켜기", "Authentication → 로그인 방법에서 익명과 Google을 켭니다.", ["로그인 방법", fb("authentication/providers")]);
      if (s.host !== "firebase") add(G, "dom", "내 웹앱 주소 허용하기", `Authentication → 설정 → 승인된 도메인에 ${dom} 을 추가합니다. 실제 웹앱 주소와 같은지 확인하세요.`, ["도메인 설정", fb("authentication/settings")]);
      add(G, "store", "응답을 담을 곳 만들기", "Firestore Database를 만듭니다. 위치는 서울(asia-northeast3), 프로덕션 모드로 만듭니다.", ["Firestore", fb("firestore")]);
      add(G, "rules", "남의 응답을 못 보게 막기", "보안 규칙을 넣는 단계입니다. 규칙 탭의 내용을 모두 지우고 아래에서 복사한 규칙을 붙여 넣은 뒤 게시합니다.", ["Firestore", fb("firestore")]);
      add(G, "admin", "강사 등록하기", "데이터 탭에서 admins 컬렉션을 만들고, 문서 ID를 내 Google 이메일로 합니다. 필드는 on, 값은 true로 하나 넣습니다.");
    }
    if (s.type !== "A") add("수업 전후", "reh", "기기 두 대로 리허설하기", D ? "강사 화면은 노트북, 학생 화면은 태블릿이나 다른 컴퓨터로 열어 입장, 제출, 새로고침을 해 봅니다." : "태블릿과 노트북에서 처음부터 끝까지 해 봅니다.");
    add("수업 전후", "fact", "내용 확인하기", "수치, 정답, 용어를 직접 확인합니다. AI가 쓴 내용에는 그럴듯한 오류가 있을 수 있습니다.");
    if (D) add("수업 전후", "clean", "수업 뒤 정리하기", "강사 화면의 도구 탭에서 응답을 내려받고, 모두 지우고, 잠금 규칙을 게시합니다.");
    if (s.type === "C") add("수업 전후", "clean", "수업 뒤 정리하기", "배포 관리에서 배포를 보관 처리하고, 필요 없는 응답은 시트에서 지웁니다.");
    return L;
  }

  // firebaseConfig를 실행하지 않고 글자로만 읽습니다.
  function parseConfig(text) {
    const o = {};
    for (const k of ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"]) {
      const m = text.match(new RegExp(`["']?\\b${k}\\b["']?\\s*:\\s*["'\`]([^"'\`\\n]+)["'\`]`));
      if (m) o[k] = m[1].trim();
    }
    return { cfg: o, missing: ["apiKey", "authDomain", "projectId", "appId"].filter((k) => !o[k]) };
  }
  const classes = (s) => {
    const names = String(s.classes || "").split(",").map((x) => x.trim()).filter(Boolean);
    return (names.length ? names : ["1반"]).map((name, i) => ({ id: "c" + (i + 1), name }));
  };
  const configJs = (s) => `// 웹앱 생성기에서 만든 설정입니다. js/config.js 전체를 이 내용으로 바꿉니다.
// 이 값은 공개되어도 되는 식별자입니다. 데이터는 firestore.rules가 지킵니다.
window.FIREBASE_CONFIG = ${JSON.stringify(s.fb || {}, null, 2)};

// 학생 주소 끝의 ?c=반ID 로 구분합니다.
window.CLASSES = ${JSON.stringify(classes(s), null, 2)};

// 입장할 때 받는 것: "no"(번호만) 또는 "nick"(별명)
window.JOIN = ${JSON.stringify(s.join)};
`;
  window.MAKE = { prompts, checklist, parseConfig, configJs };
})();
