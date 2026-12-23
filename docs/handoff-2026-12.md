# 자율 작업 인수인계 — 2026-12 (명언 30편, id 198~227)

작업 브랜치 `auto/quotes-227`(origin/staging 에서 시작). 2026-12-23 사용자 결정으로 main 에 합쳤다.

## 한 것
- [x] 묶음 1 (198~207), 묶음 2 (208~217), 묶음 3 (218~227) — 모두 check · verify:sources · test:app 통과. 191편
- [x] 검증 기록 docs/quote-review-2026-12.md, 탈락 기록 docs/drafts/rejected-candidates-2026-12.md
- [x] README·PLANNING 의 편수, 판권면의 원문 언어 이름(app.js)
- [x] 221 양사언의 저자 표기 — 사용자 확인, 『가곡원류』대로 확정

## 다음에 할 일
- 남은 일은 없다. 다음 후보는 rejected-candidates-2026-12.md 의 「예비」와 「보류」부터 본다

## 이 PC 에서 알아 둘 것
- 네트워크가 불안정하면 `npm run test:app` 이 구글 글꼴을 기다리다 「page.goto: Timeout」 으로 실패한다. 데이터 문제가 아니다. 글꼴을 로컬에서 내주면 통과하고, GitHub Actions 의 Test 가 최종 기준이다.
- 같은 브랜치에 연달아 push 하면 앞 커밋의 Test 가 취소된다(test.yml 의 cancel-in-progress). 묶음마다 초록불을 보려면 끝난 뒤에 push 한다.
