# 사람 검증 체크리스트 — 2026-11 새 명언 10편 (id 178~187)

자율 작업(브랜치 `auto/quotes-191`)으로 실은 10편을 사람이 확인하는 문서다. staging 에만 올라가 있고, **main(본 앱)에는 이 검증을 마친 뒤에 합친다.**

기계 점검은 이미 통과했다 — `npm run check`(23/23), `npm run test:app`(115/115, 375×667·320×568 넘침 없음), `npm run verify:sources -- --from 178`(자율 작업 때). 여기서는 기계가 볼 수 없는 것만 본다.

---

## 검증 결과 — 2026-11-30 (사용자 위임으로 Claude 가 검증)

사용자가 두 가지를 정하고, 나머지는 Claude 에게 맡겼다.

| id | 결과 | 메모 |
|---|---|---|
| 178 스피노자 | 승인 | 마지막 문장·앞 문장 인용·1677 유고집 확인 |
| 179 힐렐 | 승인 | 「평화를 사랑하고 평화를 좇으라」는 1:12 로 앞에 있다. 연도 200(정리된 해)은 『미쉬나』 항목의 관례대로 둔다 |
| 180 타르폰 | 승인 | 「날은 짧고 일은 많은데…」는 2:15 로 바로 앞이다 |
| 181 파스칼 | 승인 | 서른아홉 사망(1623–1662), 347 의 뒤 문장 확인. 유명하지만 이미 실린 명언과 겹치지 않는다 |
| 182 푸시킨 | 승인 (고침) | 사용자 결정: 널리 퍼진 번역의 말투로. 그 번역은 번역자가 불분명해(1950 조영희 역이 통설, 백석설도 있음) 그대로 옮기지 않고, 익숙한 말투(「슬퍼하거나 노하지 말라」「기쁜 날이 오리니」)를 살려 원문에서 다시 옮겼다 — 「삶이 그대를 속일지라도 슬퍼하거나 노하지 말라! 우울한 날엔 참고 견뎌라. 믿으라, 기쁜 날이 오리니.」 смирись → 「참고 견뎌라」. 해설의 사실(1825 미하일롭스코예, 15세 예브프락시야 불프의 앨범, 같은 해 『모스크바 텔레그라프』 발표)은 확인 |
| 183 조조 | 승인 | 207 오환 원정 귀로, 쉰둘, 첫 구절·「盈縮之期 不但在天」 확인. 「烈士 → 뜻 높은 사람」 유지 |
| 184 장자 | 승인 | 붕새 이야기 다음의 잔·겨자씨 구절 확인 |
| 185 육유 | 승인 | 1166 주전론으로 파직, 산음, 1167 봄, 1125–1210, 시 9,300여 편 확인 |
| 186 사디 | 승인 | 다마스쿠스 대모스크의 야히야 묘, 가혹한 아랍 왕의 기도 부탁 — 이야기의 설정 확인. 75자지만 상한 안이고 「남의 아픔을 내 아픔으로」라는 나아갈 방향이 있다 |
| 187 소크라테스 | 승인 (고침) | 사용자 결정: **저자를 소크라테스로**, 출처는 「플라톤 『소크라테스의 변론』 38a」. 연도는 재판이 있던 기원전 399년. 공자·힐렐처럼 제자가 남긴 말과 같은 방식이다(소설 인물의 대사인 145·94 는 작가가 저자) |
| 51 반 고흐 링크 | 승인 | 웨이백 사본으로 둔다 |

이 환경에서는 Gutenberg·Ganjoor·Perseus 가 막혀 `verify:sources -- --from 178` 이 FETCH-FAILED 를 냈다(원문을 연 8편은 EXACT 6 · LETTERS-ONLY 2). 자율 작업 때 같은 명령으로 10편 모두 통과했으므로 데이터 문제는 아니다.

아래 체크 칸은 검증할 때 쓴 원본으로 남긴다.

---

## 검증하는 방법

- **staging**: https://motimoti.page/staging/
- **명언별 주소**: `https://motimoti.page/staging/{ko|en|vi}/{id}/` — 예) https://motimoti.page/staging/ko/178/
  - 그 주소로 들어가면 그 명언이 첫 쪽으로 나온다. **작가 이름을 누르면** 출처 쪽지(출처·원문·문맥 해설·원전 링크)가 열린다.
- 명언마다 아래 블록의 칸을 채운다. 결정은 맨 아래 「결정」 줄에 `승인` / `반려` / `보류` 중 하나를 적고, 반려·보류면 이유를 한 줄 적는다.
- 다 보고 나면 Claude 에게 「검증 끝났어, 문서 봐」라고 하면 된다. 승인한 것만 main 에 합친다.

### 반려하면 어떻게 되나

`npm run check` 는 id 에 **빈 번호가 없어야** 하고, 지운 id 는 `quotes-retired.js` 에 이유와 함께 남기라고 막는다(퍼진 주소가 깨지지 않게). 그런데 이 10편은 **본 앱에 실린 적이 없어 주소가 퍼진 적이 없다**(staging 은 검색 제외). 그래서 두 길 중 하나를 고른다.

- **번호 다시 매기기 (추천)** — 반려한 편을 빼고 뒤의 명언을 앞으로 당겨 178부터 빈 데 없이 다시 매긴다. main 에 합치기 전이므로 아무 주소도 깨지지 않는다. (staging 에서 하트를 눌러 둔 것만 엉뚱한 명언을 가리킬 수 있다 — 시험용이라 무시해도 된다.)
- **퇴장 기록 남기기** — 그 id 를 「삭제된 id」 와 `quotes-retired.js` 에 이유와 함께 적는다. 본 앱에도 「이 쪽은 책에서 뺐다」 페이지가 영구히 남는다. 본 앱에 실린 적 없는 명언에는 과하다.

---

## 공통 확인 (한 번만)

- [ ] staging 첫 화면이 열리고, 「다음」으로 넘길 때 새 명언(178~187)이 섞여 나온다
- [ ] 판권면(즐겨찾기 화면 맨 아래 「이 책에 대하여」)의 명언 수가 **151편**이다
- [ ] 휴대폰에서 긴 명언(186 사디, 179 힐렐, 182 푸시킨)이 한 화면에 들어간다
- [ ] 명언별 주소 하나를 카카오톡에 붙였을 때 미리보기 카드가 나온다 (예: /staging/ko/181/)
- [ ] EN · KO · VN β 를 바꿔도 같은 명언이 그대로 있다

---

## 명언별 확인

각 블록의 길이는 한국어/영어 글자 수다. 기준은 「한국어 40자 안쪽이 기본, 넘기면 이유가 있어야 한다」(QUOTE_STANDARDS 3장).

### 178 · 바뤼흐 스피노자 — 『에티카』 5부 정리 42 주석 (1677)
> 탁월한 것은 모두 드문 만큼 어렵다.
> *All things excellent are as difficult as they are rare.*

- 원문: *omnia præclara tam difficilia quam rara sunt.* (라틴어) — 책의 마지막 문장. 원문 앞의 「Sed(그러나)」는 뺐다
- 근거: ① 원문 대조 — [라틴어 위키문헌](https://la.wikisource.org/wiki/Ethica/Pars_quinta_-_De_potentia_intellectus_seu_de_libertate_humana) · 영어 정본 R. H. M. Elwes ([Gutenberg](https://www.gutenberg.org/cache/epub/3800/pg3800.txt))
- 길이 20 / 55 · 태그 success, perseverance · 화면: [ko](https://motimoti.page/staging/ko/178/) · [en](https://motimoti.page/staging/en/178/)
- 고른 이유: 짧고, 「어렵다」를 포기의 이유가 아니라 가치의 증거로 뒤집는다
- Claude 가 걱정하는 점: 없음. 다만 영역은 「are as difficult as they are rare」 — 정본 문구 그대로라 한국어와 어순이 다르다

- [ ] 스피노자의 말이 맞다 (출처 쪽지의 원전 링크를 열어 마지막 문장 확인)
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 혼자 읽어도 뜻이 서고, 마음이 움직인다
- [ ] 문맥 해설의 사실이 맞다 (기하학식 구성, 바로 앞 문장 인용, 1677년 유고집)
- [ ] 베트남어: *Mọi điều cao quý đều khó khăn bao nhiêu thì hiếm hoi bấy nhiêu.* (원문에서, 베타)
- 결정:

### 179 · 힐렐 — 『미쉬나』 「아보트」 1:14 (약 200년 정리)
> 내가 나를 위하지 않으면 누가 나를 위하겠는가? 내가 나만을 위한다면 나는 무엇인가? 지금이 아니면 언제인가?
> *If I am not for myself, who will be for me? But if I care for myself only, what am I? And if not now, when?*

- 원문: *אם אין אני לי, מי לי. וכשאני לעצמי, מה אני. ואם לא עכשיו, אימתי.* (히브리어)
- 근거: ① 원문 대조 — [히브리어 위키문헌](https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%90%D7%91%D7%95%D7%AA_%D7%90) · 영어 정본 Joseph I. Gorfinkle ([Gutenberg](https://www.gutenberg.org/cache/epub/8547/pg8547.txt))
- 길이 61 / 107 · 태그 energy, meaning · 화면: [ko](https://motimoti.page/staging/ko/179/) · [en](https://motimoti.page/staging/en/179/)
- 고른 이유: 세 물음이 자기 존중 → 타인 → 지금 행동으로 이어진다. 「지금이 아니면 언제인가」가 발전성을 준다
- Claude 가 걱정하는 점: **연도 200** 은 『미쉬나』가 글로 정리된 때다. 힐렐 본인은 기원전 1세기 말 사람이라, 판권면의 시대 표시와 출처 쪽지의 연도는 이 값을 따른다. 61자로 길다(세 물음이라 줄이면 뜻이 깨진다)

- [ ] 힐렐의 말이 맞다
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 61자를 감수할 만하다
- [ ] 문맥 해설의 사실이 맞다 (힐렐의 시대, 「평화를 사랑하고 평화를 좇으라」가 조금 앞에 있음, 약 200년간 구전)
- [ ] 연도를 200(정리된 해)으로 두는 게 괜찮다
- [ ] 베트남어: *Nếu tôi không vì mình, ai sẽ vì tôi? …* (원문에서, 베타)
- 결정:

### 180 · 랍비 타르폰 — 『미쉬나』 「아보트」 2:16 (약 200년 정리)
> 일을 다 끝내는 것은 네 몫이 아니다. 그러나 그 일에서 손을 놓을 자유도 네게는 없다.
> *It is not thy duty to complete the work, but neither art thou free to desist from it.*

- 원문: *לא עליך המלאכה לגמור, ולא אתה בן חורין ליבטל ממנה.* (히브리어)
- 근거: ① 원문 대조 — [히브리어 위키문헌](https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%90%D7%91%D7%95%D7%AA_%D7%91) · 영어 정본 Gorfinkle (2:21 로 번호가 다르다)
- 길이 49 / 85 · 태그 perseverance, meaning · 화면: [ko](https://motimoti.page/staging/ko/180/) · [en](https://motimoti.page/staging/en/180/)
- 고른 이유: 다 못 끝낼 일 앞에서 지치는 사람에게 「끝내지 않아도 된다, 다만 놓지 마라」 — 위로와 책임을 같이 준다
- Claude 가 걱정하는 점: 영어가 옛 말투(thy, thou)다. 정본 번역을 그대로 쓰는 규칙 때문이다. 179 힐렐과 같은 책이라 「다음」에서 비슷한 결이 이어질 수 있다

- [ ] 타르폰의 말이 맞다 (절 번호 2:16 / 2:21 차이 포함)
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 영어 옛 말투가 괜찮다
- [ ] 문맥 해설의 사실이 맞다 (1세기 후반, 바로 앞의 「날은 짧고 일은 많은데…」)
- [ ] 베트남어: *Hoàn tất công việc không phải là phận sự của ngươi, …* (원문에서, 베타)
- 결정:

### 181 · 블레즈 파스칼 — 『팡세』 347 (브룅슈비크 판, 1670)
> 인간은 자연에서 가장 약한 한 줄기 갈대일 뿐이다. 그러나 생각하는 갈대다.
> *Man is but a reed, the most feeble thing in nature; but he is a thinking reed.*

- 원문: *L’homme n’est qu’un roseau, le plus faible de la nature ; mais c’est un roseau pensant.* (프랑스어)
- 근거: ① 원문 대조 — [프랑스어 위키문헌](https://fr.wikisource.org/wiki/Pens%C3%A9es_(Pascal,_%C3%A9d._Brunschvicg)/Pens%C3%A9es/Section_VI) · 영어 정본 W. F. Trotter ([Gutenberg](https://www.gutenberg.org/cache/epub/18269/pg18269.txt))
- 길이 42 / 78 · 태그 meaning, hope · 화면: [ko](https://motimoti.page/staging/ko/181/) · [en](https://motimoti.page/staging/en/181/)
- 고른 이유: 약함을 인정한 다음 「생각한다」는 데서 존엄을 찾는다
- Claude 가 걱정하는 점: 아주 유명해서 「뻔하다」고 느낄 수 있다(3장 울림과 새로움). 「그래서 나는 무엇을 하지?」의 답은 해설 맨 끝 「잘 생각하도록 힘쓰자」에 있고, 명언 자체에는 약하다

- [ ] 파스칼의 말이 맞다
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 뻔하지 않고, 나아가게 하는 힘이 있다
- [ ] 문맥 해설의 사실이 맞다 (서른아홉에 사망, 쪽지를 엮은 책, 뒤 문장 인용)
- [ ] 베트남어: *Con người chỉ là một cây sậy, …* (원문에서, 베타)
- 결정:

### 182 · 알렉산드르 푸시킨 — 「삶이 그대를 속일지라도」 1연 (1825)
> 삶이 그대를 속일지라도 슬퍼하거나 노여워하지 마라! 우울한 날에는 마음을 가라앉혀라. 믿어라, 기쁨의 날이 오리니.
> *If life deceives you, do not grieve, do not be angry! On the day of gloom, be calm: the day of joy, believe it, will come.*

- 원문: *Если жизнь тебя обманет, / Не печалься, не сердись! / В день уныния смирись: / День веселья, верь, настанет.* (러시아어)
- 근거: ① 원문 대조 — [러시아어 위키문헌](https://ru.wikisource.org/wiki/%D0%95%D1%81%D0%BB%D0%B8_%D0%B6%D0%B8%D0%B7%D0%BD%D1%8C_%D1%82%D0%B5%D0%B1%D1%8F_%D0%BE%D0%B1%D0%BC%D0%B0%D0%BD%D0%B5%D1%82_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)) · 영어는 자체 번역
- 길이 64 / 122 · 태그 despair, hope · 화면: [ko](https://motimoti.page/staging/ko/182/) · [en](https://motimoti.page/staging/en/182/)
- 고른 이유: 한국에서 특히 사랑받는 시. 절망의 순간에 바로 닿는다
- Claude 가 걱정하는 점: **한국에 널리 퍼진 번역(「삶이 그대를 속일지라도 / 슬퍼하거나 노하지 말라 / 슬픈 날을 참고 견디면 / 기쁜 날이 오고야 말리니」)과 문구가 다르다.** 원문 「смирись」는 「견뎌라」보다 「마음을 가라앉혀라/받아들여라」에 가까워 원문을 따랐다. 익숙한 번역과 달라 어색하게 느낄 수 있다. 64자로 길다

- [ ] 푸시킨의 시가 맞다
- [ ] 한국어가 원문과 같은 뜻이다 — 특히 「смирись」 → 「마음을 가라앉혀라」
- [ ] 널리 알려진 번역과 다른 게 괜찮다
- [ ] 문맥 해설의 사실이 맞다 (미하일롭스코예 유배, 예브프락시야 불프의 앨범, 둘째 연, 같은 해 발표)
- [ ] 베트남어: *Nếu cuộc đời lừa dối bạn, …* · 저자 표기 *Aleksandr Sergeyevich Pushkin* (베트남어 위키백과 제목) (원문에서, 베타)
- 결정:

### 183 · 조조 — 「보출하문행」 중 「귀수수」 (207년 무렵)
> 늙은 천리마는 마구간에 엎드려 있어도 뜻은 천 리에 있고, 뜻 높은 사람은 늘그막에도 장한 마음이 그치지 않는다.
> *An old steed lies in its stable, but its will is a thousand li away; a man of spirit in his late years has an ardent heart that never ceases.*

- 원문: *老驥伏櫪，志在千里；烈士暮年，壯心不已。* (한문)
- 근거: ① 원문 대조 — [중국어 위키문헌 「龜雖壽」](https://zh.wikisource.org/zh-hant/%E9%BE%9C%E9%9B%96%E5%A3%BD) · 영어는 자체 번역
- 길이 63 / 141 · 태그 passion, challenge · 화면: [ko](https://motimoti.page/staging/ko/183/) · [en](https://motimoti.page/staging/en/183/)
- 고른 이유: 나이 들어도 뜻은 멈추지 않는다 — 늦었다고 느끼는 사람에게. 부족한 태그 passion
- Claude 가 걱정하는 점: 「烈士」를 「뜻 높은 사람」으로 옮겼다(현대 한국어 「열사」는 순국한 사람이라 뜻이 다르다). 63자로 길고, 원문 16자에 비해 풀어 쓴 편이다. 연도 207은 「무렵」 — 지은 해가 정확히 기록돼 있지는 않다

- [ ] 조조의 시가 맞다
- [ ] 한국어가 원문과 같은 뜻이다 — 특히 「烈士」
- [ ] 63자를 감수할 만하다
- [ ] 문맥 해설의 사실이 맞다 (오환 원정에서 돌아오던 207년 무렵, 쉰 넘은 나이, 첫 구절과 끝 구절 인용)
- [ ] 베트남어: *Ngựa hay đã già nằm trong chuồng, …* · 저자 *Tào Tháo* (원문에서, 베타)
- 결정:

### 184 · 장자 — 『장자』 소요유편 (기원전 300년 무렵)
> 물이 두텁게 쌓이지 않으면 큰 배를 띄울 힘이 없다.
> *If water is not heaped up deep, it lacks the strength to bear a great boat.*

- 원문: *水之積也不厚，則負大舟也無力。* (한문)
- 근거: ① 원문 대조 — [중국어 위키문헌 「逍遙遊」](https://zh.wikisource.org/zh-hant/%E8%8E%8A%E5%AD%90/%E9%80%8D%E9%81%99%E9%81%8A) · 영어는 자체 번역
- 길이 29 / 75 · 태그 preparation, perseverance · 화면: [ko](https://motimoti.page/staging/ko/184/) · [en](https://motimoti.page/staging/en/184/)
- 고른 이유: 짧고, 큰일을 하려면 먼저 깊이 쌓아야 한다는 준비의 비유. 부족한 태그 preparation
- Claude 가 걱정하는 점: 원전 맥락은 「큰 것에는 그만한 바탕이 필요하다」는 이야기라 「노력해서 쌓아라」로 읽는 것은 해석이 조금 들어간다. 명언 자체는 원문 그대로라 문제는 없다

- [ ] 장자의 말이 맞다
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 문맥 해설의 사실이 맞다 (붕새 이야기, 바로 뒤 「잔의 물…겨자씨」 구절)
- [ ] 베트남어: *Nước tích tụ không đủ dày thì không đủ sức chở thuyền lớn.* · 저자 *Trang Tử* (원문에서, 베타)
- 결정:

### 185 · 육유 — 「유산서촌」 (1167)
> 산 겹치고 물 굽이쳐 길이 없는가 했더니, 버들 짙고 꽃 환한 곳에 또 한 마을이 있구나.
> *Hills upon hills, streams winding on — I doubted there was a road; then, dark willows and bright flowers, and another village.*

- 원문: *山重水複疑無路，柳暗花明又一村。* (한문)
- 근거: ① 원문 대조 — [중국어 위키문헌 「遊山西村」](https://zh.wikisource.org/zh-hant/%E9%81%8A%E5%B1%B1%E8%A5%BF%E6%9D%91) · 영어는 자체 번역
- 길이 50 / 126 · 태그 hope, despair · 화면: [ko](https://motimoti.page/staging/ko/185/) · [en](https://motimoti.page/staging/en/185/)
- 고른 이유: 「길이 끊겼다 싶을 때 새 길이 나온다」의 원전. 한국에서도 「유암화명」으로 알려진 구절
- Claude 가 걱정하는 점: 원래는 산길 풍경을 그린 시다. 「절망 끝의 희망」으로 읽는 것은 후대의 관용적 해석이고, 해설도 그 선을 넘지 않게 「길이 끊긴 듯한 자리에서 마을을 만난 것이다」까지만 썼다

- [ ] 육유의 시가 맞다
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] 문맥 해설의 사실이 맞다 (1166년 파직, 산음 = 사오싱, 이듬해 봄, 여든다섯, 시 만 편 가까이)
- [ ] 베트남어: *Núi non trùng điệp, …* · 저자 *Lục Du* (원문에서, 베타)
- 결정:

### 186 · 사디 — 『굴리스탄』 1장 열 번째 이야기 (1258)
> 아담의 자손은 서로의 지체이니, 창조될 때 한 근원에서 나왔기 때문이다. 세월이 한 지체를 아프게 하면 다른 지체도 편히 있지 못한다.
> *The children of Adam are limbs of one another, for in creation they are of one essence. When the world brings pain to one limb, the other limbs have no rest.*

- 원문: *بنی آدم اعضایِ یکدیگرند / که در آفرینش ز یک گوهرند / چو عضوی به درد آورد روزگار / دگر عضوها را نماند قرار* (페르시아어)
- 근거: ① 원문 대조 — [Ganjoor](https://ganjoor.net/saadi/golestan/gbab1/sh10) (페르시아 고전 시 전문 사이트) · 영어는 자체 번역
- 길이 **75** / 157 · 태그 meaning · 화면: [ko](https://motimoti.page/staging/ko/186/) · [en](https://motimoti.page/staging/en/186/)
- 고른 이유: 이란에서 가장 사랑받는 시구 가운데 하나. 남의 아픔이 내 아픔이라는 말
- Claude 가 걱정하는 점: **10편 중 가장 길다(75자).** 「나아가게 하는가(발전성)」가 다른 명언보다 약하다 — 동기부여보다 연대의 말이다. 원문 넷째 줄 뒤에 이어지는 「남의 고통에 무심하면 사람이라 불릴 수 없다」를 뺐기 때문에 행동으로 이어지는 부분이 명언에는 없다. 태그도 하나뿐이다

- [ ] 사디의 시가 맞다
- [ ] 한국어가 원문과 같은 뜻이다 — 「روزگار(세월·세상)」
- [ ] 75자를 감수할 만하고, 이 앱(다시 나아가게 하는 말)에 맞는다
- [ ] 문맥 해설의 사실이 맞다 (다마스쿠스 대모스크, 세례 요한의 무덤, 가혹한 아랍 왕의 기도 부탁) — 원문 이야기와 대조가 필요하다
- [ ] 베트남어: *Con cháu Adam là tay chân của nhau, …* (원문에서, 베타)
- 결정:

### 187 · 플라톤 — 『소크라테스의 변론』 38a (기원전 390년 무렵)
> 검토하지 않는 삶은 사람이 살 만한 삶이 아니다.
> *The unexamined life is not worth living.*

- 원문: *ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ* (고대 그리스어)
- 근거: ① 원문 대조 — [Perseus](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0169%3Atext%3DApol.%3Asection%3D38a) · 영어 정본 Benjamin Jowett ([Gutenberg](https://www.gutenberg.org/cache/epub/1656/pg1656.txt))
- 길이 27 / 40 · 태그 meaning, challenge · 화면: [ko](https://motimoti.page/staging/ko/187/) · [en](https://motimoti.page/staging/en/187/)
- 고른 이유: 짧고, 자기를 돌아보라는 배움(學)의 말. 앱의 목표(한 줄에서 책으로)와 잘 맞는다
- Claude 가 걱정하는 점: **저자 표기.** 말한 사람은 소크라테스, 쓴 사람은 플라톤이다. 지금은 저자를 「플라톤」으로 두고 출처에 「소크라테스의 말」을 적었다. 사람들은 보통 「소크라테스의 말」로 안다. 「소크라테스」로 바꿀지, 지금처럼 둘지 정해 주세요

- [ ] 원문이 맞다
- [ ] 한국어가 원문과 같은 뜻이다
- [ ] **저자를 플라톤으로 둘지, 소크라테스로 바꿀지**: ____
- [ ] 문맥 해설의 사실이 맞다 (기원전 399년, 일흔 넘음, 형벌 제안 자리, 플라톤이 법정에 있었음)
- [ ] 베트남어: *Một cuộc đời không được tự vấn thì không đáng sống đối với con người.* · 저자 *Platon* (원문에서, 베타)
- 결정:

---

## 함께 판단할 것 (10편 밖)

- **51 반 고흐의 원전 링크** — 반 고흐 편지 사이트가 빈 화면만 돌려주게 되어, 웨이백 사본(2026-03-06)으로 바꿨다. 이 링크가 출처 쪽지에서 잘 열리는지 한 번 본다: https://motimoti.page/staging/ko/51/ (작가 이름 누르기)
  - [ ] 웨이백 사본 링크로 두어도 괜찮다
- 재감사 전체 결과: [docs/audit-2026-11.md](audit-2026-11.md) — 141편 모두 원문 확인, 새 오귀속 판정 없음
- 탈락 후보와 이유: [docs/drafts/rejected-candidates-2026-11.md](drafts/rejected-candidates-2026-11.md) — 20편 검토, 10편 실음(탈락률 50%)

## 다 보고 나면

1. Claude 에게 「검증 끝났어」라고 알린다
2. 반려가 있으면 위 「반려하면 어떻게 되나」대로 정리한다
3. 승인한 것을 main 에 합친다 → https://motimoti.page/ 에 반영된다
