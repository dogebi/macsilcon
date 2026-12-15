# 작업 맥락

- 대상 저장소는 mac-compare 내부의 독립 Git 저장소 dogebi/macsilcon이다.
- 시작 시 테스트 11개 통과. 미추적 SVG 2개는 기존 사용자 파일로 보존한다.
- 기존 19개 모델에서 M5 Ultra 누락. M5 Pro/Max는 2025년으로 잘못 기재되어 있고 CPU 코어 수도 구형이다.
- 기존 illustrative index는 실측값이 아니다. 기존 지수는 보존하고 M5 Ultra 지수는 null로 기록하여 N/A로 보여준다.
- 공식 사양은 제품 구성에 따라 다르므로 CPU/GPU 선택지와 대역폭 선택지를 구분한다.

## 확인 출처

- https://www.apple.com/mac-studio/specs/ — M5 Ultra 30/36 CPU, 64/80 GPU, 32 Neural, 1.2 TB/s, 최대 512GB, ProRes 엔진 4개.
- https://support.apple.com/en-us/148301 — M5 Pro 15/18 CPU·16/20 GPU, Max 18 CPU·32/40 GPU·460/614 GB/s.
- https://www.apple.com/newsroom/2026/03/apple-debuts-m5-pro-and-m5-max-to-supercharge-the-most-demanding-pro-workflows/ — 2026년 출시, 3nm Fusion Architecture.
- https://support.apple.com/ko-kr/128108 — M6의 구성별 대역폭 및 메모리.
- https://www.apple.com/newsroom/2026/08/apple-introduces-m6-and-m5-ultra-for-a-big-leap-in-performance-and-ai-compute/ — M6 2nm와 M5 Ultra 발표.

## 검증 결과

- npm test — 11개 테스트 통과.
- npm run build — Vite 프로덕션 빌드 통과.
- git diff --check — 공백 오류 없음.
- 번역 문구의 모델 수를 20개로 갱신하고, 추측성 후속 모델 안내를 공식 사양과 N/A 설명으로 교체했다.
- 브라우저 자동화 도구가 이 저장소에 설치되지 않아 실제 브라우저 상호작용 검사는 실행하지 않았다.
- 기존 M5 Pro/Max 이미지는 이번 데이터 보충 범위에서 재생성하지 않았다. 최신 사양은 텍스트 모듈과 공식 출처를 기준으로 본다.

- 원격 WebMCP 추가 커밋을 보존하여 rebase했다. 통합 후 npm test 12개와 npm run build 재통과.
