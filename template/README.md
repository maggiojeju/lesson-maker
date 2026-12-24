# 실시간 수업 웹앱 템플릿

강사가 슬라이드를 넘기면 학생 화면이 따라오고, 슬라이드마다 퀴즈·글 제출·갤러리를 붙일 수 있는 웹앱입니다. 예시로 ‘바이브코딩으로 나만의 수업 도구 만들기’ 연수 내용이 들어 있습니다.

| 화면 | 파일 | 누가 |
| --- | --- | --- |
| 미리 보기 | `demo.html` | 처음 살펴볼 때. 강사 1명과 학생 2명을 한 화면에 보여 줍니다 |
| 학생 | `index.html?c=반ID` | 학생. 별명이나 번호만 적고 입장합니다 |
| 강사 | `teacher.html?c=반ID` | 강사. Google 계정으로 로그인합니다 |
| 보드 | `board.html?c=반ID` | 교실 큰 화면. 로그인이 필요 없습니다 |

내려받아 `demo.html`을 더블클릭하면 설치나 설정 없이 바로 움직입니다.

## 내 수업으로 바꾸기

`js/content.js` 하나만 고칩니다. AI에게 맡길 때도 “이 파일만 고쳐 줘”라고 하면 됩니다.

```js
{ id: "intro",                 // 영어 소문자와 숫자. 겹치지 않게
  tone: "light",               // light, sand, dark
  eyebrow: "작은 제목", title: "큰 제목", lead: "설명 한 문장",
  blocks: [ /* 아래 모양 */ ],
  act: { /* 활동. 없으면 뺍니다 */ } }
```

**blocks에 쓸 수 있는 모양**

- `{ cards: [{ tag, h, t, hot }] }` 카드 2~4개. `hot: true`는 강조
- `{ flow: [{ tag, h, t, hot }] }` 화살표로 이어진 흐름
- `{ steps: ["첫째", "둘째"] }` 번호 순서
- `{ table: { head: [], rows: [[]] } }` 표
- `{ prompt: "복사 버튼이 붙는 글" }`, `{ say: "강조 문장" }`, `{ note: "작은 글" }`, `{ link: { text, url } }`

**act에 쓸 수 있는 활동**

- 글·링크 제출: `{ id, type: "form", title, fields: [{ key, label, hint, required, long, kind: "url" }] }`
- 퀴즈: `{ id, type: "quiz", title, items: [{ q, options: [], answer: 0 }], explain }`. `answer`를 빼면 투표가 됩니다.
- 갤러리: `{ id, type: "gallery", title, from: "제출 활동의 id", ask }`

퀴즈 정답은 `content.js`에 그대로 적혀 있어서, 코드를 열어 보는 학생은 볼 수 있습니다. 평가용으로는 쓰지 마세요.

## Firebase 연결하기 (처음 한 번)

1. [Firebase 콘솔](https://console.firebase.google.com/)에서 프로젝트를 만듭니다.
2. **Firestore Database**를 만듭니다. 위치는 서울(`asia-northeast3`), 프로덕션 모드로 합니다.
3. **Authentication → 로그인 방법**에서 `익명`과 `Google`을 켭니다.
4. **Authentication → 설정 → 승인된 도메인**에 배포한 주소의 도메인을 추가합니다. 예: `아이디.github.io`
5. **프로젝트 설정 → 내 앱**에서 웹 앱을 등록하고, `firebaseConfig` 값을 `js/config.js`에 붙여 넣습니다.
6. **Firestore → 규칙**에 `firestore.rules` 내용을 붙여 넣고 게시합니다.
7. **Firestore → 데이터**에서 `admins` 컬렉션을 만들고, 문서 ID를 강사의 Google 이메일로 한 문서를 추가합니다. 필드는 `on: true`처럼 아무거나 하나 넣습니다. 이메일을 저장소에는 적지 않습니다.

## 수업할 때

- `teacher.html`에서 ← → 키나 버튼으로 넘깁니다. 학생은 강사가 연 화면까지만 볼 수 있습니다.
- **결과 공개하기**를 눌러야 학생과 보드에 결과가 보입니다. 공개한 뒤 새로 들어온 응답은 강사 화면이 열려 있는 동안 반영됩니다.
- 부적절한 글은 활동 탭 아래 **부적절한 글 숨기기**에서 내립니다.
- **도구** 탭에 학생 입장 QR이 있습니다.

## 수업이 끝나면

**도구** 탭에서 CSV를 내려받고, **모두 지우기**를 누르고, 잠금 규칙을 복사해 Firestore 규칙에 게시합니다.

## 저장하는 것과 한계

- 별명(또는 번호), 응답, 제출 시각만 저장합니다. 학생 응답 전체는 강사만 읽고, 학생은 자기 응답과 강사가 공개한 결과만 읽습니다.
- 응답은 기기마다 따로 저장됩니다. 다른 기기로 들어오면 새 학생으로 셉니다.
- 익명 입장이라 주소를 아는 사람은 누구나 들어와 응답을 낼 수 있습니다.

## 로컬 시험

`npx firebase-tools emulators:start --only auth,firestore --project demo-lesson`과 정적 서버를 켜고 `http://localhost:<포트>/teacher.html?emu`를 엽니다. 강사 이메일은 `teacher@example.com`이며, 에뮬레이터의 `admins`에 같은 이름의 문서가 있어야 합니다.

QR 코드는 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)(MIT)를 씁니다.
