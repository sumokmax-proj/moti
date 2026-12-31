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
- [ ] 묶음 6 (278~286)

## 고르고 원문까지 확인했지만 아직 싣지 않은 것
| id(예정) | 저자 | 원문 | 출처 | 주소 |
|---|---|---|---|---|
| 278 | 버지니아 울프 | Lock up your libraries if you like; but there is no gate, no lock, no bolt, that you can set upon the freedom of my mind. | 『자기만의 방』 4장 | https://gutenberg.net.au/ebooks02/0200791h.html |
| 279 | 에드워드 기번 | every man who rises above the common level has received two educations: the first from his teachers; the second, more personal and important, from himself. | 『회고록』, 로잔 시절 | https://www.gutenberg.org/cache/epub/6031/pg6031.txt |
| 280 | 이디스 워튼 | There are two ways of spreading light: to be / The candle or the mirror that reflects it. | 『아르테미스가 악타이온에게』 「잔테의 베살리우스」 | https://en.wikisource.org/wiki/Artemis_to_Act%C3%A6on_(1909)/Vesalius_in_Zante |
| 281 | G. K. 체스터턴 | if a thing is worth doing, it is worth doing badly. | 『무엇이 잘못되었나』 4부 14장 | https://www.gutenberg.org/cache/epub/1717/pg1717.txt |
| 282 | 조지 버나드 쇼 | You see things; and you say 'Why?' But I dream things that never were; and I say 'Why not?' | 『므두셀라로 돌아가라』 1부 1막, 뱀의 대사 | https://www.gutenberg.org/cache/epub/13084/pg13084.txt |
| 283 | 프리드리히 니체 | man muss noch Chaos in sich haben, um einen tanzenden Stern gebären zu können. | 『차라투스트라는 이렇게 말했다』 「차라투스트라의 머리말」 5 | https://www.gutenberg.org/cache/epub/7205/pg7205.txt |
| 284 | 마다치 임레 | Mondottam, ember: küzdj és bízva bízzál! | 『인간의 비극』 15장, 주님의 마지막 말 | https://hu.wikisource.org/wiki/Az_ember_trag%C3%A9di%C3%A1ja |
| 285 | 산티아고 라몬 이 카할 | Todo hombre puede ser, si se lo propone, escultor de su propio cerebro | 『과학 연구를 위한 규칙과 조언』 2판 머리말 | https://es.wikiquote.org/wiki/Santiago_Ram%C3%B3n_y_Cajal |
| 286 | 표도르 도스토옙스키 | Я думаю, что все должны прежде всего на свете жизнь полюбить. | 『카라마조프 가의 형제들』 5권 3장, 알료샤의 말 | https://ru.wikisource.org/wiki/%D0%91%D1%80%D0%B0%D1%82%D1%8C%D1%8F_%D0%9A%D0%B0%D1%80%D0%B0%D0%BC%D0%B0%D0%B7%D0%BE%D0%B2%D1%8B_(%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9)/%D0%9A%D0%BD%D0%B8%D0%B3%D0%B0_%D0%BF%D1%8F%D1%82%D0%B0%D1%8F/III |

## 다음에 할 일
- 위 표의 순서대로 다음 묶음을 싣는다
- 다 실으면 README·PLANNING 의 편수를 고치고 staging 에 병합한다

## 알아 둘 것
- 위키문헌·위키인용집은 한꺼번에 많이 열면 막는다(429). 하나씩 0.4초쯤 띄워 연다
- 아오조라 문고(Shift_JIS)와 zeno.org(Latin-1)는 UTF-8 이 아니다. verify-sources.js 가 읽을 수 있게 고쳤다
