# 작업 맥락

- 참조 https://fileosmac.com/ 를 실제 Chromium에서 확인했다. hero-bezel의 perspective/rotateX/scale 변형과 스크롤 이후 확대된 정면 상태를 관찰했다.
- 칩 이미지는 app.js의 renderJourney가 만들며 .scene-image-frame에 표시한다. .generation-scene에는 transform:none!important가 있으므로 프레임에만 변형을 적용한다.
- 이미지 프레임의 레이아웃 공간은 그대로 두어 스크롤 진행도가 변형 자체의 영향을 받지 않도록 상위 행의 위치로 계산한다.
- 외부 애니메이션 라이브러리를 추가하지 않는다.
- 기존 미추적 SVG 파일 2개는 보존한다.

## 검증 결과

- node D:/dev/second/second/tmp/mac-scroll-check/smoke.cjs — 실제 Chromium에서 시작·중간·완료·역방향 진행도, transform·opacity·clip-path 변화, 레이아웃 높이 고정, 동작 줄이기 전환, 모바일 진행도, 챗봇 열기 검증 통과. 런타임 오류 없음.
- 펼침 진행도 0 → 0.593 → 1, 역방향에서 0.2521로 복귀함을 확인했다.
- npm test — 19개 통과.
- npm run build — 프로덕션 빌드 통과.
- git diff --check — 오류 없음.
- reference-top.png/reference-scroll.png 및 unfold-middle.png/unfold-open.png 화면을 육안 확인했다. 캡처는 tmp/mac-scroll-check에 보관한다.
