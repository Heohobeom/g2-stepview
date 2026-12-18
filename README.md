# StepView · 한 단계씩

[휴대폰 미리보기](https://heohobeom.github.io/g2-stepview/) · [테스트 QR](https://heohobeom.github.io/g2-stepview/qr.png) · [Even Hub 패키지](https://heohobeom.github.io/g2-stepview/glance.ehpk)

손이 바쁜 동안 안경으로 현재 작업과 다음 순서를 확인합니다. 핸드드립, 책상 정리, 출장 준비 예시를 고르거나 휴대폰에서 한 줄씩 입력하세요. 각 단계는 최대 32자, 전체 60단계입니다. 진행 상태는 현재 브라우저의 로컬 저장소에만 남습니다. 브라우저와 Even 앱 사이에 자동 동기화되지 않습니다.

## G2 테스트

1. [공식 개발자 안내](https://hub.evenrealities.com/docs/get-started/quickstart/first-app)에 따라 Even 앱과 같은 계정으로 개발자 포털에 로그인하고 앱을 다시 실행합니다.
2. PC에 위 QR을 띄우고 휴대폰의 Even Hub 개발자 스캐너로 읽습니다. 일반 카메라에서는 웹 미리보기가 열립니다.
3. 휴대폰에서 순서를 입력하고 시작합니다. 안경에서 스크롤로 이동하고 탭으로 완료합니다. 지나친 단계는 마지막에 다시 표시됩니다. 완료 항목에서 탭하면 취소합니다. 두 번 탭하면 종료 메뉴를 요청합니다.

Even 앱 최소 버전은 2.2.10입니다. 개발용 빌드이며 실제 G2에서 한글 표시, 제스처, 재실행 시 복원 여부를 확인해야 합니다.

## 개발

Node 24에서 `npm ci`, `npm test`, `npm run dev`를 사용합니다. `npm run pages`로 번들과 패키지를 만들고 docs를 갱신한 뒤 main에 푸시합니다. build.yml.example은 비활성 예제입니다.

## 조사 범위

[Even Hub 공식 소개](https://support.evenrealities.com/hc/ko-kr/articles/15688149217167-Even-Hub)와 [커뮤니티 프로젝트 목록](https://github.com/pangoleen/awesome-even-realities-g2)을 참고했습니다. EG2Apps의 체크리스트, pacecue의 단계별 루틴과 비슷한 용도로 쓸 수 있습니다. 한국어로 붙여넣은 순서와 미완료 항목을 안경에서 짧게 확인하는 데 초점을 맞췄습니다. 공개 코드 목록은 스토어 전체 입점 목록과 다를 수 있습니다.
