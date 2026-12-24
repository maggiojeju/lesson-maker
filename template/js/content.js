// ===== 수업 내용 =====
// 수업을 바꿀 때는 이 파일만 고치면 됩니다. 쓸 수 있는 모양은 README의 '수업 내용 고치기'에 있습니다.
// 글 안에서 **굵게** 표시할 수 있습니다. HTML 태그는 글자로만 보입니다.
window.LESSON = {
  title: "바이브코딩으로 나만의 수업 도구 만들기",
  short: "수업 도구 만들기",
  slides: [
    { id: "cover", tone: "dark", eyebrow: "교원 연수 · 2시간", title: "바이브코딩으로\n나만의 수업 도구 만들기",
      lead: "말로 설명하고, 직접 만들어 봅니다" },

    { id: "goals", eyebrow: "연수 목표", title: "오늘이 끝나면 할 수 있는 것",
      blocks: [{ cards: [
        { h: "이해한다", t: "바이브코딩이 무엇이고, 왜 지금 교실에서 쓸 만한지 설명할 수 있다." },
        { h: "만든다", t: "말로 설명해 나만의 대시보드와, 데이터가 저장되는 신청서 웹앱을 만든다." },
        { h: "공개하고 고른다", t: "만든 결과물을 고정 주소로 배포하고, 필요에 맞는 도구를 고를 수 있다." }] }] },

    { id: "plan", eyebrow: "진행 흐름 · 120분", title: "이론은 짧게, 실습은 길게",
      blocks: [{ table: { head: ["시간", "단계", "내용"], rows: [
        ["0~10분", "열기", "입장, 경험 나누기, 오늘의 목표"],
        ["10~30분", "이해 1", "정의와 등장 배경, 쓸까 만들까"],
        ["30~55분", "실습 1", "프롬프트 공식, 나만의 대시보드"],
        ["55~60분", "쉼", "휴식, 체크포인트 퀴즈"],
        ["60~70분", "이해 2", "저장의 의미, 도구별 차이"],
        ["70~88분", "실습 2", "Apps Script로 동아리 신청서"],
        ["88~110분", "실습 3", "GitHub Pages로 고정 주소 만들기"],
        ["110~120분", "나눔", "갤러리, 피드백, 정리"]] } }] },

    { id: "ice", tone: "sand", eyebrow: "열기", title: "선생님의 경험을 들려주세요",
      lead: "생각나는 것만 적어도 됩니다.",
      act: { id: "ice", type: "form", title: "경험 나누기", fields: [
        { key: "made", label: "직접 만들어 본 프로그램이나 웹앱이 있나요?", hint: "있다면 어떤 것이었는지 한 줄로" },
        { key: "tool", label: "그때 사용한 도구는 무엇이었나요?", hint: "예: 구글 설문, 스크래치, ChatGPT, Gemini" },
        { key: "good", label: "다른 선생님이 만든 것 중 좋았던 사례는?" },
        { key: "wish", label: "만들고 싶었던 수업 도구가 있었나요?", hint: "이런 게 있으면 좋겠다 싶었던 것" }] } },

    { id: "shift", tone: "dark", eyebrow: "오늘의 목표", title: "질문이 바뀌면 성공입니다",
      blocks: [{ flow: [
        { tag: "지금까지", h: "“○○ 할 수 있는 도구가 있나요?”" },
        { tag: "오늘부터", h: "“○○ 할 수 있는 웹앱을 어떻게 만들지?”", hot: true }] }] },

    { id: "what", tone: "dark", eyebrow: "이해 1 · 바이브코딩이란", title: "말로 설명하면, AI가 만든다",
      lead: "코드를 한 줄씩 직접 쓰는 대신, 만들고 싶은 것을 **일상 언어로 설명**하고 AI가 만든 결과를 보며 **대화로 고쳐 나가는** 개발 방식",
      blocks: [{ flow: [{ h: "설명한다" }, { h: "AI가 만든다" }, { h: "확인한다" }, { h: "말로 고친다", hot: true }] },
        { note: "2025년 2월 안드레이 카파시가 처음 이름 붙인 말 · 콜린스 사전 ‘2025 올해의 단어’" }] },

    { id: "why", eyebrow: "이해 1 · 등장 배경", title: "ChatGPT는 2022년인데, 왜 붐은 2025년일까?",
      blocks: [{ cards: [
        { tag: "2022.11", h: "물어보면 답한다", t: "코드 조각을 알려 줌. 복사, 실행, 오류 해결은 사람 몫" },
        { tag: "2023", h: "옆에서 거든다", t: "개발 프로그램 안에서 다음 줄을 추천. 여전히 개발자용" },
        { tag: "2024", h: "바로 보여 준다", t: "만든 화면이 채팅 옆에서 즉시 실행되는 미리보기 등장" },
        { tag: "2025", h: "스스로 만들고 고친다", t: "AI가 파일을 만들고 실행하고 오류까지 수정", hot: true }] },
        { note: "개발 방식의 흐름 출처: Sourcegraph(2025)" }] },

    { id: "phet", eyebrow: "이해 1 · 기존 자료 둘러보기", title: "PhET 시뮬레이션: 잘 만든 자료의 기준",
      lead: "콜로라도 대학교가 만든 무료 과학·수학 시뮬레이션 모음",
      blocks: [{ cards: [
        { h: "좋은 점", t: "검증된 내용, 직접 조작하며 탐구, 무료" },
        { h: "아쉬운 점", t: "교육과정·차시와 딱 맞지 않을 때가 많고, 필요한 기능만 고르거나 바꿀 수 없음" },
        { h: "생각하기", t: "무엇이 아쉬운가요? 그 아쉬움을 프롬프트로 바꾼다면?", hot: true }] },
        { link: { text: "phet.colorado.edu 열기", url: "https://phet.colorado.edu/ko/" } }] },

    { id: "merit", eyebrow: "이해 1 · 장점", title: "교사에게 바이브코딩이 좋은 이유",
      blocks: [{ cards: [
        { h: "우리 수업 맞춤", t: "성취기준, 학년 수준, 우리 지역 소재까지 반영한 자료" },
        { h: "빠른 제작", t: "아이디어에서 작동하는 초안까지 몇 분" },
        { h: "코딩 몰라도 시작", t: "문법 대신 ‘무엇을 원하는지’ 설명하는 힘이 중요" },
        { h: "계속 고쳐 쓰기", t: "수업 반응을 보고 말 한마디로 수정·확장" }] }] },

    { id: "useormake", eyebrow: "이해 1 · 비교", title: "쓸까, 만들까?",
      blocks: [{ cards: [
        { tag: "교사용 AI 서비스", h: "만들어진 도구를 바로 쓴다", t: "**좋은 점** 즉시 사용, 다듬어진 기능\n**한계** 정해진 기능 안에서만, 무료 범위 제한" },
        { tag: "바이브코딩", h: "필요한 도구를 직접 만든다", t: "**좋은 점** 무엇이든 맞춤, 여러 기능을 한 화면에\n**한계** 만드는 시간, 검증과 유지 관리는 내 몫", hot: true }] },
        { say: "기준은 간단합니다. **있는 건 쓰고, 없는 건 만든다**" }] },

    { id: "sort", tone: "sand", eyebrow: "퀴즈", title: "생성형 AI 활용일까, 바이브코딩일까?",
      lead: "내 화면에서 골라 보세요.",
      act: { id: "sort", type: "quiz", title: "골라 보기", items: [
        { q: "카훗에 넣을 퀴즈 문항을 PDF로 만들어 달라고 했다", options: ["생성형 AI 활용", "바이브코딩"], answer: 0 },
        { q: "누르면 발표자를 뽑아 주는 웹페이지를 만들어 달라고 했다", options: ["생성형 AI 활용", "바이브코딩"], answer: 1 },
        { q: "학부모 안내문 초안을 써 달라고 했다", options: ["생성형 AI 활용", "바이브코딩"], answer: 0 },
        { q: "신청서 내용을 시트에 자동 저장하는 웹앱을 만들어 달라고 했다", options: ["생성형 AI 활용", "바이브코딩"], answer: 1 }],
        explain: "읽고 보는 자료면 생성형 AI 활용, 누르고 입력하면 작동하는 프로그램이면 바이브코딩입니다." } },

    { id: "care", tone: "sand", eyebrow: "주의할 점", title: "만들기 전에 꼭 기억할 네 가지",
      blocks: [{ cards: [
        { h: "내용 확인은 교사의 몫", t: "AI는 그럴듯한 오류를 만듭니다. 공식·수치·용어는 수업 전에 직접 확인" },
        { h: "개인정보는 넣지 않기", t: "학생 이름·연락처·성적은 프롬프트와 실습에 쓰지 않기" },
        { h: "공유 범위 확인", t: "공유 링크는 주소를 아는 누구나 열 수 있음. 올리기 전에 점검" },
        { h: "학생 사용은 정책 확인", t: "연령 기준과 학교·교육청 지침을 먼저 확인" }] }] },

    { id: "formula", eyebrow: "실습 1 · 프롬프트 공식", title: "네 가지만 넣으면 됩니다",
      blocks: [{ cards: [
        { h: "누구에게", t: "학년, 과목, 대상" }, { h: "무엇을", t: "주제와 학습 목표" },
        { h: "어떻게", t: "조작 방법과 기능" }, { h: "어떤 모습", t: "언어, 크기, 색" }] },
        { prompt: "초등학교 5학년 미술 ‘디지털 드로잉의 색 혼합’ 수업용 웹페이지를 만들어 줘. 빨강·초록·파랑 슬라이더를 움직이면 섞인 색이 큰 원에 바로 보이고, 그 색의 색상 코드(예: #FF8800)도 함께 표시해 줘. “하늘색을 만들어 보세요” 같은 색 만들기 미션 3개도 넣어 줘. 화면은 한국어로, 슬라이더와 버튼은 크게." },
        { note: "고칠 때는 한 번에 하나씩: “물감을 섞을 때와 비교해 볼 수 있는 버튼도 추가해 줘”" }] },

    { id: "idea", tone: "dark", eyebrow: "나눔", title: "이 공식으로, 무엇을 만들어 보고 싶나요?",
      lead: "네 칸을 채워 올려 주세요. 몇 분의 아이디어를 함께 읽어 봅니다.",
      act: { id: "idea", type: "form", title: "내 아이디어", fields: [
        { key: "who", label: "누구에게", hint: "몇 학년, 어떤 과목?", required: true },
        { key: "what", label: "무엇을", hint: "어떤 주제, 어떤 목표?", required: true },
        { key: "how", label: "어떻게", hint: "무엇을 누르고 바꾸나?" },
        { key: "look", label: "어떤 모습", hint: "크기, 색, 언어는?" }] } },

    { id: "canvas", eyebrow: "실습 1 · 왜 Canvas를 켜야 할까", title: "‘코드’가 아니라 ‘작동하는 화면’을 받습니다",
      blocks: [{ prompt: "1부터 28까지 번호 중에서 발표자를 한 명 뽑아 주는 웹페이지를 만들어 줘. 버튼은 크게." },
        { table: { head: ["비교할 점", "Canvas 끔", "Canvas 켬"], rows: [
          ["무엇이 나왔나", "채팅 속 코드", "옆 창의 작동하는 화면"],
          ["바로 눌러 볼 수 있나", "파일로 저장해야 가능", "바로 가능"],
          ["고치기", "새 코드를 다시 복사", "말하면 화면이 바뀜"],
          ["공유", "파일을 보내야 함", "공유 링크"]] } },
        { note: "켜는 곳: 입력창 왼쪽 ‘+’ → ‘도구 더보기’ → ‘Canvas’" }] },

    { id: "dash", tone: "dark", eyebrow: "실습 1 · 15분", title: "나만의 대시보드 만들기",
      blocks: [{ prompt: "초등 교사용 ‘나만의 수업 대시보드’ 웹페이지를 만들어 줘. 한 화면에 ① 시작·정지되는 수업 타이머 ② 1~28번 중 발표자 뽑기 ③ 자주 쓰는 사이트 링크 버튼 6개(이름과 주소는 내가 쉽게 바꿀 수 있게) ④ 입력한 주소로 QR 코드 만들기를 카드 모양으로 배치해 줘. 글씨는 크게, 한국어로." },
        { steps: ["gemini.google.com에 접속해 Canvas 켜기", "프롬프트를 내 것으로 바꿔 입력하기", "말로 2번 이상 고치기 (기능 하나, 디자인 하나)", "‘공유’로 링크를 만들어 제출하기"] }],
      act: { id: "dash", type: "form", title: "대시보드 제출", fields: [
        { key: "prompt", label: "내가 바꾼 프롬프트", long: true, required: true },
        { key: "link", label: "결과 공유 링크", kind: "url", required: true }] } },

    { id: "check", tone: "sand", eyebrow: "쉬어 가기", title: "체크포인트 퀴즈",
      act: { id: "check", type: "quiz", title: "체크포인트", items: [
        { q: "바이브코딩에서 사람이 주로 하는 일은 무엇일까요?", options: ["코드 문법 외우기", "원하는 것을 설명하고 결과 확인하기", "서버 컴퓨터 관리하기"], answer: 1 },
        { q: "AI가 만든 시뮬레이션은 확인 없이 바로 수업에 써도 된다.", options: ["O", "X"], answer: 1 },
        { q: "Canvas로 만든 결과물을 동료에게 보내려면?", options: ["화면을 사진으로 찍는다", "공유 링크를 만든다", "Canvas를 끈다"], answer: 1 }] } },

    { id: "two", eyebrow: "이해 2 · 무엇을 만들 수 있나", title: "웹앱의 두 가지 형태",
      blocks: [{ cards: [
        { tag: "저장 없음", h: "링크만 열면 실행", t: "새로고침하면 처음으로\n예: 대시보드, 시뮬레이션, 타이머, 뽑기" },
        { tag: "저장 있음", h: "입력한 내용이 남는다", t: "여러 사람이 함께 사용\n예: 신청서, 기록장, 실시간 퀴즈", hot: true }] },
        { say: "가르는 질문은 하나. **“데이터를 저장해야 하는가?”**" }] },

    { id: "store", eyebrow: "이해 2 · 저장", title: "입력한 내용은 어디에 남을까?",
      blocks: [{ cards: [
        { tag: "저장 안 함", h: "칠판", t: "새로고침하면 지워짐\n예: 타이머, 시뮬레이션" },
        { tag: "내 브라우저", h: "내 공책", t: "이 기기에서 나만 다시 볼 수 있음\n예: 대시보드 메모" },
        { tag: "클라우드", h: "학급 출석부", t: "어느 기기에서든, 여럿이 함께\n예: 신청서, 실시간 퀴즈", hot: true }] },
        { say: "학생이 입력한 내용을 **선생님이 모아 봐야 한다면** 클라우드 저장이 필요합니다." }] },

    { id: "roles", eyebrow: "이해 2 · 도구 비교", title: "올리는 곳과 저장하는 곳",
      blocks: [{ table: { head: ["", "GitHub Pages", "Vercel", "Apps Script", "Firebase"], rows: [
        ["역할", "올리기", "올리기 + 서버 기능", "저장 + 실행", "저장 + 로그인 + 올리기"],
        ["저장", "없음", "외부 DB 연결", "구글 시트", "실시간 DB"],
        ["주소", "아이디.github.io/이름", "이름.vercel.app", "script.google.com/…", "이름.web.app"]] } },
        { say: "GitHub와 Firebase면 올리기와 저장이 모두 됩니다. **Vercel은 선택**입니다." }] },

    { id: "pick", tone: "sand", eyebrow: "이해 2 · 한눈에 고르기", title: "상황별 도구 고르기",
      lead: "데이터를 저장해야 하나요? 구글 시트에 쌓이면 충분한가요?",
      act: { id: "pick", type: "quiz", title: "도구 고르기", items: [
        { q: "교실 화면에 띄울 수업 타이머", options: ["Canvas → GitHub Pages", "Apps Script", "Firebase"], answer: 0 },
        { q: "신청 내용이 시트에 쌓이는 동아리 신청서", options: ["Canvas → GitHub Pages", "Apps Script", "Firebase"], answer: 1 },
        { q: "모두의 답이 바로 화면에 보이는 실시간 퀴즈", options: ["Canvas → GitHub Pages", "Apps Script", "Firebase"], answer: 2 }],
        explain: "저장이 없으면 GitHub Pages, 시트로 충분하면 Apps Script, 실시간이면 Firebase입니다." } },

    { id: "club", tone: "dark", eyebrow: "실습 2 · 20분", title: "구글 시트에 저장되는 ‘동아리 신청서’",
      lead: "실습은 **가상의 데이터**로만 합니다.",
      blocks: [{ prompt: "구글 Apps Script로 ‘동아리 신청서’ 웹앱을 만들어 줘. 학년, 반, 번호, 이름, 1지망·2지망 동아리(목록에서 선택), 신청 이유를 입력하면 이 스프레드시트의 ‘신청’ 시트에 제출 시각과 함께 한 줄씩 저장되게 해 줘. Code.gs와 index.html로 나눠 주고, 저장되면 ‘신청 완료’를 보여 줘. 붙여넣기와 배포 방법도 단계별로 알려 줘." },
        { steps: ["새 구글 시트를 만들고 ‘확장 프로그램’ → ‘Apps Script’ 열기", "받은 코드를 Code.gs와 index.html에 붙여넣고 저장", "‘배포’ → ‘새 배포’ → ‘웹 앱’ → 권한 승인", "웹앱 주소로 시험 신청하고 시트 확인하기"] }],
      act: { id: "club", type: "form", title: "신청서 웹앱 올리기", fields: [{ key: "link", label: "웹앱 주소", kind: "url", hint: "https://script.google.com/…", required: true }] } },

    { id: "fix", eyebrow: "실습 2 · 문제 해결", title: "막히면 여기부터 봅니다",
      blocks: [{ table: { head: ["이럴 때", "이렇게"], rows: [
        ["‘확인되지 않은 앱’ 경고", "내가 만든 스크립트면 ‘고급’ → ‘(프로젝트 이름)로 이동’"],
        ["고쳤는데 반영이 안 됨", "‘배포 관리’에서 새 버전으로 다시 배포"],
        ["오류 메시지가 뜸", "메시지를 그대로 복사해 AI에 붙여넣기"]] } }] },

    { id: "address", eyebrow: "실습 3 · 고정 주소", title: "고쳐도 바뀌지 않는 주소",
      blocks: [{ cards: [
        { tag: "Canvas 공유 링크", h: "대화에 딸린 주소", t: "긴 무작위 주소. 대화나 공유를 지우면 함께 사라질 수 있음" },
        { tag: "GitHub Pages 주소", h: "내 계정 + 저장소 이름", t: "아이디.github.io/my-dashboard처럼 내가 정한 이름", hot: true }] },
        { say: "QR로 교실에 붙여 두면, 내용을 고쳐도 학생들은 **같은 주소로 최신 버전**을 봅니다." }] },

    { id: "pages", tone: "dark", eyebrow: "실습 3 · 25분", title: "내 대시보드에 고정 주소 달기",
      blocks: [{ steps: ["github.com에 로그인하기", "‘New repository’ → 이름 my-dashboard, Public → Create", "‘creating a new file’ → index.html → 코드 전체 붙여넣기 → Commit", "Settings → Pages → Branch를 main으로 → Save", "1~2분 뒤 아이디.github.io/my-dashboard 확인하기"] }],
      act: { id: "pages", type: "form", title: "고정 주소 올리기", fields: [
        { key: "name", label: "도구 이름", required: true },
        { key: "link", label: "고정 주소", kind: "url", hint: "https://아이디.github.io/my-dashboard", required: true }] } },

    { id: "studio", tone: "dark", eyebrow: "강사 시연", title: "AI Studio에서 Firebase 연결하기",
      blocks: [{ steps: ["aistudio.google.com → Build에서 새 앱 시작", "“Firebase를 백엔드로 쓰는 학급 칭찬 게시판을 만들어 줘”처럼 요청", "‘Enable Firebase’ 카드를 누르고 약관 동의", "미리보기에서 글을 올리고 Firestore에 저장됐는지 확인", "‘Publish’로 배포하고 여러 기기에서 동시에 접속"] }] },

    { id: "gallery", tone: "sand", eyebrow: "나눔", title: "서로의 결과물 둘러보기",
      lead: "동료의 도구를 열어 보고, 좋아요와 한 줄 피드백을 남겨 주세요.",
      act: { id: "gallery", type: "gallery", title: "갤러리", from: "pages", ask: "한 줄 피드백" } },

    { id: "wrap", eyebrow: "정리", title: "오늘 기억할 세 가지",
      blocks: [{ steps: ["찾던 자료는 이제 **말로 설명해서** 만든다", "저장이 없으면 **GitHub Pages**, 시트에 모으면 **Apps Script**, 실시간이면 **Firebase**", "AI가 만들고, **확인과 판단은 교사가** 한다"] }],
      act: { id: "wrap", type: "form", title: "한 줄 소감", fields: [{ key: "text", label: "다음 주 수업 중 어디에 써 볼까요?", required: true }] } },

    { id: "end", tone: "dark", eyebrow: "감사합니다", title: "이제, 필요한 건\n직접 만듭니다" }
  ]
};
