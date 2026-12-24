# 수업용 웹앱 생성기

질문 세 개로 수업 도구의 유형을 정하고, AI에 보낼 프롬프트와 배포·데이터베이스 설정 순서를 받는 웹페이지입니다. 서버와 AI 호출이 없고, 입력한 내용은 사용자의 브라우저에만 저장됩니다.

- `index.html` 생성기. 더블클릭해도 열립니다.
- `template/` 실시간 수업 웹앱 템플릿. `template/demo.html`에서 바로 움직여 볼 수 있습니다.
- `js/data.js` 유형, 도구, 활동의 이름과 설명
- `js/prompts.js` 프롬프트와 설정 체크리스트
- `tools/build.py` 템플릿을 고친 뒤 실행하면 `template-live.zip`과 `js/rules.js`를 다시 만듭니다.

폴더 전체를 GitHub Pages, Netlify, Vercel에 그대로 올리면 됩니다. 빌드 설정은 필요 없습니다.
