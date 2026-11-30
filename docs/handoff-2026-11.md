# 자율 작업 중간 정리 — 2026-11-29 (사용자 요청으로 중단)

목표 50편 가운데 **10편(178~187)을 실었다.** staging 에는 아직 반영하지 않았다.

## 한 것 (브랜치 auto/quotes-191, push 됨)
- verify:sources 고침 — 오류 페이지는 FETCH-FAILED 로 센다. 구텐베르크 미러를 쓴다
- 재감사 — docs/audit-2026-11.md. 51 원전 주소를 바로잡았다
- 새 명언 178~187: 스피노자, 힐렐, 타르폰, 파스칼, 푸시킨, 조조, 장자, 육유, 사디, 플라톤. check·verify(--from 178)·test:app 통과

## 못 한 것
- CI 워크플로(test.yml, verify-sources.yml) — 로컬 브랜치 auto/ci-workflows 에만 있다. gh 토큰에 workflow 권한이 없어 push 가 거절됐다. `gh auth refresh -h github.com -s workflow` 를 한 뒤 `git push -u origin auto/ci-workflows` 를 하면 된다
- 묶음 2(188~197) — 초안만 있다: docs/drafts/quotes-188-197-draft.js. 원문 대조는 끝났다. 해설의 몇몇 사실(이육사 발표 월, 레오나르도 연도)은 다시 확인해야 한다
- 탈락 기록 — docs/drafts/rejected-candidates-2026-11.md (묶음 1)
- 사람 검증 체크리스트(docs/quote-review-2026-11.md), staging 반영 — 하지 않았다
- 일본어 원전(겐코·무사시·소세키)은 이 환경에서 열지 못했다

## 이어서 할 때
`node <scratch>/addbatch.js` 대신 초안을 quotes.js·quotes-context.js·quotes-vi.js 에 옮기고, 머리 주석(다음 id·번역 경로·[B]에 188)을 고친 뒤 check → verify --ids → test:app 순서로 돌린다.

## 2026-11-30 — 이어서 마침
- 묶음 2(188~197)를 초안에서 데이터로 옮기고 검증했다(docs/quote-review-2026-11.md). 초안 파일은 지웠다 — 내용은 quotes.js·quotes-context.js·quotes-vi.js 에 있다
- 20편(178~197)을 staging 과 main 에 반영했다. 161편
- 배포에서 docs/ 를 뺐다(pages.yml)
- CI 워크플로(auto/ci-workflows)는 여전히 로컬에만 있다
