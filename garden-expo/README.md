# 내 하루가 자라는 정원

Expo SDK 58 기반 React Native 프로젝트입니다. Node.js 22.13 이상과 SDK 58을 지원하는 Expo Go가 필요합니다.

## 주요 기능

- 홈에서 독서 또는 산책을 선택해 글이나 사진으로 인증합니다. 같은 습관은 하루에 한 번 인증할 수 있습니다.
- 한 날짜에 여러 습관을 인증해도 공유 정원은 하루치만 자랍니다. 인증 날짜가 누적되면 1·3·7·15·30일 단계 이미지가 표시됩니다. 30일 정원은 통계에 보관되며 이후 인증 날짜부터 다음 정원이 자랍니다.
- 사이드 메뉴에서 성장 통계, 습관 기록, 습관 관리를 엽니다. 통계는 최근 7일 달성 현황과 전체 최장 연속 기록을 보여줍니다.
- 습관을 추가하거나 이름을 바꾸고 보관할 수 있습니다. 이전 인증은 습관을 보관한 뒤에도 기록에 남습니다.
- 앱을 다시 열어도 기기에 저장한 기록과 사진을 볼 수 있습니다.

정원 이미지 다섯 장은 `assets/garden`에 있습니다. 첨부 폰트의 DOSGothic과 라이선스는 `assets/fonts`에 포함했습니다. 처음 실행하면 독서와 산책 습관이 생성되고 인증 기록은 빈 상태로 시작합니다.

## 코드에서 기능 찾기

- `App.js` — 공통 상태와 화면 전환, 습관·인증 저장 요청
- `screens/GardenHome.js`, `screens/GardenResult.js` — 메인 정원, 인증 완료, 완성 정원 상세
- `screens/EvidenceForm.js`, `screens/RecordDetail.js` — 글·사진 인증과 인증 상세
- `screens/History.js`, `screens/Statistics.js` — 인증 기록 목록, 최근 7일 통계와 완성 정원
- `screens/HabitList.js`, `screens/HabitForm.js` — 습관 목록, 추가, 편집 및 보관
- `components/` — 공통 버튼과 헤더, 정원 이미지, 오른쪽 사이드 메뉴
- `storage.js` — AsyncStorage의 JSON 읽기·쓰기, 인증 사진 파일 저장
- `model.mjs` — 날짜별 인증 집계, 성장 단계와 통계 계산
- `styles.js`, `format.js` — 공통 화면 스타일과 날짜·시간 표시
