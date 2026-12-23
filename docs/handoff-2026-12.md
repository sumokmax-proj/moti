# 자율 작업 인수인계 — 2026-12 (명언 30편, id 198~227)

작업 브랜치 `auto/quotes-227`(origin/staging 에서 시작). main 에는 커밋·push·병합하지 않았다.

## 한 것
- [x] 묶음 1 (198~207), 묶음 2 (208~217), 묶음 3 (218~227) — 모두 check · verify:sources · test:app 통과. 191편
- [x] 검증 기록 docs/quote-review-2026-12.md, 탈락 기록 docs/drafts/rejected-candidates-2026-12.md
- [x] README·PLANNING 의 편수, 판권면의 원문 언어 이름(app.js)

## 다음에 할 일
- 작업 브랜치를 staging 에 병합하고 Test·Pages 를 확인한다(git log 로 되었는지 본다)
- 221 양사언의 저자 표기 — 사용자 확인
- main 반영 — 사용자가 정한다

## 이 PC 에서 알아 둘 것
- 네트워크가 불안정하면 `npm run test:app` 이 구글 글꼴을 기다리다 「page.goto: Timeout」 으로 실패한다. 데이터 문제가 아니다. 글꼴을 로컬에서 내주면 통과하고, GitHub Actions 의 Test 가 최종 기준이다.
- 같은 브랜치에 연달아 push 하면 앞 커밋의 Test 가 취소된다(test.yml 의 cancel-in-progress). 묶음마다 초록불을 보려면 끝난 뒤에 push 한다.
