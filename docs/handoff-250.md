# 자율 작업 인수인계 — 191편에서 250편으로 (id 228~286)

작업 브랜치 `auto/quotes-250`(origin/main 686a71a 에서 시작). 이 문서만 보고 이어서 할 수 있게 적는다.

## 규칙
- main 에는 사용자 승인 없이 올리지 않는다. 강제 push 와 PR 은 하지 않는다. 끝나면 staging 에 병합해 push 한다
- 로그인·동기화 코드, `collector/`, `.github/`, 인스타그램 파일(`promo/` 등)은 건드리지 않는다
- 후보 검토 상한 180편, 최종 250편을 넘기지 않는다
- 묶음마다 check · verify:sources · test:app 을 통과하고, push 뒤 GitHub Test 결과가 나온 다음에 다음 push 를 한다

## 묶음
- [x] 묶음 1 (228~237)
- [x] 묶음 2 (238~247)
- [x] 묶음 3 (248~257)
- [x] 묶음 4 (258~267)
- [x] 묶음 5 (268~277)
- [x] 묶음 6 (278~286)

59편을 모두 실었다. 명언 250편이다.

## 다음에 할 일
- staging 에 병합하고, staging 의 Test 와 Pages 를 확인한다. main 반영은 사용자에게 묻는다
- 다음 후보는 drafts/rejected-candidates-250.md 의 「예비」부터 본다(헤라클레이토스가 맨 앞이다)

## 알아 둘 것
- 위키문헌·위키인용집은 한꺼번에 많이 열면 막는다(429). 하나씩 0.4초쯤 띄워 연다
- 아오조라 문고(Shift_JIS)와 zeno.org(Latin-1)는 UTF-8 이 아니다. verify-sources.js 가 읽을 수 있게 고쳤다
