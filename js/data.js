// 생성기에 보이는 선택지와 안내. 문구를 바꿀 때는 이 파일을 고칩니다.
window.SITE = { templateRepo: "" }; // 템플릿 저장소를 공개하면 주소를 적습니다. 예: "https://github.com/아이디/저장소"

window.TYPES = {
  A: { name: "HTML 파일", when: "교실 화면에 띄우는 도구", ex: "타이머, 발표자 뽑기, 퀴즈판", deploy: "필요 없음", db: "없음" },
  B: { name: "배포하는 웹앱", when: "학생이 각자 기기로 여는 도구", ex: "시뮬레이션, 연습 문제, 게임", deploy: "필요", db: "없음" },
  C: { name: "Apps Script와 구글 시트", when: "제출한 내용을 시트에 모으는 도구", ex: "신청서, 설문, 과제 제출", deploy: "Apps Script에서", db: "구글 시트" },
  D: { name: "실시간 수업 웹앱", when: "강사와 학생 화면이 함께 움직이는 수업", ex: "슬라이드 따라오기, 실시간 투표", deploy: "필요", db: "Firebase" }
};
window.QUESTIONS = [
  { key: "q1", q: "학생이 자기 기기로 여나요?", yes: "네, 각자 엽니다", no: "아니요, 교실 화면에만 띄웁니다" },
  { key: "q2", q: "학생이 낸 것을 선생님이 모아서 보나요?", yes: "네, 모아서 봅니다", no: "아니요, 각자 하고 끝납니다" },
  { key: "q3", q: "화면이 실시간으로 함께 바뀌어야 하나요?", yes: "네, 바로 바뀌어야 합니다", no: "아니요, 나중에 봐도 됩니다" }
];
window.AIS = [
  { id: "repo", name: "Claude에 GitHub 연결", t: "AI가 저장소의 파일을 직접 고칩니다. ChatGPT의 Codex 클라우드도 같습니다." },
  { id: "folder", name: "PC 폴더를 고치는 AI", t: "Antigravity, Codex 앱, Claude Code처럼 내 컴퓨터의 파일을 고칩니다." },
  { id: "chat", name: "채팅형 AI", t: "ChatGPT, Gemini, Claude 채팅에서 코드를 받아 직접 올립니다." }
];
window.HOSTS = [
  { id: "pages", name: "GitHub Pages", t: "수정이 잦을 때 무난합니다. 무료 계정은 공개 저장소만 됩니다.", domain: (n) => "아이디.github.io" },
  { id: "netlify", name: "Netlify", t: "폴더를 끌어다 놓아 배포합니다. 무료는 정식 배포가 한 달에 최대 20번입니다.", domain: (n) => `${n}.netlify.app` },
  { id: "vercel", name: "Vercel", t: "폴더나 저장소로 배포합니다. 무료는 비상업 용도만 됩니다.", domain: (n) => `${n}.vercel.app` },
  { id: "firebase", name: "Firebase Hosting", t: "데이터베이스와 한곳에서 관리합니다. PC에 Node.js가 필요합니다.", domain: (n) => "프로젝트ID.web.app" }
];
window.ACTIVITIES = [
  { id: "quiz", name: "퀴즈", t: "정답과 해설을 공개" }, { id: "poll", name: "투표", t: "정답 없이 의견 모으기" },
  { id: "form", name: "글 제출", t: "생각, 아이디어, 소감" }, { id: "link", name: "링크 제출", t: "만든 결과물 주소" },
  { id: "gallery", name: "작품 갤러리", t: "좋아요와 한 줄 피드백" }
];
