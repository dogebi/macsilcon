# 작업 맥락

- 참조는 dogebi/dalian-korean-chamber의 web/chat.js다. 등록 콘텐츠를 브라우저에서 검색하며 외부 AI 호출이 없다.
- 이 사이트도 data.js를 단일 근거로 사용한다. 없는 모델, 가격, 실측 성능은 생성하지 않는다.
- 사용자 입력은 textContent로 렌더링한다. 대화는 메모리에만 유지하며 외부 전송하지 않는다.
- 기존 언어 선택(en/ko/ja/zh)에 따라 새 UI와 답변을 갱신한다.
- 기존 미추적 assets/M1p_preview.svg와 assets/test.svg는 보존한다.
- frontend-design 스킬 적용. 사이트의 기존 CRT 방향을 그대로 유지한다.

## 구현과 검증

- chatbot-data.js는 정확한 모델 이름, 모듈 키워드, 두 모델 비교, 직전 모델 문맥, 현재 선택한 모델을 처리한다.
- chatbot.js와 chatbot.css는 기존 스타일 토큰, 대화 로그, 추천 질문, 공식 링크, 비교 화면 연결을 제공한다.
- 챗봇은 대화 내용을 메모리에만 보관한다. 기존 사이트 이용 프로필 저장 동작과 별개다.
- 브라우저 검사 중 기존 getJevSectionOrder import 누락을 확인했다. 비교 화면과 기존 재정렬 경로가 정상 작동하도록 import 한 줄을 보완했다.
- npm test — 19개 테스트 통과.
- npm run build — 프로덕션 빌드 통과.
- node D:/dev/second/second/tmp/mac-chatbot-check/smoke.cjs — 실제 Chromium에서 사양·후속 질문·비교 화면 연결·새 대화·Escape/포커스·HTML 입력 안전성·4개 언어·모바일 경계 검사 통과. 외부 요청과 런타임 오류 없음.
- node D:/dev/second/second/tmp/mac-chatbot-check/mobile.cjs — 390×844 모바일 화면 캡처와 패널 경계 확인. desktop.png 및 mobile-fresh.png 육안 검토.
- 외부 AI 응답 생성 서비스는 사용하지 않는다. 등록된 데이터에 없는 정보는 안내 메시지로 처리한다.
