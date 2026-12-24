// 생성기에 보이는 선택지와 안내. 문구를 바꿀 때는 이 파일을 고칩니다.
window.SITE = { templateRepo: "" }; // 템플릿 저장소를 공개하면 주소를 적습니다. 예: "https://github.com/아이디/저장소"

window.TYPES = {
  A: { name: "교실 화면에 띄우는 도구", ex: "타이머, 발표자 뽑기, 퀴즈판", open: "선생님 컴퓨터에서 파일을 더블클릭해요", data: "모으지 않아요",
    how: "파일 하나만 있으면 됩니다. 가입하거나 인터넷에 올릴 필요가 없습니다.", tech: "HTML 파일" },
  B: { name: "학생이 혼자 해 보는 도구", ex: "모의실험, 연습 문제, 게임", open: "학생이 링크나 QR로 들어와요", data: "학생 화면에만 남고 선생님에게는 오지 않아요",
    how: "학생이 들어올 수 있게 웹앱을 인터넷에 올리고 주소를 만듭니다. 이 일을 ‘배포’라고 합니다.", tech: "배포하는 웹앱" },
  C: { name: "학생이 낸 것을 모으는 도구", ex: "신청서, 설문, 과제 제출", open: "학생이 링크나 QR로 들어와요", data: "선생님의 구글 시트에 한 줄씩 쌓여요",
    how: "구글 시트에 코드를 붙여 넣어 만듭니다. 구글 계정만 있으면 됩니다.", tech: "Apps Script와 구글 시트" },
  D: { name: "다 함께 움직이는 수업", ex: "슬라이드 함께 보기, 실시간 퀴즈와 투표", open: "학생이 링크나 QR로 들어와요", data: "선생님 화면에 바로 모이고, 다 함께 볼 수 있어요",
    how: "웹앱을 인터넷에 올리고, 학생이 낸 것을 바로 모아 주는 구글 서비스(Firebase)를 연결합니다. 네 가지 중 준비할 것이 가장 많지만, 만들어 둔 틀과 순서대로 따라 하는 안내가 있습니다.", tech: "실시간 웹앱과 Firebase" }
};
window.QUESTIONS = [
  { key: "q1", q: "누구의 기기에서 쓰나요?", yes: "학생이 노트북/데스크탑이나 태블릿으로 써요", no: "선생님이 교실 화면에 띄워요" },
  { key: "q2", q: "학생이 쓰거나 고른 답을 선생님이 받아 봐야 하나요?", yes: "네, 누가 무엇을 냈는지 봐야 해요", no: "아니요, 학생이 해 보는 것으로 충분해요" },
  { key: "q3", q: "학생이 낸 것을 언제 보나요?", yes: "수업 중에 바로, 다 함께 봐요", no: "수업이 끝난 뒤에 모아서 봐요" }
];
window.AIS = [
  { id: "repo", name: "Claude에 GitHub 연결", t: "GitHub(웹앱 파일을 보관하는 사이트)에 있는 파일을 AI가 직접 고칩니다. ChatGPT의 Codex 클라우드도 같습니다." },
  { id: "folder", name: "PC 폴더를 고치는 AI", t: "Antigravity, Codex 앱, Claude Code처럼 내 컴퓨터의 파일을 고칩니다." },
  { id: "chat", name: "채팅형 AI", t: "ChatGPT, Gemini, Claude 채팅에서 코드를 받아 직접 붙여 넣습니다. 처음이라면 이것을 고르세요." }
];
window.HOSTS = [
  { id: "pages", name: "GitHub Pages", t: "자주 고칠 때 무난합니다. 무료 계정은 웹앱 파일이 누구에게나 공개됩니다.", domain: (n) => "아이디.github.io" },
  { id: "netlify", name: "Netlify", t: "폴더를 끌어다 놓으면 주소가 생깁니다. 무료는 한 달에 최대 20번까지 새로 올릴 수 있습니다.", domain: (n) => `${n}.netlify.app` },
  { id: "vercel", name: "Vercel", t: "폴더를 끌어다 놓으면 주소가 생깁니다. 무료는 돈을 받지 않는 용도만 됩니다.", domain: (n) => `${n}.vercel.app` },
  { id: "firebase", name: "Firebase Hosting", t: "컴퓨터에 프로그램을 설치하고 명령어를 입력해야 해서, 익숙한 분께 맞습니다.", domain: (n) => "프로젝트ID.web.app" }
];
window.ACTIVITIES = [
  { id: "quiz", name: "퀴즈", t: "정답과 해설을 공개" }, { id: "poll", name: "투표", t: "정답 없이 의견 모으기" },
  { id: "form", name: "글 제출", t: "생각, 아이디어, 소감" }, { id: "link", name: "링크 제출", t: "만든 결과물 주소" },
  { id: "gallery", name: "작품 갤러리", t: "좋아요와 한 줄 피드백" }
];
