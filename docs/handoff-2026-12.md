# 자율 작업 인수인계 — 2026-12 (명언 30편, id 198~227)

작업 브랜치 `auto/quotes-227`(origin/staging 에서 시작). main 에는 커밋·push·병합하지 않는다. staging 은 모두 끝난 뒤에 한 번 병합한다.

## 어디까지 했나
- [x] 묶음 1 (198~207): 광무제, 유우석, 백거이, 범중엄, 소식, 육유, 페소아, 멜빌, 릴케, 루소 — check · verify:sources · test:app 통과
- [x] 묶음 2 (208~217): 겐코, 정섭, 공자진, 실러, 세네카, 테렌티우스, 마르티, 타고르, 베이컨, 미츠키에비치 — check · verify:sources · test:app 통과

## 다음에 할 일
- 묶음 3 (218~227): 진승, 묵자, 홍자성, 양사언, 리히텐베르크, 세르반테스, 소르 후아나, 룩셈부르크, 붓다, 마키아벨리 — 원문 대조 끝, 데이터 초안 있음
- docs/quote-review-2026-12.md, docs/drafts/rejected-candidates-2026-12.md, README·PLANNING 의 편수, staging 병합

## 이 PC 에서 알아 둘 것
- 네트워크가 불안정하면 `npm run test:app` 이 구글 글꼴을 기다리다 「page.goto: Timeout」 으로 실패한다. 데이터 문제가 아니다. 글꼴을 로컬에서 내주면 통과하고, GitHub Actions 의 Test 가 최종 기준이다.
