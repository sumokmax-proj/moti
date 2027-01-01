// 수록 기준: QUOTE_STANDARDS.md. 근거가 그 시대의 기록까지 이어지고 위치를 댈 수
// 있는 명언만 싣는다(원문 대조 또는 믿을 만한 2차 자료의 인용 확인).
// 모든 항목은 original, lang, source, year, sourceUrl을 반드시 포함한다.
// source 는 { ko, en } — 작가 이름을 누르면 열리는 출처 시트에 보인다.
// kind 는 책·시 같은 저작이 아닐 때만 붙인다(speech·letter·diary·interview·
// calligraphy·inscription·testimony). QUOTE_STANDARDS.md 2장.
// circa: true — 연도가 대략이다(고대·중세 저작). 출처 쪽지에 「~년경」으로 보인다.
// cited: true — 아래 [B] 인용 확인 항목. 쪽지의 링크가 「출처 확인 자료」가 된다.
// 출처를 제시할 수 없으면 등재하지 않는다. 애매하면 탈락시킨다.
//
// id 규칙: app.js의 즐겨찾기가 id로만 매칭하므로 id는 절대 재사용하지 않는다.
// 삭제된 id: 1,2,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,
//            27,28,29,31,32,33,34,35,36,38,39,40,49,62
// 다음 id: 387
//
// ── 이중 언어 ────────────────────────────────────────────────────────────
// text 와 author 는 { ko, en } 이다. 화면은 q.text[lang] 으로 읽는다.
//
// text.en 은 세 가지 경로로 만들어졌다.
//
//  1) original 그대로 (144개) — lang 이 "en" 인 항목. 이미 1차 출처와 문자
//     그대로 대조를 마친 문장이라 번역을 거치지 않는 것이 가장 정확하다.
//     예외는 id 54 처칠과 id 4 노자 — 각각 연설과 문장의 중간을 잘라온 것이라
//     소문자로 시작해서, 화면에 단독으로 놓이는 만큼 첫 글자만 대문자로 올렸다.
//     (82 페인, 84 스티븐슨, 101 앤 브론테, 104 메리 셸리, 정본 영역의
//      93 아우렐리우스도 같다. 134 엘리엇은 첫머리 접속사 「But」 를 떼고
//      대문자로 올렸다. 191 터브먼도 브래드퍼드가 옮긴 말의 중간이라 같다.)
//
//  2) 공개된 정본 영역 (60개) — translator 필드가 있는 항목. 번역자와 그
//     번역문을 직접 열어 대조한 URL을 함께 기록한다.
//       id 4  노자      James Legge
//       id 30 괴테      Bayard Taylor
//       id 37 파스퇴르   R. L. Devonshire (Vallery-Radot 『The Life of Pasteur』)
//       id 43 공자      James Legge
//       id 44 맹자      James Legge
//       id 46 세네카     Richard M. Gummere
//       id 51 반 고흐    반 고흐 미술관 / Huygens ING 공식 영역
//       id 52 베토벤     Henry Edward Krehbiel (Thayer 『Life of Beethoven』)
//       id 66 아우렐리우스 George Long
//       id 67 에픽테토스  Thomas Wentworth Higginson
//       id 68 니체      Anthony M. Ludovici
//       id 80 공자      James Legge
//       id 89 세네카     Richard M. Gummere
//       id 90 공자      James Legge
//       id 93 아우렐리우스 George Long
//       id 97 노자      James Legge
//       id 98 몽테뉴     Charles Cotton (W. C. Hazlitt 편)
//       id 105 탕왕      James Legge
//       id 111 세네카    Richard M. Gummere
//       id 112 세르반테스 John Ormsby
//       id 119 괴테      Bayard Taylor
//       id 127 단테      Henry Wadsworth Longfellow
//       id 133 아우렐리우스 George Long
//       id 141 노자      James Legge
//       id 142 맹자      James Legge
//       id 154 증자      James Legge
//       id 158 몽테뉴     Charles Cotton
//       id 168 자공      James Legge
//       id 173 자하      James Legge
//       id 177 공자      James Legge
//       id 178 바뤼흐 스피노자 R. H. M. Elwes
//       id 179 힐렐     Joseph I. Gorfinkle
//       id 180 랍비 타르폰 Joseph I. Gorfinkle
//       id 181 블레즈 파스칼 W. F. Trotter
//       id 187 소크라테스 Benjamin Jowett
//       id 189 톨스토이   Louise and Aylmer Maude
//       id 190 레오나르도 Jean Paul Richter
//       id 195 위고      Isabel F. Hapgood
//       id 223 미겔 데 세르반테스 John Ormsby
//       id 226 붓다 F. Max Müller
//       id 266 단테 알리기에리 Henry Wadsworth Longfellow
//       id 276 벤 아자이 Joseph I. Gorfinkle
//       id 283 프리드리히 니체 Thomas Common
//       id 286 표도르 도스토옙스키 Constance Garnett
//       id 307 프리드리히 니체 Thomas Common
//       id 317 공자 James Legge
//       id 318 공자 James Legge
//       id 319 안연 James Legge
//       id 320 손무 Lionel Giles
//       id 339 세네카 John W. Basore
//       id 340 페리클레스 Richard Crawley
//       id 342 에픽테토스 Thomas Wentworth Higginson
//       id 343 마르쿠스 아우렐리우스 George Long
//       id 349 단테 알리기에리 Henry Wadsworth Longfellow
//       id 350 레오나르도 다 빈치 Jean Paul Richter
//       id 351 미겔 데 세르반테스 John Ormsby
//       id 354 미셸 드 몽테뉴 Charles Cotton
//       id 355 블레즈 파스칼 William Finlayson Trotter
//       id 358 임마누엘 칸트 Thomas Kingsmill Abbott
//       id 370 아이스킬로스 Gilbert Murray
//
//  3) 자체 번역 (146개) — translator 가 없는 항목. 공개된 정본 영역을 찾지
//     못해 original 에서 직접 옮겼다. id 41,42,45,56,59,60,63,64,71,79,87,88,91,106,107,114,115,124,125,126,128,
//     129,130,146,147,149,151,163,165,166,167,169,172,182,183,184,185,186,188,192,193,194,196,197,
//     198,199,200,201,202,203,204,206,207,
//     208,209,210,211,212,213,214,217,
//     218,219,220,221,222,224,225,227,
//     230,231,232,235,236,237,
//     242,243,244,245,246,247,
//     253,254,255,256,257,
//     263,264,265,267,
//     272,273,274,275,277,
//     284,285,
//     287,288,291,292,294,295,
//     301,302,303,304,305,
//     308,314,315,316,
//     321,322,323,324,325,326,
//     327,328,329,330,331,332,333,334,335,336,
//     337,338,341,344,345,346,
//     347,348,352,353,356,
//     360,361,363,366,
//     368,373,375,
//     .
//     (59·114·115·129·197·221·237·272·335 는 한국어 원문이라 text.en 만 자체 번역이다.)
//     정본을 찾으면 여기서 2)로 승급시킨다.
//
// translator 가 없다는 것은 자체 번역이라는 뜻이다. 이 규칙을 바꾸지 말 것.
//
// 한국어 text 는 반드시 original 에서 번역한다. 원문의 주장(주어/서술어/한정
// 조건)을 바꾸는 의역은 금지한다. 영어도 같은 규율을 따른다.
//
// ── 검증 상태 ────────────────────────────────────────────────────────
// [A] sourceUrl을 직접 열어 original이 문자 그대로 있음을 대조 완료:
//     3, 4, 30, 37, 43, 44, 45, 46, 47, 48, 51, 53, 54, 56~61, 63~71, 82~187, 189~221, 223~227, 229, 231~264, 266~273, 275~284, 286, 292, 294~304, 307, 309~311, 314, 317~326, 329~332, 334~344, 347~349, 351, 353~354, 357, 359, 361~362, 364~366, 369~373, 376~378, 380~383, 385
//     (82~91 은 sourceUrl 을 받아 original 이 페이지에 있는지 기계로 대조했다.
//      90 의 Legge 영역은 구텐베르크 평문의 "--" 를 "—" 로, 91 은 위키문헌이
//      본문 사이에 끼운 이문 주석 「己 一作已」을 빼고 저본 己 로 대조했다.
//      107 호라티우스는 렌더링된 페이지가 행 번호 「40」을 끼워 넣어, 위키텍스트로
//      대조했다. 108 트웨인은 구텐베르크 평문의 "--" 를 text.en 에서 "—" 로 적었다.
//      112·113 은 작품 속 속담 인용이다 — QUOTE_STANDARDS.md v1.5.
//      115 윤동주는 1948 초판 표기(「우르러」「한점」)를 original 에 두고,
//      text.ko 는 표준 표기 「우러러」「한 점」으로 적었다.
//      130 이백은 91 처럼 이문 주석 「浪 一作波」를 빼고 대조했고, zh-hant 페이지가
//      보여주는 「掛」로 적었다(원 위키텍스트는 「挂」). 133 아우렐리우스는 위키문헌
//      전사가 「ἄνδραδιαλέγεσθαι」로 붙여 쓴 것을 띄어 적고 글자 단위로 대조했다.
//      137 에디슨은 에디슨이 쓴 글이 아니라 곁에서 들은 월터 맬러리의 증언이다 —
//      에디슨 생전(1910)에 나온 전기에 실렸다(v1.6 근거 2 「직접 들은 사람의 기록」).
//      138 루스벨트·142 맹자는 혼자 서는 구간을 발췌했다(v1.9). 138 은 문장 중간이라
//      첫 글자를 대문자로 올렸고, 142 는 앞 구절(有為者辟若掘井)까지 넣으면 Legge
//      영역이 205자로 영어 상한을 넘었다. 145 제임스는 작품 속 인물(스트레더)의 말이다.
//      149 괴테는 Taylor 영역 2부를 찾지 못해 자체 번역이다(30·119 는 Taylor 1부). 151 안데르센은
//      동화 속 나비의 말, 155 프랭클린은 113 처럼 「가난한 리처드」 격언 인용이다.
//      157 루스벨트·164 켈러는 문장 중간이라 첫 글자를 대문자로 올렸다. 159 존슨은 소설 속
//      장인의 대사로, 그는 뒤에 날다가 호수에 떨어진다 — 맥락은 풍자지만 문장 자체를 실었다.
//      165 이백은 위키문헌의 이문 주석(「一作…」)을 빼고 본문 그대로 대조했다.
//      171 엘리엇은 맺음말 문장의 앞부분을 발췌했다(v1.9). 174 키츠는 원문의 「--」를 「—」로,
//      뒤 문장 머리의 대문자(Even·Proverb·Life)를 소문자로 적었다.
//      177 은 『논어』 첫 구절로 motimoti 의 모토다. 저자당 상한을 전체의 3% 로 바꾼 뒤(v1.11)
//      공자의 4번째로 실었다. 時 는 「때때로」(널리 알려진 풀이)로, Legge 는 「늘 꾸준히」로 읽었다.
//      178~197 은 2026-11 자율 작업으로 실었다(검증 2026-11-30, docs/quote-review-2026-11.md).
//      189 톨스토이·195 위고는 소설 속 인물(쿠투조프·마들렌)의 말로, 작가를 저자로 적는다.
//      191 터브먼은 브래드퍼드가 받아 적은 본인의 말이다(137 과 같은 「직접 들은 사람의 기록」).
//      190 레오나르도의 연도는 노트 전체에 걸친 대략값이다(circa).
//      178 스피노자는 끝 문장의 「Sed(그러나)」를 떼고 옮겼다(134 와 같은 방식). 179·180 은 『미쉬나』
//      「아보트」로, 히브리어 위키문헌과 고핑클 영역(1913)을 대조했다 — 고핑클 평문의 각주 번호 「(33)」 는
//      글자 단위로 빼고 대조했다. 181 파스칼은 위키문헌의 각주 표시 「[ 19 ]」 를 빼고 대조했다.
//      187 은 플라톤이 기록한 소크라테스의 말이다. 말한 사람을 저자로, 기록한 책을 출처로 적는다
//      (공자·힐렐처럼 제자가 남긴 말과 같은 방식. 145 처럼 소설 속 인물의 대사는 작가가 저자다).
//      Jowett 영역은 문장 중간이라 첫 글자를 대문자로 올렸다.
//      198~227 은 2026-12 자율 작업으로 실었다(docs/quote-review-2026-12.md).
//      198 광무제는 『후한서』가 전하는 말로, 말한 사람을 저자로 적는다(187 과 같은 방식). 201 범중엄은 「其必曰」 뒤의 말을 옮겼다.
//      202 의 조조(鼂錯)는 한나라 대신이다. 205 멜빌은 앞의 「But」 을 떼고 첫 글자를 대문자로 올렸다.
//      208 겐코는 활쏘기 스승의 말을 겐코가 적은 것으로, 문장 뒤가 쉼표로 이어지는 데서 발췌했다. 211 실러·212 세네카·213 테렌티우스는
//      희곡 인물의 대사라 작가를 저자로 적는다. 216 베이컨은 문장 중간이라 첫 글자를 대문자로 올렸다.
//      218 진승은 『사기』가 전하는 말이다. 219 묵자는 짝을 이룬 문장의 앞 절, 220 홍자성은 뒷짝을 발췌했다.
//      221 양사언은 『가곡원류』의 표기를 original 에 두고 text.ko 는 표준 표기로 적었다(115 와 같다). 『청구영언』에는 무명씨로 실려 있다.
//      223 세르반테스는 문장의 앞부분(원문·영역 모두 쌍반점 앞)을 발췌하고 마침표를 찍었다. 225 룩셈부르크의 손글씨 원고에는
//      「der Andersdenkenden」 으로 적혀 있다고 한다(독일어 위키인용집) — sourceUrl 의 인쇄본 문구를 따랐다. 226 은 『법구경』으로 붓다의 말로 전한다.
//      228~286 은 2026-12-31 에 시작한 자율 작업으로 실었다(docs/quote-review-250.md).
//      287~386 은 2026-12-31 밤에 시작한 자율 작업으로 실었다(docs/quote-review-350.md).
//      229 휘트먼은 시행을 이어 적었다(86 과 같은 방식). 231 아우구스티누스·235 이사는 문장의 앞부분을 발췌했다.
//      236 유비는 배송지 주가 인용한 『제갈량집』 속 유조로, 말한 사람을 저자로 적는다(187 과 같은 방식).
//      238 디킨스·239 셰익스피어·247 호메로스는 작품 속 인물의 말이라 작가를 저자로 적는다. 242 여몽은 『강표전』이 전하는 말로,
//      말한 사람을 저자로 적는다. 245 위고는 문장의 앞부분을 발췌했다. 247 은 Perseus 의 띄어 쓴 문장부호를 붙여 적었다.
//      250 제임스는 구텐베르크 평문의 강조 표시 「_is_」 를 빼고 적었다. 253 열자는 우화 속 우공의 말로 책의 이름난 저자를 적는다.
//      254 임제는 「爾且」 를, 255 프루스트는 문장 뒷부분을 뺀 발췌다. 256 괴테는 위키인용집 대신 zeno.org 의 본문 표기를 따랐다.
//      258·259 는 문장 중간이라 첫 글자를 대문자로 올렸다. 260 애디슨은 원문의 「--」 를 「—」 로 적었다. 258~260·266 은 작품 속 말이라
//      작가를 저자로 적는다. 261 러블레이스는 철자를 현대식으로 고친 팰그레이브 본문을 따랐다(1649년판은 「Stone Walls doe not」).
//      263 운문의 말은 『벽암록』이 전한다. 267 하피즈는 간주르의 모음 부호를 그대로 두었다.
//      269 디포·273 소세키·275 앗샵비·277 안데르센은 작품 속 화자의 말이라 작가를 저자로 적는다. 272 윤동주는 두 행을 한 문장으로 이었다.
//      276 벤 아자이는 「אַל תְּהִי בָז」 뒤의 이유 절이다. Gorfinkle 영역은 쌍반점 뒤라 첫 글자를 대문자로 올렸다.
//      279 기번은 첫머리 「But」 를 떼고 대문자로 올렸다. 281 체스터턴은 문장 중간이라 같다. 282 쇼·284 마다치·286 도스토옙스키는
//      작품 속 인물의 말이라 작가를 저자로 적는다. 285 카할은 문장의 앞부분을 발췌했다.
//      287~ 은 2026-12-31 밤에 시작한 자율 작업으로 실었다(docs/quote-review-350.md).
//      293 앤서니는 문장의 마지막 절을 발췌해 첫 글자를 대문자로 올렸다. 295 베르길리우스·296 콘래드는 작품 속 인물의 말이라
//      작가를 저자로 적는다. 296 은 구텐베르크 평문의 「--」 를 「—」 로 적었다.
//      297 디킨슨·299 윌콕스는 시행을 이어 적었다(86 과 같은 방식). 299 의 「them」 은 앞줄의 배들이라 text.ko 에 드러냈다.
//      301 볼테르·302 레싱은 작품 속 인물의 말이라 작가를 저자로 적는다. 305 페소아는 다른 이름 히카르두 헤이스로 쓴 시다.
//      307 니체·310 와일드는 문장 중간이라 첫 글자를 대문자로 올렸다(310 은 뒤 두 절의 발췌). 309 멜빌·310 와일드·316 실러는 작품 속
//      인물의 말이라 작가를 저자로 적는다. 311 홈스는 쌍점 앞까지 발췌하고 마침표를 찍었다. 314 는 아우구스티누스가 들은 목소리를 적은 것이다.
//      319 안연은 『맹자』, 324 사광은 『설원』, 325 초장왕은 『사기』가 전하는 말로, 말한 사람을 저자로 적는다(187 과 같은 방식).
//      322 황벽은 『완릉록』 끝의 게송으로, 널리 도는 「一番」 이 아니라 위키문헌 본문의 「一翻」 을 따랐다. 326 왕양명은 앞서 보낸 편지의 말을 스스로 다시 인용한 것이다.
//      330 체호프는 작품 속 인물의 말이라 작가를 저자로 적는다. 332 샤우키는 『아르리살라』 691호가 인용한 시구로 대조했다. 334 응우옌꽁쯔는 베트남어 원문이라 vi 도 원문 그대로다.
//      335 김천택은 위키문헌의 옛 표기를 original 에 두고 띄어 적었으며, text.ko 는 표준 표기와 요즘 말로 적었다(221 과 같다). 336 후쿠자와는 「と言えり(라고 한다)」 앞까지 발췌했다.
//      339 세네카는 앞부분을 발췌했다. 340 페리클레스는 투키디데스가 기록한 추도 연설로, 말한 사람을 저자로 적는다(187 과 같은 방식). 문장의 가운데를 발췌했고
//      Crawley 영역도 같은 구간이라 첫 글자를 대문자로 올렸다. 343 은 「τὸ」 로 묶인 명사구 전체다. 344 테오크리토스는 목자의 말이라 작가를 저자로 적는다.
//      349 단테는 비유의 첫 행만 발췌했다. 351 세르반테스는 돈키호테의 말이라 작가를 저자로 적는다.
//      354 몽테뉴는 옛 철자(mestier) 그대로다.
//      358 칸트는 위키인용집의 문구로 대조하고 영역은 Abbott 을 썼다.
//      362 는 제인의 말이라 작가를 저자로 적는다.
//      368 괴테는 희곡 속 인물의 말, 371 디킨스는 소설 속 서술자의 말이라 작가를 저자로 적는다. 370 아이스킬로스는 두 낱말만 발췌했고, Murray 영역도
//      그 자리의 한 행이다. 376 오스틴도 소설 속 인물의 말이다.
//      378 셰익스피어·381 몽고메리는 작품 속 인물의 말이라 작가를 저자로 적는다.)
// [B] 인용 확인(QUOTE_STANDARDS.md v1.6 ②) — 원문이 온라인에 없거나 이 환경에서
//     열리지 않아, 원문 위치를 짚어 인용한 2차 자료로 문구를 대조한 항목:
//     6(스탠퍼드 연설 2005.6.12), 21(LIFE 1955.5.2), 41(『난중일기』 1597.9.15),
//     42(유묵, 보물 제569-2호), 50(Cook 1913 1권 506쪽),
//     52(베겔러에게 보낸 편지 1801.11.16), 55(Harper's Monthly 1932, 165권 987호 406쪽),
//     188(키르케고르 일기 1843, 『유고』 IV A 164 — 위키인용집 Sourced 칸. 덴마크어 원본 SKS 는 이 환경에서 열지 못했다),
//     222(『잡기장』 K 293 — 독일어 위키인용집의 출처 있는 항목),
//     228(로버트 훅에게 보낸 편지 1676.2.5 — 영어 위키인용집의 출처 있는 항목),
//     230(「파트모스」 3~4행 — 독일어 위키인용집의 출처 있는 항목, 1873년 레클람판 시집 133쪽),
//     265(카푸스에게 보낸 편지 1903.7.16 — 독일어 위키인용집의 출처 있는 항목),
//     274(취라우 잠언 5 — 독일어 위키인용집의 출처 있는 항목),
//     285(『과학 연구를 위한 규칙과 조언』 2판 머리말 — 스페인어 위키인용집의 출처 있는 항목),
//     287(오스카 폴라크에게 보낸 편지 1904.1.27 — 독일어 위키인용집의 출처 있는 항목, 『편지 1902-1924』 28쪽),
//     288(『미켈란젤로의 생애』 1908년 아셰트판 11쪽 — 프랑스어 위키인용집의 출처 있는 항목),
//     289(『세계의 시민』 편지 7 — Quote Investigator 2014.5.27),
//     290(「서명첩에 부쳐」 — 영어 위키인용집의 출처 있는 항목),
//     291(쾨니히스베르크 강연 1930.9.8 — 독일어 위키인용집의 출처 있는 항목),
//     293(1906.2.15 연설 — 영어 위키인용집의 출처 있는 항목),
//     305(『히카르두 헤이스 송시』 — 포르투갈어 위키인용집의 출처 있는 항목),
//     306(일기 1922.10.14 — 영어 위키인용집의 출처 있는 항목, 『캐서린 맨스필드의 일기』(1927)),
//     308(「볼프 폰 칼크로이트 백작을 위한 진혼곡」 마지막 행 — 독일어 위키인용집의 출처 있는 항목, 1931년 인젤판 33쪽),
//     312(「교회법과 봉건법에 관한 논문」 1765 — 영어 위키인용집의 출처 있는 항목),
//     313(존 애덤스에게 보낸 편지 1815.6.10 — 영어 위키인용집의 출처 있는 항목),
//     315(『나의 생각』, 플레이아드판 975쪽 — 프랑스어 위키인용집의 출처 있는 항목),
//     316(『발렌슈타인의 진영』 11장 — 독일어 위키인용집의 출처 있는 항목),
//     327(「캅카스」 1845.11.18 — 우크라이나어 위키인용집의 출처 있는 항목),
//     328(「Contra spem spero!」 — 우크라이나어 위키인용집의 출처 있는 항목),
//     333(『리쿠테이 모하란』 2부 48 — 히브리어 위키인용집의 출처 있는 항목),
//     345(파포스 『수학 집성』 8권이 전하는 말 — 영어 위키인용집의 출처 있는 항목),
//     346(단편 B18 — 영어 위키인용집의 출처 있는 항목, 칸(Kahn) 『헤라클레이토스의 기예와 사상』 105쪽),
//     350(수기, 포스터 코덱스 III — 이탈리아어 위키인용집의 출처 있는 항목),
//     352(『새로운 노래』 CLXI — 스페인어 위키인용집의 출처 있는 항목),
//     355(『팡세』 — 프랑스어 위키인용집의 출처 있는 항목(갈리마르판 397)),
//     356(『우리는 길을 찾았다』 40쪽 — 독일어 위키인용집의 출처 있는 항목),
//     358(『실천이성비판』 맺음말 — 독일어 위키인용집의 출처 있는 항목),
//     360(『아포리즘』 — 독일어 위키인용집의 출처 있는 항목(레클람판 10쪽)),
//     363(『환상의 미래』 10장(1927) 87쪽 — 독일어 위키인용집의 출처 있는 항목),
//     367(실험 일지 10040번(1849.3.19) — 영어 위키인용집의 출처 있는 항목, 벤스 존스 『패러데이의 생애와 편지』 2권 248쪽),
//     368(『토르콰토 타소』 — 독일어 위키인용집의 출처 있는 항목),
//     374(연설 「미국의 사명」(1899.2.22) — 영어 위키인용집의 출처 있는 항목),
//     375(『음악의 집과 삶의 규칙』 4쪽 — 독일어 위키인용집의 출처 있는 항목),
//     379(1928년 무렵의 시 — 영어 위키인용집의 출처 있는 항목, 동생이 쓴 전기에 실림),
//     384(의회에 보낸 연례 교서(1862.12.1) — 영어 위키인용집의 출처 있는 항목),
//     386(『자기만의 방』 1장 17쪽 — 영어 위키인용집의 출처 있는 항목)
//     원문을 열 기회가 생기면 [A] 로 올린다. 일부러 찾아다니지는 않는다.
//     이 목록의 항목에는 cited: true 를 붙인다(check-data 가 둘이 같은지 본다).
// [C] (v1.6 에서 [B] 로 합쳤다 — 예전 「대체 페이지로 대조」 4건)
// [D] 재검증에서 삭제: 49 마리 퀴리 — 3차 출처뿐이었고 1차로 지목됐던
//     『피에르 퀴리』(1923) 전문에 해당 문장이 없음을 확인했다.
//     62 사마천 「시 삼백 편은 대개 성현이 발분하여 지은 것이다」 — 출처는
//     확실했으나(『사기』 태사공자서) 문장 혼자로는 뜻이 서지 않았다. 원문에서
//     이 구절은 여덟 개 예시의 마지막 항목이고, 결론은 그 다음 문장에 있다.
//     목록을 떼어내면 "『시경』의 저자가 누구인가" 라는 말로만 읽힌다.
//     같은 뜻을 혼자 설 수 있는 문장으로 옮겨 담은 것이 id 71 이다.
// [E] 기준 재검토 (2026-10-09) — 자립성(v1.1)·발전성(v1.3) 이전에 등재된 3~81 중
//     걸릴 만한 넷을 원전 맥락과 함께 다시 봤다. 같은 문장을 다듬은 것이라 id 는 유지.
//     59 김구: 주어가 「우리나라」라 혼자 놓으면 「누가, 왜」가 비었다. 원전의 바로
//        다음 문장(이유)까지 이어 실었다.
//     63 한비: 경고로 끝나지만 「작은 구멍을 막으면 된다」는 길이 그림 안에 있어
//        일침으로 본다(90 공자와 같은 판단). 태그만 warning → preparation 등으로.
//     65 올컷: 뒷문장(「너희는 결코 아버지 없는 아이가 될 수 없다」)이 맥락 없이는
//        서지 않아 앞 절만 남겼다. 소설에서도 딸들이 이 절을 「우리의 좌우명」으로
//        따로 인용한다. 「keep busy」 를 「부지런히 일하라」로 옮겼던 것을 「손을
//        놓지 마라」로, 출처의 「편지」를 「말」로 바로잡았다(떠나며 한 말이다).
//     60 정약용: 규칙 위반은 아니나 수령의 몸가짐 수칙이라 동기부여와 가장 멀다.
//        같은 조에 더 나은 대체 문장이 없어 그대로 둔다 — 가장 약한 카드로 기록.
//   (2026-10-12, v1.9 「원문에 충실한 것이 짧은 것보다 앞선다」) 짧게 쓰려고 뜻을
//     덜어낸 한국어판을 고쳤다. 51 「오직 그렇게 해야만」, 57 「독립된 의지를 지닌」을
//     되살리고, 70 「…가 아니라」를 원문의 비교 「…보다는」으로. 81 은 문장 중간
//     「whatever the line of it may be」를 생략 표시 없이 뺐었는데, 되살리면 201자로
//     영어 상한을 넘어 혼자 서는 둘째 문장을 발췌했다(original 도 그 구간으로).

// ── 판권 ─────────────────────────────────────────────────────────────
// 즐겨찾기 화면 맨 아래 「이 책에 대하여」(판권면)에 보인다. 편수·저자·언어·
// 번역 경로는 앱이 QUOTES 에서 세고, 여기서는 사람이 정하는 두 가지만 둔다.
// date 는 펴낸 날 — 수집기에서 명언을 승인하면 그날로 바뀐다(collector/server.js).
const EDITION = { date: "2027-01-01", editor: "Max K." };

const QUOTES = [
  {
    id: 3,
    text: {
      ko: "오늘 할 수 있는 일을 내일로 미루지 마라.",
      en: "Never leave that till tomorrow, which you can do to-day.",
    },
    author: {
      ko: "벤저민 프랭클린",
      en: "Benjamin Franklin",
    },
    original: "Never leave that till tomorrow, which you can do to-day.",
    lang: "en",
    source: {
      ko: "『부자가 되는 길(The Way to Wealth)』 / 가난한 리처드의 달력",
      en: "*The Way to Wealth*, preface to *Poor Richard's Almanack*",
    },
    year: 1758,
    sourceUrl: "https://en.wikisource.org/wiki/Way_to_wealth_(1)",
    tags: ["challenge", "energy"],
  },
  {
    id: 4,
    text: {
      ko: "천 리 길도 발밑 한 걸음에서 시작된다.",
      en: "The journey of a thousand li commenced with a single step.",
    },
    author: {
      ko: "노자",
      en: "Laozi",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/216/pg216.txt",
    },
    original: "千里之行，始於足下",
    lang: "lzh",
    source: {
      ko: "『도덕경』 제64장 (왕필본)",
      en: "*Tao Te Ching*, ch. 64 (Wang Bi edition)",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%81%93%E5%BE%B7%E7%B6%93_(%E7%8E%8B%E5%BC%BC%E6%9C%AC)",
    tags: ["challenge", "energy"],
  },
  {
    id: 6,
    text: {
      ko: "위대한 일을 해내는 유일한 방법은 자신이 하는 일을 사랑하는 것이다.",
      en: "The only way to do great work is to love what you do.",
    },
    author: {
      ko: "스티브 잡스",
      en: "Steve Jobs",
    },
    original: "The only way to do great work is to love what you do.",
    lang: "en",
    source: {
      ko: "스탠퍼드대 졸업식 연설 (6월 12일)",
      en: "Stanford Commencement Address, June 12",
    },
    kind: "speech",
    year: 2005,
    sourceUrl: "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says",
    cited: true,
    tags: ["energy", "passion"],
  },
  {
    id: 21,
    text: {
      ko: "성공한 사람이 되려 하지 말고, 가치 있는 사람이 되려고 하라.",
      en: "Try not to become a man of success but rather try to become a man of value.",
    },
    author: {
      ko: "알베르트 아인슈타인",
      en: "Albert Einstein",
    },
    original: "Try not to become a man of success but rather try to become a man of value.",
    lang: "en",
    source: {
      ko: "LIFE 「Death of a Genius」 (윌리엄 밀러 기록, 5월 2일자)",
      en: "\"Death of a Genius,\" *LIFE*, May 2 — recorded by William Miller",
    },
    kind: "interview",
    year: 1955,
    sourceUrl: "https://quoteinvestigator.com/2017/11/20/value/",
    cited: true,
    tags: ["success", "meaning"],
  },
  {
    id: 30,
    text: {
      ko: "네가 너 자신을 믿는 순간, 너는 사는 법을 알게 된다.",
      en: "Be thou but self-possessed, thou hast the art of living!",
    },
    author: {
      ko: "요한 볼프강 폰 괴테",
      en: "Johann Wolfgang von Goethe",
    },
    translator: {
      en: "Bayard Taylor",
      enUrl: "https://www.gutenberg.org/cache/epub/14591/pg14591.txt",
    },
    original: "Sobald du dir vertraust, sobald weißt du zu leben.",
    lang: "de",
    source: {
      ko: "『파우스트』 1부 (서재 장면, 메피스토펠레스의 대사)",
      en: "*Faust*, Part One — the study scene, Mephistopheles",
    },
    year: 1808,
    sourceUrl: "https://de.wikisource.org/wiki/Faust_-_Der_Trag%C3%B6die_erster_Teil",
    tags: ["challenge", "fear"],
  },
  {
    id: 37,
    text: {
      ko: "관찰의 영역에서 우연은 오직 준비된 정신만을 돕는다.",
      en: "In the fields of observation, chance only favours the mind which is prepared.",
    },
    author: {
      ko: "루이 파스퇴르",
      en: "Louis Pasteur",
    },
    translator: {
      en: "R. L. Devonshire",
      enUrl: "https://www.gutenberg.org/cache/epub/60956/pg60956.txt",
    },
    original: "dans les champs de l’observation le hasard ne favorise que les esprits préparés",
    lang: "fr",
    source: {
      ko: "두에 강연 — 릴 대학 이학부 개설 기념 (12월 7일)",
      en: "Address at Douai, opening of the Faculty of Sciences of Lille, December 7",
    },
    kind: "speech",
    year: 1854,
    sourceUrl: "https://fr.wikisource.org/wiki/Discours_prononc%C3%A9_%C3%A0_Douai_le_7_d%C3%A9cembre_1854_%C3%A0_l%E2%80%99occasion_de_l%E2%80%99installation_solennelle_de_la_facult%C3%A9_des_lettres_de_Douai_et_de_la_facult%C3%A9_des_sciences_de_Lille",
    tags: ["preparation", "success"],
  },
  {
    id: 41,
    text: {
      ko: "반드시 죽고자 하면 살고, 반드시 살고자 하면 죽는다.",
      en: "If you are determined to die, you will live; if you are determined to live, you will die.",
    },
    author: {
      ko: "이순신",
      en: "Yi Sun-sin",
    },
    original: "必死則生 必生則死",
    lang: "lzh",
    source: {
      ko: "『난중일기』 1597년 음력 9월 15일 (명량해전 전날)",
      en: "*War Diary* (Nanjung Ilgi), 15th day of the 9th month — eve of the Battle of Myeongnyang",
    },
    kind: "diary",
    year: 1597,
    sourceUrl: "https://ko.wikiquote.org/wiki/%EC%9D%B4%EC%88%9C%EC%8B%A0",
    cited: true,
    tags: ["challenge", "fear", "energy"],
  },
  {
    id: 42,
    text: {
      ko: "하루라도 책을 읽지 않으면 입 안에 가시가 돋는다.",
      en: "A single day without reading, and thorns grow in my mouth.",
    },
    author: {
      ko: "안중근",
      en: "An Jung-geun",
    },
    original: "一日不讀書口中生荊棘",
    lang: "lzh",
    source: {
      ko: "유묵 (보물 제569-2호), 뤼순 감옥",
      en: "Calligraphy written in Lüshun Prison (Korean Treasure No. 569-2)",
    },
    kind: "calligraphy",
    year: 1910,
    sourceUrl: "https://ko.wikipedia.org/wiki/%EC%95%88%EC%A4%91%EA%B7%BC",
    cited: true,
    tags: ["perseverance", "energy"],
  },
  {
    id: 43,
    text: {
      ko: "삼군의 장수는 빼앗을 수 있어도, 한 사람의 뜻은 빼앗을 수 없다.",
      en: "The commander of the forces of a large state may be carried off, but the will of even a common man cannot be taken from him.",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "三軍可奪帥也，匹夫不可奪志也",
    lang: "lzh",
    source: {
      ko: "『논어』 자한편 25",
      en: "*Analects* 9.25 (Zi Han)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%AB%96%E8%AA%9E/%E5%AD%90%E7%BD%95%E7%AC%AC%E4%B9%9D",
    tags: ["freedom", "energy"],
  },
  {
    id: 44,
    text: {
      ko: "하늘이 큰 임무를 내리려 할 때는, 먼저 그 마음을 괴롭게 하고 몸을 지치게 한다.",
      en: "When Heaven is about to confer a great office on any man, it first exercises his mind with suffering, and his sinews and bones with toil.",
    },
    author: {
      ko: "맹자",
      en: "Mencius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_2/The_Works_of_Mencius/chapter12",
    },
    original: "天將降大任於是人也，必先苦其心志，勞其筋骨",
    lang: "lzh",
    source: {
      ko: "『맹자』 고자하 15",
      en: "*Mencius* 6B.15 (Gaozi, Part II)",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E5%AD%9F%E5%AD%90/%E5%91%8A%E5%AD%90%E4%B8%8B",
    tags: ["challenge", "meaning"],
  },
  {
    id: 45,
    text: {
      ko: "본래 땅 위에 길은 없었다. 걷는 사람이 많아지면 그것이 곧 길이 된다.",
      en: "In truth the earth had no roads to begin with; where many people walk, a road is made.",
    },
    author: {
      ko: "루쉰",
      en: "Lu Xun",
    },
    original: "其實地上本沒有路；走的人多了，也便成了路",
    lang: "zh",
    source: {
      ko: "단편소설 「고향(故鄕)」, 『신청년』 제9권 제1호",
      en: "\"My Old Home\" (Guxiang), short story — *New Youth*, vol. 9, no. 1",
    },
    year: 1921,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E6%95%85%E9%84%89",
    tags: ["hope", "challenge"],
  },
  {
    id: 46,
    text: {
      ko: "어려워서 감히 못하는 것이 아니라, 감히 하지 않기에 어려워지는 것이다.",
      en: "Our lack of confidence is not the result of difficulty; the difficulty comes from our lack of confidence.",
    },
    author: {
      ko: "세네카",
      en: "Seneca",
    },
    translator: {
      en: "Richard M. Gummere",
      enUrl: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_104",
    },
    original: "Non quia difficilia sunt non audemus, sed quia non audemus difficilia sunt.",
    lang: "la",
    source: {
      ko: "『도덕서한(Epistulae Morales)』 104편 26절",
      en: "*Moral Letters to Lucilius*, 104.26",
    },
    year: 65,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Epistulae_morales_ad_Lucilium/Liber_XVII_-_XVIII",
    tags: ["challenge", "fear"],
  },
  {
    id: 47,
    text: {
      ko: "꿈을 향해 당당히 나아가며 그리던 삶을 살고자 하면, 예기치 못한 성공을 만난다.",
      en: "If one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "If one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.",
    lang: "en",
    source: {
      ko: "『월든』 결론장",
      en: "*Walden*, Conclusion",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/files/205/205-h/205-h.htm",
    tags: ["challenge", "hope"],
  },
  {
    id: 48,
    text: {
      ko: "세상은 고통으로 가득하지만, 그 고통을 이겨내는 일로도 가득하다.",
      en: "Although the world is full of suffering, it is full also of the overcoming of it.",
    },
    author: {
      ko: "헬렌 켈러",
      en: "Helen Keller",
    },
    original: "Although the world is full of suffering, it is full also of the overcoming of it.",
    lang: "en",
    source: {
      ko: "에세이 『낙관론(Optimism)』",
      en: "*Optimism*, an essay",
    },
    year: 1903,
    sourceUrl: "https://www.gutenberg.org/files/31622/31622-h/31622-h.htm",
    tags: ["hope", "despair"],
  },
  {
    id: 50,
    text: {
      ko: "내 성공의 비결은 이것이다. 나는 어떤 변명도 하지 않았고, 받아주지도 않았다.",
      en: "I attribute my success to this:—I never gave or took an excuse.",
    },
    author: {
      ko: "플로렌스 나이팅게일",
      en: "Florence Nightingale",
    },
    original: "I attribute my success to this:—I never gave or took an excuse.",
    lang: "en",
    source: {
      ko: "힐러리 본햄 카터에게 보낸 편지 / E. 쿡 『The Life of Florence Nightingale』(1913) 1권 506쪽 수록",
      en: "Letter to Hilary Bonham Carter — quoted in E. T. Cook, *The Life of Florence Nightingale* (1913), vol. 1, p. 506",
    },
    kind: "letter",
    year: 1861,
    sourceUrl: "https://quoteinvestigator.com/2016/07/30/excuse/",
    cited: true,
    tags: ["success", "perseverance"],
  },
  {
    id: 51,
    text: {
      ko: "네 안에서 「너는 화가가 아니다」라고 말하거든 바로 그때 그려라, 친구여. 그러면 그 목소리도 잠잠해진다. 오직 그렇게 해야만.",
      en: "If something in you yourself says ‘you aren’t a painter’ — IT’S THEN THAT YOU SHOULD PAINT, old chap, and that voice will be silenced too, but precisely because of that.",
    },
    author: {
      ko: "빈센트 반 고흐",
      en: "Vincent van Gogh",
    },
    translator: {
      en: "Van Gogh Museum / Huygens ING",
      enUrl: "https://web.archive.org/web/20260306045641/https://vangoghletters.org/vg/letters/let400/print.html",
    },
    original: "Als iets in U zelf zegt “gij zijt geen schilder” – SCHILDER DAN JUIST kerel, en die stem bedaart ook, maar slechts daardoor.",
    lang: "nl",
    source: {
      ko: "테오에게 보낸 편지 400번, 니우암스테르담 (10월 28일)",
      en: "Letter to Theo, no. 400 — Nieuw-Amsterdam, October 28",
    },
    kind: "letter",
    year: 1883,
    sourceUrl: "https://web.archive.org/web/20260306045641/https://vangoghletters.org/vg/letters/let400/print.html",
    tags: ["challenge", "fear"],
  },
  {
    id: 52,
    text: {
      ko: "나는 운명의 목덜미를 움켜쥘 것이다. 운명이 나를 완전히 굴복시키지는 못한다.",
      en: "I will take Fate by the throat; it shall not wholly overcome me.",
    },
    author: {
      ko: "루트비히 판 베토벤",
      en: "Ludwig van Beethoven",
    },
    translator: {
      en: "Henry Edward Krehbiel",
      enUrl: "https://www.gutenberg.org/cache/epub/43591/pg43591.txt",
    },
    original: "Ich will dem Schicksal in den Rachen greifen, ganz niederbeugen soll es mich gewiß nicht.",
    lang: "de",
    source: {
      ko: "베겔러에게 보낸 편지, 빈 (11월 16일) — 베토벤하우스 소장 자필본",
      en: "Letter to Franz Wegeler, Vienna, November 16 — autograph held by the Beethoven-Haus Bonn",
    },
    kind: "letter",
    year: 1801,
    sourceUrl: "https://www.beethoven.de/de/media/view/4862695861911552/Ludwig+van+Beethoven,+Brief+an+Franz+Gerhard+Wegeler+in+Bonn,+Wien,+16.+November+1801,+Autograph",
    cited: true,
    tags: ["challenge", "fear", "energy"],
  },
  {
    id: 53,
    text: {
      ko: "투쟁이 없으면 진보도 없다.",
      en: "If there is no struggle there is no progress.",
    },
    author: {
      ko: "프레더릭 더글러스",
      en: "Frederick Douglass",
    },
    original: "If there is no struggle there is no progress.",
    lang: "en",
    source: {
      ko: "서인도 해방 기념 연설, 커낸다이과 (8월 3일)",
      en: "West India Emancipation speech, Canandaigua, August 3",
    },
    kind: "speech",
    year: 1857,
    sourceUrl: "https://en.wikisource.org/wiki/West_India_Emancipation",
    tags: ["challenge", "success"],
  },
  {
    id: 54,
    text: {
      ko: "굴복하지 마라, 굴복하지 마라, 절대로, 절대로, 절대로, 절대로.",
      en: "Never give in, never give in, never, never, never, never.",
    },
    author: {
      ko: "윈스턴 처칠",
      en: "Winston Churchill",
    },
    original: "never give in, never give in, never, never, never, never",
    lang: "en",
    source: {
      ko: "해로 스쿨 연설 (10월 29일)",
      en: "Speech at Harrow School, October 29",
    },
    kind: "speech",
    year: 1941,
    sourceUrl: "https://en.wikisource.org/wiki/Never_Give_In,_Never,_Never,_Never",
    tags: ["despair", "energy"],
  },
  {
    id: 55,
    text: {
      ko: "천재는 1퍼센트의 영감과 99퍼센트의 땀으로 이루어진다.",
      en: "Genius is one per cent inspiration, ninety-nine per cent perspiration.",
    },
    author: {
      ko: "토머스 에디슨",
      en: "Thomas Edison",
    },
    original: "Genius is one per cent inspiration, ninety-nine per cent perspiration.",
    lang: "en",
    source: {
      ko: "Harper's Monthly 165권 987호 406쪽 인터뷰",
      en: "Interview, *Harper's Monthly*, vol. 165, no. 987, p. 406",
    },
    kind: "interview",
    year: 1932,
    sourceUrl: "https://en.wikiquote.org/wiki/Thomas_Edison",
    cited: true,
    tags: ["preparation", "success"],
  },
  {
    id: 56,
    text: {
      ko: "새기다 그만두면 썩은 나무도 못 자르고, 새기기를 그치지 않으면 쇠와 돌도 새긴다.",
      en: "Carve and give up, and even rotten wood will not break; carve without giving up, and metal and stone can be engraved.",
    },
    author: {
      ko: "순자",
      en: "Xunzi",
    },
    original: "鍥而舍之，朽木不折；鍥而不舍，金石可鏤",
    lang: "lzh",
    source: {
      ko: "『순자』 권학편",
      en: "*Xunzi*, \"Encouraging Learning\" (Quan Xue)",
    },
    year: -250,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%8D%80%E5%AD%90/%E5%8B%B8%E5%AD%B8%E7%AF%87",
    tags: ["perseverance", "challenge"],
  },
  {
    id: 57,
    text: {
      ko: "나는 새가 아니다. 어떤 그물도 나를 가두지 못한다. 나는 독립된 의지를 지닌 자유로운 인간이다.",
      en: "I am no bird; and no net ensnares me; I am a free human being with an independent will.",
    },
    author: {
      ko: "샬럿 브론테",
      en: "Charlotte Brontë",
    },
    original: "I am no bird; and no net ensnares me; I am a free human being with an independent will.",
    lang: "en",
    source: {
      ko: "『제인 에어』 23장",
      en: "*Jane Eyre*, ch. 23",
    },
    year: 1847,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1260/pg1260.txt",
    tags: ["freedom", "energy"],
  },
  {
    id: 58,
    text: {
      ko: "희망은 깃털 달린 것, 영혼에 내려앉아 가사 없는 노래를 부른다.",
      en: "Hope is the thing with feathers That perches in the soul, And sings the tune without the words",
    },
    author: {
      ko: "에밀리 디킨슨",
      en: "Emily Dickinson",
    },
    original: "Hope is the thing with feathers That perches in the soul, And sings the tune without the words",
    lang: "en",
    source: {
      ko: "시 「Hope」, 『Poems by Emily Dickinson』 제2집",
      en: "\"Hope is the thing with feathers\" — *Poems*, Second Series",
    },
    year: 1891,
    sourceUrl: "https://www.gutenberg.org/cache/epub/12242/pg12242.txt",
    tags: ["hope", "energy"],
  },
  {
    id: 59,
    text: {
      ko: "오직 한없이 가지고 싶은 것은 높은 문화의 힘이다. 문화의 힘은 우리 자신을 행복하게 하고, 나아가서 남에게 행복을 주겠기 때문이다.",
      en: "The one thing I want without limit is the power of a high culture, for the power of culture makes us happy and, beyond that, brings happiness to others.",
    },
    author: {
      ko: "김구",
      en: "Kim Ku",
    },
    original: "오직 한없이 가지고 싶은 것은 높은 문화의 힘이다. 문화의 힘은 우리 자신을 행복하게 하고, 나아가서 남에게 행복을 주겠기 때문이다.",
    lang: "ko",
    source: {
      ko: "『백범일지』 「내가 원하는 우리 나라」",
      en: "*Baekbeom Ilji*, \"The Country I Want\"",
    },
    year: 1947,
    sourceUrl: "https://ko.wikisource.org/wiki/%EB%B0%B1%EB%B2%94%EC%9D%BC%EC%A7%80",
    tags: ["meaning", "energy"],
  },
  {
    id: 60,
    text: {
      ko: "말을 많이 하지 말고, 갑자기 성내지 마라.",
      en: "Do not speak much. Do not fly into a rage.",
    },
    author: {
      ko: "정약용",
      en: "Jeong Yak-yong",
    },
    original: "毋多言。毋暴怒。",
    lang: "lzh",
    source: {
      ko: "『목민심서』 율기 제1조 칙궁",
      en: "*Mongmin Simseo* (Admonitions on Governing the People), \"Yulgi,\" art. 1",
    },
    year: 1818,
    sourceUrl: "https://ko.wikisource.org/wiki/%EB%AA%A9%EB%AF%BC%EC%8B%AC%EC%84%9C/%EC%9C%A8%EA%B8%B0",
    tags: ["energy"],
  },
  {
    id: 61,
    text: {
      ko: "나는 여성이 남성을 지배하기를 바라지 않는다. 자기 자신을 지배하기를 바란다.",
      en: "I do not wish them to have power over men; but over themselves.",
    },
    author: {
      ko: "메리 울스턴크래프트",
      en: "Mary Wollstonecraft",
    },
    original: "I do not wish them to have power over men; but over themselves.",
    lang: "en",
    source: {
      ko: "『여성의 권리 옹호』 4장",
      en: "*A Vindication of the Rights of Woman*, ch. 4",
    },
    year: 1792,
    sourceUrl: "https://www.gutenberg.org/cache/epub/3420/pg3420.txt",
    tags: ["freedom", "energy"],
  },
  {
    id: 63,
    text: {
      ko: "천 길 둑도 개미구멍 하나로 무너진다.",
      en: "A dike of a thousand zhang collapses through the hole of an ant.",
    },
    author: {
      ko: "한비",
      en: "Han Fei",
    },
    original: "千丈之堤，以螻蟻之穴潰",
    lang: "lzh",
    source: {
      ko: "『한비자』 유로편",
      en: "*Han Feizi*, \"Illustrations of Laozi\" (Yu Lao)",
    },
    year: -233,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%9F%93%E9%9D%9E%E5%AD%90/%E5%96%BB%E8%80%81",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 64,
    text: {
      ko: "길은 아득히 멀지만, 나는 오르내리며 찾아 헤매리라.",
      en: "The road stretches on, long and far; I shall search up and down.",
    },
    author: {
      ko: "굴원",
      en: "Qu Yuan",
    },
    original: "路曼曼其脩遠兮，吾將上下而求索",
    lang: "lzh",
    source: {
      ko: "「이소(離騷)」",
      en: "\"Li Sao\" (Encountering Sorrow)",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%9B%A2%E9%A8%B7",
    tags: ["challenge", "energy"],
  },
  {
    id: 65,
    text: {
      ko: "희망을 품고, 손을 놓지 마라.",
      en: "Hope and keep busy.",
    },
    author: {
      ko: "루이자 메이 올컷",
      en: "Louisa May Alcott",
    },
    original: "Hope and keep busy;",
    lang: "en",
    source: {
      ko: "『작은 아씨들』 15장 「전보」, 떠나며 딸들에게 한 마치 부인의 말",
      en: "*Little Women*, ch. 15, \"A Telegram\" — Mrs. March, leaving her daughters",
    },
    year: 1868,
    sourceUrl: "https://www.gutenberg.org/cache/epub/37106/pg37106.txt",
    tags: ["hope", "energy"],
  },
  {
    id: 66,
    text: {
      ko: "네가 자주 떠올리는 생각이 어떠하든 네 마음도 그러하게 된다. 영혼은 생각에 물들기 때문이다.",
      en: "Such as are thy habitual thoughts, such also will be the character of thy mind; for the soul is dyed by the thoughts.",
    },
    author: {
      ko: "마르쿠스 아우렐리우스",
      en: "Marcus Aurelius",
    },
    original: "Οἷα ἂν πολλάκις φαντασθῇς, τοιαύτη σοι ἔσται ἡ διάνοια· βάπτεται γὰρ ὑπὸ τῶν φαντασιῶν ἡ ψυχή.",
    lang: "grc",
    translator: {
      en: "George Long",
      enUrl: "https://www.gutenberg.org/cache/epub/15877/pg15877.txt",
    },
    source: {
      ko: "『명상록』 5권 16",
      en: "*Meditations* 5.16",
    },
    year: 180,
    circa: true,
    sourceUrl: "https://el.wikisource.org/wiki/%CE%A4%CE%B1_%CE%B5%CE%B9%CF%82_%CE%B5%CE%B1%CF%85%CF%84%CF%8C%CE%BD/5",
    tags: ["meaning", "perseverance"],
  },
  {
    id: 67,
    text: {
      ko: "사람을 어지럽히는 것은 사물이 아니라, 사물에 대해 갖는 생각이다.",
      en: "Men are disturbed not by things, but by the views which they take of things.",
    },
    author: {
      ko: "에픽테토스",
      en: "Epictetus",
    },
    original: "Ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα.",
    lang: "grc",
    translator: {
      en: "Thomas Wentworth Higginson",
      enUrl: "https://www.gutenberg.org/cache/epub/45109/pg45109.txt",
    },
    source: {
      ko: "『엥케이리디온』 5",
      en: "*Enchiridion* 5",
    },
    year: 125,
    circa: true,
    sourceUrl: "https://el.wikisource.org/wiki/%CE%95%CE%B3%CF%87%CE%B5%CE%B9%CF%81%CE%AF%CE%B4%CE%B9%CE%BF%CE%BD",
    tags: ["fear", "meaning"],
  },
  {
    id: 68,
    text: {
      ko: "자기 삶의 '왜'를 지닌 사람은 거의 모든 '어떻게'를 견뎌낸다.",
      en: "If a man knows the wherefore of his existence, then the manner of it can take care of itself.",
    },
    author: {
      ko: "프리드리히 니체",
      en: "Friedrich Nietzsche",
    },
    original: "Hat man sein warum? des Lebens, so verträgt man sich fast mit jedem wie?",
    lang: "de",
    translator: {
      en: "Anthony M. Ludovici",
      enUrl: "https://www.gutenberg.org/cache/epub/52263/pg52263.txt",
    },
    source: {
      ko: "『우상의 황혼』 잠언과 화살 12",
      en: "*Twilight of the Idols*, \"Maxims and Arrows\" 12",
    },
    year: 1889,
    sourceUrl: "https://www.gutenberg.org/cache/epub/7203/pg7203.txt",
    tags: ["despair", "meaning"],
  },
  {
    id: 69,
    text: {
      ko: "너 자신을 믿어라. 모든 심장은 그 쇠줄에 맞추어 울린다.",
      en: "Trust thyself: every heart vibrates to that iron string.",
    },
    author: {
      ko: "랠프 월도 에머슨",
      en: "Ralph Waldo Emerson",
    },
    original: "Trust thyself: every heart vibrates to that iron string.",
    lang: "en",
    source: {
      ko: "『자기 신뢰(Self-Reliance)』",
      en: "\"Self-Reliance\" — *Essays: First Series*",
    },
    year: 1841,
    sourceUrl: "https://www.gutenberg.org/cache/epub/16643/pg16643.txt",
    tags: ["challenge", "freedom"],
  },
  {
    id: 70,
    text: {
      ko: "성공은 그가 오른 자리보다는, 성공하려 애쓰며 넘어선 장애물로 재야 한다.",
      en: "I have learned that success is to be measured not so much by the position that one has reached in life as by the obstacles which he has overcome while trying to succeed.",
    },
    author: {
      ko: "부커 T. 워싱턴",
      en: "Booker T. Washington",
    },
    original: "I have learned that success is to be measured not so much by the position that one has reached in life as by the obstacles which he has overcome while trying to succeed.",
    lang: "en",
    source: {
      ko: "『노예에서 일어서서(Up from Slavery)』 3장",
      en: "*Up from Slavery*, ch. 3",
    },
    year: 1901,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2376/pg2376.txt",
    tags: ["failure", "success"],
  },
  {
    id: 71,
    text: {
      ko: "사람은 누구나 한 번 죽는다. 그 죽음이 태산보다 무겁기도 하고, 기러기 털보다 가볍기도 하다.",
      en: "Every man has but one death. That death may be heavier than Mount Tai, or lighter than a goose feather.",
    },
    author: {
      ko: "사마천",
      en: "Sima Qian",
    },
    original: "人固有一死，死有重於泰山，或輕於鴻毛",
    lang: "lzh",
    source: {
      ko: "『한서』 권62 사마천전 「보임안서」",
      en: "Letter to Ren An — *Book of Han*, vol. 62, Biography of Sima Qian",
    },
    kind: "letter",
    year: -93,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E6%BC%A2%E6%9B%B8/%E5%8D%B7062",
    tags: ["despair", "meaning"],
  },
  {
    id: 72,
    text: {
      ko: "나는 내 운명의 주인이요, 내 영혼의 선장이다.",
      en: "I am the master of my fate: I am the captain of my soul.",
    },
    author: {
      ko: "윌리엄 어니스트 헨리",
      en: "William Ernest Henley",
    },
    original: "I am the master of my fate: I am the captain of my soul.",
    lang: "en",
    source: {
      ko: "『시집(Poems)』 「인빅터스」",
      en: "\"Invictus\" — *Poems*",
    },
    year: 1888,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1568/pg1568.txt",
    tags: ["despair", "freedom"],
  },
  {
    id: 73,
    text: {
      ko: "마음은 그 자체로 하나의 세계라, 스스로 지옥을 천국으로도 천국을 지옥으로도 만든다.",
      en: "The mind is its own place, and in itself can make a Heaven of Hell, a Hell of Heaven.",
    },
    author: {
      ko: "존 밀턴",
      en: "John Milton",
    },
    original: "The mind is its own place, and in itself Can make a Heaven of Hell, a Hell of Heaven.",
    lang: "en",
    source: {
      ko: "『실낙원』 1권",
      en: "*Paradise Lost*, Book 1",
    },
    year: 1667,
    sourceUrl: "https://www.gutenberg.org/cache/epub/26/pg26.txt",
    tags: ["meaning", "despair"],
  },
  {
    id: 74,
    text: {
      ko: "의심은 배신자다. 시도를 두려워하게 만들어, 얻었을 좋은 것을 잃게 한다.",
      en: "Our doubts are traitors, and make us lose the good we oft might win by fearing to attempt.",
    },
    author: {
      ko: "윌리엄 셰익스피어",
      en: "William Shakespeare",
    },
    original: "Our doubts are traitors, And make us lose the good we oft might win By fearing to attempt.",
    lang: "en",
    source: {
      ko: "『자에는 자로』 1막 4장, 루치오의 대사",
      en: "*Measure for Measure*, Act 1, Scene 4 — Lucio",
    },
    year: 1604,
    sourceUrl: "https://www.gutenberg.org/cache/epub/100/pg100.txt",
    tags: ["fear", "challenge"],
  },
  {
    id: 75,
    text: {
      ko: "우리는 모두 시궁창에 있다. 그러나 그중 몇은 별을 바라본다.",
      en: "We are all in the gutter, but some of us are looking at the stars.",
    },
    author: {
      ko: "오스카 와일드",
      en: "Oscar Wilde",
    },
    original: "We are all in the gutter, but some of us are looking at the stars.",
    lang: "en",
    source: {
      ko: "『윈더미어 부인의 부채』 3막, 달링턴 경의 대사",
      en: "*Lady Windermere's Fan*, Act 3 — Lord Darlington",
    },
    year: 1892,
    sourceUrl: "https://www.gutenberg.org/cache/epub/790/pg790.txt",
    tags: ["hope", "despair"],
  },
  {
    id: 76,
    text: {
      ko: "그 이름에 값하는 유일한 자유는, 제 방식대로 제 좋음을 좇는 자유다.",
      en: "The only freedom which deserves the name, is that of pursuing our own good in our own way.",
    },
    author: {
      ko: "존 스튜어트 밀",
      en: "John Stuart Mill",
    },
    original: "The only freedom which deserves the name, is that of pursuing our own good in our own way.",
    lang: "en",
    source: {
      ko: "『자유론』 1장",
      en: "*On Liberty*, ch. 1",
    },
    year: 1859,
    sourceUrl: "https://www.gutenberg.org/cache/epub/34901/pg34901.txt",
    tags: ["freedom", "meaning"],
  },
  {
    id: 77,
    text: {
      ko: "위대한 일은 힘이 아니라 끈기로 이루어진다.",
      en: "Great works are performed not by strength, but perseverance.",
    },
    author: {
      ko: "새뮤얼 존슨",
      en: "Samuel Johnson",
    },
    original: "Great works are performed not by strength, but perseverance.",
    lang: "en",
    source: {
      ko: "『라셀라스』 13장",
      en: "*Rasselas*, ch. 13",
    },
    year: 1759,
    sourceUrl: "https://www.gutenberg.org/cache/epub/652/pg652.txt",
    tags: ["perseverance", "challenge"],
  },
  {
    id: 78,
    text: {
      ko: "사람이 닿으려는 곳은 잡히는 곳보다 멀어야 한다. 아니면 하늘은 무엇하러 있겠는가?",
      en: "Ah, but a man's reach should exceed his grasp, or what's a heaven for?",
    },
    author: {
      ko: "로버트 브라우닝",
      en: "Robert Browning",
    },
    original: "Ah, but a man's reach should exceed his grasp, Or what's a heaven for?",
    lang: "en",
    source: {
      ko: "「안드레아 델 사르토」",
      en: "\"Andrea del Sarto\" — *Men and Women*",
    },
    year: 1855,
    sourceUrl: "https://www.gutenberg.org/cache/epub/50954/pg50954.txt",
    tags: ["challenge", "meaning"],
  },
  {
    id: 79,
    text: {
      ko: "언젠가 반드시 정상에 올라, 뭇 산이 작음을 한눈에 보리라.",
      en: "One day I shall climb to the very summit, and see at a glance how small the mountains are.",
    },
    author: {
      ko: "두보",
      en: "Du Fu",
    },
    original: "會當凌絕頂，一覽衆山小",
    lang: "lzh",
    source: {
      ko: "『전당시』 권216 「망악(望嶽)」",
      en: "\"Gazing at the Mountain\" (Wang Yue) — *Complete Tang Poems*, vol. 216",
    },
    year: 736,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E6%9C%9B%E5%B6%BD_(%E5%B2%B1%E5%AE%97%E5%A4%AB%E5%A6%82%E4%BD%95)",
    tags: ["challenge"],
  },
  {
    id: 80,
    text: {
      ko: "세 사람이 길을 가면, 그중에 반드시 내 스승이 있다.",
      en: "When I walk along with two others, they may serve me as my teachers.",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    original: "三人行，必有我師焉",
    lang: "lzh",
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    source: {
      ko: "『논어』 술이편 21",
      en: "*Analects* 7.21 (Shu Er)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    tags: ["preparation"],
  },
  {
    id: 81,
    text: {
      ko: "일하는 날의 매시간을 성실히 바쁘게 보낸다면, 마지막 결과는 저절로 되도록 맡겨 두어도 좋다.",
      en: "If he keep faithfully busy each hour of the working day, he may safely leave the final result to itself.",
    },
    author: {
      ko: "윌리엄 제임스",
      en: "William James",
    },
    original: "If he keep faithfully busy each hour of the working day, he may safely leave the final result to itself.",
    lang: "en",
    source: {
      ko: "『교사에게 하는 심리학 강의』 8장 「습관의 법칙」",
      en: "*Talks to Teachers on Psychology*, ch. 8, \"The Laws of Habit\"",
    },
    year: 1899,
    sourceUrl: "https://www.gutenberg.org/cache/epub/16287/pg16287.txt",
    tags: ["perseverance", "fear"],
  },
  {
    id: 82,
    text: {
      ko: "싸움이 힘겨울수록 승리는 더 영광스럽다.",
      en: "The harder the conflict, the more glorious the triumph.",
    },
    author: {
      ko: "토머스 페인",
      en: "Thomas Paine",
    },
    original: "the harder the conflict, the more glorious the triumph.",
    lang: "en",
    source: {
      ko: "『아메리카의 위기(The American Crisis)』 제1호",
      en: "*The American Crisis*, No. 1",
    },
    year: 1776,
    sourceUrl: "https://www.gutenberg.org/cache/epub/3741/pg3741.txt",
    tags: ["despair", "perseverance"],
  },
  {
    id: 83,
    text: {
      ko: "우리는 성공보다 실패에서 훨씬 더 많은 지혜를 배운다.",
      en: "We learn wisdom from failure much more than from success.",
    },
    author: {
      ko: "새뮤얼 스마일스",
      en: "Samuel Smiles",
    },
    original: "We learn wisdom from failure much more than from success.",
    lang: "en",
    source: {
      ko: "『자조론(Self-Help)』 11장",
      en: "*Self-Help*, ch. 11",
    },
    year: 1859,
    sourceUrl: "https://www.gutenberg.org/cache/epub/935/pg935.txt",
    tags: ["failure"],
  },
  {
    id: 84,
    text: {
      ko: "희망을 품고 길을 가는 것이 도착하는 것보다 낫다. 참된 성공은 애쓰는 것이다.",
      en: "To travel hopefully is a better thing than to arrive, and the true success is to labour.",
    },
    author: {
      ko: "로버트 루이스 스티븐슨",
      en: "Robert Louis Stevenson",
    },
    original: "to travel hopefully is a better thing than to arrive, and the true success is to labour.",
    lang: "en",
    source: {
      ko: "『젊은이들을 위하여(Virginibus Puerisque)』 「엘도라도」",
      en: "\"El Dorado\" — *Virginibus Puerisque*",
    },
    year: 1881,
    sourceUrl: "https://www.gutenberg.org/cache/epub/386/pg386.txt",
    tags: ["hope", "perseverance"],
  },
  {
    id: 85,
    text: {
      ko: "애쓰고, 구하고, 찾아내되, 굴하지 않는 것.",
      en: "To strive, to seek, to find, and not to yield.",
    },
    author: {
      ko: "앨프리드 테니슨",
      en: "Alfred Tennyson",
    },
    original: "To strive, to seek, to find, and not to yield.",
    lang: "en",
    source: {
      ko: "『시집(Poems)』 「율리시스」",
      en: "\"Ulysses\" — *Poems*",
    },
    year: 1842,
    sourceUrl: "https://www.gutenberg.org/cache/epub/8601/pg8601.txt",
    tags: ["perseverance", "challenge"],
  },
  {
    id: 86,
    text: {
      ko: "그러니 일어나 움직이자, 어떤 운명이든 감당할 마음으로.",
      en: "Let us, then, be up and doing, with a heart for any fate.",
    },
    author: {
      ko: "헨리 워즈워스 롱펠로",
      en: "Henry Wadsworth Longfellow",
    },
    original: "Let us, then, be up and doing, / With a heart for any fate;",
    lang: "en",
    source: {
      ko: "『밤의 목소리(Voices of the Night)』 「인생 찬가(A Psalm of Life)」",
      en: "\"A Psalm of Life\" — *Voices of the Night*",
    },
    year: 1839,
    sourceUrl: "https://en.wikisource.org/wiki/Voices_of_the_Night/A_Psalm_of_Life",
    tags: ["energy", "challenge"],
  },
  {
    id: 87,
    text: {
      ko: "어쩌면 언젠가는 이 일마저 기쁘게 떠올릴 날이 오리라.",
      en: "Perhaps one day it will be a pleasure to remember even these things.",
    },
    author: {
      ko: "베르길리우스",
      en: "Virgil",
    },
    original: "forsan et haec ōlim meminisse iuvābit.",
    lang: "la",
    source: {
      ko: "『아이네이스』 1권 203행",
      en: "*Aeneid* 1.203",
    },
    year: -19,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Aeneis/Liber_I",
    tags: ["despair", "hope"],
  },
  {
    id: 88,
    text: {
      ko: "참고 견뎌라. 이 고통이 언젠가 너에게 도움이 되리라.",
      en: "Bear up and endure; this pain will one day do you good.",
    },
    author: {
      ko: "오비디우스",
      en: "Ovid",
    },
    original: "perfer et obdura! dolor hic tibi proderit olim",
    lang: "la",
    source: {
      ko: "『사랑의 노래(Amores)』 3권 11a편",
      en: "*Amores* 3.11a",
    },
    year: -16,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Amores/3.11a",
    tags: ["despair", "perseverance"],
  },
  {
    id: 89,
    text: {
      ko: "우리를 겁주는 것이 짓누르는 것보다 많다. 우리는 실제보다 상상 속에서 더 자주 괴로워한다.",
      en: "There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.",
    },
    author: {
      ko: "세네카",
      en: "Seneca",
    },
    original: "Plura sunt, Lucili, quae nos terrent quam quae premunt, et saepius opinione quam re laboramus.",
    lang: "la",
    translator: {
      en: "Richard M. Gummere",
      enUrl: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_13",
    },
    source: {
      ko: "『도덕서한(Epistulae Morales)』 13편 4절",
      en: "*Moral Letters to Lucilius*, 13.4",
    },
    year: 65,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Epistulae_morales_ad_Lucilium/Liber_II",
    tags: ["fear", "despair"],
  },
  {
    id: 90,
    text: {
      ko: "잘못하고도 고치지 않는 것, 이것을 잘못이라 한다.",
      en: "To have faults and not to reform them,—this, indeed, should be pronounced having faults.",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    original: "過而不改，是謂過矣",
    lang: "lzh",
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    source: {
      ko: "『논어』 위령공편 29",
      en: "*Analects* 15.29 (Wei Ling Gong)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%AB%96%E8%AA%9E/%E8%A1%9E%E9%9D%88%E5%85%AC%E7%AC%AC%E5%8D%81%E4%BA%94",
    tags: ["failure"],
  },
  {
    id: 91,
    text: {
      ko: "남이 한 번에 해내면 나는 백 번을 하고, 남이 열 번에 해내면 나는 천 번을 한다.",
      en: "If another succeeds in one try, I will make a hundred; if another in ten, I will make a thousand.",
    },
    author: {
      ko: "자사",
      en: "Zisi",
    },
    original: "人一能之，己百之；人十能之，己千之",
    lang: "lzh",
    source: {
      ko: "『중용』 20장",
      en: "*Doctrine of the Mean*, ch. 20",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E7%A6%AE%E8%A8%98/%E4%B8%AD%E5%BA%B8",
    tags: ["perseverance"],
  },
  {
    id: 92,
    text: {
      ko: "실패는 더 현명하게 다시 시작할 기회일 뿐이다.",
      en: "Failure is only the opportunity more intelligently to begin again.",
    },
    author: {
      ko: "헨리 포드",
      en: "Henry Ford",
    },
    original: "Failure is only the opportunity more intelligently to begin again.",
    lang: "en",
    source: {
      ko: "『나의 삶과 일(My Life and Work)』 서문",
      en: "*My Life and Work*, Introduction",
    },
    year: 1922,
    sourceUrl: "https://www.gutenberg.org/cache/epub/7213/pg7213.txt",
    tags: ["failure", "challenge"],
  },
  {
    id: 93,
    text: {
      ko: "길 위의 장애물이 이 길을 가도록 돕는다.",
      en: "That which is an obstacle on the road helps us on this road.",
    },
    author: {
      ko: "마르쿠스 아우렐리우스",
      en: "Marcus Aurelius",
    },
    original: "πρὸ ὁδοῦ τὸ τῆς ὁδοῦ ταύτης ἐνστατικόν",
    lang: "grc",
    translator: {
      en: "George Long",
      enUrl: "https://www.gutenberg.org/cache/epub/15877/pg15877.txt",
    },
    source: {
      ko: "『명상록』 5권 20",
      en: "*Meditations* 5.20",
    },
    year: 180,
    circa: true,
    sourceUrl: "https://el.wikisource.org/wiki/%CE%A4%CE%B1_%CE%B5%CE%B9%CF%82_%CE%B5%CE%B1%CF%85%CF%84%CF%8C%CE%BD/5",
    tags: ["failure", "challenge"],
  },
  {
    id: 94,
    text: {
      ko: "나는 폭풍이 두렵지 않다. 내 배를 모는 법을 배우고 있으니까.",
      en: "I'm not afraid of storms, for I'm learning how to sail my ship.",
    },
    author: {
      ko: "루이자 메이 올컷",
      en: "Louisa May Alcott",
    },
    original: "I’m not afraid of storms, for I’m learning how to sail my ship.",
    lang: "en",
    source: {
      ko: "『작은 아씨들』 44장 (에이미의 대사)",
      en: "*Little Women*, ch. 44 — Amy",
    },
    year: 1869,
    sourceUrl: "https://www.gutenberg.org/cache/epub/514/pg514.txt",
    tags: ["fear", "challenge"],
  },
  {
    id: 95,
    text: {
      ko: "서로의 삶을 덜 힘들게 해 주려는 게 아니라면, 우리는 무엇을 위해 사는가?",
      en: "What do we live for, if it is not to make life less difficult to each other?",
    },
    author: {
      ko: "조지 엘리엇",
      en: "George Eliot",
    },
    original: "What do we live for, if it is not to make life less difficult to each other?",
    lang: "en",
    source: {
      ko: "『미들마치』 72장 (도러시아의 대사)",
      en: "*Middlemarch*, ch. 72 — Dorothea",
    },
    year: 1872,
    sourceUrl: "https://www.gutenberg.org/cache/epub/145/pg145.txt",
    tags: ["meaning"],
  },
  {
    id: 96,
    text: {
      ko: "열정 없이 이루어진 위대한 일은 하나도 없다.",
      en: "Nothing great was ever achieved without enthusiasm.",
    },
    author: {
      ko: "랠프 월도 에머슨",
      en: "Ralph Waldo Emerson",
    },
    original: "Nothing great was ever achieved without enthusiasm.",
    lang: "en",
    source: {
      ko: "『에세이 1집』 「원(Circles)」",
      en: "\"Circles\" — *Essays: First Series*",
    },
    year: 1841,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2944/pg2944.txt",
    tags: ["passion", "energy"],
  },
  {
    id: 97,
    text: {
      ko: "남을 이기는 사람은 힘이 있고, 자신을 이기는 사람은 강하다.",
      en: "He who overcomes others is strong; he who overcomes himself is mighty.",
    },
    author: {
      ko: "노자",
      en: "Laozi",
    },
    original: "勝人者有力，自勝者強",
    lang: "lzh",
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/216/pg216.txt",
    },
    source: {
      ko: "『도덕경』 제33장 (왕필본)",
      en: "*Tao Te Ching*, ch. 33 (Wang Bi edition)",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%81%93%E5%BE%B7%E7%B6%93_(%E7%8E%8B%E5%BC%BC%E6%9C%AC)",
    tags: ["challenge"],
  },
  {
    id: 98,
    text: {
      ko: "세상에서 가장 위대한 일은 자기 자신에게 속할 줄 아는 것이다.",
      en: "The greatest thing in the world is for a man to know that he is his own.",
    },
    author: {
      ko: "미셸 드 몽테뉴",
      en: "Michel de Montaigne",
    },
    original: "La plus grande chose du monde, c’est de sçavoir estre à soy.",
    lang: "fr",
    translator: {
      en: "Charles Cotton",
      enUrl: "https://www.gutenberg.org/cache/epub/3600/pg3600.txt",
    },
    source: {
      ko: "『에세』 1권 39장 「고독에 대하여」",
      en: "*Essays*, Book 1, ch. 39, \"Of Solitude\"",
    },
    year: 1580,
    sourceUrl: "https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_39",
    tags: ["freedom", "meaning"],
  },
  {
    id: 99,
    text: {
      ko: "낙관은 성취로 이끄는 믿음이다. 희망 없이는 아무것도 이룰 수 없다.",
      en: "Optimism is the faith that leads to achievement; nothing can be done without hope.",
    },
    author: {
      ko: "헬렌 켈러",
      en: "Helen Keller",
    },
    original: "Optimism is the faith that leads to achievement; nothing can be done without hope.",
    lang: "en",
    source: {
      ko: "에세이 『낙관론(Optimism)』",
      en: "*Optimism*, an essay",
    },
    year: 1903,
    sourceUrl: "https://www.gutenberg.org/cache/epub/31622/pg31622.txt",
    tags: ["hope", "success"],
  },
  {
    id: 100,
    text: {
      ko: "자기 일을 찾은 사람은 복되다. 다른 복은 구하지 말라.",
      en: "Blessed is he who has found his work; let him ask no other blessedness.",
    },
    author: {
      ko: "토머스 칼라일",
      en: "Thomas Carlyle",
    },
    original: "Blessed is he who has found his work; let him ask no other blessedness.",
    lang: "en",
    source: {
      ko: "『과거와 현재(Past and Present)』 3권 11장 「노동」",
      en: "*Past and Present*, Book 3, ch. 11, \"Labour\"",
    },
    year: 1843,
    sourceUrl: "https://www.gutenberg.org/cache/epub/26159/pg26159.txt",
    tags: ["meaning", "passion"],
  },
  {
    id: 101,
    text: {
      ko: "가시를 쥘 엄두를 내지 못하는 사람은 장미를 바라서도 안 된다.",
      en: "He that dares not grasp the thorn should never crave the rose.",
    },
    author: {
      ko: "앤 브론테",
      en: "Anne Brontë",
    },
    original: "he that dares not grasp the thorn / Should never crave the rose.",
    lang: "en",
    source: {
      ko: "시 「좁은 길(The Narrow Way)」",
      en: "\"The Narrow Way\"",
    },
    year: 1848,
    sourceUrl: "https://en.wikisource.org/wiki/The_Complete_Poems_of_Anne_Bront%C3%AB/The_Narrow_Way",
    tags: ["challenge", "fear"],
  },
  {
    id: 102,
    text: {
      ko: "새벽이 언제 올지 몰라, 나는 모든 문을 열어 둔다.",
      en: "Not knowing when the dawn will come, I open every door.",
    },
    author: {
      ko: "에밀리 디킨슨",
      en: "Emily Dickinson",
    },
    original: "Not knowing when the dawn will come / I open every door;",
    lang: "en",
    source: {
      ko: "『시집 제3집(Poems, Third Series)』 「새벽(Dawn)」",
      en: "\"Dawn\" — *Poems*, Third Series",
    },
    year: 1896,
    sourceUrl: "https://www.gutenberg.org/cache/epub/12242/pg12242.txt",
    tags: ["hope", "despair"],
  },
  {
    id: 103,
    text: {
      ko: "실패는 괴롭다. 그러나 성공하려고 시도조차 하지 않은 것은 더 나쁘다.",
      en: "It is hard to fail, but it is worse never to have tried to succeed.",
    },
    author: {
      ko: "시어도어 루스벨트",
      en: "Theodore Roosevelt",
    },
    original: "It is hard to fail, but it is worse never to have tried to succeed.",
    lang: "en",
    source: {
      ko: "「분투하는 삶(The Strenuous Life)」 해밀턴 클럽 연설, 시카고 (4월 10일)",
      en: "\"The Strenuous Life,\" speech to the Hamilton Club, Chicago, April 10",
    },
    kind: "speech",
    year: 1899,
    sourceUrl: "https://www.gutenberg.org/cache/epub/58821/pg58821.txt",
    tags: ["failure", "challenge"],
  },
  {
    id: 104,
    text: {
      ko: "확고한 목적만큼 마음을 고요하게 해 주는 것은 없다.",
      en: "Nothing contributes so much to tranquillize the mind as a steady purpose.",
    },
    author: {
      ko: "메리 셸리",
      en: "Mary Shelley",
    },
    original: "nothing contributes so much to tranquillize the mind as a steady purpose",
    lang: "en",
    source: {
      ko: "『프랑켄슈타인』 (1818년 초판) 월턴의 첫 번째 편지",
      en: "*Frankenstein* (1818 edition), Walton's first letter",
    },
    year: 1818,
    sourceUrl: "https://www.gutenberg.org/cache/epub/41445/pg41445.txt",
    tags: ["meaning", "preparation"],
  },
  {
    id: 105,
    text: {
      ko: "진실로 하루를 새롭게 하려거든, 날마다 새롭게 하고, 또 날마다 새롭게 하라.",
      en: "If you can one day renovate yourself, do so from day to day. Yea, let there be daily renovation.",
    },
    author: {
      ko: "탕왕",
      en: "King Tang",
    },
    original: "苟日新，日日新，又日新",
    lang: "lzh",
    translator: {
      en: "James Legge",
      enUrl: "https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_1/The_Great_Learning",
    },
    source: {
      ko: "『대학』 전2장 (탕왕의 세숫대야에 새긴 글)",
      en: "Inscription on King Tang's washbasin — *The Great Learning*, commentary ch. 2",
    },
    kind: "inscription",
    year: -1600,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E7%A6%AE%E8%A8%98/%E5%A4%A7%E5%AD%B8",
    tags: ["energy", "challenge"],
  },
  {
    id: 106,
    text: {
      ko: "사람은 하지 않는 것이 있은 뒤에야, 해낼 수 있는 것이 생긴다.",
      en: "Only when there are things a person will not do can there be things they will do.",
    },
    author: {
      ko: "맹자",
      en: "Mencius",
    },
    original: "人有不為也，而後可以有為",
    lang: "lzh",
    source: {
      ko: "『맹자』 이루하 8",
      en: "*Mencius* 4B.8 (Li Lou, Part II)",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E5%AD%9F%E5%AD%90/%E9%9B%A2%E5%A9%81%E4%B8%8B",
    tags: ["preparation"],
  },
  {
    id: 107,
    text: {
      ko: "시작한 사람은 이미 절반을 이룬 것이다. 감히 지혜로워져라. 시작하라.",
      en: "He who has begun has half done. Dare to be wise; begin.",
    },
    author: {
      ko: "호라티우스",
      en: "Horace",
    },
    original: "Dimidium facti, qui coepit, habet; sapere aude, incipe.",
    lang: "la",
    source: {
      ko: "『서간집(Epistulae)』 1권 2편 40행",
      en: "*Epistles* 1.2.40",
    },
    year: -20,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Epistulae_(Horatius)/Liber_I/Epistula_II",
    tags: ["challenge", "energy"],
  },
  {
    id: 108,
    text: {
      ko: "용기란 두려움에 맞서고 두려움을 다스리는 것이지, 두려움이 없는 것이 아니다.",
      en: "Courage is resistance to fear, mastery of fear—not absence of fear.",
    },
    author: {
      ko: "마크 트웨인",
      en: "Mark Twain",
    },
    original: "Courage is resistance to fear, mastery of fear--not absence of fear.",
    lang: "en",
    source: {
      ko: "『얼간이 윌슨(Pudd'nhead Wilson)』 12장 「얼간이 윌슨의 달력」",
      en: "*Pudd'nhead Wilson*, ch. 12, \"Pudd'nhead Wilson's Calendar\"",
    },
    year: 1894,
    sourceUrl: "https://www.gutenberg.org/cache/epub/102/pg102.txt",
    tags: ["fear", "challenge"],
  },
  {
    id: 109,
    text: {
      ko: "겁쟁이는 죽기 전에 여러 번 죽지만, 용감한 사람은 죽음을 단 한 번만 맛본다.",
      en: "Cowards die many times before their deaths; the valiant never taste of death but once.",
    },
    author: {
      ko: "윌리엄 셰익스피어",
      en: "William Shakespeare",
    },
    original: "Cowards die many times before their deaths; The valiant never taste of death but once.",
    lang: "en",
    source: {
      ko: "『줄리어스 시저』 2막 2장, 시저의 대사",
      en: "*Julius Caesar*, Act 2, Scene 2 — Caesar",
    },
    year: 1599,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1522/pg1522.txt",
    tags: ["fear", "despair"],
  },
  {
    id: 110,
    text: {
      ko: "삶은 원한을 품거나 잘못을 따지며 보내기에는 너무 짧은 것 같다.",
      en: "Life appears to me too short to be spent in nursing animosity or registering wrongs.",
    },
    author: {
      ko: "샬럿 브론테",
      en: "Charlotte Brontë",
    },
    original: "Life appears to me too short to be spent in nursing animosity or registering wrongs.",
    lang: "en",
    source: {
      ko: "『제인 에어』 6장, 헬렌 번스의 대사",
      en: "*Jane Eyre*, ch. 6 — Helen Burns",
    },
    year: 1847,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1260/pg1260.txt",
    tags: ["meaning", "freedom"],
  },
  {
    id: 111,
    text: {
      ko: "모든 것은 남의 것이고, 오직 시간만이 우리 것이다.",
      en: "Nothing, Lucilius, is ours, except time.",
    },
    author: {
      ko: "세네카",
      en: "Seneca",
    },
    original: "Omnia, Lucili, aliena sunt, tempus tantum nostrum est",
    lang: "la",
    translator: {
      en: "Richard M. Gummere",
      enUrl: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_1",
    },
    source: {
      ko: "『도덕서한(Epistulae Morales)』 1편 3절",
      en: "*Moral Letters to Lucilius*, 1.3",
    },
    year: 65,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Epistulae_morales_ad_Lucilium/Liber_I",
    tags: ["meaning", "energy"],
  },
  {
    id: 112,
    text: {
      ko: "한 문이 닫히면 다른 문이 열린다.",
      en: "Where one door shuts, another opens.",
    },
    author: {
      ko: "미겔 데 세르반테스",
      en: "Miguel de Cervantes",
    },
    original: "Donde una puerta se cierra, otra se abre",
    lang: "es",
    translator: {
      en: "John Ormsby",
      enUrl: "https://www.gutenberg.org/cache/epub/996/pg996.txt",
    },
    source: {
      ko: "『돈키호테』 1부 21장, 돈키호테의 대사(속담 인용)",
      en: "*Don Quixote*, Part One, ch. 21 — Don Quixote, quoting a proverb",
    },
    year: 1605,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2000/pg2000.txt",
    tags: ["hope", "failure"],
  },
  {
    id: 113,
    text: {
      ko: "근면은 행운의 어머니다.",
      en: "Diligence is the mother of good luck.",
    },
    author: {
      ko: "벤저민 프랭클린",
      en: "Benjamin Franklin",
    },
    original: "Diligence is the mother of good luck",
    lang: "en",
    source: {
      ko: "『부자가 되는 길(The Way to Wealth)』, 에이브러햄 영감의 연설(속담 인용)",
      en: "*The Way to Wealth* — Father Abraham's speech, quoting a proverb",
    },
    year: 1758,
    sourceUrl: "https://en.wikisource.org/wiki/Way_to_wealth_(1)",
    tags: ["preparation", "success"],
  },
  {
    id: 114,
    text: {
      ko: "우리는 만날 때에 떠날 것을 염려하는 것과 같이 떠날 때에 다시 만날 것을 믿습니다.",
      en: "Just as we fear parting when we meet, so when we part we believe that we will meet again.",
    },
    author: {
      ko: "한용운",
      en: "Han Yong-un",
    },
    original: "우리는 만날 때에 떠날 것을 염려하는 것과 같이 떠날 때에 다시 만날 것을 믿습니다.",
    lang: "ko",
    source: {
      ko: "『님의 침묵』 「님의 침묵」",
      en: "\"The Silence of Love\" — *The Silence of Love* (Nim-ui Chimmuk)",
    },
    year: 1926,
    sourceUrl: "https://ko.wikisource.org/wiki/%EB%8B%98%EC%9D%98_%EC%B9%A8%EB%AC%B5/%EB%8B%98%EC%9D%98_%EC%B9%A8%EB%AC%B5",
    tags: ["hope", "despair"],
  },
  {
    id: 115,
    text: {
      ko: "죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를.",
      en: "Until the day I die, may I look up to the heavens with not a speck of shame.",
    },
    author: {
      ko: "윤동주",
      en: "Yun Dong-ju",
    },
    original: "죽는 날까지 하늘을 우르러 / 한점 부끄럼이 없기를,",
    lang: "ko",
    source: {
      ko: "『하늘과 바람과 별과 시』(1948 초판) 「서시」",
      en: "\"Prologue\" (Seosi) — *Sky, Wind, Stars and Poems* (first edition, 1948)",
    },
    year: 1941,
    sourceUrl: "https://ko.wikisource.org/wiki/%ED%95%98%EB%8A%98%EA%B3%BC_%EB%B0%94%EB%9E%8C%EA%B3%BC_%EB%B3%84%EA%B3%BC_%EC%8B%9C_(1948%EB%85%84)/%EC%84%9C%EC%8B%9C",
    tags: ["meaning"],
  },
  {
    id: 116,
    text: {
      ko: "에너지는 영원한 기쁨이다.",
      en: "Energy is Eternal Delight.",
    },
    author: {
      ko: "윌리엄 블레이크",
      en: "William Blake",
    },
    original: "Energy is Eternal Delight.",
    lang: "en",
    source: {
      ko: "『천국과 지옥의 결혼』 「악마의 목소리」",
      en: "*The Marriage of Heaven and Hell*, \"The Voice of the Devil\"",
    },
    year: 1790,
    sourceUrl: "https://www.gutenberg.org/cache/epub/45315/pg45315.txt",
    tags: ["energy", "passion"],
  },
  {
    id: 117,
    text: {
      ko: "숲속에 두 갈래 길이 있었고, 나는 사람들이 덜 다닌 길을 택했다. 그리고 그것이 모든 것을 바꾸어 놓았다.",
      en: "Two roads diverged in a wood, and I— I took the one less traveled by, and that has made all the difference.",
    },
    author: {
      ko: "로버트 프로스트",
      en: "Robert Frost",
    },
    original: "Two roads diverged in a wood, and I-- / I took the one less traveled by, / And that has made all the difference.",
    lang: "en",
    source: {
      ko: "『산의 막간(Mountain Interval)』 「가지 않은 길」",
      en: "\"The Road Not Taken\" — *Mountain Interval*",
    },
    year: 1916,
    sourceUrl: "https://www.gutenberg.org/cache/epub/29345/pg29345.txt",
    tags: ["challenge", "freedom"],
  },
  {
    id: 118,
    text: {
      ko: "겨울이 오면, 봄이 어찌 멀리 있으랴?",
      en: "If Winter comes, can Spring be far behind?",
    },
    author: {
      ko: "퍼시 비시 셸리",
      en: "Percy Bysshe Shelley",
    },
    original: "If Winter comes, can Spring be far behind?",
    lang: "en",
    source: {
      ko: "「서풍에 부치는 노래(Ode to the West Wind)」",
      en: "\"Ode to the West Wind\"",
    },
    year: 1820,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4800/pg4800.txt",
    tags: ["hope", "despair"],
  },
  {
    id: 119,
    text: {
      ko: "사람은 애쓰는 동안에는 헤매기 마련이다.",
      en: "While Man’s desires and aspirations stir, He cannot choose but err.",
    },
    author: {
      ko: "요한 볼프강 폰 괴테",
      en: "Johann Wolfgang von Goethe",
    },
    original: "Es irrt der Mensch so lang er strebt.",
    lang: "de",
    translator: {
      en: "Bayard Taylor",
      enUrl: "https://www.gutenberg.org/cache/epub/14591/pg14591.txt",
    },
    source: {
      ko: "『파우스트』 1부 「천상의 서곡」, 주님의 대사",
      en: "*Faust*, Part One, \"Prologue in Heaven\" — the Lord",
    },
    year: 1808,
    sourceUrl: "https://de.wikisource.org/wiki/Faust_-_Der_Trag%C3%B6die_erster_Teil",
    tags: ["failure", "perseverance"],
  },
  {
    id: 120,
    text: {
      ko: "일은 눈에 보이게 된 사랑이다.",
      en: "Work is love made visible.",
    },
    author: {
      ko: "칼릴 지브란",
      en: "Kahlil Gibran",
    },
    original: "Work is love made visible.",
    lang: "en",
    source: {
      ko: "『예언자』 「일에 대하여」",
      en: "*The Prophet*, \"On Work\"",
    },
    year: 1923,
    sourceUrl: "https://www.gutenberg.org/cache/epub/58585/pg58585.txt",
    tags: ["passion", "meaning"],
  },
  {
    id: 121,
    text: {
      ko: "너 자신 말고는 그 무엇도 너에게 평화를 가져다줄 수 없다.",
      en: "Nothing can bring you peace but yourself.",
    },
    author: {
      ko: "랠프 월도 에머슨",
      en: "Ralph Waldo Emerson",
    },
    original: "Nothing can bring you peace but yourself.",
    lang: "en",
    source: {
      ko: "『자기 신뢰(Self-Reliance)』",
      en: "\"Self-Reliance\" — *Essays: First Series*",
    },
    year: 1841,
    sourceUrl: "https://www.gutenberg.org/cache/epub/16643/pg16643.txt",
    tags: ["freedom", "meaning"],
  },
  {
    id: 122,
    text: {
      ko: "희망은 사람의 가슴속에서 영원히 솟아난다.",
      en: "Hope springs eternal in the human breast.",
    },
    author: {
      ko: "알렉산더 포프",
      en: "Alexander Pope",
    },
    original: "Hope springs eternal in the human breast:",
    lang: "en",
    source: {
      ko: "『인간론(An Essay on Man)』 제1서간",
      en: "*An Essay on Man*, Epistle 1",
    },
    year: 1733,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2428/pg2428.txt",
    tags: ["hope"],
  },
  {
    id: 123,
    text: {
      ko: "내 성에 들어가기 전에 근사한 일을 하고 싶어. 내가 죽은 뒤에도 잊히지 않을, 영웅적이거나 놀라운 일을.",
      en: "I want to do something splendid before I go into my castle, something heroic or wonderful that won't be forgotten after I'm dead.",
    },
    author: {
      ko: "루이자 메이 올컷",
      en: "Louisa May Alcott",
    },
    original: "I want to do something splendid before I go into my castle, something heroic or wonderful that won’t be forgotten after I’m dead.",
    lang: "en",
    source: {
      ko: "『작은 아씨들』 13장 「공중누각」, 조의 대사",
      en: "*Little Women*, ch. 13, \"Castles in the Air\" — Jo",
    },
    year: 1868,
    sourceUrl: "https://www.gutenberg.org/cache/epub/514/pg514.txt",
    tags: ["passion", "challenge"],
  },
  {
    id: 124,
    text: {
      ko: "할 수 있다고 여기기에, 그들은 할 수 있다.",
      en: "They can, because they think they can.",
    },
    author: {
      ko: "베르길리우스",
      en: "Virgil",
    },
    original: "possunt, quia posse uidentur.",
    lang: "la",
    source: {
      ko: "『아이네이스』 5권 231행",
      en: "*Aeneid* 5.231",
    },
    year: -19,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Aeneis/Liber_V",
    tags: ["challenge", "fear"],
  },
  {
    id: 125,
    text: {
      ko: "오늘을 붙잡아라. 내일은 될 수 있는 한 믿지 마라.",
      en: "Seize the day, trusting as little as possible in tomorrow.",
    },
    author: {
      ko: "호라티우스",
      en: "Horace",
    },
    original: "carpe diem, quam minimum credula postero.",
    lang: "la",
    source: {
      ko: "『송가(Carmina)』 1권 11편",
      en: "*Odes* 1.11",
    },
    year: -23,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Carmina_(Horatius)/Liber_I/Carmen_XI",
    tags: ["energy", "challenge"],
  },
  {
    id: 126,
    text: {
      ko: "물방울이 바위를 뚫는다.",
      en: "Dripping water hollows out stone.",
    },
    author: {
      ko: "오비디우스",
      en: "Ovid",
    },
    original: "Gutta cavat lapidem",
    lang: "la",
    source: {
      ko: "『흑해에서 보낸 편지(Epistulae ex Ponto)』 4권 10편 5행",
      en: "*Letters from the Black Sea* (Epistulae ex Ponto) 4.10.5",
    },
    year: 13,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Epistulae_ex_Ponto/Liber_IV",
    tags: ["perseverance", "preparation"],
  },
  {
    id: 127,
    text: {
      ko: "너희는 짐승처럼 살려고 태어난 것이 아니라, 덕과 지식을 좇으려고 태어났다.",
      en: "Ye were not made to live like unto brutes, But for pursuit of virtue and of knowledge.",
    },
    author: {
      ko: "단테 알리기에리",
      en: "Dante Alighieri",
    },
    original: "fatti non foste a viver come bruti, ma per seguir virtute e canoscenza",
    lang: "it",
    translator: {
      en: "Henry Wadsworth Longfellow",
      enUrl: "https://www.gutenberg.org/cache/epub/1001/pg1001.txt",
    },
    source: {
      ko: "『신곡』 지옥편 26곡, 율리시스의 대사",
      en: "*Divine Comedy*, *Inferno*, Canto 26 — Ulysses",
    },
    year: 1320,
    circa: true,
    sourceUrl: "https://it.wikisource.org/wiki/Divina_Commedia/Inferno/Canto_XXVI",
    tags: ["meaning", "challenge"],
  },
  {
    id: 128,
    text: {
      ko: "달리기만 해서는 소용없다. 제때 출발해야 한다.",
      en: "Running is no use; one must set out in time.",
    },
    author: {
      ko: "장 드 라퐁텐",
      en: "Jean de La Fontaine",
    },
    original: "Rien ne sert de courir ; il faut partir à point",
    lang: "fr",
    source: {
      ko: "『우화』 6권 10 「토끼와 거북」",
      en: "*Fables*, Book 6, no. 10, \"The Hare and the Tortoise\"",
    },
    year: 1668,
    sourceUrl: "https://fr.wikisource.org/wiki/Fables_de_La_Fontaine_(%C3%A9d._1874)/Le_Li%C3%A8vre_et_la_Tortue",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 129,
    text: {
      ko: "어제도 가고 오늘도 갈 나의 길, 새로운 길.",
      en: "The road I walked yesterday and will walk today: my road, a new road.",
    },
    author: {
      ko: "윤동주",
      en: "Yun Dong-ju",
    },
    original: "어제도 가고 오늘도 갈 / 나의 길 새로운 길",
    lang: "ko",
    source: {
      ko: "『하늘과 바람과 별과 시』(1948 초판) 「새로운 길」",
      en: "\"New Road\" (Saeroun Gil) — *Sky, Wind, Stars and Poems* (first edition, 1948)",
    },
    year: 1938,
    sourceUrl: "https://ko.wikisource.org/wiki/%ED%95%98%EB%8A%98%EA%B3%BC_%EB%B0%94%EB%9E%8C%EA%B3%BC_%EB%B3%84%EA%B3%BC_%EC%8B%9C_(1948%EB%85%84)/%EC%83%88%EB%A1%9C%EC%9A%B4_%EA%B8%B8",
    tags: ["hope", "challenge"],
  },
  {
    id: 130,
    text: {
      ko: "거센 바람 타고 물결을 헤칠 때가 반드시 오리니, 곧장 구름 돛을 올려 푸른 바다를 건너리라.",
      en: "The day will come to ride the long wind and break the waves; then I will raise my cloud-high sail and cross the vast sea.",
    },
    author: {
      ko: "이백",
      en: "Li Bai",
    },
    original: "長風破浪會有時，直掛雲帆濟滄海",
    lang: "lzh",
    source: {
      ko: "「행로난(行路難)」 제1수",
      en: "\"The Hard Road\" (Xing Lu Nan), no. 1",
    },
    year: 744,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%A1%8C%E8%B7%AF%E9%9B%A3_(%E9%87%91%E6%A8%BD%E6%B8%85%E9%85%92%E6%96%97%E5%8D%81%E5%8D%83)",
    tags: ["hope", "challenge"],
  },
  {
    id: 131,
    text: {
      ko: "내게는 남의 뜻에 겁먹는 것을 결코 견디지 못하는 고집이 있다. 누가 나를 위협하려 들 때마다 내 용기는 솟아오른다.",
      en: "There is a stubbornness about me that never can bear to be frightened at the will of others. My courage always rises with every attempt to intimidate me.",
    },
    author: {
      ko: "제인 오스틴",
      en: "Jane Austen",
    },
    original: "There is a stubbornness about me that never can bear to be frightened at the will of others. My courage always rises with every attempt to intimidate me.",
    lang: "en",
    source: {
      ko: "『오만과 편견』 31장, 엘리자베스의 대사",
      en: "*Pride and Prejudice*, ch. 31 — Elizabeth",
    },
    year: 1813,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1342/pg1342.txt",
    tags: ["fear", "freedom"],
  },
  {
    id: 132,
    text: {
      ko: "옳음이 힘을 만든다는 믿음을 갖자. 그리고 그 믿음으로 끝까지, 우리가 아는 대로 우리의 의무를 과감히 행하자.",
      en: "Let us have faith that right makes might; and in that faith, let us, to the end, dare to do our duty as we understand it.",
    },
    author: {
      ko: "에이브러햄 링컨",
      en: "Abraham Lincoln",
    },
    original: "Let us have faith that right makes might; and in that faith, let us, to the end, dare to do our duty as we understand it.",
    lang: "en",
    source: {
      ko: "쿠퍼 유니언 연설, 뉴욕 (2월 27일)",
      en: "Cooper Union Address, New York, February 27",
    },
    kind: "speech",
    year: 1860,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2657/pg2657.txt",
    tags: ["challenge", "fear"],
  },
  {
    id: 133,
    text: {
      ko: "좋은 사람이란 어떠해야 하는지 더는 논하지 말고, 그런 사람이 되어라.",
      en: "No longer talk at all about the kind of man that a good man ought to be, but be such.",
    },
    author: {
      ko: "마르쿠스 아우렐리우스",
      en: "Marcus Aurelius",
    },
    original: "Μηκέθ ὅλως περὶ τοῦ οἷόν τινα εἶναι τὸν ἀγαθὸν ἄνδρα διαλέγεσθαι, ἀλλὰ εἶναι τοιοῦτον.",
    lang: "grc",
    translator: {
      en: "George Long",
      enUrl: "https://www.gutenberg.org/cache/epub/15877/pg15877.txt",
    },
    source: {
      ko: "『명상록』 10권 16",
      en: "*Meditations* 10.16",
    },
    year: 180,
    circa: true,
    sourceUrl: "https://el.wikisource.org/wiki/%CE%A4%CE%B1_%CE%B5%CE%B9%CF%82_%CE%B5%CE%B1%CF%85%CF%84%CF%8C%CE%BD/10",
    tags: ["energy", "challenge"],
  },
  {
    id: 134,
    text: {
      ko: "우리가 절망이라 부르는 것은 흔히, 채워지지 못한 희망의 고통스러운 갈망일 뿐이다.",
      en: "What we call our despair is often only the painful eagerness of unfed hope.",
    },
    author: {
      ko: "조지 엘리엇",
      en: "George Eliot",
    },
    original: "what we call our despair is often only the painful eagerness of unfed hope.",
    lang: "en",
    source: {
      ko: "『미들마치』 51장",
      en: "*Middlemarch*, ch. 51",
    },
    year: 1872,
    sourceUrl: "https://www.gutenberg.org/cache/epub/145/pg145.txt",
    tags: ["despair", "hope"],
  },
  {
    id: 135,
    text: {
      ko: "단순하게, 단순하게.",
      en: "Simplify, simplify.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "Simplify, simplify.",
    lang: "en",
    source: {
      ko: "『월든』 2장 「내가 살았던 곳, 그리고 살았던 이유」",
      en: "*Walden*, ch. 2, \"Where I Lived, and What I Lived For\"",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/cache/epub/205/pg205.txt",
    tags: ["freedom", "meaning"],
  },
  {
    id: 136,
    text: {
      ko: "무엇보다 이것만은 지켜라. 너 자신에게 진실하라.",
      en: "This above all: to thine own self be true.",
    },
    author: {
      ko: "윌리엄 셰익스피어",
      en: "William Shakespeare",
    },
    original: "This above all: to thine own self be true;",
    lang: "en",
    source: {
      ko: "『햄릿』 1막 3장, 폴로니어스의 대사",
      en: "*Hamlet*, Act 1, Scene 3 — Polonius",
    },
    year: 1600,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1524/pg1524.txt",
    tags: ["freedom", "meaning"],
  },
  {
    id: 137,
    text: {
      ko: "결과라니! 이보게, 결과는 많이 얻었네! 안 되는 방법을 수천 가지나 알게 됐으니.",
      en: "Results! Why, man, I have gotten a lot of results! I know several thousand things that won't work.",
    },
    author: {
      ko: "토머스 에디슨",
      en: "Thomas Edison",
    },
    original: "Results! Why, man, I have gotten a lot of results! I know several thousand things that won't work.",
    lang: "en",
    source: {
      ko: "『에디슨: 그의 생애와 발명』(다이어·마틴) — 축전지 실험 중 월터 S. 맬러리에게 한 말, 맬러리의 증언",
      en: "Recalled by Walter S. Mallory, during the storage-battery experiments — Dyer & Martin, *Edison: His Life and Inventions*",
    },
    kind: "testimony",
    year: 1910,
    sourceUrl: "https://www.gutenberg.org/cache/epub/820/pg820.txt",
    tags: ["failure", "perseverance"],
  },
  {
    id: 138,
    text: {
      ko: "실수와 부족함이 없는 노력은 없다.",
      en: "There is no effort without error and shortcoming.",
    },
    author: {
      ko: "시어도어 루스벨트",
      en: "Theodore Roosevelt",
    },
    original: "there is no effort without error and shortcoming",
    lang: "en",
    source: {
      ko: "「공화국의 시민권」 연설(「경기장의 사나이」), 파리 소르본 (4월 23일)",
      en: "\"Citizenship in a Republic\" (\"The Man in the Arena\"), the Sorbonne, Paris, April 23",
    },
    kind: "speech",
    year: 1910,
    sourceUrl: "https://en.wikisource.org/wiki/Citizenship_in_a_Republic",
    tags: ["failure", "challenge"],
  },
  {
    id: 139,
    text: {
      ko: "나는 실패를 두려워한 적이 없다. 가장 위대한 이들 가운데 들지 못하느니 차라리 실패하겠다.",
      en: "I was never afraid of failure; for I would sooner fail than not be among the greatest.",
    },
    author: {
      ko: "존 키츠",
      en: "John Keats",
    },
    original: "I was never afraid of failure; for I would sooner fail than not be among the greatest",
    lang: "en",
    source: {
      ko: "제임스 헤시에게 보낸 편지 (10월 8일)",
      en: "Letter to James Hessey, October 8",
    },
    kind: "letter",
    year: 1818,
    sourceUrl: "https://www.gutenberg.org/cache/epub/35698/pg35698.txt",
    tags: ["failure", "passion"],
  },
  {
    id: 140,
    text: {
      ko: "위인들이 올라 지켜 낸 높은 곳은 단숨에 날아올라 닿은 것이 아니다. 동료들이 잠든 사이, 그들은 밤새 위로 애써 오르고 있었다.",
      en: "The heights by great men reached and kept were not attained by sudden flight, but they, while their companions slept, were toiling upward in the night.",
    },
    author: {
      ko: "헨리 워즈워스 롱펠로",
      en: "Henry Wadsworth Longfellow",
    },
    original: "The heights by great men reached and kept / Were not attained by sudden flight, / But they, while their companions slept, / Were toiling upward in the night.",
    lang: "en",
    source: {
      ko: "「성 아우구스티누스의 사다리」, 『철새들』",
      en: "\"The Ladder of Saint Augustine\" — *Birds of Passage*",
    },
    year: 1858,
    sourceUrl: "https://en.wikisource.org/wiki/Birds_of_Passage_(Collection)/The_Ladder_of_St._Augustine",
    tags: ["success", "perseverance"],
  },
  {
    id: 141,
    text: {
      ko: "큰 그릇은 늦게 이루어진다.",
      en: "A vessel great, it is the slowest made.",
    },
    author: {
      ko: "노자",
      en: "Laozi",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/216/pg216.txt",
    },
    original: "大器晚成",
    lang: "lzh",
    source: {
      ko: "『도덕경』 제41장 (왕필본)",
      en: "*Tao Te Ching*, ch. 41 (Wang Bi edition)",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%81%93%E5%BE%B7%E7%B6%93_(%E7%8E%8B%E5%BC%BC%E6%9C%AC)",
    tags: ["success", "perseverance"],
  },
  {
    id: 142,
    text: {
      ko: "우물을 아홉 길이나 파고도 샘에 닿기 전에 그만두면, 결국 버린 우물이다.",
      en: "To dig the well to a depth of seventy-two cubits, and stop without reaching the spring, is after all throwing away the well.",
    },
    author: {
      ko: "맹자",
      en: "Mencius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_2/The_Works_of_Mencius/chapter13",
    },
    original: "掘井九軔而不及泉，猶為棄井也",
    lang: "lzh",
    source: {
      ko: "『맹자』 진심상 29",
      en: "*Mencius* 7A.29 (Jin Xin, Part I)",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E5%AD%9F%E5%AD%90/%E7%9B%A1%E5%BF%83%E4%B8%8A",
    tags: ["perseverance", "success"],
  },
  {
    id: 143,
    text: {
      ko: "네 삶을 사랑하라, 그것이 아무리 초라할지라도.",
      en: "Love your life, poor as it is.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "Love your life, poor as it is.",
    lang: "en",
    source: {
      ko: "『월든』 「맺음말」",
      en: "*Walden*, Conclusion",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/cache/epub/205/pg205.txt",
    tags: ["passion", "meaning"],
  },
  {
    id: 144,
    text: {
      ko: "한 사람의 마음이 무너지는 것을 막을 수 있다면, 나는 헛되이 사는 것이 아니리.",
      en: "If I can stop one heart from breaking, I shall not live in vain.",
    },
    author: {
      ko: "에밀리 디킨슨",
      en: "Emily Dickinson",
    },
    original: "If I can stop one heart from breaking, / I shall not live in vain;",
    lang: "en",
    source: {
      ko: "『에밀리 디킨슨 시집』 「삶」 6",
      en: "*Poems by Emily Dickinson*, \"Life\" 6",
    },
    year: 1890,
    sourceUrl: "https://www.gutenberg.org/cache/epub/12242/pg12242.txt",
    tags: ["meaning", "passion"],
  },
  {
    id: 145,
    text: {
      ko: "할 수 있는 한 마음껏 살아라. 그러지 않는 것은 실수다.",
      en: "Live all you can; it's a mistake not to.",
    },
    author: {
      ko: "헨리 제임스",
      en: "Henry James",
    },
    original: "Live all you can; it’s a mistake not to.",
    lang: "en",
    source: {
      ko: "『대사들(The Ambassadors)』 5부 2장, 스트레더의 말",
      en: "*The Ambassadors*, Book 5, ch. 2 — Strether",
    },
    year: 1903,
    sourceUrl: "https://www.gutenberg.org/cache/epub/432/pg432.txt",
    tags: ["passion", "energy"],
  },
  {
    id: 146,
    text: {
      ko: "학업은 부지런함으로 정밀해지고 놀이로 황폐해지며, 행실은 생각으로 이루어지고 되는 대로 함으로 무너진다.",
      en: "Learning is perfected by diligence and ruined by play; conduct is formed by thought and destroyed by drifting.",
    },
    author: {
      ko: "한유",
      en: "Han Yu",
    },
    original: "業精於勤，荒於嬉；行成於思，毀於隨",
    lang: "lzh",
    source: {
      ko: "「진학해(進學解)」",
      en: "\"An Explanation of Advancing in Learning\" (Jin Xue Jie)",
    },
    year: 812,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%80%B2%E5%AD%B8%E8%A7%A3",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 147,
    text: {
      ko: "자기 자신의 지성을 사용할 용기를 가져라!",
      en: "Have the courage to use your own understanding!",
    },
    author: {
      ko: "임마누엘 칸트",
      en: "Immanuel Kant",
    },
    original: "Habe Muth dich deines eigenen Verstandes zu bedienen!",
    lang: "de",
    source: {
      ko: "「계몽이란 무엇인가에 대한 답변」",
      en: "\"An Answer to the Question: What Is Enlightenment?\"",
    },
    year: 1784,
    sourceUrl: "https://de.wikisource.org/wiki/Beantwortung_der_Frage:_Was_ist_Aufkl%C3%A4rung%3F",
    tags: ["freedom", "challenge"],
  },
  {
    id: 148,
    text: {
      ko: "무엇보다도, 양심에 따라 알고 말하고 자유롭게 논할 자유를 내게 달라.",
      en: "Give me the liberty to know, to utter, and to argue freely according to conscience, above all liberties.",
    },
    author: {
      ko: "존 밀턴",
      en: "John Milton",
    },
    original: "Give me the liberty to know, to utter, and to argue freely according to conscience, above all liberties.",
    lang: "en",
    source: {
      ko: "『아레오파기티카』",
      en: "*Areopagitica*",
    },
    year: 1644,
    sourceUrl: "https://www.gutenberg.org/cache/epub/608/pg608.txt",
    tags: ["freedom", "meaning"],
  },
  {
    id: 149,
    text: {
      ko: "날마다 쟁취해야 하는 사람만이 자유와 삶을 누릴 자격이 있다.",
      en: "Only he deserves freedom and life who must conquer them every day.",
    },
    author: {
      ko: "요한 볼프강 폰 괴테",
      en: "Johann Wolfgang von Goethe",
    },
    original: "Nur der verdient sich Freiheit wie das Leben, / Der täglich sie erobern muß.",
    lang: "de",
    source: {
      ko: "『파우스트』 2부 5막, 파우스트의 마지막 독백",
      en: "*Faust*, Part Two, Act 5 — Faust's last monologue",
    },
    year: 1832,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2230/pg2230.txt",
    tags: ["freedom", "perseverance"],
  },
  {
    id: 150,
    text: {
      ko: "여러분은 한 사람이 어떻게 노예가 되었는지 보았다. 이제 한 노예가 어떻게 사람이 되는지 보게 될 것이다.",
      en: "You have seen how a man was made a slave; you shall see how a slave was made a man.",
    },
    author: {
      ko: "프레더릭 더글러스",
      en: "Frederick Douglass",
    },
    original: "You have seen how a man was made a slave; you shall see how a slave was made a man.",
    lang: "en",
    source: {
      ko: "『프레더릭 더글러스의 삶 이야기』 10장",
      en: "*Narrative of the Life of Frederick Douglass*, ch. 10",
    },
    year: 1845,
    sourceUrl: "https://www.gutenberg.org/cache/epub/23/pg23.txt",
    tags: ["freedom", "challenge"],
  },
  {
    id: 151,
    text: {
      ko: "사는 것만으로는 부족해! 햇빛과 자유, 그리고 작은 꽃 한 송이가 있어야 해!",
      en: "Living is not enough! One must have sunshine, freedom, and a little flower!",
    },
    author: {
      ko: "한스 크리스티안 안데르센",
      en: "Hans Christian Andersen",
    },
    original: "„leve er ikke nok!” sagde han, „Solskin, Frihed og en lille Blomst maa man have!”",
    lang: "da",
    source: {
      ko: "동화 「나비」, 나비의 말",
      en: "\"The Butterfly,\" a fairy tale — the butterfly's words",
    },
    year: 1861,
    sourceUrl: "https://da.wikisource.org/wiki/Sommerfuglen",
    tags: ["passion", "freedom"],
  },
  {
    id: 152,
    text: {
      ko: "나와 함께 늙어 가자! 가장 좋은 날은 아직 오지 않았으니.",
      en: "Grow old along with me! The best is yet to be.",
    },
    author: {
      ko: "로버트 브라우닝",
      en: "Robert Browning",
    },
    original: "Grow old along with me! / The best is yet to be,",
    lang: "en",
    source: {
      ko: "「랍비 벤 에즈라」, 『극적 인물들』",
      en: "\"Rabbi Ben Ezra\" — *Dramatis Personae*",
    },
    year: 1864,
    sourceUrl: "https://en.wikisource.org/wiki/Dramatis_Person%C3%A6/Rabbi_Ben_Ezra",
    tags: ["hope", "passion"],
  },
  {
    id: 153,
    text: {
      ko: "밭을 가는 일에도 시를 쓰는 일만큼 존엄이 있음을 배우기 전까지, 어떤 민족도 번영할 수 없다.",
      en: "No race can prosper till it learns that there is as much dignity in tilling a field as in writing a poem.",
    },
    author: {
      ko: "부커 T. 워싱턴",
      en: "Booker T. Washington",
    },
    original: "No race can prosper till it learns that there is as much dignity in tilling a field as in writing a poem.",
    lang: "en",
    source: {
      ko: "애틀랜타 박람회 연설(1895) — 『노예에서 일어서서(Up from Slavery)』 14장 수록",
      en: "Atlanta Exposition Address (1895) — *Up from Slavery*, ch. 14",
    },
    kind: "speech",
    year: 1901,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2376/pg2376.txt",
    tags: ["passion", "preparation"],
  },
  {
    id: 154,
    text: {
      ko: "선비는 뜻이 넓고 굳세지 않으면 안 된다. 짐은 무겁고 길은 멀기 때문이다.",
      en: "The officer may not be without breadth of mind and vigorous endurance. His burden is heavy and his course is long.",
    },
    author: {
      ko: "증자",
      en: "Zengzi",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "士不可以不弘毅，任重而道遠",
    lang: "lzh",
    source: {
      ko: "『논어』 태백편 7",
      en: "*Analects* 8.7 (Tai Bo)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    tags: ["perseverance", "meaning"],
  },
  {
    id: 155,
    text: {
      ko: "잃어버린 시간은 다시 찾을 수 없다.",
      en: "Lost time is never found again.",
    },
    author: {
      ko: "벤저민 프랭클린",
      en: "Benjamin Franklin",
    },
    original: "Lost time is never found again",
    lang: "en",
    source: {
      ko: "『부자가 되는 길(The Way to Wealth)』, 「가난한 리처드」의 격언(속담 인용)",
      en: "*The Way to Wealth* — a Poor Richard maxim, quoting a proverb",
    },
    year: 1758,
    sourceUrl: "https://en.wikisource.org/wiki/Way_to_wealth_(1)",
    tags: ["preparation", "energy"],
  },
  {
    id: 156,
    text: {
      ko: "해를 잃었다고 눈물 흘리면, 별들도 놓치고 만다.",
      en: "If you shed tears when you miss the sun, you also miss the stars.",
    },
    author: {
      ko: "라빈드라나트 타고르",
      en: "Rabindranath Tagore",
    },
    original: "If you shed tears when you miss the sun, you also miss the stars.",
    lang: "en",
    source: {
      ko: "『길 잃은 새(Stray Birds)』 6",
      en: "*Stray Birds* 6",
    },
    year: 1916,
    sourceUrl: "https://www.gutenberg.org/cache/epub/6524/pg6524.txt",
    tags: ["despair", "hope"],
  },
  {
    id: 157,
    text: {
      ko: "우리가 두려워해야 할 유일한 것은 두려움 그 자체다.",
      en: "The only thing we have to fear is fear itself.",
    },
    author: {
      ko: "프랭클린 D. 루스벨트",
      en: "Franklin D. Roosevelt",
    },
    original: "the only thing we have to fear is fear itself",
    lang: "en",
    source: {
      ko: "대통령 취임 연설 (3월 4일)",
      en: "First Inaugural Address, March 4",
    },
    kind: "speech",
    year: 1933,
    sourceUrl: "https://en.wikisource.org/wiki/Franklin_Roosevelt%27s_First_Inaugural_Address",
    tags: ["fear", "challenge"],
  },
  {
    id: 158,
    text: {
      ko: "고통받을까 두려워하는 사람은 이미 그 두려움으로 고통받고 있다.",
      en: "He who fears he shall suffer, already suffers what he fears.",
    },
    author: {
      ko: "미셸 드 몽테뉴",
      en: "Michel de Montaigne",
    },
    translator: {
      en: "Charles Cotton",
      enUrl: "https://www.gutenberg.org/cache/epub/3600/pg3600.txt",
    },
    original: "Qui craint de souffrir, il souffre desjà de ce qu’il craint.",
    lang: "fr",
    source: {
      ko: "『에세』 3권 13장 「경험에 대하여」",
      en: "*Essays*, Book 3, ch. 13, \"Of Experience\"",
    },
    year: 1588,
    sourceUrl: "https://fr.wikisource.org/wiki/Essais/Livre_III/Chapitre_13",
    tags: ["fear", "despair"],
  },
  {
    id: 159,
    text: {
      ko: "생길 수 있는 반대를 모두 넘어서야 한다면, 아무것도 시도되지 않을 것이다.",
      en: "Nothing will ever be attempted if all possible objections must be first overcome.",
    },
    author: {
      ko: "새뮤얼 존슨",
      en: "Samuel Johnson",
    },
    original: "“Nothing,” replied the artist, “will ever be attempted if all possible objections must be first overcome.",
    lang: "en",
    source: {
      ko: "『라셀라스』 6장, 나는 장치를 만드는 장인의 말",
      en: "*Rasselas*, ch. 6 — the artist who builds a flying machine",
    },
    year: 1759,
    sourceUrl: "https://www.gutenberg.org/cache/epub/652/pg652.txt",
    tags: ["challenge", "fear"],
  },
  {
    id: 160,
    text: {
      ko: "지나간 날을 슬피 돌아보지 마라. 그것은 다시 오지 않는다. 지금을 슬기롭게 가꾸어라. 지금은 너의 것이다. 어스름한 미래를 두려움 없이, 굳센 마음으로 맞으러 나아가라.",
      en: "Look not mournfully into the Past. It comes not back again. Wisely improve the Present. It is thine. Go forth to meet the shadowy Future, without fear, and with a manly heart.",
    },
    author: {
      ko: "헨리 워즈워스 롱펠로",
      en: "Henry Wadsworth Longfellow",
    },
    original: "Look not mournfully into the Past. It comes not back again. Wisely improve the Present. It is thine. Go forth to meet the shadowy Future, without fear, and with a manly heart.",
    lang: "en",
    source: {
      ko: "『하이페리온』 4권 8장 「천사의 발자국」, 묘비의 글",
      en: "*Hyperion*, Book 4, ch. 8, \"Footprints of Angels\" — words on a gravestone",
    },
    year: 1839,
    sourceUrl: "https://www.gutenberg.org/cache/epub/5436/pg5436.txt",
    tags: ["despair", "fear"],
  },
  {
    id: 161,
    text: {
      ko: "모든 고귀한 일은 처음에는 불가능해 보인다.",
      en: "Every noble work is at first impossible.",
    },
    author: {
      ko: "토머스 칼라일",
      en: "Thomas Carlyle",
    },
    original: "Every noble work is at first impossible.",
    lang: "en",
    source: {
      ko: "『과거와 현재(Past and Present)』 3권 11장 「노동」",
      en: "*Past and Present*, Book 3, ch. 11, \"Labour\"",
    },
    year: 1843,
    sourceUrl: "https://www.gutenberg.org/cache/epub/26159/pg26159.txt",
    tags: ["success", "challenge"],
  },
  {
    id: 162,
    text: {
      ko: "선한 대의를 위한 실패는 그래도 명예롭다. 악한 대의에서의 성공은 그저 수치일 뿐이다.",
      en: "Failure in any good cause is, however, honourable, whilst success in any bad cause is merely infamous.",
    },
    author: {
      ko: "새뮤얼 스마일스",
      en: "Samuel Smiles",
    },
    original: "Failure in any good cause is, however, honourable, whilst success in any bad cause is merely infamous.",
    lang: "en",
    source: {
      ko: "『자조론(Self-Help)』 머리말",
      en: "*Self-Help*, Preface",
    },
    year: 1859,
    sourceUrl: "https://www.gutenberg.org/cache/epub/935/pg935.txt",
    tags: ["failure", "success"],
  },
  {
    id: 163,
    text: {
      ko: "곤궁할수록 더욱 굳세어져, 높은 뜻을 떨어뜨리지 않는다.",
      en: "In hardship, grow ever firmer, and never let your lofty aim fall.",
    },
    author: {
      ko: "왕발",
      en: "Wang Bo",
    },
    original: "窮且益堅，不墜青雲之志",
    lang: "lzh",
    source: {
      ko: "「등왕각서(滕王閣序)」",
      en: "\"Preface to the Pavilion of Prince Teng\" (Teng Wang Ge Xu)",
    },
    year: 675,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E6%BB%95%E7%8E%8B%E9%96%A3%E5%BA%8F",
    tags: ["failure", "perseverance"],
  },
  {
    id: 164,
    text: {
      ko: "세상에 기쁨만 있다면 우리는 결코 용감해지는 법도, 참는 법도 배우지 못할 것이다.",
      en: "We could never learn to be brave and patient, if there were only joy in the world.",
    },
    author: {
      ko: "헬렌 켈러",
      en: "Helen Keller",
    },
    original: "we could never learn to be brave and patient, if there were only joy in the world.",
    lang: "en",
    source: {
      ko: "올리버 웬델 홈스에게 보낸 편지 (3월 1일), 『내가 살아온 이야기』 수록",
      en: "Letter to Oliver Wendell Holmes, March 1 — in *The Story of My Life*",
    },
    kind: "letter",
    year: 1890,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2397/pg2397.txt",
    tags: ["despair", "perseverance"],
  },
  {
    id: 165,
    text: {
      ko: "하늘이 나를 낳았으니, 내 재능은 반드시 쓰일 데가 있다.",
      en: "Heaven gave me my talents; they will surely find their use.",
    },
    author: {
      ko: "이백",
      en: "Li Bai",
    },
    original: "天生我材必有用",
    lang: "lzh",
    source: {
      ko: "「장진주(將進酒)」",
      en: "\"Bring In the Wine\" (Qiang Jin Jiu)",
    },
    year: 752,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%B0%87%E9%80%B2%E9%85%92_(%E6%9D%8E%E7%99%BD)",
    tags: ["hope", "despair"],
  },
  {
    id: 166,
    text: {
      ko: "담박하지 않으면 뜻을 밝힐 수 없고, 고요하지 않으면 멀리 이를 수 없다.",
      en: "Without simplicity one cannot make one's purpose clear; without calm one cannot reach far.",
    },
    author: {
      ko: "제갈량",
      en: "Zhuge Liang",
    },
    original: "非澹泊無以明志，非寧靜無以致遠",
    lang: "lzh",
    source: {
      ko: "「계자서(誡子書)」, 아들에게 남긴 글",
      en: "\"Admonition to His Son\" (Jie Zi Shu)",
    },
    kind: "letter",
    year: 234,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%AA%A1%E5%AD%90%E6%9B%B8",
    tags: ["preparation", "meaning"],
  },
  {
    id: 167,
    text: {
      ko: "누구나 잘못할 수 있다. 그러나 잘못을 고집하는 것은 어리석은 자뿐이다.",
      en: "Any man can err; only a fool persists in his error.",
    },
    author: {
      ko: "키케로",
      en: "Cicero",
    },
    original: "Cuiusvis hominis est errare, nullius nisi insipientis in errore perseverare.",
    lang: "la",
    source: {
      ko: "『필리포스 탄핵 연설』 12편 5절",
      en: "*Philippics* 12.5",
    },
    kind: "speech",
    year: -43,
    sourceUrl: "https://la.wikisource.org/wiki/Philippicae/Oratio_XII",
    tags: ["failure", "challenge"],
  },
  {
    id: 168,
    text: {
      ko: "군자의 허물은 일식이나 월식과 같다. 잘못하면 모두가 보고, 고치면 모두가 우러러본다.",
      en: "The faults of the superior man are like the eclipses of the sun and moon. He has his faults, and all men see them; he changes again, and all men look up to him.",
    },
    author: {
      ko: "자공",
      en: "Zigong",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "君子之過也，如日月之食焉：過也，人皆見之；更也，人皆仰之",
    lang: "lzh",
    source: {
      ko: "『논어』 자장편 21",
      en: "*Analects* 19.21 (Zi Zhang)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    tags: ["failure", "meaning"],
  },
  {
    id: 169,
    text: {
      ko: "무슨 일이든 미리 준비하면 서고, 준비하지 않으면 무너진다.",
      en: "In all things, what is prepared stands; what is unprepared falls.",
    },
    author: {
      ko: "자사",
      en: "Zisi",
    },
    original: "凡事豫則立，不豫則廢",
    lang: "lzh",
    source: {
      ko: "『중용』 20장",
      en: "*Doctrine of the Mean*, ch. 20",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E7%A6%AE%E8%A8%98/%E4%B8%AD%E5%BA%B8",
    tags: ["preparation", "success"],
  },
  {
    id: 170,
    text: {
      ko: "누군가의 짐을 덜어 주는 사람은 이 세상에서 결코 쓸모없는 사람이 아니다.",
      en: "No one is useless in this world who lightens the burden of it for any one else.",
    },
    author: {
      ko: "찰스 디킨스",
      en: "Charles Dickens",
    },
    original: "‘No one is useless in this world,’ retorted the Secretary, ‘who lightens the burden of it for any one else.’",
    lang: "en",
    source: {
      ko: "『우리 서로의 친구(Our Mutual Friend)』 3부 9장, 존 로크스미스의 말",
      en: "*Our Mutual Friend*, Book 3, ch. 9 — John Rokesmith",
    },
    year: 1865,
    sourceUrl: "https://www.gutenberg.org/cache/epub/883/pg883.txt",
    tags: ["meaning", "passion"],
  },
  {
    id: 171,
    text: {
      ko: "세상에 선이 자라나는 것은 얼마간, 역사에 기록되지 않는 행동들에 달려 있다.",
      en: "The growing good of the world is partly dependent on unhistoric acts.",
    },
    author: {
      ko: "조지 엘리엇",
      en: "George Eliot",
    },
    original: "the growing good of the world is partly dependent on unhistoric acts",
    lang: "en",
    source: {
      ko: "『미들마치』 맺음말",
      en: "*Middlemarch*, Finale",
    },
    year: 1872,
    sourceUrl: "https://www.gutenberg.org/cache/epub/145/pg145.txt",
    tags: ["meaning", "passion"],
  },
  {
    id: 172,
    text: {
      ko: "배움은 멈출 수 없다. 푸른 물감은 쪽에서 얻지만 쪽보다 더 푸르고, 얼음은 물로 되지만 물보다 더 차다.",
      en: "Learning must never stop. Blue is taken from the indigo plant, yet it is bluer than the plant; ice is made of water, yet it is colder than water.",
    },
    author: {
      ko: "순자",
      en: "Xunzi",
    },
    original: "學不可以已。青，取之於藍而青於藍；冰，水為之而寒於水。",
    lang: "lzh",
    source: {
      ko: "『순자』 권학편",
      en: "*Xunzi*, \"Encouraging Learning\" (Quan Xue)",
    },
    year: -250,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%8D%80%E5%AD%90/%E5%8B%B8%E5%AD%B8%E7%AF%87",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 173,
    text: {
      ko: "날마다 모르던 것을 알아 가고 달마다 할 줄 알게 된 것을 잊지 않으면, 배우기를 좋아한다고 할 만하다.",
      en: "He, who from day to day recognises what he has not yet, and from month to month does not forget what he has attained to, may be said indeed to love to learn.",
    },
    author: {
      ko: "자하",
      en: "Zixia",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "日知其所亡，月無忘其所能，可謂好學也已矣",
    lang: "lzh",
    source: {
      ko: "『논어』 자장편 5",
      en: "*Analects* 19.5 (Zi Zhang)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 174,
    text: {
      ko: "무엇이든 겪어 보기 전에는 진짜가 되지 않는다. 속담조차, 네 삶이 그것을 보여 주기 전까지는 속담이 아니다.",
      en: "Nothing ever becomes real till it is experienced—even a proverb is no proverb to you till your life has illustrated it.",
    },
    author: {
      ko: "존 키츠",
      en: "John Keats",
    },
    original: "Nothing ever becomes real till it is experienced--Even a Proverb is no proverb to you till your Life has illustrated it.",
    lang: "en",
    source: {
      ko: "조지·조지애나 키츠 부부에게 보낸 편지 (2~5월)",
      en: "Letter to George and Georgiana Keats, February–May",
    },
    kind: "letter",
    year: 1819,
    sourceUrl: "https://www.gutenberg.org/cache/epub/35698/pg35698.txt",
    tags: ["preparation", "meaning"],
  },
  {
    id: 175,
    text: {
      ko: "가장 가까이 놓인 의무, 네가 의무임을 아는 그것을 하라! 그러면 두 번째 의무는 이미 더 또렷해져 있을 것이다.",
      en: "Do the Duty which lies nearest thee, which thou knowest to be a Duty! Thy second Duty will already have become clearer.",
    },
    author: {
      ko: "토머스 칼라일",
      en: "Thomas Carlyle",
    },
    original: "Do the Duty which lies nearest thee, which thou knowest to be a Duty! Thy second Duty will already have become clearer.",
    lang: "en",
    source: {
      ko: "『의상 철학(Sartor Resartus)』 2권 9장 「영원한 긍정」",
      en: "*Sartor Resartus*, Book 2, ch. 9, \"The Everlasting Yea\"",
    },
    year: 1836,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1051/pg1051.txt",
    tags: ["preparation", "challenge"],
  },
  {
    id: 176,
    text: {
      ko: "삶을 고여 있게 두지 마라. 흐르지 않으면 탁해진다. 다시 세상의 물결에 몸을 맡겨라.",
      en: "Do not suffer life to stagnate: it will grow muddy for want of motion; commit yourself again to the current of the world.",
    },
    author: {
      ko: "새뮤얼 존슨",
      en: "Samuel Johnson",
    },
    original: "Do not suffer life to stagnate: it will grow muddy for want of motion; commit yourself again to the current of the world;",
    lang: "en",
    source: {
      ko: "『라셀라스』 35장, 슬픔에 잠긴 공주에게 임락이 하는 말",
      en: "*Rasselas*, ch. 35 — Imlac, to the grieving princess",
    },
    year: 1759,
    sourceUrl: "https://www.gutenberg.org/cache/epub/652/pg652.txt",
    tags: ["energy", "despair"],
  },
  {
    id: 177,
    text: {
      ko: "배우고 때때로 익히면 또한 기쁘지 아니한가.",
      en: "Is it not pleasant to learn with a constant perseverance and application?",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "學而時習之，不亦說乎",
    lang: "lzh",
    source: {
      ko: "『논어』 학이편 1 — 『논어』의 첫 구절, motimoti 의 모토",
      en: "*Analects* 1.1 (Xue Er) — the opening line of the *Analects*, and motimoti's motto",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    tags: ["preparation", "passion"],
  },
  {
    id: 178,
    text: {
      ko: "탁월한 것은 모두 드문 만큼 어렵다.",
      en: "All things excellent are as difficult as they are rare.",
    },
    author: {
      ko: "바뤼흐 스피노자",
      en: "Baruch Spinoza",
    },
    translator: {
      en: "R. H. M. Elwes",
      enUrl: "https://www.gutenberg.org/cache/epub/3800/pg3800.txt",
    },
    original: "omnia præclara tam difficilia quam rara sunt.",
    lang: "la",
    source: {
      ko: "『에티카』 5부 정리 42의 주석 — 책의 마지막 문장",
      en: "*Ethics*, Part 5, Proposition 42, Scholium — the book's last sentence",
    },
    year: 1677,
    sourceUrl: "https://la.wikisource.org/wiki/Ethica/Pars_quinta_-_De_potentia_intellectus_seu_de_libertate_humana",
    tags: ["success", "perseverance"],
  },
  {
    id: 179,
    text: {
      ko: "내가 나를 위하지 않으면 누가 나를 위하겠는가? 내가 나만을 위한다면 나는 무엇인가? 지금이 아니면 언제인가?",
      en: "If I am not for myself, who will be for me? But if I care for myself only, what am I? And if not now, when?",
    },
    author: {
      ko: "힐렐",
      en: "Hillel",
    },
    translator: {
      en: "Joseph I. Gorfinkle",
      enUrl: "https://www.gutenberg.org/cache/epub/8547/pg8547.txt",
    },
    original: "אם אין אני לי, מי לי. וכשאני לעצמי, מה אני. ואם לא עכשיו, אימתי.",
    lang: "he",
    source: {
      ko: "『미쉬나』 「아보트(조상들의 어록)」 1장 14절",
      en: "*Mishnah*, Avot (Sayings of the Fathers) 1:14",
    },
    year: 200,
    circa: true,
    sourceUrl: "https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%90%D7%91%D7%95%D7%AA_%D7%90",
    tags: ["energy", "meaning"],
  },
  {
    id: 180,
    text: {
      ko: "일을 다 끝내는 것은 네 몫이 아니다. 그러나 그 일에서 손을 놓을 자유도 네게는 없다.",
      en: "It is not thy duty to complete the work, but neither art thou free to desist from it.",
    },
    author: {
      ko: "랍비 타르폰",
      en: "Rabbi Tarfon",
    },
    translator: {
      en: "Joseph I. Gorfinkle",
      enUrl: "https://www.gutenberg.org/cache/epub/8547/pg8547.txt",
    },
    original: "לא עליך המלאכה לגמור, ולא אתה בן חורין ליבטל ממנה.",
    lang: "he",
    source: {
      ko: "『미쉬나』 「아보트(조상들의 어록)」 2장 16절(고핑클 판 2장 21절)",
      en: "*Mishnah*, Avot (Sayings of the Fathers) 2:16 (2:21 in Gorfinkle)",
    },
    year: 200,
    circa: true,
    sourceUrl: "https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%90%D7%91%D7%95%D7%AA_%D7%91",
    tags: ["perseverance", "meaning"],
  },
  {
    id: 181,
    text: {
      ko: "인간은 자연에서 가장 약한 한 줄기 갈대일 뿐이다. 그러나 생각하는 갈대다.",
      en: "Man is but a reed, the most feeble thing in nature; but he is a thinking reed.",
    },
    author: {
      ko: "블레즈 파스칼",
      en: "Blaise Pascal",
    },
    translator: {
      en: "W. F. Trotter",
      enUrl: "https://www.gutenberg.org/cache/epub/18269/pg18269.txt",
    },
    original: "L’homme n’est qu’un roseau, le plus faible de la nature ; mais c’est un roseau pensant.",
    lang: "fr",
    source: {
      ko: "『팡세』 347(브룅슈비크 판)",
      en: "*Pensées*, no. 347 (Brunschvicg)",
    },
    year: 1670,
    sourceUrl: "https://fr.wikisource.org/wiki/Pens%C3%A9es_(Pascal,_%C3%A9d._Brunschvicg)/Pens%C3%A9es/Section_VI",
    tags: ["meaning", "hope"],
  },
  {
    id: 182,
    text: {
      ko: "삶이 그대를 속일지라도 슬퍼하거나 노하지 말라! 우울한 날엔 참고 견뎌라. 믿으라, 기쁜 날이 오리니.",
      en: "If life deceives you, do not grieve, do not be angry! On the day of gloom, be calm: the day of joy, believe it, will come.",
    },
    author: {
      ko: "알렉산드르 푸시킨",
      en: "Alexander Pushkin",
    },
    original: "Если жизнь тебя обманет, / Не печалься, не сердись! / В день уныния смирись: / День веселья, верь, настанет.",
    lang: "ru",
    source: {
      ko: "「삶이 그대를 속일지라도」(1825) 1연",
      en: "\"If Life Deceives You\" (1825), first stanza",
    },
    year: 1825,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%95%D1%81%D0%BB%D0%B8_%D0%B6%D0%B8%D0%B7%D0%BD%D1%8C_%D1%82%D0%B5%D0%B1%D1%8F_%D0%BE%D0%B1%D0%BC%D0%B0%D0%BD%D0%B5%D1%82_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD)",
    tags: ["despair", "hope"],
  },
  {
    id: 183,
    text: {
      ko: "늙은 천리마는 마구간에 엎드려 있어도 뜻은 천 리에 있고, 뜻 높은 사람은 늘그막에도 장한 마음이 그치지 않는다.",
      en: "An old steed lies in its stable, but its will is a thousand li away; a man of spirit in his late years has an ardent heart that never ceases.",
    },
    author: {
      ko: "조조",
      en: "Cao Cao",
    },
    original: "老驥伏櫪，志在千里；烈士暮年，壯心不已。",
    lang: "lzh",
    source: {
      ko: "「보출하문행」 중 「귀수수(거북이 오래 산다 해도)」",
      en: "\"Though the Tortoise Lives Long,\" from \"Walking Out of the Xia Gate\"",
    },
    year: 207,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%BE%9C%E9%9B%96%E5%A3%BD",
    tags: ["passion", "challenge"],
  },
  {
    id: 184,
    text: {
      ko: "물이 두텁게 쌓이지 않으면 큰 배를 띄울 힘이 없다.",
      en: "If water is not heaped up deep, it lacks the strength to bear a great boat.",
    },
    author: {
      ko: "장자",
      en: "Zhuangzi",
    },
    original: "水之積也不厚，則負大舟也無力。",
    lang: "lzh",
    source: {
      ko: "『장자』 소요유편",
      en: "*Zhuangzi*, \"Free and Easy Wandering\" (Xiaoyao You)",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E8%8E%8A%E5%AD%90/%E9%80%8D%E9%81%99%E9%81%8A",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 185,
    text: {
      ko: "산 겹치고 물 굽이쳐 길이 없는가 했더니, 버들 짙고 꽃 환한 곳에 또 한 마을이 있구나.",
      en: "Hills upon hills, streams winding on — I doubted there was a road; then, dark willows and bright flowers, and another village.",
    },
    author: {
      ko: "육유",
      en: "Lu You",
    },
    original: "山重水複疑無路，柳暗花明又一村。",
    lang: "lzh",
    source: {
      ko: "「유산서촌(산서 마을에 노닐다)」",
      en: "\"Visiting the Villages West of the Hills\"",
    },
    year: 1167,
    sourceUrl: "https://zh.wikisource.org/zh-hant/%E9%81%8A%E5%B1%B1%E8%A5%BF%E6%9D%91",
    tags: ["hope", "despair"],
  },
  {
    id: 186,
    text: {
      ko: "아담의 자손은 서로의 지체이니, 창조될 때 한 근원에서 나왔기 때문이다. 세월이 한 지체를 아프게 하면 다른 지체도 편히 있지 못한다.",
      en: "The children of Adam are limbs of one another, for in creation they are of one essence. When the world brings pain to one limb, the other limbs have no rest.",
    },
    author: {
      ko: "사디",
      en: "Saadi",
    },
    original: "بنی آدم اعضایِ یکدیگرند / که در آفرینش ز یک گوهرند / چو عضوی به درد آورد روزگار / دگر عضوها را نماند قرار",
    lang: "fa",
    source: {
      ko: "『굴리스탄(장미 정원)』 1장 「왕들의 품행에 대하여」 열 번째 이야기",
      en: "*Gulistan*, ch. 1, \"On the Manners of Kings,\" story 10",
    },
    year: 1258,
    sourceUrl: "https://ganjoor.net/saadi/golestan/gbab1/sh10",
    tags: ["meaning"],
  },
  {
    id: 187,
    text: {
      ko: "검토하지 않는 삶은 사람이 살 만한 삶이 아니다.",
      en: "The unexamined life is not worth living.",
    },
    author: {
      ko: "소크라테스",
      en: "Socrates",
    },
    translator: {
      en: "Benjamin Jowett",
      enUrl: "https://www.gutenberg.org/cache/epub/1656/pg1656.txt",
    },
    original: "ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ",
    lang: "grc",
    source: {
      ko: "플라톤 『소크라테스의 변론』 38a, 재판정에서",
      en: "Plato, *Apology* 38a — at his trial",
    },
    year: -399,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0169%3Atext%3DApol.%3Asection%3D38a",
    tags: ["meaning", "challenge"],
  },
  {
    id: 188,
    text: {
      ko: "삶은 뒤돌아보며 이해해야 한다는 철학의 말은 아주 옳다. 그러나 그러느라 사람들은 다른 명제를 잊는다. 삶은 앞을 향해 살아야 한다는 것을.",
      en: "It is quite true, what philosophy says, that life must be understood backwards. But in that, one forgets the other proposition: that it must be lived forwards.",
    },
    author: {
      ko: "쇠렌 키르케고르",
      en: "Søren Kierkegaard",
    },
    original: "Det er ganske sandt, hvad Philosophien siger, at Livet maa forstaaes baglænds. Men derover glemmer man den anden Sætning, at det maa leves forlænds.",
    lang: "da",
    source: {
      ko: "일기, 1843년(『유고』 IV A 164)",
      en: "Journals, 1843 (*Papirer* IV A 164)",
    },
    kind: "diary",
    year: 1843,
    sourceUrl: "https://en.wikiquote.org/wiki/S%C3%B8ren_Kierkegaard",
    cited: true,
    tags: ["meaning", "energy"],
  },
  {
    id: 189,
    text: {
      ko: "그 두 용사, 인내와 시간보다 강한 것은 없다. 그 둘이 모든 것을 해낸다.",
      en: "There is nothing stronger than those two: patience and time, they will do it all.",
    },
    author: {
      ko: "레프 톨스토이",
      en: "Leo Tolstoy",
    },
    translator: {
      en: "Louise and Aylmer Maude",
      enUrl: "https://www.gutenberg.org/cache/epub/2600/pg2600.txt",
    },
    original: "нет сильнее тех двух воинов, терпение и время; те всё сделают",
    lang: "ru",
    source: {
      ko: "『전쟁과 평화』 3권 2부 16장, 쿠투조프의 말",
      en: "*War and Peace*, vol. 3, part 2, ch. 16 (Book Ten, ch. 16 in the Maude translation), spoken by Kutuzov",
    },
    year: 1869,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%92%D0%BE%D0%B9%D0%BD%D0%B0_%D0%B8_%D0%BC%D0%B8%D1%80_(%D0%A2%D0%BE%D0%BB%D1%81%D1%82%D0%BE%D0%B9)/%D0%A2%D0%BE%D0%BC_III/%D0%A7%D0%B0%D1%81%D1%82%D1%8C_II/%D0%93%D0%BB%D0%B0%D0%B2%D0%B0_XVI",
    tags: ["perseverance", "preparation"],
  },
  {
    id: 190,
    text: {
      ko: "잘 보낸 하루가 기쁜 잠을 주듯, 잘 쓴 삶은 기쁜 죽음을 준다.",
      en: "As a day well spent procures a happy sleep, so a life well employed procures a happy death.",
    },
    author: {
      ko: "레오나르도 다 빈치",
      en: "Leonardo da Vinci",
    },
    translator: {
      en: "Jean Paul Richter",
      enUrl: "https://www.gutenberg.org/cache/epub/5000/pg5000.txt",
    },
    original: "Sì come una giornata bene spesa dà lieto dormire, così una vita bene usata dà lieto morire.",
    lang: "it",
    source: {
      ko: "노트 — 리히터 편 『레오나르도 다 빈치의 노트』 1173, 솔미 편 『생각들』 「도덕에 대하여」 41",
      en: "*Notebooks* — no. 1173 in Richter's edition; \"Thoughts on Morals\" 41 in Solmi's *I pensieri*",
    },
    year: 1500,
    circa: true,
    sourceUrl: "https://it.wikisource.org/wiki/I_pensieri_(Leonardo_da_Vinci,_1904)/Pensieri_sulla_morale",
    tags: ["meaning", "energy"],
  },
  {
    id: 191,
    text: {
      ko: "내게 권리가 있는 것은 둘 중 하나였다. 자유, 아니면 죽음.",
      en: "There was one of two things I had a right to, liberty, or death.",
    },
    author: {
      ko: "해리엇 터브먼",
      en: "Harriet Tubman",
    },
    original: "there was one of two things I had a right to, liberty, or death",
    lang: "en",
    source: {
      ko: "세라 H. 브래드퍼드 『해리엇, 백성의 모세』(1886), 터브먼이 들려준 말",
      en: "Sarah H. Bradford, *Harriet, the Moses of Her People* (1886), in Tubman's words as she told them",
    },
    kind: "testimony",
    year: 1886,
    sourceUrl: "https://www.gutenberg.org/cache/epub/9999/pg9999.txt",
    tags: ["freedom", "fear"],
  },
  {
    id: 192,
    text: {
      ko: "결의는 결의하는 사람의 크기만큼 오고, 고귀한 일은 고귀한 사람의 크기만큼 온다. 작은 사람 눈에는 작은 일도 커 보이고, 큰 사람 눈에는 큰일도 작아 보인다.",
      en: "Resolve comes in the measure of the resolute, noble deeds in the measure of the noble; small things look great to the small, and great things look small to the great.",
    },
    author: {
      ko: "알무타납비",
      en: "al-Mutanabbi",
    },
    original: "عَلى قَدْرِ أهْلِ العَزْم تأتي العَزائِمُ / وَتأتي علَى قَدْرِ الكِرامِ المَكارمُ / وَتَعْظُمُ في عَينِ الصّغيرِ صغارُها / وَتَصْغُرُ في عَين العَظيمِ العَظائِمُ",
    lang: "ar",
    source: {
      ko: "사이프 앗다울라를 기린 송시 「결의는 결의하는 이의 크기만큼 온다」 첫 두 행",
      en: "Ode to Sayf al-Dawla, \"Resolve Comes in the Measure of the Resolute,\" first two lines",
    },
    year: 954,
    sourceUrl: "https://ar.wikisource.org/wiki/%D8%B9%D9%84%D9%89_%D9%82%D8%AF%D8%B1_%D8%A3%D9%87%D9%84_%D8%A7%D9%84%D8%B9%D8%B2%D9%85_%D8%AA%D8%A3%D8%AA%D9%8A_%D8%A7%D9%84%D8%B9%D8%B2%D8%A7%D8%A6%D9%85",
    tags: ["challenge", "passion"],
  },
  {
    id: 193,
    text: {
      ko: "착한 뿌리는 우리 마음에 있으니, 마음 하나가 재주 셋과 맞먹는다.",
      en: "The root of goodness lies within our own hearts; the word \"heart\" is worth three times the word \"talent.\"",
    },
    author: {
      ko: "응우옌주",
      en: "Nguyễn Du",
    },
    original: "Thiện căn ở tại lòng ta, / Chữ tâm kia mới bằng ba chữ tài.",
    lang: "vi",
    source: {
      ko: "『쭈옌끼에우(끼에우 이야기)』 끝부분 3251~3252행",
      en: "*The Tale of Kiều*, lines 3251–3252, near the end",
    },
    year: 1820,
    circa: true,
    sourceUrl: "https://vi.wikisource.org/wiki/Truy%E1%BB%87n_Ki%E1%BB%81u",
    tags: ["meaning"],
  },
  {
    id: 194,
    text: {
      ko: "자유, 사랑! 이 둘이 내게 필요하다. 사랑을 위해 나는 목숨을 바치리라. 자유를 위해 나는 사랑을 바치리라.",
      en: "Freedom, love! These two I need. For my love I will give up my life; for freedom I will give up my love.",
    },
    author: {
      ko: "페퇴피 샨도르",
      en: "Sándor Petőfi",
    },
    original: "Szabadság, szerelem! / E kettő kell nekem. / Szerelmemért föláldozom / Az életet, / Szabadságért föláldozom / Szerelmemet.",
    lang: "hu",
    source: {
      ko: "「자유, 사랑!」(페스트, 1847년 1월 1일)",
      en: "\"Freedom, Love!\" (Pest, 1 January 1847)",
    },
    year: 1847,
    sourceUrl: "https://hu.wikisource.org/wiki/Szabads%C3%A1g,_szerelem!",
    tags: ["freedom", "passion"],
  },
  {
    id: 195,
    text: {
      ko: "나쁜 풀도 나쁜 사람도 없다. 나쁜 농사꾼이 있을 뿐이다.",
      en: "There are no such things as bad plants or bad men. There are only bad cultivators.",
    },
    author: {
      ko: "빅토르 위고",
      en: "Victor Hugo",
    },
    translator: {
      en: "Isabel F. Hapgood",
      enUrl: "https://www.gutenberg.org/cache/epub/135/pg135.txt",
    },
    original: "il n’y a ni mauvaises herbes ni mauvais hommes. Il n’y a que de mauvais cultivateurs.",
    lang: "fr",
    source: {
      ko: "『레 미제라블』 1부 5권 3장, 마들렌 씨의 말",
      en: "*Les Misérables*, vol. 1, book 5, ch. 3, spoken by Monsieur Madeleine",
    },
    year: 1862,
    sourceUrl: "https://fr.wikisource.org/wiki/Les_Mis%C3%A9rables/Tome_1/Livre_5/03",
    tags: ["meaning", "hope"],
  },
  {
    id: 196,
    text: {
      ko: "진실은 행진하고 있고, 아무것도 그것을 멈추지 못할 것이다.",
      en: "Truth is on the march, and nothing will stop it.",
    },
    author: {
      ko: "에밀 졸라",
      en: "Émile Zola",
    },
    original: "la vérité est en marche, et rien ne l’arrêtera.",
    lang: "fr",
    source: {
      ko: "「나는 고발한다…!」 — 펠릭스 포르 대통령에게 보낸 공개 편지, 『로로르』 1898년 1월 13일",
      en: "\"J'accuse…!\", open letter to President Félix Faure, *L'Aurore*, 13 January 1898",
    },
    kind: "letter",
    year: 1898,
    sourceUrl: "https://fr.wikisource.org/wiki/J%E2%80%99accuse%E2%80%A6!",
    tags: ["hope", "challenge"],
  },
  {
    id: 197,
    text: {
      ko: "지금 눈 내리고 매화 향기 홀로 아득하니 내 여기 가난한 노래의 씨를 뿌려라.",
      en: "Now the snow falls, and the scent of plum blossoms is faint and far, alone; here I will sow the seed of my poor song.",
    },
    author: {
      ko: "이육사",
      en: "Yi Yuk-sa",
    },
    original: "지금 눈 내리고 / 매화 향기 홀로 아득하니 / 내 여기 가난한 노래의 씨를 뿌려라.",
    lang: "ko",
    source: {
      ko: "「광야(曠野)」(1945) 4연",
      en: "\"The Wilderness\" (Gwangya, 1945), fourth stanza",
    },
    year: 1945,
    sourceUrl: "https://ko.wikisource.org/wiki/%EA%B4%91%EC%95%BC_(%EC%9D%B4%EC%9C%A1%EC%82%AC)",
    tags: ["hope", "preparation"],
  },
  {
    id: 198,
    text: {
      ko: "뜻이 있는 사람은 끝내 일을 이룬다.",
      en: "Those who have the will see the thing done in the end.",
    },
    author: {
      ko: "광무제",
      en: "Emperor Guangwu of Han",
    },
    original: "有志者事竟成也",
    lang: "lzh",
    source: {
      ko: "『후한서』 권19 「경엄열전」, 임치에서 경엄에게 한 말(29)",
      en: "*Book of the Later Han*, vol. 19, Biography of Geng Yan — said to Geng Yan at Linzi (29 CE)",
    },
    kind: "speech",
    year: 29,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B719",
    tags: ["success", "perseverance"],
  },
  {
    id: 199,
    text: {
      ko: "가라앉은 배 곁으로 천 척의 돛배가 지나가고, 병든 나무 앞에는 만 그루 나무가 봄을 맞는다.",
      en: "Past the sunken boat a thousand sails go by; before the ailing tree ten thousand trees are in spring.",
    },
    author: {
      ko: "유우석",
      en: "Liu Yuxi",
    },
    original: "沉舟側畔千帆過，病樹前頭萬木春。",
    lang: "lzh",
    source: {
      ko: "「양주에서 처음 만난 자리에서 백거이가 준 시에 답하다(酬樂天揚州初逢席上見贈)」",
      en: "\"In Reply to Bai Juyi's Poem at Our First Meeting, at a Banquet in Yangzhou\"",
    },
    year: 826,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%85%AC%E6%A8%82%E5%A4%A9%E6%8F%9A%E5%B7%9E%E5%88%9D%E9%80%A2%E5%B8%AD%E4%B8%8A%E8%A6%8B%E8%B4%88",
    tags: ["failure", "hope"],
  },
  {
    id: 200,
    text: {
      ko: "들불도 다 태우지 못하니, 봄바람이 불면 다시 돋아난다.",
      en: "Wildfire cannot burn it all away; when the spring wind blows, it grows again.",
    },
    author: {
      ko: "백거이",
      en: "Bai Juyi",
    },
    original: "野火燒不盡，春風吹又生。",
    lang: "lzh",
    source: {
      ko: "「옛 언덕의 풀을 읊어 벗을 보내다(賦得古原草送別)」 3~4구",
      en: "\"Grass on the Ancient Plain: A Farewell,\" lines 3–4",
    },
    year: 787,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%B3%A6%E5%BE%97%E5%8F%A4%E5%8E%9F%E8%8D%89%E9%80%81%E5%88%A5",
    tags: ["hope", "failure"],
  },
  {
    id: 201,
    text: {
      ko: "천하가 근심하기에 앞서 근심하고, 천하가 즐거워한 뒤에 즐거워한다.",
      en: "Be first to bear the world's worries, and last to enjoy its pleasures.",
    },
    author: {
      ko: "범중엄",
      en: "Fan Zhongyan",
    },
    original: "先天下之憂而憂，後天下之樂而樂",
    lang: "lzh",
    source: {
      ko: "「악양루기(岳陽樓記)」 끝부분",
      en: "\"On Yueyang Tower,\" near the end",
    },
    year: 1046,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%B2%B3%E9%99%BD%E6%A8%93%E8%A8%98",
    tags: ["meaning", "challenge"],
  },
  {
    id: 202,
    text: {
      ko: "예부터 큰일을 이룬 사람은 세상을 뛰어넘는 재주만 지닌 것이 아니라, 굳게 참고 흔들리지 않는 뜻도 반드시 지녔다.",
      en: "Those who accomplished great things in the past had not only talent beyond their age, but also, without fail, a will that was firm, patient and unshakable.",
    },
    author: {
      ko: "소식",
      en: "Su Shi",
    },
    original: "古之立大事者，不惟有超世之才，亦必有堅忍不拔之志。",
    lang: "lzh",
    source: {
      ko: "「조조론(鼂錯論)」",
      en: "\"On Chao Cuo\"",
    },
    year: 1061,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%BC%82%E9%8C%AF%E8%AB%96",
    tags: ["success", "perseverance"],
  },
  {
    id: 203,
    text: {
      ko: "종이에서 얻은 것은 끝내 얕게 느껴지니, 이 일을 참으로 알려면 반드시 몸소 해 보아야 한다.",
      en: "What is learned from paper always feels shallow in the end; to truly know this matter, you must practise it yourself.",
    },
    author: {
      ko: "육유",
      en: "Lu You",
    },
    original: "紙上得來終覺淺，絕知此事要躬行。",
    lang: "lzh",
    source: {
      ko: "「겨울밤에 책을 읽고 아들 자율에게 보이다(冬夜讀書示子聿)」",
      en: "\"Reading on a Winter Night, Shown to My Son Ziyu\"",
    },
    year: 1199,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%86%AC%E5%A4%9C%E8%AE%80%E6%9B%B8%E7%A4%BA%E5%AD%90%E8%81%BF",
    tags: ["preparation", "challenge"],
  },
  {
    id: 204,
    text: {
      ko: "영혼이 작지 않다면, 무엇이든 해 볼 가치가 있다.",
      en: "Everything is worth it if the soul is not small.",
    },
    author: {
      ko: "페르난두 페소아",
      en: "Fernando Pessoa",
    },
    original: "Tudo vale a pena / Se a alma não é pequena.",
    lang: "pt",
    source: {
      ko: "『메시지(Mensagem)』(1934) 「포르투갈의 바다」 2연",
      en: "*Mensagem* (1934), \"Portuguese Sea,\" second stanza",
    },
    year: 1934,
    sourceUrl: "https://pt.wikisource.org/wiki/Mar_Portuguez",
    tags: ["challenge", "passion"],
  },
  {
    id: 205,
    text: {
      ko: "독창하려다 실패하는 것이 모방해서 성공하는 것보다 낫다.",
      en: "It is better to fail in originality, than to succeed in imitation.",
    },
    author: {
      ko: "허먼 멜빌",
      en: "Herman Melville",
    },
    original: "it is better to fail in originality, than to succeed in imitation.",
    lang: "en",
    source: {
      ko: "「호손과 그의 이끼」(『리터러리 월드』 1850년 8월)",
      en: "\"Hawthorne and His Mosses,\" *The Literary World*, August 1850",
    },
    year: 1850,
    sourceUrl: "https://en.wikisource.org/wiki/Hawthorne_and_His_Mosses",
    tags: ["failure", "challenge"],
  },
  {
    id: 206,
    text: {
      ko: "너는 네 삶을 바꾸어야 한다.",
      en: "You must change your life.",
    },
    author: {
      ko: "라이너 마리아 릴케",
      en: "Rainer Maria Rilke",
    },
    original: "Du mußt dein Leben ändern.",
    lang: "de",
    source: {
      ko: "「고대 아폴로의 토르소」(1908) 마지막 행",
      en: "\"Archaic Torso of Apollo\" (1908), last line",
    },
    year: 1908,
    sourceUrl: "https://de.wikisource.org/wiki/Archa%C3%AFscher_Torso_Apollos",
    tags: ["challenge", "energy"],
  },
  {
    id: 207,
    text: {
      ko: "산다는 것은 숨 쉬는 것이 아니라 행동하는 것이다.",
      en: "To live is not to breathe; it is to act.",
    },
    author: {
      ko: "장 자크 루소",
      en: "Jean-Jacques Rousseau",
    },
    original: "Vivre, ce n’est pas respirer, c’est agir",
    lang: "fr",
    source: {
      ko: "『에밀』 1권",
      en: "*Emile, or On Education*, book 1",
    },
    year: 1762,
    sourceUrl: "https://fr.wikisource.org/wiki/%C3%89mile,_ou_De_l%E2%80%99%C3%A9ducation/%C3%89dition_1852/Livre_I",
    tags: ["energy", "freedom"],
  },
  {
    id: 208,
    text: {
      ko: "처음 배우는 사람은 화살 두 대를 지니지 마라. 뒤의 화살을 믿고 첫 화살을 소홀히 하는 마음이 생긴다.",
      en: "A beginner should not hold two arrows. Trusting in the second, he grows careless with the first.",
    },
    author: {
      ko: "요시다 겐코",
      en: "Yoshida Kenkō",
    },
    original: "初心の人二つの矢を持つことなかれ。後の矢を頼みて、初めの矢になほざりの心あり",
    lang: "ja",
    source: {
      ko: "『쓰레즈레구사』 92단, 활쏘기 스승의 말",
      en: "*Essays in Idleness* (Tsurezuregusa), section 92, spoken by an archery teacher",
    },
    year: 1331,
    circa: true,
    sourceUrl: "https://ja.wikisource.org/wiki/%E5%BE%92%E7%84%B6%E8%8D%89_(%E6%A0%A1%E8%A8%BB%E6%97%A5%E6%9C%AC%E6%96%87%E5%AD%B8%E5%A4%A7%E7%B3%BB)",
    tags: ["preparation", "challenge"],
  },
  {
    id: 209,
    text: {
      ko: "천 번 갈리고 만 번 맞아도 여전히 굳세니, 동서남북 어느 바람이든 불 테면 불어라.",
      en: "Ground a thousand times, struck ten thousand, it is still firm and strong — let the wind blow from east, west, south or north.",
    },
    author: {
      ko: "정섭",
      en: "Zheng Xie",
    },
    original: "千磨萬擊還堅勁，任爾東西南北風。",
    lang: "lzh",
    source: {
      ko: "「대나무와 바위(竹石)」 3~4구",
      en: "\"Bamboo and Rock,\" lines 3–4",
    },
    year: 1750,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E7%AB%B9%E7%9F%B3",
    tags: ["perseverance", "fear"],
  },
  {
    id: 210,
    text: {
      ko: "떨어진 꽃은 무정한 것이 아니니, 봄 진흙이 되어 다시 꽃을 지킨다.",
      en: "Fallen blossoms are not without feeling: turned to spring soil, they go on to shelter the flowers.",
    },
    author: {
      ko: "공자진",
      en: "Gong Zizhen",
    },
    original: "落紅不是無情物，化作春泥更護花。",
    lang: "lzh",
    source: {
      ko: "「기해잡시(己亥雜詩)」 5수",
      en: "*Miscellaneous Poems of the Year Jihai*, no. 5",
    },
    year: 1839,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%B7%B1%E4%BA%A5%E9%9B%9C%E8%A9%A9",
    tags: ["hope", "meaning"],
  },
  {
    id: 211,
    text: {
      ko: "네 운명의 별은 네 가슴속에 있다.",
      en: "In your own breast are the stars of your fate.",
    },
    author: {
      ko: "프리드리히 실러",
      en: "Friedrich Schiller",
    },
    original: "In deiner Brust sind deines Schicksals Sterne.",
    lang: "de",
    source: {
      ko: "『발렌슈타인』 2부 「피콜로미니 부자」 2막 6장, 일로의 대사",
      en: "*Wallenstein*, part 2, *The Piccolomini*, act 2, scene 6, spoken by Illo",
    },
    year: 1799,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/6525/pg6525.txt",
    tags: ["freedom", "fear"],
  },
  {
    id: 212,
    text: {
      ko: "땅에서 별에 이르는 평탄한 길은 없다.",
      en: "There is no easy road from the earth to the stars.",
    },
    author: {
      ko: "세네카",
      en: "Seneca",
    },
    original: "Non est ad astra mollis e terris via.",
    lang: "la",
    source: {
      ko: "비극 『미친 헤라클레스(Hercules furens)』 437행, 메가라의 대사",
      en: "*Hercules furens*, line 437, spoken by Megara",
    },
    year: 54,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Hercules_furens",
    tags: ["challenge", "perseverance"],
  },
  {
    id: 213,
    text: {
      ko: "나는 사람이다. 사람의 일은 무엇 하나 남의 일로 여기지 않는다.",
      en: "I am human: nothing human do I count as foreign to me.",
    },
    author: {
      ko: "테렌티우스",
      en: "Terence",
    },
    original: "homo sum: humani nil a me alienum puto.",
    lang: "la",
    source: {
      ko: "희극 『자기 자신을 벌하는 사람(Heauton Timorumenos)』 77행, 크레메스의 대사",
      en: "*The Self-Tormentor* (Heauton Timorumenos), line 77, spoken by Chremes",
    },
    year: -163,
    circa: true,
    sourceUrl: "https://la.wikisource.org/wiki/Heautontimorumenos",
    tags: ["meaning"],
  },
  {
    id: 214,
    text: {
      ko: "교양을 갖추는 것이 자유로워지는 단 하나의 길이다.",
      en: "To be cultured is the only way to be free.",
    },
    author: {
      ko: "호세 마르티",
      en: "José Martí",
    },
    original: "Ser culto es el único modo de ser libre.",
    lang: "es",
    source: {
      ko: "「순회 교사들(Maestros ambulantes)」, 뉴욕, 1884년 5월",
      en: "\"Wandering Teachers\" (Maestros ambulantes), New York, May 1884",
    },
    year: 1884,
    sourceUrl: "https://es.wikisource.org/wiki/Maestros_ambulantes",
    tags: ["freedom", "preparation"],
  },
  {
    id: 215,
    text: {
      ko: "위험에서 지켜 달라고 빌지 않고, 위험을 두려움 없이 마주하게 해 달라고 빌게 하소서.",
      en: "Let me not pray to be sheltered from dangers but to be fearless in facing them.",
    },
    author: {
      ko: "라빈드라나트 타고르",
      en: "Rabindranath Tagore",
    },
    original: "Let me not pray to be sheltered from dangers but to be fearless in facing them.",
    lang: "en",
    source: {
      ko: "『과일 따기(Fruit-Gathering)』 79",
      en: "*Fruit-Gathering*, no. 79",
    },
    year: 1916,
    sourceUrl: "https://en.wikisource.org/wiki/Fruit_Gathering_(Tagore)/79",
    tags: ["fear", "challenge"],
  },
  {
    id: 216,
    text: {
      ko: "확신에서 시작하려는 사람은 의심으로 끝날 것이다. 그러나 기꺼이 의심에서 시작하면 확신으로 끝날 것이다.",
      en: "If a man will begin with certainties, he shall end in doubts; but if he will be content to begin with doubts, he shall end in certainties.",
    },
    author: {
      ko: "프랜시스 베이컨",
      en: "Francis Bacon",
    },
    original: "if a man will begin with certainties, he shall end in doubts; but if he will be content to begin with doubts, he shall end in certainties.",
    lang: "en",
    source: {
      ko: "『학문의 진보』 1권 5장 8절",
      en: "*The Advancement of Learning*, book 1, ch. 5, sec. 8",
    },
    year: 1605,
    sourceUrl: "https://www.gutenberg.org/cache/epub/5500/pg5500.txt",
    tags: ["preparation", "success"],
  },
  {
    id: 217,
    text: {
      ko: "힘에 맞추어 뜻을 재지 말고, 뜻에 맞추어 힘을 재라.",
      en: "Measure your strength by your aims, not your aims by your strength.",
    },
    author: {
      ko: "아담 미츠키에비치",
      en: "Adam Mickiewicz",
    },
    original: "Mierz siłę na zamiary, / Nie zamiar podług sił!",
    lang: "pl",
    source: {
      ko: "「필라레트의 노래(Pieśń filaretów)」",
      en: "\"Song of the Filarets\" (Pieśń filaretów)",
    },
    year: 1820,
    circa: true,
    sourceUrl: "https://pl.wikisource.org/wiki/Pie%C5%9B%C5%84_filaret%C3%B3w",
    tags: ["passion", "challenge"],
  },
  {
    id: 218,
    text: {
      ko: "왕후장상에 어찌 씨가 따로 있겠는가!",
      en: "Kings and lords, generals and ministers — are they born of some special seed?",
    },
    author: {
      ko: "진승",
      en: "Chen Sheng",
    },
    original: "王侯將相寧有種乎！",
    lang: "lzh",
    source: {
      ko: "『사기』 권48 「진섭세가」, 대택향에서 무리에게 한 말(기원전 209년)",
      en: "*Records of the Grand Historian*, vol. 48, House of Chen She — to his men at Dazexiang (209 BCE)",
    },
    kind: "speech",
    year: -209,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98_(%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC)/%E5%8D%B7048",
    tags: ["freedom", "challenge"],
  },
  {
    id: 219,
    text: {
      ko: "뜻이 굳세지 않은 사람은 지혜가 끝까지 이르지 못한다.",
      en: "If the will is not strong, the wisdom will not reach its end.",
    },
    author: {
      ko: "묵자",
      en: "Mozi",
    },
    original: "志不彊者智不達",
    lang: "lzh",
    source: {
      ko: "『묵자』 수신편",
      en: "*Mozi*, \"Self-Cultivation\" (Xiushen)",
    },
    year: -400,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%A2%A8%E5%AD%90/%E4%BF%AE%E8%BA%AB",
    tags: ["perseverance", "success"],
  },
  {
    id: 220,
    text: {
      ko: "지난 잘못을 뉘우치는 것은, 앞으로의 잘못을 막는 것만 못하다.",
      en: "Regretting past mistakes is not as good as preventing future ones.",
    },
    author: {
      ko: "홍자성",
      en: "Hong Zicheng",
    },
    original: "悔既往之失，不如防將來之非。",
    lang: "lzh",
    source: {
      ko: "『채근담』",
      en: "*Caigentan* (Vegetable Root Discourse)",
    },
    year: 1590,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%8F%9C%E6%A0%B9%E8%AD%9A",
    tags: ["failure", "preparation"],
  },
  {
    id: 221,
    text: {
      ko: "태산이 높다 하되 하늘 아래 뫼이로다. 오르고 또 오르면 못 오를 리 없건마는, 사람이 제 아니 오르고 뫼를 높다 하도다.",
      en: "They say Mount Tai is high, yet it is a hill beneath the sky. Climb, and climb again, and there is no reason you cannot reach the top; but people do not climb, and say the hill is high.",
    },
    author: {
      ko: "양사언",
      en: "Yang Sa-eon",
    },
    original: "泰山이 놉다 ᄒᆞ되 하늘 아ᄅᆡ 뫼히로다 / 오르고 ᄯᅩ 오르면 못 오를 理 업건마는 / ᄉᆞᄅᆞᆷ이 제 아니 오르고 뫼흘 놉다 ᄒᆞ돗다",
    lang: "ko",
    source: {
      ko: "시조 「태산이 높다 하되」, 『가곡원류』에 양사언의 작품으로 실림",
      en: "Sijo \"They Say Mount Tai Is High,\" given as Yang Sa-eon's in the anthology *Gagok wollyu*",
    },
    year: 1560,
    circa: true,
    sourceUrl: "https://ko.wikisource.org/wiki/%ED%83%9C%EC%82%B0%EC%9D%B4_%EB%86%92%EB%8B%A4_%ED%95%98%EB%90%98",
    tags: ["challenge", "perseverance"],
  },
  {
    id: 222,
    text: {
      ko: "달라지면 더 나아질지는 물론 말할 수 없다. 그러나 이만큼은 말할 수 있다. 좋아지려면 달라져야 한다.",
      en: "I cannot say, of course, whether things will get better if they change; but this much I can say: they must change if they are to be good.",
    },
    author: {
      ko: "게오르크 크리스토프 리히텐베르크",
      en: "Georg Christoph Lichtenberg",
    },
    original: "Ich kann freilich nicht sagen, ob es besser werden wird wenn es anders wird; aber so viel kann ich sagen, es muß anders werden, wenn es gut werden soll.",
    lang: "de",
    source: {
      ko: "『잡기장(Sudelbücher)』 K권 293",
      en: "*Sudelbücher* (Waste Books), notebook K, no. 293",
    },
    year: 1793,
    circa: true,
    sourceUrl: "https://de.wikiquote.org/wiki/Georg_Christoph_Lichtenberg",
    cited: true,
    tags: ["challenge", "hope"],
  },
  {
    id: 223,
    text: {
      ko: "산초여, 자유는 하늘이 사람들에게 준 가장 귀한 선물 가운데 하나다.",
      en: "Freedom, Sancho, is one of the most precious gifts that heaven has bestowed upon men.",
    },
    author: {
      ko: "미겔 데 세르반테스",
      en: "Miguel de Cervantes",
    },
    translator: {
      en: "John Ormsby",
      enUrl: "https://www.gutenberg.org/cache/epub/996/pg996.txt",
    },
    original: "La libertad, Sancho, es uno de los más preciosos dones que a los hombres dieron los cielos",
    lang: "es",
    source: {
      ko: "『돈키호테』 2부 58장, 돈키호테의 말",
      en: "*Don Quixote*, part 2, ch. 58, spoken by Don Quixote",
    },
    year: 1615,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2000/pg2000.txt",
    tags: ["freedom"],
  },
  {
    id: 224,
    text: {
      ko: "나는 쓰려고 공부하지 않고, 가르치려고는 더더욱 아니다(내게는 지나친 교만일 것이다). 다만 공부하면 덜 무지해지는지 보려는 것이다.",
      en: "I do not study in order to write, still less to teach (which in me would be boundless pride), but only to see whether by studying I may be less ignorant.",
    },
    author: {
      ko: "소르 후아나 이네스 데 라 크루스",
      en: "Sor Juana Inés de la Cruz",
    },
    original: "Yo no estudio para escribir, ni menos para enseñar (que fuera en mí desmedida soberbia), sino sólo por ver si con estudiar ignoro menos.",
    lang: "es",
    source: {
      ko: "「소르 필로테아에게 보내는 답신」(1691)",
      en: "*Reply to Sor Filotea de la Cruz* (1691)",
    },
    kind: "letter",
    year: 1691,
    sourceUrl: "https://es.wikisource.org/wiki/Respuesta_a_sor_Filotea_de_la_Cruz",
    tags: ["passion", "preparation"],
  },
  {
    id: 225,
    text: {
      ko: "자유란 언제나 오직, 다르게 생각하는 사람의 자유다.",
      en: "Freedom is always only the freedom of the one who thinks differently.",
    },
    author: {
      ko: "로자 룩셈부르크",
      en: "Rosa Luxemburg",
    },
    original: "Freiheit ist immer nur Freiheit des anders Denkenden.",
    lang: "de",
    source: {
      ko: "『러시아 혁명에 대하여』(1918년 옥중 집필, 유고) 4장 난외 주",
      en: "*The Russian Revolution* (written in prison, 1918; published posthumously), ch. 4, marginal note",
    },
    year: 1918,
    sourceUrl: "https://www.marxists.org/deutsch/archiv/luxemburg/1918/russrev/teil4.htm",
    tags: ["freedom"],
  },
  {
    id: 226,
    text: {
      ko: "자기야말로 자기의 주인이다. 다른 누가 주인이 될 수 있겠는가?",
      en: "Self is the lord of self, who else could be the lord?",
    },
    author: {
      ko: "붓다",
      en: "The Buddha",
    },
    translator: {
      en: "F. Max Müller",
      enUrl: "https://www.gutenberg.org/cache/epub/2017/pg2017.txt",
    },
    original: "Attā hi attano nātho, ko hi nātho paro siyā?",
    lang: "pi",
    source: {
      ko: "『법구경(담마파다)』 160",
      en: "*Dhammapada*, verse 160",
    },
    year: -250,
    circa: true,
    sourceUrl: "https://ancient-buddhist-texts.net/Texts-and-Translations/Dhammapada/12-Self.htm",
    tags: ["freedom", "perseverance"],
  },
  {
    id: 227,
    text: {
      ko: "하려는 마음이 큰 곳에는 큰 어려움이 있을 수 없다.",
      en: "Where there is great willingness, there cannot be great difficulty.",
    },
    author: {
      ko: "니콜로 마키아벨리",
      en: "Niccolò Machiavelli",
    },
    original: "nè può essere, dove è grande disposizione, grande difficultà",
    lang: "it",
    source: {
      ko: "『군주론』 26장",
      en: "*The Prince*, ch. 26",
    },
    year: 1532,
    sourceUrl: "https://it.wikisource.org/wiki/Il_Principe/Capitolo_XXVI",
    tags: ["success", "challenge"],
  },
  {
    id: 228,
    text: {
      ko: "내가 더 멀리 보았다면, 그것은 거인들의 어깨 위에 서 있었기 때문이다.",
      en: "If I have seen further it is by standing on ye sholders of Giants.",
    },
    author: {
      ko: "아이작 뉴턴",
      en: "Isaac Newton",
    },
    original: "If I have seen further it is by standing on ye sholders of Giants.",
    lang: "en",
    source: {
      ko: "로버트 훅에게 보낸 편지, 1676년 2월 5일(율리우스력)",
      en: "Letter to Robert Hooke, 5 February 1676 (Old Style)",
    },
    kind: "letter",
    year: 1676,
    sourceUrl: "https://en.wikiquote.org/wiki/Isaac_Newton",
    cited: true,
    tags: ["success", "preparation"],
  },
  {
    id: 229,
    text: {
      ko: "나도, 다른 누구도 너를 대신해 그 길을 갈 수 없다. 너 스스로 가야 한다.",
      en: "Not I, not any one else can travel that road for you, you must travel it for yourself.",
    },
    author: {
      ko: "월트 휘트먼",
      en: "Walt Whitman",
    },
    original: "Not I, not any one else can travel that road for you, / You must travel it for yourself.",
    lang: "en",
    source: {
      ko: "『풀잎』 「나 자신의 노래」 46",
      en: "*Leaves of Grass*, \"Song of Myself,\" 46",
    },
    year: 1855,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1322/pg1322.txt",
    tags: ["freedom", "challenge"],
  },
  {
    id: 230,
    text: {
      ko: "위험이 있는 곳에는, 구원하는 것도 자란다.",
      en: "Where there is danger, what saves also grows.",
    },
    author: {
      ko: "프리드리히 횔덜린",
      en: "Friedrich Hölderlin",
    },
    original: "Wo aber Gefahr ist, wächst / das Rettende auch.",
    lang: "de",
    source: {
      ko: "「파트모스」 3~4행",
      en: "\"Patmos,\" lines 3–4",
    },
    year: 1803,
    sourceUrl: "https://de.wikiquote.org/wiki/Friedrich_H%C3%B6lderlin",
    cited: true,
    tags: ["despair", "hope"],
  },
  {
    id: 231,
    text: {
      ko: "밖으로 나가지 말고 너 자신에게로 돌아가라. 진리는 사람의 내면에 산다.",
      en: "Do not go outside; return into yourself. Truth dwells in the inner person.",
    },
    author: {
      ko: "아우구스티누스",
      en: "Augustine of Hippo",
    },
    original: "Noli foras ire, in teipsum redi; in interiore homine habitat veritas",
    lang: "la",
    source: {
      ko: "『참된 종교』 39장 72절",
      en: "*Of True Religion*, 39.72",
    },
    year: 390,
    circa: true,
    sourceUrl: "https://www.augustinus.it/latino/vera_religione/vera_religione_libro.htm",
    tags: ["meaning"],
  },
  {
    id: 232,
    text: {
      ko: "인내는 희망하는 기술이다.",
      en: "Patience is the art of hoping.",
    },
    author: {
      ko: "보브나르그",
      en: "Vauvenargues",
    },
    original: "La patience est l’art d’espérer.",
    lang: "fr",
    source: {
      ko: "『성찰과 잠언』 251",
      en: "*Reflections and Maxims*, 251",
    },
    year: 1746,
    sourceUrl: "https://fr.wikisource.org/wiki/R%C3%A9flexions_et_Maximes_(Vauvenargues)/1-330",
    tags: ["perseverance", "hope"],
  },
  {
    id: 233,
    text: {
      ko: "어떤 사람이 동료들과 발을 맞추지 않는다면, 아마 다른 북소리를 듣고 있기 때문일 것이다.",
      en: "If a man does not keep pace with his companions, perhaps it is because he hears a different drummer.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "If a man does not keep pace with his companions, perhaps it is because he hears a different drummer.",
    lang: "en",
    source: {
      ko: "『월든』 「맺음말」",
      en: "*Walden*, \"Conclusion\"",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/cache/epub/205/pg205.txt",
    tags: ["freedom"],
  },
  {
    id: 234,
    text: {
      ko: "산다는 것은 세상에서 가장 드문 일이다. 대부분의 사람은 존재할 뿐이다.",
      en: "To live is the rarest thing in the world. Most people exist, that is all.",
    },
    author: {
      ko: "오스카 와일드",
      en: "Oscar Wilde",
    },
    original: "To live is the rarest thing in the world. Most people exist, that is all.",
    lang: "en",
    source: {
      ko: "에세이 「사회주의에서의 인간의 영혼」",
      en: "\"The Soul of Man under Socialism\"",
    },
    year: 1891,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1017/pg1017.txt",
    tags: ["meaning", "energy"],
  },
  {
    id: 235,
    text: {
      ko: "태산은 흙덩이 하나도 사양하지 않기에 그토록 커질 수 있고, 강과 바다는 가는 물줄기도 가리지 않기에 그토록 깊어질 수 있다.",
      en: "Mount Tai refuses no clod of earth, and so it can grow so great; the rivers and seas turn away no small stream, and so they can grow so deep.",
    },
    author: {
      ko: "이사",
      en: "Li Si",
    },
    original: "泰山不讓土壤，故能成其大；河海不擇細流，故能就其深",
    lang: "lzh",
    source: {
      ko: "「간축객서(諫逐客書)」, 『사기』 권87에도 실림",
      en: "\"Petition against Expelling Foreigners,\" also in *Records of the Grand Historian*, ch. 87",
    },
    year: -237,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%AB%AB%E9%80%90%E5%AE%A2%E6%9B%B8",
    tags: ["success", "preparation"],
  },
  {
    id: 236,
    text: {
      ko: "악이 작다고 해서 행하지 말고, 선이 작다고 해서 그만두지 마라.",
      en: "Do not do evil because it is small; do not leave good undone because it is small.",
    },
    author: {
      ko: "유비",
      en: "Liu Bei",
    },
    original: "勿以惡小而為之，勿以善小而不為。",
    lang: "lzh",
    source: {
      ko: "아들 유선에게 남긴 유조, 『삼국지』 「선주전」 배송지 주",
      en: "Last edict to his son Liu Shan, in Pei Songzhi's notes to *Records of the Three Kingdoms*, ch. 32",
    },
    year: 223,
    sourceUrl: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B732",
    tags: ["meaning", "preparation"],
  },
  {
    id: 237,
    text: {
      ko: "날개야 다시 돋아라. 날자. 날자. 한 번만 더 날자꾸나. 한 번만 더 날아 보자꾸나.",
      en: "Wings, sprout again. Let us fly. Let us fly. Let us fly just once more. Let us try to fly just once more.",
    },
    author: {
      ko: "이상",
      en: "Yi Sang",
    },
    original: "날개야 다시 돋아라. 날자. 날자. 한 번만 더 날자꾸나. 한 번만 더 날아 보자꾸나.",
    lang: "ko",
    source: {
      ko: "단편 「날개」의 마지막 대목, 『조광』 1936년 9월",
      en: "Closing lines of the short story \"Wings,\" *Jogwang*, September 1936",
    },
    year: 1936,
    sourceUrl: "https://ko.wikisource.org/wiki/%EB%82%A0%EA%B0%9C",
    tags: ["despair", "hope", "freedom"],
  },
  {
    id: 238,
    text: {
      ko: "나는 휘어지고 부러졌지만, 바라건대, 더 나은 모습이 되었다.",
      en: "I have been bent and broken, but—I hope—into a better shape.",
    },
    author: {
      ko: "찰스 디킨스",
      en: "Charles Dickens",
    },
    original: "I have been bent and broken, but—I hope—into a better shape.",
    lang: "en",
    source: {
      ko: "『위대한 유산』 59장, 에스텔라의 말",
      en: "*Great Expectations*, ch. 59, spoken by Estella",
    },
    year: 1861,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1400/pg1400.txt",
    tags: ["despair", "hope"],
  },
  {
    id: 239,
    text: {
      ko: "슬픔에게 말을 주어라. 말하지 않는 슬픔은 벅찬 가슴에 속삭여 끝내 그 가슴을 부순다.",
      en: "Give sorrow words. The grief that does not speak whispers the o'er-fraught heart, and bids it break.",
    },
    author: {
      ko: "윌리엄 셰익스피어",
      en: "William Shakespeare",
    },
    original: "Give sorrow words. The grief that does not speak / Whispers the o’er-fraught heart, and bids it break.",
    lang: "en",
    source: {
      ko: "『맥베스』 4막 3장, 맬컴의 대사",
      en: "*Macbeth*, act 4, scene 3, spoken by Malcolm",
    },
    year: 1606,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1533/pg1533.txt",
    tags: ["despair"],
  },
  {
    id: 240,
    text: {
      ko: "사랑하고 잃는 것이, 한 번도 사랑하지 않은 것보다 낫다.",
      en: "'Tis better to have loved and lost than never to have loved at all.",
    },
    author: {
      ko: "앨프리드 테니슨",
      en: "Alfred Tennyson",
    },
    original: "’Tis better to have loved and lost / Than never to have loved at all.",
    lang: "en",
    source: {
      ko: "『인 메모리엄』 27",
      en: "*In Memoriam A.H.H.*, 27",
    },
    year: 1850,
    sourceUrl: "https://www.gutenberg.org/cache/epub/70950/pg70950.txt",
    tags: ["passion", "despair"],
  },
  {
    id: 241,
    text: {
      ko: "우리와 맞붙어 씨름하는 자는 우리의 힘줄을 튼튼하게 하고 솜씨를 날카롭게 한다. 우리의 적수는 우리를 돕는 자다.",
      en: "He that wrestles with us strengthens our nerves and sharpens our skill. Our antagonist is our helper.",
    },
    author: {
      ko: "에드먼드 버크",
      en: "Edmund Burke",
    },
    original: "He that wrestles with us strengthens our nerves and sharpens our skill. Our antagonist is our helper.",
    lang: "en",
    source: {
      ko: "『프랑스 혁명에 관한 성찰』",
      en: "*Reflections on the Revolution in France*",
    },
    year: 1790,
    sourceUrl: "https://www.gutenberg.org/cache/epub/15679/pg15679.txt",
    tags: ["challenge", "preparation"],
  },
  {
    id: 242,
    text: {
      ko: "선비는 헤어진 지 사흘이면, 눈을 비비고 다시 보아야 한다.",
      en: "When a scholar has been away three days, you must rub your eyes and look at him anew.",
    },
    author: {
      ko: "여몽",
      en: "Lü Meng",
    },
    original: "士別三日，即更刮目相待",
    lang: "lzh",
    source: {
      ko: "『강표전』, 『삼국지』 「여몽전」 배송지 주에 인용",
      en: "*Jiangbiao zhuan*, quoted in Pei Songzhi's notes to *Records of the Three Kingdoms*, ch. 54",
    },
    year: 210,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B754",
    tags: ["preparation", "success"],
  },
  {
    id: 243,
    text: {
      ko: "걷다가 물길이 다한 곳에 이르면, 앉아서 구름이 이는 때를 바라본다.",
      en: "I walk to where the water ends, then sit and watch the clouds begin to rise.",
    },
    author: {
      ko: "왕유",
      en: "Wang Wei",
    },
    original: "行到水窮處，坐看雲起時。",
    lang: "lzh",
    source: {
      ko: "「종남별업(終南別業)」",
      en: "\"My Retreat in the Zhongnan Mountains\"",
    },
    year: 750,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E7%B5%82%E5%8D%97%E5%88%A5%E6%A5%AD",
    tags: ["despair", "hope"],
  },
  {
    id: 244,
    text: {
      ko: "앞길에 나를 알아줄 이 없다고 걱정하지 마라. 천하에 그대를 모르는 이가 누가 있겠는가.",
      en: "Do not worry that no one on the road ahead will know your worth. Who under heaven does not know you?",
    },
    author: {
      ko: "고적",
      en: "Gao Shi",
    },
    original: "莫愁前路無知己，天下誰人不識君。",
    lang: "lzh",
    source: {
      ko: "「동대와 헤어지며(別董大)」 첫째 수",
      en: "\"Parting from Dong Da,\" first poem",
    },
    year: 747,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%88%A5%E8%91%A3%E5%A4%A7",
    tags: ["fear", "hope"],
  },
  {
    id: 245,
    text: {
      ko: "살아 있는 이들은 싸우는 이들이다.",
      en: "Those who live are those who struggle.",
    },
    author: {
      ko: "빅토르 위고",
      en: "Victor Hugo",
    },
    original: "Ceux qui vivent, ce sont ceux qui luttent",
    lang: "fr",
    source: {
      ko: "『징벌 시집』 4부 9",
      en: "*Les Châtiments*, book 4, poem 9",
    },
    year: 1853,
    sourceUrl: "https://fr.wikisource.org/wiki/Les_Ch%C3%A2timents/%C2%AB_Ceux_qui_vivent%2C_ce_sont_ceux_qui_luttent_%3B_ce_sont_%E2%80%A6_%C2%BB",
    tags: ["energy", "meaning"],
  },
  {
    id: 246,
    text: {
      ko: "나를 죽이지 않는 것은 나를 더 강하게 만든다.",
      en: "What does not kill me makes me stronger.",
    },
    author: {
      ko: "프리드리히 니체",
      en: "Friedrich Nietzsche",
    },
    original: "Was mich nicht umbringt, macht mich stärker.",
    lang: "de",
    source: {
      ko: "『우상의 황혼』 「잠언과 화살」 8",
      en: "*Twilight of the Idols*, \"Maxims and Arrows,\" 8",
    },
    year: 1889,
    sourceUrl: "https://www.gutenberg.org/cache/epub/7203/pg7203.txt",
    tags: ["despair", "perseverance"],
  },
  {
    id: 247,
    text: {
      ko: "참아라, 마음아. 너는 언젠가 이보다 더한 일도 견뎌 냈다.",
      en: "Bear up, my heart. You once endured a worse thing than this.",
    },
    author: {
      ko: "호메로스",
      en: "Homer",
    },
    original: "τέτλαθι δή, κραδίη· καὶ κύντερον ἄλλο ποτ᾽ ἔτλης.",
    lang: "grc",
    source: {
      ko: "『오디세이아』 20권 18행, 오디세우스의 말",
      en: "*Odyssey*, book 20, line 18, spoken by Odysseus",
    },
    year: -700,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0135%3Abook%3D20%3Acard%3D1",
    tags: ["perseverance", "despair"],
  },
  {
    id: 248,
    text: {
      ko: "우리에게는 세상을 처음부터 다시 시작할 힘이 있다.",
      en: "We have it in our power to begin the world over again.",
    },
    author: {
      ko: "토머스 페인",
      en: "Thomas Paine",
    },
    original: "We have it in our power to begin the world over again.",
    lang: "en",
    source: {
      ko: "『상식』 부록",
      en: "*Common Sense*, Appendix",
    },
    year: 1776,
    sourceUrl: "https://www.gutenberg.org/cache/epub/147/pg147.txt",
    tags: ["hope", "challenge"],
  },
  {
    id: 249,
    text: {
      ko: "제 날개로 난다면, 어떤 새도 지나치게 높이 나는 것이 아니다.",
      en: "No bird soars too high if he soars with his own wings.",
    },
    author: {
      ko: "윌리엄 블레이크",
      en: "William Blake",
    },
    original: "No bird soars too high if he soars with his own wings.",
    lang: "en",
    source: {
      ko: "『천국과 지옥의 결혼』 「지옥의 격언」",
      en: "*The Marriage of Heaven and Hell*, \"Proverbs of Hell\"",
    },
    year: 1790,
    sourceUrl: "https://www.gutenberg.org/cache/epub/45315/pg45315.txt",
    tags: ["freedom", "challenge"],
  },
  {
    id: 250,
    text: {
      ko: "삶을 두려워하지 마라. 삶은 살 만한 가치가 있다고 믿어라. 그러면 네 믿음이 그 사실을 만들어 내는 것을 도울 것이다.",
      en: "Be not afraid of life. Believe that life is worth living, and your belief will help create the fact.",
    },
    author: {
      ko: "윌리엄 제임스",
      en: "William James",
    },
    original: "Be not afraid of life. Believe that life is worth living, and your belief will help create the fact.",
    lang: "en",
    source: {
      ko: "『믿으려는 의지』 「삶은 살 만한 가치가 있는가?」",
      en: "*The Will to Believe*, \"Is Life Worth Living?\"",
    },
    year: 1895,
    sourceUrl: "https://www.gutenberg.org/cache/epub/26659/pg26659.txt",
    tags: ["fear", "despair", "hope"],
  },
  {
    id: 251,
    text: {
      ko: "모험은 제대로 바라본 불편일 뿐이다. 불편은 잘못 바라본 모험일 뿐이다.",
      en: "An adventure is only an inconvenience rightly considered. An inconvenience is only an adventure wrongly considered.",
    },
    author: {
      ko: "G. K. 체스터턴",
      en: "G. K. Chesterton",
    },
    original: "An adventure is only an inconvenience rightly considered. An inconvenience is only an adventure wrongly considered.",
    lang: "en",
    source: {
      ko: "『모든 것을 고려하여』 「모자를 쫓아 달리는 일에 대하여」",
      en: "*All Things Considered*, \"On Running After One's Hat\"",
    },
    year: 1908,
    sourceUrl: "https://www.gutenberg.org/cache/epub/11505/pg11505.txt",
    tags: ["energy", "challenge"],
  },
  {
    id: 252,
    text: {
      ko: "합리적인 사람은 자신을 세상에 맞춘다. 비합리적인 사람은 세상을 자신에게 맞추려고 고집한다. 그러므로 모든 진보는 비합리적인 사람에게 달려 있다.",
      en: "The reasonable man adapts himself to the world: the unreasonable one persists in trying to adapt the world to himself. Therefore all progress depends on the unreasonable man.",
    },
    author: {
      ko: "조지 버나드 쇼",
      en: "George Bernard Shaw",
    },
    original: "The reasonable man adapts himself to the world: the unreasonable one persists in trying to adapt the world to himself. Therefore all progress depends on the unreasonable man.",
    lang: "en",
    source: {
      ko: "『인간과 초인』 「혁명가를 위한 격언」",
      en: "*Man and Superman*, \"Maxims for Revolutionists\"",
    },
    year: 1903,
    sourceUrl: "https://www.gutenberg.org/cache/epub/26107/pg26107.txt",
    tags: ["challenge", "success"],
  },
  {
    id: 253,
    text: {
      ko: "자자손손 끝이 없지만 산은 더 높아지지 않으니, 어찌 평평해지지 않을까 걱정하겠는가?",
      en: "Sons and grandsons will follow without end, but the mountain will grow no higher. Why worry that it will not be leveled?",
    },
    author: {
      ko: "열자",
      en: "Liezi",
    },
    original: "子子孫孫無窮匱也，而山不加增，何苦而不平？",
    lang: "lzh",
    source: {
      ko: "『열자』 「탕문편」, 우공의 말",
      en: "*Liezi*, \"The Questions of Tang,\" spoken by the Foolish Old Man",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%88%97%E5%AD%90/%E6%B9%AF%E5%95%8F%E7%AF%87",
    tags: ["perseverance", "challenge"],
  },
  {
    id: 254,
    text: {
      ko: "가는 곳마다 주인이 되면, 서 있는 곳이 모두 참되다.",
      en: "Be the master wherever you are, and where you stand is true.",
    },
    author: {
      ko: "임제 의현",
      en: "Linji Yixuan",
    },
    original: "隨處作主，立處皆真",
    lang: "lzh",
    source: {
      ko: "『임제록』 대중에게 한 설법",
      en: "*The Record of Linji*, address to the assembly",
    },
    year: 860,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%8E%AE%E5%B7%9E%E8%87%A8%E6%BF%9F%E6%85%A7%E7%85%A7%E7%A6%AA%E5%B8%AB%E8%AA%9E%E9%8C%84",
    tags: ["freedom", "meaning"],
  },
  {
    id: 255,
    text: {
      ko: "단 하나의 참된 여행, 단 하나의 젊음의 샘은 새로운 풍경을 찾아가는 것이 아니라 다른 눈을 갖는 것이리라.",
      en: "The only true voyage, the only fountain of youth, would be not to go toward new landscapes, but to have other eyes.",
    },
    author: {
      ko: "마르셀 프루스트",
      en: "Marcel Proust",
    },
    original: "Le seul véritable voyage, le seul bain de Jouvence, ce ne serait pas d'aller vers de nouveaux paysages, mais d'avoir d'autres yeux",
    lang: "fr",
    source: {
      ko: "『잃어버린 시간을 찾아서』 「갇힌 여인」",
      en: "*In Search of Lost Time*, \"The Prisoner\"",
    },
    year: 1923,
    sourceUrl: "https://www.gutenberg.org/cache/epub/60720/pg60720.txt",
    tags: ["meaning"],
  },
  {
    id: 256,
    text: {
      ko: "아는 것으로는 충분하지 않다, 적용해야 한다. 바라는 것으로는 충분하지 않다, 행해야 한다.",
      en: "It is not enough to know, one must also apply; it is not enough to will, one must also do.",
    },
    author: {
      ko: "요한 볼프강 폰 괴테",
      en: "Johann Wolfgang von Goethe",
    },
    original: "Es ist nicht genug zu wissen, man muß auch anwenden; es ist nicht genug zu wollen, man muß auch tun.",
    lang: "de",
    source: {
      ko: "『빌헬름 마이스터의 편력시대』 「마카리에의 문고에서」",
      en: "*Wilhelm Meister's Journeyman Years*, \"From Makarie's Archive\"",
    },
    year: 1829,
    sourceUrl: "http://www.zeno.org/nid/20004855604",
    tags: ["preparation", "energy"],
  },
  {
    id: 257,
    text: {
      ko: "나는 함께 미워하려고가 아니라, 함께 사랑하려고 태어났다.",
      en: "I was born to join in love, not to join in hate.",
    },
    author: {
      ko: "소포클레스",
      en: "Sophocles",
    },
    original: "οὔτοι συνέχθειν, ἀλλὰ συμφιλεῖν ἔφυν.",
    lang: "grc",
    source: {
      ko: "『안티고네』 523행, 안티고네의 대사",
      en: "*Antigone*, line 523, spoken by Antigone",
    },
    year: -441,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0185%3Acard%3D508",
    tags: ["meaning", "passion"],
  },
  {
    id: 258,
    text: {
      ko: "내일은 아직 아무 실수도 하지 않은 새날이라고 생각하면 즐겁지 않아요?",
      en: "Isn't it nice to think that tomorrow is a new day with no mistakes in it yet?",
    },
    author: {
      ko: "루시 모드 몽고메리",
      en: "L. M. Montgomery",
    },
    original: "isn’t it nice to think that tomorrow is a new day with no mistakes in it yet?",
    lang: "en",
    source: {
      ko: "『빨간 머리 앤』 21장, 앤의 말",
      en: "*Anne of Green Gables*, ch. 21, spoken by Anne",
    },
    year: 1908,
    sourceUrl: "https://www.gutenberg.org/cache/epub/45/pg45.txt",
    tags: ["failure", "hope"],
  },
  {
    id: 259,
    text: {
      ko: "어제로 돌아가 봐야 소용없어요. 그때의 나는 다른 사람이었으니까요.",
      en: "It's no use going back to yesterday, because I was a different person then.",
    },
    author: {
      ko: "루이스 캐럴",
      en: "Lewis Carroll",
    },
    original: "it’s no use going back to yesterday, because I was a different person then.",
    lang: "en",
    source: {
      ko: "『이상한 나라의 앨리스』 10장, 앨리스의 말",
      en: "*Alice's Adventures in Wonderland*, ch. 10, spoken by Alice",
    },
    year: 1865,
    sourceUrl: "https://www.gutenberg.org/cache/epub/11/pg11.txt",
    tags: ["energy", "meaning"],
  },
  {
    id: 260,
    text: {
      ko: "성공을 마음대로 부리는 것은 사람의 힘 밖이다. 그러나 셈프로니우스, 우리는 그보다 더한 일을 할 것이다. 성공을 누릴 자격을 갖출 것이다.",
      en: "'Tis not in mortals to command success, but we'll do more, Sempronius—we'll deserve it.",
    },
    author: {
      ko: "조지프 애디슨",
      en: "Joseph Addison",
    },
    original: "’Tis not in mortals to command success, / But we’ll do more, Sempronius--we’ll deserve it.",
    lang: "en",
    source: {
      ko: "비극 『카토』 1막 2장, 포르키우스의 대사",
      en: "*Cato, a Tragedy*, act 1, scene 2, spoken by Portius",
    },
    year: 1713,
    sourceUrl: "https://www.gutenberg.org/cache/epub/31592/pg31592.txt",
    tags: ["success", "preparation"],
  },
  {
    id: 261,
    text: {
      ko: "돌벽이 감옥을 만들지 못하고, 쇠창살이 새장을 만들지 못한다.",
      en: "Stone walls do not a prison make, nor iron bars a cage.",
    },
    author: {
      ko: "리처드 러블레이스",
      en: "Richard Lovelace",
    },
    original: "Stone walls do not a prison make, / Nor iron bars a cage",
    lang: "en",
    source: {
      ko: "「옥중에서 앨시어에게」 4연",
      en: "\"To Althea, from Prison,\" stanza 4",
    },
    year: 1649,
    sourceUrl: "https://en.wikisource.org/wiki/The_Hundred_Best_Poems_(lyrical)_in_the_English_language_-_second_series/To_Althea%2C_from_Prison",
    tags: ["freedom", "despair"],
  },
  {
    id: 262,
    text: {
      ko: "희망이 헛것에 속은 것이었다면, 두려움도 거짓말쟁이일 수 있다.",
      en: "If hopes were dupes, fears may be liars.",
    },
    author: {
      ko: "아서 휴 클러프",
      en: "Arthur Hugh Clough",
    },
    original: "If hopes were dupes, fears may be liars",
    lang: "en",
    source: {
      ko: "「싸움이 헛되다 말하지 마라」 2연",
      en: "\"Say Not the Struggle Nought Availeth,\" stanza 2",
    },
    year: 1849,
    circa: true,
    sourceUrl: "https://en.wikisource.org/wiki/The_Poems_and_Prose_Remains_of_Arthur_Hugh_Clough/Volume_2/Say_not_the_struggle_nought_availeth",
    tags: ["fear", "despair", "hope"],
  },
  {
    id: 263,
    text: {
      ko: "날마다 좋은 날이다.",
      en: "Every day is a good day.",
    },
    author: {
      ko: "운문 문언",
      en: "Yunmen Wenyan",
    },
    original: "日日是好日",
    lang: "lzh",
    source: {
      ko: "『벽암록』 6칙",
      en: "*The Blue Cliff Record*, case 6",
    },
    year: 930,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E4%BD%9B%E6%9E%9C%E5%9C%9C%E6%82%9F%E7%A6%AA%E5%B8%AB%E7%A2%A7%E5%B7%96%E9%8C%84/%E5%8D%B7001",
    tags: ["energy", "meaning"],
  },
  {
    id: 264,
    text: {
      ko: "바람이 인다!… 살아 보아야 한다!",
      en: "The wind is rising!… We must try to live!",
    },
    author: {
      ko: "폴 발레리",
      en: "Paul Valéry",
    },
    original: "Le vent se lève !… Il faut tenter de vivre !",
    lang: "fr",
    source: {
      ko: "「해변의 묘지」 마지막 연",
      en: "\"The Graveyard by the Sea,\" final stanza",
    },
    year: 1920,
    sourceUrl: "https://fr.wikisource.org/wiki/Le_Cimeti%C3%A8re_marin",
    tags: ["energy", "despair"],
  },
  {
    id: 265,
    text: {
      ko: "지금은 물음을 살아라.",
      en: "Live the questions now.",
    },
    author: {
      ko: "라이너 마리아 릴케",
      en: "Rainer Maria Rilke",
    },
    original: "Leben Sie jetzt die Fragen.",
    lang: "de",
    source: {
      ko: "프란츠 크사버 카푸스에게 보낸 편지, 1903년 7월 16일(『젊은 시인에게 보내는 편지』)",
      en: "Letter to Franz Xaver Kappus, 16 July 1903 (*Letters to a Young Poet*)",
    },
    kind: "letter",
    year: 1903,
    sourceUrl: "https://de.wikiquote.org/wiki/Rainer_Maria_Rilke",
    cited: true,
    tags: ["meaning", "fear"],
  },
  {
    id: 266,
    text: {
      ko: "그리하여 우리는 밖으로 나와, 다시 별들을 보았다.",
      en: "Thence we came forth to rebehold the stars.",
    },
    author: {
      ko: "단테 알리기에리",
      en: "Dante Alighieri",
    },
    translator: {
      en: "Henry Wadsworth Longfellow",
      enUrl: "https://www.gutenberg.org/cache/epub/1004/pg1004.txt",
    },
    original: "E quindi uscimmo a riveder le stelle.",
    lang: "it",
    source: {
      ko: "『신곡』 지옥편 34곡 139행, 지옥편의 마지막 행",
      en: "*Divine Comedy*, Inferno, canto 34, line 139, the last line of the Inferno",
    },
    year: 1320,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1012/pg1012.txt",
    tags: ["hope", "despair"],
  },
  {
    id: 267,
    text: {
      ko: "하늘의 수레바퀴가 이틀쯤 우리 뜻대로 돌지 않았다 해도, 세월의 형편은 늘 한결같지 않으니 슬퍼하지 마라.",
      en: "If for a day or two the turning sky has not gone our way, the state of the times is never always the same; do not grieve.",
    },
    author: {
      ko: "하피즈",
      en: "Hafez",
    },
    original: "دورِ گردون گر دو روزی بر مُرادِ ما نرفت / دائماً یکسان نباشد حالِ دوران غم مخور",
    lang: "fa",
    source: {
      ko: "『디반』 가잘 255(가즈비니-가니 판)",
      en: "*Divan*, ghazal 255 (Qazvini–Ghani edition)",
    },
    year: 1370,
    circa: true,
    sourceUrl: "https://ganjoor.net/hafez/ghazal/sh255",
    tags: ["despair", "hope"],
  },
  {
    id: 268,
    text: {
      ko: "날마다 하는 작은 일은, 정말로 날마다 하기만 하면, 이따금 힘을 쏟는 헤라클레스의 노고를 이길 것이다.",
      en: "A small daily task, if it be really daily, will beat the labours of a spasmodic Hercules.",
    },
    author: {
      ko: "앤서니 트롤럽",
      en: "Anthony Trollope",
    },
    original: "A small daily task, if it be really daily, will beat the labours of a spasmodic Hercules.",
    lang: "en",
    source: {
      ko: "『자서전』 7장",
      en: "*An Autobiography*, ch. 7",
    },
    year: 1883,
    sourceUrl: "https://www.gutenberg.org/cache/epub/5978/pg5978.txt",
    tags: ["perseverance", "preparation"],
  },
  {
    id: 269,
    text: {
      ko: "없는 것을 두고 우리가 품는 모든 불만은, 가진 것에 감사할 줄 모르는 데서 나오는 것 같았다.",
      en: "All our discontents about what we want appeared to me to spring from the want of thankfulness for what we have.",
    },
    author: {
      ko: "대니얼 디포",
      en: "Daniel Defoe",
    },
    original: "All our discontents about what we want appeared to me to spring from the want of thankfulness for what we have.",
    lang: "en",
    source: {
      ko: "『로빈슨 크루소』, 크루소의 말",
      en: "*Robinson Crusoe*, spoken by Crusoe",
    },
    year: 1719,
    sourceUrl: "https://www.gutenberg.org/cache/epub/521/pg521.txt",
    tags: ["meaning", "despair"],
  },
  {
    id: 270,
    text: {
      ko: "지혜로운 사람은 찾아오는 기회보다 더 많은 기회를 만든다.",
      en: "A wise man will make more opportunities, than he finds.",
    },
    author: {
      ko: "프랜시스 베이컨",
      en: "Francis Bacon",
    },
    original: "A wise man will make more opportunities, than he finds.",
    lang: "en",
    source: {
      ko: "『수상록』 「예의와 격식에 대하여」",
      en: "*Essays*, \"Of Ceremonies and Respects\"",
    },
    year: 1625,
    sourceUrl: "https://www.gutenberg.org/cache/epub/575/pg575.txt",
    tags: ["success", "challenge"],
  },
  {
    id: 271,
    text: {
      ko: "우리가 죽을 때 장의사조차 슬퍼할 만큼, 그렇게 살도록 애쓰자.",
      en: "Let us endeavor so to live that when we come to die even the undertaker will be sorry.",
    },
    author: {
      ko: "마크 트웨인",
      en: "Mark Twain",
    },
    original: "Let us endeavor so to live that when we come to die even the undertaker will be sorry.",
    lang: "en",
    source: {
      ko: "『얼간이 윌슨(Pudd'nhead Wilson)』 6장 「얼간이 윌슨의 달력」",
      en: "*Pudd'nhead Wilson*, ch. 6, \"Pudd'nhead Wilson's Calendar\"",
    },
    year: 1894,
    sourceUrl: "https://www.gutenberg.org/cache/epub/102/pg102.txt",
    tags: ["meaning", "success"],
  },
  {
    id: 272,
    text: {
      ko: "등불을 밝혀 어둠을 조금 내몰고, 시대처럼 올 아침을 기다리는 최후의 나.",
      en: "I light the lamp and drive the darkness back a little, the last of me, waiting for a morning that will come like an era.",
    },
    author: {
      ko: "윤동주",
      en: "Yun Dong-ju",
    },
    original: "등불을 밝혀 어둠을 조금 내몰고 / 시대처럼 올 아침을 기다리는 최후의 나",
    lang: "ko",
    source: {
      ko: "「쉽게 씌어진 시」",
      en: "\"A Poem Written Easily\"",
    },
    year: 1942,
    sourceUrl: "https://ko.wikisource.org/wiki/%EC%89%BD%EA%B2%8C_%EC%94%8C%EC%96%B4%EC%A7%84_%EC%8B%9C",
    tags: ["hope", "despair"],
  },
  {
    id: 273,
    text: {
      ko: "일본보다 머릿속이 더 넓겠지요.",
      en: "The inside of your head is wider than Japan, I should say.",
    },
    author: {
      ko: "나쓰메 소세키",
      en: "Natsume Sōseki",
    },
    original: "日本より頭の中のほうが広いでしょう",
    lang: "ja",
    source: {
      ko: "『산시로』 1장, 기차에서 만난 남자의 말",
      en: "*Sanshirō*, ch. 1, spoken by a man on the train",
    },
    year: 1908,
    sourceUrl: "https://www.aozora.gr.jp/cards/000148/files/794_14946.html",
    tags: ["freedom"],
  },
  {
    id: 274,
    text: {
      ko: "어느 지점부터는 더 이상 돌아갈 길이 없다. 그 지점에 이르러야 한다.",
      en: "From a certain point on, there is no more turning back. That point is to be reached.",
    },
    author: {
      ko: "프란츠 카프카",
      en: "Franz Kafka",
    },
    original: "Von einem gewissen Punkt an gibt es keine Rückkehr mehr. Dieser Punkt ist zu erreichen.",
    lang: "de",
    source: {
      ko: "취라우 잠언 5",
      en: "*The Zürau Aphorisms*, 5",
    },
    year: 1917,
    sourceUrl: "https://de.wikiquote.org/wiki/Franz_Kafka",
    cited: true,
    tags: ["challenge", "perseverance"],
  },
  {
    id: 275,
    text: {
      ko: "산에 오르기를 좋아하지 않는 사람은 영영 구덩이 사이에서 산다.",
      en: "Whoever does not love to climb mountains will live forever among the pits.",
    },
    author: {
      ko: "아불까심 앗샵비",
      en: "Abu al-Qasim al-Shabbi",
    },
    original: "وَمَنْ لا يُحِبّ صُعُودَ الجِبَـالِ / يَعِشْ أَبَدَ الدَّهْرِ بَيْنَ الحُفَـر",
    lang: "ar",
    source: {
      ko: "「삶의 의지」",
      en: "\"The Will to Live\"",
    },
    year: 1933,
    sourceUrl: "https://ar.wikisource.org/wiki/%D8%A5%D8%B1%D8%A7%D8%AF%D8%A9_%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9",
    tags: ["challenge"],
  },
  {
    id: 276,
    text: {
      ko: "제때가 없는 사람은 없고, 제자리가 없는 것은 없다.",
      en: "There is not a man that has not his hour, and there is not a thing that has not its place.",
    },
    author: {
      ko: "벤 아자이",
      en: "Ben Azzai",
    },
    translator: {
      en: "Joseph I. Gorfinkle",
      enUrl: "https://www.gutenberg.org/cache/epub/8547/pg8547.txt",
    },
    original: "שאין לך אדם שאין לו שעה ואין לך דבר שאין לו מקום",
    lang: "he",
    source: {
      ko: "『미쉬나』 「아보트(조상들의 어록)」 4장 3절",
      en: "*Mishnah*, Avot (Sayings of the Fathers) 4:3",
    },
    year: 200,
    circa: true,
    sourceUrl: "https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%90%D7%91%D7%95%D7%AA_%D7%93_%D7%92",
    tags: ["hope", "meaning"],
  },
  {
    id: 277,
    text: {
      ko: "백조의 알에서 나왔다면, 오리 마당에서 태어난 것쯤은 아무 상관이 없다!",
      en: "It does not matter that one was born in a duck yard, if only one has lain in a swan's egg!",
    },
    author: {
      ko: "한스 크리스티안 안데르센",
      en: "Hans Christian Andersen",
    },
    original: "Det gjør ikke noget at være født i Andegaarden, naar man kun har ligget i et Svaneæg!",
    lang: "da",
    source: {
      ko: "동화 「미운 오리 새끼」",
      en: "\"The Ugly Duckling\"",
    },
    year: 1843,
    sourceUrl: "https://da.wikisource.org/wiki/Den_grimme_%C3%86lling",
    tags: ["hope", "meaning"],
  },
  {
    id: 278,
    text: {
      ko: "도서관을 잠그고 싶으면 잠가라. 그러나 내 정신의 자유에 채울 수 있는 문도, 자물쇠도, 빗장도 없다.",
      en: "Lock up your libraries if you like; but there is no gate, no lock, no bolt, that you can set upon the freedom of my mind.",
    },
    author: {
      ko: "버지니아 울프",
      en: "Virginia Woolf",
    },
    original: "Lock up your libraries if you like; but there is no gate, no lock, no bolt, that you can set upon the freedom of my mind.",
    lang: "en",
    source: {
      ko: "『자기만의 방』 4장",
      en: "*A Room of One's Own*, ch. 4",
    },
    year: 1929,
    sourceUrl: "https://gutenberg.net.au/ebooks02/0200791h.html",
    tags: ["freedom"],
  },
  {
    id: 279,
    text: {
      ko: "평범한 수준을 넘어선 사람은 누구나 두 번의 교육을 받았다. 첫째는 스승에게서, 더 개인적이고 중요한 둘째는 자기 자신에게서.",
      en: "Every man who rises above the common level has received two educations: the first from his teachers; the second, more personal and important, from himself.",
    },
    author: {
      ko: "에드워드 기번",
      en: "Edward Gibbon",
    },
    original: "every man who rises above the common level has received two educations: the first from his teachers; the second, more personal and important, from himself.",
    lang: "en",
    source: {
      ko: "『회고록』, 로잔 시절",
      en: "*Memoirs of My Life and Writings*, on his years at Lausanne",
    },
    year: 1796,
    sourceUrl: "https://www.gutenberg.org/cache/epub/6031/pg6031.txt",
    tags: ["preparation", "success"],
  },
  {
    id: 280,
    text: {
      ko: "빛을 퍼뜨리는 길은 두 가지다. 촛불이 되거나, 그것을 비추는 거울이 되거나.",
      en: "There are two ways of spreading light: to be the candle or the mirror that reflects it.",
    },
    author: {
      ko: "이디스 워튼",
      en: "Edith Wharton",
    },
    original: "There are two ways of spreading light: to be / The candle or the mirror that reflects it.",
    lang: "en",
    source: {
      ko: "『아르테미스가 악타이온에게』 「잔테의 베살리우스」",
      en: "*Artemis to Actæon*, \"Vesalius in Zante\"",
    },
    year: 1909,
    sourceUrl: "https://en.wikisource.org/wiki/Artemis_to_Act%C3%A6on_(1909)/Vesalius_in_Zante",
    tags: ["meaning", "success"],
  },
  {
    id: 281,
    text: {
      ko: "할 만한 가치가 있는 일이라면, 서툴게라도 할 가치가 있다.",
      en: "If a thing is worth doing, it is worth doing badly.",
    },
    author: {
      ko: "G. K. 체스터턴",
      en: "G. K. Chesterton",
    },
    original: "if a thing is worth doing, it is worth doing badly.",
    lang: "en",
    source: {
      ko: "『무엇이 잘못되었나』 4부 14장",
      en: "*What's Wrong with the World*, part 4, ch. 14",
    },
    year: 1910,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1717/pg1717.txt",
    tags: ["failure", "challenge"],
  },
  {
    id: 282,
    text: {
      ko: "너희는 있는 것을 보고 「왜?」라고 말한다. 그러나 나는 한 번도 없었던 것을 꿈꾸며 「왜 안 돼?」라고 말한다.",
      en: "You see things; and you say 'Why?' But I dream things that never were; and I say 'Why not?'",
    },
    author: {
      ko: "조지 버나드 쇼",
      en: "George Bernard Shaw",
    },
    original: "You see things; and you say 'Why?' But I dream things that never were; and I say 'Why not?'",
    lang: "en",
    source: {
      ko: "『므두셀라로 돌아가라』 1부 1막, 뱀의 대사",
      en: "*Back to Methuselah*, part 1, act 1, spoken by the Serpent",
    },
    year: 1921,
    sourceUrl: "https://www.gutenberg.org/cache/epub/13084/pg13084.txt",
    tags: ["challenge", "hope"],
  },
  {
    id: 283,
    text: {
      ko: "춤추는 별을 낳을 수 있으려면, 사람은 아직 자기 안에 혼돈을 지니고 있어야 한다.",
      en: "One must still have chaos in one, to give birth to a dancing star.",
    },
    author: {
      ko: "프리드리히 니체",
      en: "Friedrich Nietzsche",
    },
    translator: {
      en: "Thomas Common",
      enUrl: "https://www.gutenberg.org/cache/epub/1998/pg1998.txt",
    },
    original: "man muss noch Chaos in sich haben, um einen tanzenden Stern gebären zu können.",
    lang: "de",
    source: {
      ko: "『차라투스트라는 이렇게 말했다』 「차라투스트라의 머리말」 5",
      en: "*Thus Spoke Zarathustra*, \"Zarathustra's Prologue,\" 5",
    },
    year: 1883,
    sourceUrl: "https://www.gutenberg.org/cache/epub/7205/pg7205.txt",
    tags: ["passion", "meaning"],
  },
  {
    id: 284,
    text: {
      ko: "사람아, 내가 말했다. 싸워라, 그리고 믿고 또 믿어라!",
      en: "I have spoken, O Man: strive, and trust, and go on trusting!",
    },
    author: {
      ko: "마다치 임레",
      en: "Imre Madách",
    },
    original: "Mondottam, ember: küzdj és bízva bízzál!",
    lang: "hu",
    source: {
      ko: "『인간의 비극』 15장, 주님의 마지막 말",
      en: "*The Tragedy of Man*, scene 15, the Lord's closing words",
    },
    year: 1861,
    sourceUrl: "https://hu.wikisource.org/wiki/Az_ember_trag%C3%A9di%C3%A1ja",
    tags: ["perseverance", "hope"],
  },
  {
    id: 285,
    text: {
      ko: "사람은 누구나, 스스로 마음먹기만 하면, 자기 뇌의 조각가가 될 수 있다.",
      en: "Every man can be, if he sets his mind to it, the sculptor of his own brain.",
    },
    author: {
      ko: "산티아고 라몬 이 카할",
      en: "Santiago Ramón y Cajal",
    },
    original: "Todo hombre puede ser, si se lo propone, escultor de su propio cerebro",
    lang: "es",
    source: {
      ko: "『과학 연구를 위한 규칙과 조언』 2판 머리말",
      en: "*Rules and Advice on Scientific Investigation* (*Advice for a Young Investigator*), preface to the second edition",
    },
    year: 1899,
    circa: true,
    sourceUrl: "https://es.wikiquote.org/wiki/Santiago_Ram%C3%B3n_y_Cajal",
    cited: true,
    tags: ["preparation", "success"],
  },
  {
    id: 286,
    text: {
      ko: "나는 누구나 세상에서 무엇보다 먼저 삶을 사랑해야 한다고 생각해.",
      en: "I think every one should love life above everything in the world.",
    },
    author: {
      ko: "표도르 도스토옙스키",
      en: "Fyodor Dostoevsky",
    },
    translator: {
      en: "Constance Garnett",
      enUrl: "https://www.gutenberg.org/cache/epub/28054/pg28054.txt",
    },
    original: "Я думаю, что все должны прежде всего на свете жизнь полюбить.",
    lang: "ru",
    source: {
      ko: "『카라마조프 가의 형제들』 5권 3장, 알료샤의 말",
      en: "*The Brothers Karamazov*, book 5, ch. 3, spoken by Alyosha",
    },
    year: 1880,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%91%D1%80%D0%B0%D1%82%D1%8C%D1%8F_%D0%9A%D0%B0%D1%80%D0%B0%D0%BC%D0%B0%D0%B7%D0%BE%D0%B2%D1%8B_(%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9)/%D0%9A%D0%BD%D0%B8%D0%B3%D0%B0_%D0%BF%D1%8F%D1%82%D0%B0%D1%8F/III",
    tags: ["passion", "meaning"],
  },
  {
    id: 287,
    text: {
      ko: "책은 우리 안의 얼어붙은 바다를 깨는 도끼여야 한다.",
      en: "A book must be the axe for the frozen sea within us.",
    },
    author: {
      ko: "프란츠 카프카",
      en: "Franz Kafka",
    },
    original: "ein Buch muß die Axt sein für das gefrorene Meer in uns.",
    lang: "de",
    source: {
      ko: "오스카 폴라크에게 보낸 편지, 1904년 1월 27일",
      en: "Letter to Oskar Pollak, 27 January 1904",
    },
    kind: "letter",
    year: 1904,
    sourceUrl: "https://de.wikiquote.org/wiki/Franz_Kafka",
    cited: true,
    tags: ["passion", "meaning"],
  },
  {
    id: 288,
    text: {
      ko: "세상에 영웅주의는 하나뿐이다. 세상을 있는 그대로 보고, 그 세상을 사랑하는 것이다.",
      en: "There is only one heroism in the world: to see the world as it is, and to love it.",
    },
    author: {
      ko: "로맹 롤랑",
      en: "Romain Rolland",
    },
    original: "Il n'y a qu'un héroïsme au monde : c'est de voir le monde tel qu'il est, — et de l'aimer.",
    lang: "fr",
    source: {
      ko: "『미켈란젤로의 생애』, 1908년 아셰트판 11쪽",
      en: "*Vie de Michel-Ange* (Life of Michelangelo), Hachette edition of 1908, p. 11",
    },
    year: 1907,
    sourceUrl: "https://fr.wikiquote.org/wiki/Romain_Rolland",
    cited: true,
    tags: ["meaning", "passion"],
  },
  {
    id: 289,
    text: {
      ko: "우리의 가장 큰 영광은 결코 넘어지지 않는 데 있지 않고, 넘어질 때마다 일어서는 데 있다.",
      en: "Our greatest glory is, not in never falling, but in rising every time we fall.",
    },
    author: {
      ko: "올리버 골드스미스",
      en: "Oliver Goldsmith",
    },
    original: "Our greatest glory is, not in never falling, but in rising every time we fall.",
    lang: "en",
    source: {
      ko: "『세계의 시민』(1762) 편지 7",
      en: "*The Citizen of the World* (1762), letter 7",
    },
    year: 1760,
    sourceUrl: "https://quoteinvestigator.com/2014/05/27/rising/",
    cited: true,
    tags: ["failure", "perseverance"],
  },
  {
    id: 290,
    text: {
      ko: "죄가 되는 것은 실패가 아니라 낮은 목표다.",
      en: "Not failure, but low aim, is crime.",
    },
    author: {
      ko: "제임스 러셀 로웰",
      en: "James Russell Lowell",
    },
    original: "Not failure, but low aim, is crime.",
    lang: "en",
    source: {
      ko: "「서명첩에 부쳐(For an Autograph)」",
      en: "\"For an Autograph\"",
    },
    year: 1868,
    sourceUrl: "https://en.wikiquote.org/wiki/James_Russell_Lowell",
    cited: true,
    tags: ["failure", "challenge"],
  },
  {
    id: 291,
    text: {
      ko: "우리는 알아야 한다. 우리는 알게 될 것이다.",
      en: "We must know. We will know.",
    },
    author: {
      ko: "다비트 힐베르트",
      en: "David Hilbert",
    },
    original: "Wir müssen wissen. Wir werden wissen.",
    lang: "de",
    source: {
      ko: "쾨니히스베르크 강연 「자연 인식과 논리」의 끝, 1930년 9월 8일",
      en: "Closing words of the address \"Naturerkennen und Logik,\" Königsberg, 8 September 1930",
    },
    kind: "speech",
    year: 1930,
    sourceUrl: "https://de.wikiquote.org/wiki/David_Hilbert",
    cited: true,
    tags: ["challenge", "passion"],
  },
  {
    id: 292,
    text: {
      ko: "여산의 참모습을 알지 못하는 것은, 다만 이 몸이 산속에 있기 때문이다.",
      en: "I do not know the true face of Mount Lu, only because I myself am in the midst of the mountain.",
    },
    author: {
      ko: "소식",
      en: "Su Shi",
    },
    original: "不識廬山真面目，祇緣身在此山中。",
    lang: "lzh",
    source: {
      ko: "「서림사 벽에 쓰다(題西林壁)」",
      en: "\"Written on the Wall of Xilin Temple\"",
    },
    year: 1084,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%A1%8C%E8%A5%BF%E6%9E%97%E5%A3%81",
    tags: ["meaning", "despair"],
  },
  {
    id: 293,
    text: {
      ko: "실패란 있을 수 없다!",
      en: "Failure is impossible!",
    },
    author: {
      ko: "수전 B. 앤서니",
      en: "Susan B. Anthony",
    },
    original: "failure is impossible!",
    lang: "en",
    source: {
      ko: "전미여성참정권협회 제38차 대회 때의 연설, 1906년 2월 15일",
      en: "Speech at the time of the 38th annual convention of the National American Woman Suffrage Association, 15 February 1906",
    },
    kind: "speech",
    year: 1906,
    sourceUrl: "https://en.wikiquote.org/wiki/Susan_B._Anthony",
    cited: true,
    tags: ["hope", "perseverance"],
  },
  {
    id: 294,
    text: {
      ko: "물을 덜 찾고 목마름을 얻어라. 그러면 위에서도 아래에서도 물이 솟구치리라.",
      en: "Seek water less, and gain thirst, so that water may gush from above and below.",
    },
    author: {
      ko: "루미",
      en: "Rumi",
    },
    original: "آب کم جو، تشنگی آور به‌دست / تا بجوشد آب از بالا و پست",
    lang: "fa",
    source: {
      ko: "『마스나비』 3권",
      en: "*Masnavi*, book 3",
    },
    year: 1265,
    circa: true,
    sourceUrl: "https://ganjoor.net/moulavi/masnavi/daftar3/sh151",
    tags: ["passion", "meaning"],
  },
  {
    id: 295,
    text: {
      ko: "불행에 굴복하지 말고, 더욱 대담하게 맞서 나아가라.",
      en: "Do not yield to misfortunes, but go forward to meet them more boldly.",
    },
    author: {
      ko: "베르길리우스",
      en: "Virgil",
    },
    original: "tu ne cede malis, sed contra audentior ito",
    lang: "la",
    source: {
      ko: "『아이네이스』 6권 95행, 쿠마이의 무녀가 아이네이아스에게 하는 말",
      en: "*Aeneid* 6.95, spoken by the Sibyl of Cumae to Aeneas",
    },
    year: -19,
    sourceUrl: "https://www.thelatinlibrary.com/vergil/aen6.shtml",
    tags: ["despair", "challenge"],
  },
  {
    id: 296,
    text: {
      ko: "맞서는 것, 언제나 맞서는 것, 그것이 뚫고 나가는 길이다.",
      en: "Facing it—always facing it—that's the way to get through.",
    },
    author: {
      ko: "조지프 콘래드",
      en: "Joseph Conrad",
    },
    original: "Facing it—always facing it—that's the way to get through.",
    lang: "en",
    source: {
      ko: "『태풍』, 맥휘어 선장이 항해사 주크스에게 하는 말",
      en: "*Typhoon*, spoken by Captain MacWhirr to the mate, Jukes",
    },
    year: 1902,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1142/pg1142.txt",
    tags: ["fear", "challenge"],
  },
  {
    id: 297,
    text: {
      ko: "부름을 받고 일어서기 전까지, 우리는 우리가 얼마나 높은지 결코 알지 못한다. 그때 제 설계에 충실하다면, 우리의 키는 하늘에 닿는다.",
      en: "We never know how high we are till we are called to rise; and then, if we are true to plan, our statures touch the skies.",
    },
    author: {
      ko: "에밀리 디킨슨",
      en: "Emily Dickinson",
    },
    original: "We never know how high we are / Till we are called to rise; / And then, if we are true to plan, / Our statures touch the skies.",
    lang: "en",
    source: {
      ko: "「열망(Aspiration)」 — 『시집』 3집(1896)",
      en: "\"Aspiration,\" in *Poems: Third Series* (1896)",
    },
    year: 1896,
    sourceUrl: "https://www.gutenberg.org/cache/epub/12242/pg12242.txt",
    tags: ["challenge", "hope"],
  },
  {
    id: 298,
    text: {
      ko: "공중에 성을 지었다 해도 헛일한 것이 아니다. 성은 거기 있어야 한다. 이제 그 아래에 기초를 놓아라.",
      en: "If you have built castles in the air, your work need not be lost; that is where they should be. Now put the foundations under them.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "If you have built castles in the air, your work need not be lost; that is where they should be. Now put the foundations under them.",
    lang: "en",
    source: {
      ko: "『월든』 18장 「맺음말」",
      en: "*Walden*, ch. 18, \"Conclusion\"",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/cache/epub/205/pg205.txt",
    tags: ["hope", "preparation"],
  },
  {
    id: 299,
    text: {
      ko: "배에게 갈 길을 일러 주는 것은 거센 바람이 아니라 돛을 놓은 방향이다.",
      en: "’Tis the set of the sails and not the gales that tell them the way to go.",
    },
    author: {
      ko: "엘라 휠러 윌콕스",
      en: "Ella Wheeler Wilcox",
    },
    original: "’Tis the set of the sails / And not the gales / That tell them the way to go.",
    lang: "en",
    source: {
      ko: "「운명의 바람(The Winds of Fate)」",
      en: "\"The Winds of Fate\"",
    },
    year: 1916,
    circa: true,
    sourceUrl: "https://en.wikisource.org/wiki/Poems_of_Optimism/The_Winds_of_Fate",
    tags: ["freedom", "challenge"],
  },
  {
    id: 300,
    text: {
      ko: "너의 고통은 너의 깨달음을 가두고 있던 껍질이 깨지는 것이다.",
      en: "Your pain is the breaking of the shell that encloses your understanding.",
    },
    author: {
      ko: "칼릴 지브란",
      en: "Kahlil Gibran",
    },
    original: "Your pain is the breaking of the shell that encloses your understanding.",
    lang: "en",
    source: {
      ko: "『예언자』 「고통에 대하여」",
      en: "*The Prophet*, \"On Pain\"",
    },
    year: 1923,
    sourceUrl: "https://www.gutenberg.org/cache/epub/58585/pg58585.txt",
    tags: ["despair", "meaning"],
  },
  {
    id: 301,
    text: {
      ko: "우리는 우리의 정원을 가꾸어야 한다.",
      en: "We must cultivate our garden.",
    },
    author: {
      ko: "볼테르",
      en: "Voltaire",
    },
    original: "il faut cultiver notre jardin",
    lang: "fr",
    source: {
      ko: "『캉디드』 30장, 소설의 마지막 말",
      en: "*Candide*, ch. 30, the closing words of the novel",
    },
    year: 1759,
    sourceUrl: "https://www.gutenberg.org/cache/epub/4650/pg4650.txt",
    tags: ["energy", "meaning"],
  },
  {
    id: 302,
    text: {
      ko: "어떤 사람도 「해야만 한다」에 매인 존재는 아니다.",
      en: "No human being must \"must.\"",
    },
    author: {
      ko: "고트홀트 에프라임 레싱",
      en: "Gotthold Ephraim Lessing",
    },
    original: "Kein Mensch muß müssen",
    lang: "de",
    source: {
      ko: "『현자 나탄』 1막 3장, 나탄의 대사",
      en: "*Nathan the Wise*, act 1, scene 3, spoken by Nathan",
    },
    year: 1779,
    sourceUrl: "https://www.gutenberg.org/cache/epub/9186/pg9186.txt",
    tags: ["freedom"],
  },
  {
    id: 303,
    text: {
      ko: "뜬구름이 눈을 가릴까 두려워하지 않는 것은, 이 몸이 가장 높은 층에 있기 때문이다.",
      en: "I do not fear that floating clouds will block my view, only because I am standing on the highest level.",
    },
    author: {
      ko: "왕안석",
      en: "Wang Anshi",
    },
    original: "不畏浮雲遮望眼，只緣身在最高層。",
    lang: "lzh",
    source: {
      ko: "「비래봉에 올라(登飛來峰)」",
      en: "\"Climbing Feilai Peak\"",
    },
    year: 1050,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E7%99%BB%E9%A3%9B%E4%BE%86%E5%B3%B0",
    tags: ["fear", "challenge"],
  },
  {
    id: 304,
    text: {
      ko: "이 물은 어찌 이리도 맑은가. 근원에서 살아 있는 물이 흘러오기 때문이다.",
      en: "I ask, how can it be as clear as this? Because living water keeps coming from the source.",
    },
    author: {
      ko: "주희",
      en: "Zhu Xi",
    },
    original: "問渠那得清如許？為有源頭活水來。",
    lang: "lzh",
    source: {
      ko: "「책을 보다가 느낀 바 있어(觀書有感)」 첫째 수",
      en: "\"Thoughts While Reading,\" first of two poems",
    },
    year: 1166,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%A7%80%E6%9B%B8%E6%9C%89%E6%84%9F",
    tags: ["preparation", "energy"],
  },
  {
    id: 305,
    text: {
      ko: "위대해지려거든 온전하라. 네 것은 무엇도 부풀리거나 빼지 마라. 매사에 온전한 네가 되어라. 네가 하는 가장 작은 일에도 네 전부를 담아라.",
      en: "To be great, be whole: exaggerate or exclude nothing that is yours. Be all in each thing. Put as much as you are into the least you do.",
    },
    author: {
      ko: "페르난두 페소아",
      en: "Fernando Pessoa",
    },
    original: "Para ser grande, sê inteiro: nada / Teu exagera ou exclui. / Sê todo em cada coisa. Põe quanto és / No mínimo que fazes.",
    lang: "pt",
    source: {
      ko: "『히카르두 헤이스 송시』",
      en: "*Odes of Ricardo Reis*",
    },
    year: 1933,
    sourceUrl: "https://pt.wikiquote.org/wiki/Fernando_Pessoa",
    cited: true,
    tags: ["meaning", "preparation"],
  },
  {
    id: 306,
    text: {
      ko: "위험을 무릅써라! 무엇이든 무릅써라! 남들의 의견, 그 목소리들에 더는 마음 쓰지 마라. 네게 세상에서 가장 어려운 일을 하라. 너 자신을 위해 행동하라. 진실을 마주하라.",
      en: "Risk! Risk anything! Care no more for the opinion of others, for those voices. Do the hardest thing on earth for you. Act for yourself. Face the truth.",
    },
    author: {
      ko: "캐서린 맨스필드",
      en: "Katherine Mansfield",
    },
    original: "Risk! Risk anything! Care no more for the opinion of others, for those voices. Do the hardest thing on earth for you. Act for yourself. Face the truth.",
    lang: "en",
    source: {
      ko: "일기, 1922년 10월 14일",
      en: "Journal, 14 October 1922",
    },
    kind: "diary",
    year: 1922,
    sourceUrl: "https://en.wikiquote.org/wiki/Katherine_Mansfield",
    cited: true,
    tags: ["fear", "freedom", "challenge"],
  },
  {
    id: 307,
    text: {
      ko: "언젠가 날기를 배우려는 사람은 먼저 서고 걷고 달리고 기어오르고 춤추는 법을 배워야 한다. 나는 법은 날아서 배워지지 않는다!",
      en: "He who wisheth one day to fly, must first learn standing and walking and running and climbing and dancing:—one doth not fly into flying!",
    },
    author: {
      ko: "프리드리히 니체",
      en: "Friedrich Nietzsche",
    },
    translator: {
      en: "Thomas Common",
      enUrl: "https://www.gutenberg.org/cache/epub/1998/pg1998.txt",
    },
    original: "wer einst fliegen lernen will, der muss erst stehn und gehn und laufen und klettern und tanzen lernen:—man erfliegt das Fliegen nicht!",
    lang: "de",
    source: {
      ko: "『차라투스트라는 이렇게 말했다』 3부 「중력의 영에 대하여」 2",
      en: "*Thus Spoke Zarathustra*, part 3, \"The Spirit of Gravity,\" 2",
    },
    year: 1884,
    sourceUrl: "https://www.gutenberg.org/cache/epub/7205/pg7205.txt",
    tags: ["preparation", "challenge"],
  },
  {
    id: 308,
    text: {
      ko: "누가 승리를 말하는가? 견뎌 내는 것이 전부다.",
      en: "Who speaks of victory? To endure is everything.",
    },
    author: {
      ko: "라이너 마리아 릴케",
      en: "Rainer Maria Rilke",
    },
    original: "Wer spricht von Siegen? Überstehn ist alles.",
    lang: "de",
    source: {
      ko: "「볼프 폰 칼크로이트 백작을 위한 진혼곡」의 마지막 행",
      en: "\"Requiem for Wolf Graf von Kalckreuth,\" last line",
    },
    year: 1908,
    sourceUrl: "https://de.wikiquote.org/wiki/Rainer_Maria_Rilke",
    cited: true,
    tags: ["despair", "perseverance"],
  },
  {
    id: 309,
    text: {
      ko: "무엇이 닥쳐올지 다는 알지 못한다. 그러나 무엇이 오든, 나는 웃으며 맞으러 가겠다.",
      en: "I know not all that may be coming, but be it what it will, I’ll go to it laughing.",
    },
    author: {
      ko: "허먼 멜빌",
      en: "Herman Melville",
    },
    original: "I know not all that may be coming, but be it what it will, I’ll go to it laughing.",
    lang: "en",
    source: {
      ko: "『모비 딕』 39장, 이등 항해사 스터브의 독백",
      en: "*Moby-Dick*, ch. 39, soliloquy of Stubb, the second mate",
    },
    year: 1851,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2701/pg2701.txt",
    tags: ["fear", "energy"],
  },
  {
    id: 310,
    text: {
      ko: "모든 성인에게는 과거가 있고, 모든 죄인에게는 미래가 있다.",
      en: "Every saint has a past, and every sinner has a future.",
    },
    author: {
      ko: "오스카 와일드",
      en: "Oscar Wilde",
    },
    original: "every saint has a past, and every sinner has a future.",
    lang: "en",
    source: {
      ko: "『하찮은 여인』 3막, 일링워스 경의 대사",
      en: "*A Woman of No Importance*, act 3, spoken by Lord Illingworth",
    },
    year: 1893,
    sourceUrl: "https://www.gutenberg.org/cache/epub/854/pg854.txt",
    tags: ["failure", "hope"],
  },
  {
    id: 311,
    text: {
      ko: "세상에서 중요한 것은 우리가 어디에 서 있느냐보다, 어느 방향으로 움직이고 있느냐다.",
      en: "I find the great thing in this world is not so much where we stand, as in what direction we are moving.",
    },
    author: {
      ko: "올리버 웬들 홈스",
      en: "Oliver Wendell Holmes Sr.",
    },
    original: "I find the great thing in this world is not so much where we stand, as in what direction we are moving",
    lang: "en",
    source: {
      ko: "『아침 식탁의 독재자』 4장",
      en: "*The Autocrat of the Breakfast-Table*, ch. 4",
    },
    year: 1858,
    sourceUrl: "https://www.gutenberg.org/cache/epub/751/pg751.txt",
    tags: ["challenge", "success"],
  },
  {
    id: 312,
    text: {
      ko: "과감히 읽고, 생각하고, 말하고, 쓰자.",
      en: "Let us dare to read, think, speak, and write.",
    },
    author: {
      ko: "존 애덤스",
      en: "John Adams",
    },
    original: "Let us dare to read, think, speak, and write.",
    lang: "en",
    source: {
      ko: "「교회법과 봉건법에 관한 논문」",
      en: "\"A Dissertation on the Canon and Feudal Law\"",
    },
    year: 1765,
    sourceUrl: "https://en.wikiquote.org/wiki/John_Adams",
    cited: true,
    tags: ["freedom", "challenge"],
  },
  {
    id: 313,
    text: {
      ko: "나는 책 없이는 살 수 없다.",
      en: "I cannot live without books.",
    },
    author: {
      ko: "토머스 제퍼슨",
      en: "Thomas Jefferson",
    },
    original: "I cannot live without books.",
    lang: "en",
    source: {
      ko: "존 애덤스에게 보낸 편지, 1815년 6월 10일",
      en: "Letter to John Adams, 10 June 1815",
    },
    kind: "letter",
    year: 1815,
    sourceUrl: "https://en.wikiquote.org/wiki/Thomas_Jefferson",
    cited: true,
    tags: ["passion"],
  },
  {
    id: 314,
    text: {
      ko: "집어 들어 읽어라, 집어 들어 읽어라.",
      en: "Take it up and read, take it up and read.",
    },
    author: {
      ko: "아우구스티누스",
      en: "Augustine of Hippo",
    },
    original: "tolle lege, tolle lege",
    lang: "la",
    source: {
      ko: "『고백록』 8권 12장 29절, 정원에서 들은 목소리",
      en: "*Confessions* 8.12.29, the voice heard in the garden",
    },
    year: 398,
    circa: true,
    sourceUrl: "https://www.thelatinlibrary.com/augustine/conf8.shtml",
    tags: ["despair", "energy"],
  },
  {
    id: 315,
    text: {
      ko: "공부는 내게 삶의 염증을 다스리는 으뜸가는 약이었다. 한 시간의 독서로 가시지 않는 슬픔을 나는 겪어 본 적이 없다.",
      en: "Study has been for me the sovereign remedy against the disgusts of life; I have never had a sorrow that an hour of reading did not take away.",
    },
    author: {
      ko: "몽테스키외",
      en: "Montesquieu",
    },
    original: "L'étude a été pour moi le souverain remède contre les dégoûts, n'ayant jamais eu de chagrin qu'une heure de lecture ne m'ait ôté.",
    lang: "fr",
    source: {
      ko: "『나의 생각(Mes pensées)』",
      en: "*Mes pensées* (My Thoughts), published posthumously",
    },
    year: 1750,
    circa: true,
    sourceUrl: "https://fr.wikiquote.org/wiki/Montesquieu",
    cited: true,
    tags: ["despair", "passion"],
  },
  {
    id: 316,
    text: {
      ko: "너희가 목숨을 걸지 않으면, 삶은 결코 너희의 것이 되지 않으리라.",
      en: "And if you do not stake your life, never will life be won by you.",
    },
    author: {
      ko: "프리드리히 실러",
      en: "Friedrich Schiller",
    },
    original: "Und setzet ihr nicht das Leben ein, / nie wird euch das Leben gewonnen sein.",
    lang: "de",
    source: {
      ko: "『발렌슈타인의 진영』 11장, 병사들의 합창",
      en: "*Wallenstein's Camp*, scene 11, the soldiers' chorus",
    },
    year: 1798,
    sourceUrl: "https://de.wikiquote.org/wiki/Friedrich_Schiller",
    cited: true,
    tags: ["challenge", "fear"],
  },
  {
    id: 317,
    text: {
      ko: "아는 사람은 좋아하는 사람만 못하고, 좋아하는 사람은 즐기는 사람만 못하다.",
      en: "They who know the truth are not equal to those who love it, and they who love it are not equal to those who delight in it.",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "知之者，不如好之者，好之者，不如樂之者。",
    lang: "lzh",
    source: {
      ko: "『논어』 옹야편 18",
      en: "*Analects* 6.18 (Yong Ye)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E/%E9%9B%8D%E4%B9%9F%E7%AC%AC%E5%85%AD",
    tags: ["passion", "preparation"],
  },
  {
    id: 318,
    text: {
      ko: "날이 추워진 뒤에야, 소나무와 잣나무가 나중에 시드는 것을 안다.",
      en: "When the year becomes cold, then we know how the pine and the cypress are the last to lose their leaves.",
    },
    author: {
      ko: "공자",
      en: "Confucius",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
    },
    original: "歲寒，然後知松柏之後凋也。",
    lang: "lzh",
    source: {
      ko: "『논어』 자한편 27 (위키문헌에서는 28)",
      en: "*Analects* 9.27 (Zi Han; numbered 28 on Wikisource)",
    },
    year: -450,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E/%E5%AD%90%E7%BD%95%E7%AC%AC%E4%B9%9D",
    tags: ["perseverance", "despair"],
  },
  {
    id: 319,
    text: {
      ko: "순임금은 어떤 사람이며, 나는 어떤 사람인가? 하려고 하는 사람은 또한 이와 같이 된다.",
      en: "What kind of man was Shun? What kind of man am I? He who exerts himself will also become such as he was.",
    },
    author: {
      ko: "안연",
      en: "Yan Hui",
    },
    translator: {
      en: "James Legge",
      enUrl: "https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_2/The_Works_of_Mencius/chapter05",
    },
    original: "舜何人也？予何人也？有為者亦若是。",
    lang: "lzh",
    source: {
      ko: "『맹자』 등문공 상 1, 맹자가 인용한 안연의 말",
      en: "*Mencius* 3A.1, Yan Hui as quoted by Mencius",
    },
    year: -300,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90/%E6%BB%95%E6%96%87%E5%85%AC%E4%B8%8A",
    tags: ["challenge", "success"],
  },
  {
    id: 320,
    text: {
      ko: "적을 알고 나를 알면, 백 번 싸워도 위태롭지 않다.",
      en: "If you know the enemy and know yourself, you need not fear the result of a hundred battles.",
    },
    author: {
      ko: "손무",
      en: "Sun Tzu",
    },
    translator: {
      en: "Lionel Giles",
      enUrl: "https://www.gutenberg.org/cache/epub/132/pg132.txt",
    },
    original: "知彼知己，百戰不殆",
    lang: "lzh",
    source: {
      ko: "『손자병법』 모공편",
      en: "*The Art of War*, ch. 3",
    },
    year: -500,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%AD%AB%E5%AD%90%E5%85%B5%E6%B3%95",
    tags: ["preparation", "fear"],
  },
  {
    id: 321,
    text: {
      ko: "하늘의 뜻은 그늘진 풀을 가엾이 여기고, 사람들은 저물녘에 갠 하늘을 소중히 여긴다.",
      en: "Heaven's heart pities the grass that grows in hidden places; in the human world we prize the sky that clears at evening.",
    },
    author: {
      ko: "이상은",
      en: "Li Shangyin",
    },
    original: "天意怜幽草，人間重晚晴",
    lang: "lzh",
    source: {
      ko: "「저녁에 개다(晚晴)」",
      en: "\"Clearing at Evening\"",
    },
    year: 847,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E6%99%9A%E6%99%B4_(%E6%9D%8E%E5%95%86%E9%9A%B1)",
    tags: ["hope", "despair"],
  },
  {
    id: 322,
    text: {
      ko: "추위가 한번 뼛속까지 사무치지 않았다면, 어찌 매화 향기가 코를 찌르랴.",
      en: "If the cold had not once pierced to the bone, how could the plum blossom's fragrance strike us so?",
    },
    author: {
      ko: "황벽 희운",
      en: "Huangbo Xiyun",
    },
    original: "不是一翻寒徹骨。爭得梅花撲鼻香。",
    lang: "lzh",
    source: {
      ko: "『황벽단제선사 완릉록』의 끝, 대중에게 준 게송",
      en: "*Wanling Record* of Chan Master Huangbo, the verse at its close",
    },
    year: 857,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%BB%83%E6%AA%97%E6%96%B7%E9%9A%9B%E7%A6%AA%E5%B8%AB%E5%AE%9B%E9%99%B5%E9%8C%84",
    tags: ["despair", "perseverance"],
  },
  {
    id: 323,
    text: {
      ko: "십 년 동안 칼 한 자루를 갈았으나, 서릿발 같은 칼날을 아직 시험해 보지 못했다.",
      en: "For ten years I have been grinding a single sword; its frosty blade has never yet been tried.",
    },
    author: {
      ko: "가도",
      en: "Jia Dao",
    },
    original: "十年磨一劍，霜刃未曾試。",
    lang: "lzh",
    source: {
      ko: "「검객(劍客)」",
      en: "\"The Swordsman\"",
    },
    year: 815,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%8A%8D%E5%AE%A2_(%E8%B3%88%E5%B3%B6)",
    tags: ["preparation", "perseverance"],
  },
  {
    id: 324,
    text: {
      ko: "젊어서 배우기를 좋아하면 떠오르는 해의 볕과 같고, 장년에 좋아하면 한낮의 빛과 같고, 늙어서 좋아하면 촛불을 켠 밝음과 같다.",
      en: "To love learning in youth is like the light of the rising sun; in one's prime, like the light of midday; in old age, like the brightness of a lit candle.",
    },
    author: {
      ko: "사광",
      en: "Shi Kuang",
    },
    original: "少而好學，如日出之陽；壯而好學，如日中之光；老而好學，如炳燭之明。",
    lang: "lzh",
    source: {
      ko: "『설원』 권3 「건본」, 진 평공에게 한 대답",
      en: "*Shuoyuan* (Garden of Stories), ch. 3, his answer to Duke Ping of Jin",
    },
    year: -535,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E8%AA%AA%E8%8B%91/%E5%8D%B703",
    tags: ["preparation", "hope"],
  },
  {
    id: 325,
    text: {
      ko: "세 해를 날지 않았으나, 날면 하늘을 찌를 것이다. 세 해를 울지 않았으나, 울면 사람을 놀라게 할 것이다.",
      en: "Three years it has not flown, but when it flies it will soar to the sky; three years it has not sung, but when it sings it will startle the world.",
    },
    author: {
      ko: "초장왕",
      en: "King Zhuang of Chu",
    },
    original: "三年不蜚，蜚將沖天；三年不鳴，鳴將驚人。",
    lang: "lzh",
    source: {
      ko: "『사기』 권40 「초세가」, 신하 오거에게 한 대답",
      en: "*Records of the Grand Historian* 40, House of Chu, his answer to the minister Wu Ju",
    },
    year: -611,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7040",
    tags: ["preparation", "success"],
  },
  {
    id: 326,
    text: {
      ko: "산속의 도적을 깨뜨리기는 쉬워도, 마음속의 도적을 깨뜨리기는 어렵다.",
      en: "It is easy to defeat the bandits in the mountains, but hard to defeat the bandits in the mind.",
    },
    author: {
      ko: "왕양명",
      en: "Wang Yangming",
    },
    original: "破山中賊易，破心中賊難。",
    lang: "lzh",
    source: {
      ko: "양사덕과 설상겸에게 보낸 편지(정축년)",
      en: "Letter to Yang Shide and Xue Shangqian (dingchou year)",
    },
    kind: "letter",
    year: 1517,
    sourceUrl: "https://zh.wikisource.org/wiki/%E7%8E%8B%E9%99%BD%E6%98%8E%E9%9B%86/%E5%8D%B704",
    tags: ["challenge"],
  },
  {
    id: 327,
    text: {
      ko: "싸워라, 그러면 이길 것이다!",
      en: "Keep fighting, and you will prevail!",
    },
    author: {
      ko: "타라스 셰우첸코",
      en: "Taras Shevchenko",
    },
    original: "Борітеся — поборете",
    lang: "uk",
    source: {
      ko: "「캅카스(Кавказ)」, 1845년 11월 18일",
      en: "\"The Caucasus\" (Kavkaz), 18 November 1845",
    },
    year: 1845,
    sourceUrl: "https://uk.wikiquote.org/wiki/%D0%A2%D0%B0%D1%80%D0%B0%D1%81_%D0%A8%D0%B5%D0%B2%D1%87%D0%B5%D0%BD%D0%BA%D0%BE",
    cited: true,
    tags: ["challenge", "hope"],
  },
  {
    id: 328,
    text: {
      ko: "아니, 나는 눈물 사이로 웃고 싶다. 불행 한가운데서 노래 부르고 싶다. 희망이 없어도 희망하고 싶다. 나는 살고 싶다!",
      en: "No, I want to laugh through my tears, to sing songs in the midst of misfortune, to hope even without hope. I want to live!",
    },
    author: {
      ko: "레샤 우크라인카",
      en: "Lesya Ukrainka",
    },
    original: "Ні, я хочу крізь сльози сміятись, / Серед лиха співати пісні, / Без надії таки сподіватись, / Жити хочу!",
    lang: "uk",
    source: {
      ko: "「희망 없이 희망하노라(Contra spem spero!)」",
      en: "\"Contra spem spero!\" (Against Hope, I Hope)",
    },
    year: 1890,
    sourceUrl: "https://uk.wikiquote.org/wiki/%D0%9B%D0%B5%D1%81%D1%8F_%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%BA%D0%B0",
    cited: true,
    tags: ["despair", "hope"],
  },
  {
    id: 329,
    text: {
      ko: "별들이 켜진다면, 그것은 누군가에게 필요하기 때문이 아닌가?",
      en: "If the stars are being lit, then doesn't that mean someone needs it?",
    },
    author: {
      ko: "블라디미르 마야콥스키",
      en: "Vladimir Mayakovsky",
    },
    original: "Ведь, если звезды зажигают — / значит — это кому-нибудь нужно?",
    lang: "ru",
    source: {
      ko: "「들어 보세요!(Послушайте!)」",
      en: "\"Listen!\" (Poslushayte!)",
    },
    year: 1914,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%9F%D0%BE%D1%81%D0%BB%D1%83%D1%88%D0%B0%D0%B9%D1%82%D0%B5!_(%D0%9C%D0%B0%D1%8F%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9)",
    tags: ["meaning", "hope"],
  },
  {
    id: 330,
    text: {
      ko: "사람은 모든 것이 아름다워야 한다. 얼굴도, 옷도, 영혼도, 생각도.",
      en: "In a human being everything should be beautiful: the face, the clothes, the soul and the thoughts.",
    },
    author: {
      ko: "안톤 체호프",
      en: "Anton Chekhov",
    },
    original: "В человеке должно быть все прекрасно: и лицо, и одежда, и душа, и мысли.",
    lang: "ru",
    source: {
      ko: "희곡 『바냐 아저씨』 2막, 의사 아스트로프의 대사",
      en: "*Uncle Vanya*, act 2, spoken by the doctor Astrov",
    },
    year: 1897,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%94%D1%8F%D0%B4%D1%8F_%D0%92%D0%B0%D0%BD%D1%8F_(%D0%A7%D0%B5%D1%85%D0%BE%D0%B2)/%D0%94%D0%B5%D0%B9%D1%81%D1%82%D0%B2%D0%B8%D0%B5_%D0%B2%D1%82%D0%BE%D1%80%D0%BE%D0%B5",
    tags: ["meaning"],
  },
  {
    id: 331,
    text: {
      ko: "아는 이는 힘이 있다. 앎으로 늙은 마음도 젊어진다.",
      en: "Whoever has knowledge has power; through knowledge an old heart grows young.",
    },
    author: {
      ko: "피르다우시",
      en: "Ferdowsi",
    },
    original: "توانا بُوَد هر که دانا بُوَد / ز دانش، دل پیر، بُرنا بود",
    lang: "fa",
    source: {
      ko: "『샤나메(왕들의 책)』 첫머리",
      en: "*Shahnameh* (Book of Kings), opening section",
    },
    year: 1010,
    circa: true,
    sourceUrl: "https://ganjoor.net/ferdousi/shahname/aghaz/sh1",
    tags: ["preparation", "energy"],
  },
  {
    id: 332,
    text: {
      ko: "바라는 것은 소망만으로 얻어지지 않는다. 세상은 싸워서 얻는 것이다.",
      en: "What we seek is not attained by wishing; the world is taken by striving.",
    },
    author: {
      ko: "아흐마드 샤우키",
      en: "Ahmed Shawqi",
    },
    original: "وما نيل المطالب بالتمني ... ولكن تؤخذ الدنيا غِلابا",
    lang: "ar",
    source: {
      ko: "「내 마음에 물어보라(سلوا قلبي)」",
      en: "\"Ask My Heart\" (Salu Qalbi)",
    },
    year: 1914,
    circa: true,
    sourceUrl: "https://ar.wikisource.org/wiki/%D9%85%D8%AC%D9%84%D8%A9_%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9/%D8%A7%D9%84%D8%B9%D8%AF%D8%AF_691/%D9%87%D8%B2%D9%84._._.!",
    tags: ["challenge", "success"],
  },
  {
    id: 333,
    text: {
      ko: "사람은 아주아주 좁은 다리를 건너야 한다. 무엇보다 중요한 것은 조금도 겁먹지 않는 것이다.",
      en: "A person must cross a very, very narrow bridge, and the main thing of all is not to give way to fear at all.",
    },
    author: {
      ko: "브레슬로프의 나흐만",
      en: "Nachman of Breslov",
    },
    original: "האדם צריך לעבור על גשר צר מאד מאד, והכלל והעיקר שלא יתפחד כלל.",
    lang: "he",
    source: {
      ko: "『리쿠테이 모하란』 2부 48",
      en: "*Likutei Moharan*, part 2, 48",
    },
    year: 1808,
    circa: true,
    sourceUrl: "https://he.wikiquote.org/wiki/%D7%A0%D7%97%D7%9E%D7%9F_%D7%9E%D7%91%D7%A8%D7%A1%D7%9C%D7%91",
    cited: true,
    tags: ["fear"],
  },
  {
    id: 334,
    text: {
      ko: "하늘과 땅 사이에 났다는 이름을 얻었으니, 산과 강 앞에 무언가 이름을 남겨야 한다.",
      en: "Having gained the name of one who lives between heaven and earth, I must leave some name before the mountains and rivers.",
    },
    author: {
      ko: "응우옌꽁쯔",
      en: "Nguyễn Công Trứ",
    },
    original: "Đã mang tiếng ở trong trời đất, / Phải có danh gì với núi sông.",
    lang: "vi",
    source: {
      ko: "「과거 길에 스스로 읊다(Đi thi tự vịnh)」",
      en: "\"On My Way to the Examinations\" (Đi thi tự vịnh)",
    },
    year: 1815,
    circa: true,
    sourceUrl: "https://vi.wikisource.org/wiki/%C4%90i_thi_t%E1%BB%B1_v%E1%BB%8Bnh",
    tags: ["challenge", "success"],
  },
  {
    id: 335,
    text: {
      ko: "잘 간다고 달리지 말고, 못 간다고 쉬지 마라. 부디 그치지 말고 짧은 시간도 아껴 써라. 가다가 그만두면 아니 간 것만 못하다.",
      en: "Do not race because you are going well; do not rest because you are going badly. Never stop, and treasure each brief moment. To quit midway is worse than not to go.",
    },
    author: {
      ko: "김천택",
      en: "Kim Cheon-taek",
    },
    original: "잘 가노라 닷지 말며 못 가노라 쉬지 말라 / 브ᄃᆡ 긋지 말고 寸陰을 앗겻슬아 / 가다가 中止곳 ᄒᆞ면 안이 갈만 못ᄒᆞᆫ이라",
    lang: "ko",
    source: {
      ko: "시조 「잘 가노라 닷지 말며」",
      en: "Sijo, \"Do Not Race Because You Are Going Well\"",
    },
    year: 1728,
    circa: true,
    sourceUrl: "https://ko.wikisource.org/wiki/%EC%9E%98_%EA%B0%80%EB%85%B8%EB%9D%BC_%EB%8B%B7%EC%A7%80_%EB%A7%90%EB%A9%B0",
    tags: ["perseverance", "energy"],
  },
  {
    id: 336,
    text: {
      ko: "하늘은 사람 위에 사람을 만들지 않고, 사람 아래에 사람을 만들지 않는다.",
      en: "Heaven creates no person above another person, and no person below another person.",
    },
    author: {
      ko: "후쿠자와 유키치",
      en: "Fukuzawa Yukichi",
    },
    original: "天は人の上に人を造らず人の下に人を造らず",
    lang: "ja",
    source: {
      ko: "『학문의 권장』 초편, 첫 문장",
      en: "*An Encouragement of Learning* (Gakumon no susume), section 1, first sentence",
    },
    year: 1872,
    sourceUrl: "https://www.aozora.gr.jp/cards/000296/files/47061_29420.html",
    tags: ["freedom", "preparation"],
  },
  {
    id: 337,
    text: {
      ko: "산이 움직이는 날이 온다.",
      en: "The day when mountains move is coming.",
    },
    author: {
      ko: "요사노 아키코",
      en: "Yosano Akiko",
    },
    original: "山の動く日きたる",
    lang: "ja",
    source: {
      ko: "「산이 움직이는 날」(『세이토』 창간호, 1911)",
      en: "\"The Day the Mountains Move\" (first issue of *Seitō*, 1911)",
    },
    year: 1911,
    sourceUrl: "https://www.aozora.gr.jp/cards/000885/files/2557_15784.html",
    tags: ["hope", "challenge"],
  },
  {
    id: 338,
    text: {
      ko: "한창때는 거듭 오지 않고, 하루에 새벽은 두 번 있기 어렵다. 때를 놓치지 말고 힘써라. 세월은 사람을 기다리지 않는다.",
      en: "The prime of life does not come twice, and one day can hardly have two dawns. While there is time, strive on; the months and years wait for no one.",
    },
    author: {
      ko: "도연명",
      en: "Tao Yuanming",
    },
    original: "盛年不重來，一日難再晨。 及時當勉勵，歲月不待人。",
    lang: "lzh",
    source: {
      ko: "「잡시(雜詩)」 첫째 수",
      en: "\"Miscellaneous Poems,\" no. 1",
    },
    year: 414,
    circa: true,
    sourceUrl: "https://zh.wikisource.org/wiki/%E9%9B%9C%E8%A9%A9_(%E9%99%B6%E6%B7%B5%E6%98%8E)",
    tags: ["energy", "preparation"],
  },
  {
    id: 339,
    text: {
      ko: "우리에게 시간이 모자란 것이 아니라, 우리가 많은 시간을 잃어버린 것이다.",
      en: "It is not that we have a short space of time, but that we waste much of it.",
    },
    author: {
      ko: "세네카",
      en: "Seneca",
    },
    translator: {
      en: "John W. Basore",
      enUrl: "https://en.wikisource.org/wiki/On_the_shortness_of_life/Chapter_I",
    },
    original: "Non exiguum temporis habemus, sed multum perdidimus.",
    lang: "la",
    source: {
      ko: "『인생의 짧음에 대하여』 1장 3절",
      en: "*On the Shortness of Life* 1.3",
    },
    year: 49,
    circa: true,
    sourceUrl: "https://www.thelatinlibrary.com/sen/sen.brevita.shtml",
    tags: ["energy", "meaning"],
  },
  {
    id: 340,
    text: {
      ko: "행복은 자유에 있고, 자유는 용기에 있다고 여겨라.",
      en: "Judging happiness to be the fruit of freedom and freedom of valour.",
    },
    author: {
      ko: "페리클레스",
      en: "Pericles",
    },
    translator: {
      en: "Richard Crawley",
      enUrl: "https://www.gutenberg.org/cache/epub/7142/pg7142.txt",
    },
    original: "τὸ εὔδαιμον τὸ ἐλεύθερον, τὸ δ᾽ ἐλεύθερον τὸ εὔψυχον κρίναντες",
    lang: "grc",
    source: {
      ko: "투키디데스 『펠로폰네소스 전쟁사』 2권 43장, 전사자 추도 연설",
      en: "Thucydides, *The Peloponnesian War* 2.43, the Funeral Oration",
    },
    kind: "speech",
    year: -431,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0199%3Abook%3D2%3Achapter%3D43",
    tags: ["freedom", "fear"],
  },
  {
    id: 341,
    text: {
      ko: "모든 사람은 본디 알기를 바란다.",
      en: "All human beings by nature desire to know.",
    },
    author: {
      ko: "아리스토텔레스",
      en: "Aristotle",
    },
    original: "πάντες ἄνθρωποι τοῦ εἰδέναι ὀρέγονται φύσει.",
    lang: "grc",
    source: {
      ko: "『형이상학』 1권 1장, 첫 문장 (980a)",
      en: "*Metaphysics* 1.1, first sentence (980a)",
    },
    year: -340,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0051%3Abook%3D1%3Asection%3D980a",
    tags: ["passion", "meaning"],
  },
  {
    id: 342,
    text: {
      ko: "어떤 사람이 되고 싶은지 먼저 너 자신에게 말하라. 그런 다음 그에 맞게 할 일을 하라.",
      en: "First, say to yourself what you would be; and then do what you have to do.",
    },
    author: {
      ko: "에픽테토스",
      en: "Epictetus",
    },
    translator: {
      en: "Thomas Wentworth Higginson",
      enUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0237%3Atext%3Ddisc%3Abook%3D3%3Achapter%3D23",
    },
    original: "τίς εἶναι θέλεις, σαυτῷ πρῶτον εἰπέ: εἶθ᾽ οὕτως ποίει ἃ ποιεῖς.",
    lang: "grc",
    source: {
      ko: "『담화록』 3권 23장",
      en: "*Discourses* 3.23",
    },
    year: 108,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0235%3Atext%3Ddisc%3Abook%3D3%3Achapter%3D23",
    tags: ["preparation", "meaning"],
  },
  {
    id: 343,
    text: {
      ko: "가장 좋은 복수는 그와 같은 사람이 되지 않는 것이다.",
      en: "The best way of avenging thyself is not to become like the wrong-doer.",
    },
    author: {
      ko: "마르쿠스 아우렐리우스",
      en: "Marcus Aurelius",
    },
    translator: {
      en: "George Long",
      enUrl: "https://www.gutenberg.org/cache/epub/15877/pg15877.txt",
    },
    original: "Ἄριστος τρόπος τοῦ ἀμύνεσθαι τὸ μὴ ἐξομοιοῦσθαι.",
    lang: "grc",
    source: {
      ko: "『명상록』 6권 6",
      en: "*Meditations* 6.6",
    },
    year: 175,
    circa: true,
    sourceUrl: "https://el.wikisource.org/wiki/%CE%A4%CE%B1_%CE%B5%CE%B9%CF%82_%CE%B5%CE%B1%CF%85%CF%84%CF%8C%CE%BD/6",
    tags: ["freedom", "meaning"],
  },
  {
    id: 344,
    text: {
      ko: "힘을 내야 하네. 내일은 더 나을지도 모르네. 희망은 살아 있는 이들에게 있네.",
      en: "Take heart; perhaps tomorrow will be better. There is hope among the living.",
    },
    author: {
      ko: "테오크리토스",
      en: "Theocritus",
    },
    original: "θαρσεῖν χρὴ φίλε Βάττε: τάχ᾽ αὔριον ἔσσετ᾽ ἄμεινον. ἐλπίδες ἐν ζωοῖσιν",
    lang: "grc",
    source: {
      ko: "『목가』 4편 41~42행, 코리돈의 말",
      en: "*Idylls* 4.41–42, spoken by Corydon",
    },
    year: -270,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0228%3Atext%3DId.%3Apoem%3D4",
    tags: ["despair", "hope"],
  },
  {
    id: 345,
    text: {
      ko: "내게 설 자리를 달라. 그러면 지구를 움직이겠다.",
      en: "Give me a place to stand, and I will move the earth.",
    },
    author: {
      ko: "아르키메데스",
      en: "Archimedes",
    },
    original: "δῶς μοι πᾶ στῶ καὶ τὰν γᾶν κινάσω.",
    lang: "grc",
    source: {
      ko: "파포스 『수학 집성』 8권이 전하는 말",
      en: "Quoted by Pappus of Alexandria, *Synagoge* (Collection), book 8",
    },
    kind: "testimony",
    year: -250,
    circa: true,
    sourceUrl: "https://en.wikiquote.org/wiki/Archimedes",
    cited: true,
    tags: ["challenge", "energy"],
  },
  {
    id: 346,
    text: {
      ko: "바랄 수 없는 것을 바라지 않으면, 찾아내지 못할 것이다.",
      en: "If one does not hope for the unhoped-for, one will not find it.",
    },
    author: {
      ko: "헤라클레이토스",
      en: "Heraclitus",
    },
    original: "ἐὰν μὴ ἔλπηται ἀνέλπιστον, οὐκ ἐξευρήσει",
    lang: "grc",
    source: {
      ko: "단편 B18",
      en: "Fragment B18",
    },
    year: -500,
    circa: true,
    sourceUrl: "https://en.wikiquote.org/wiki/Heraclitus",
    cited: true,
    tags: ["hope", "challenge"],
  },
  {
    id: 347,
    text: {
      ko: "서재에 정원까지 있다면, 모자란 것은 아무것도 없을 것이다.",
      en: "If you have a garden in your library, nothing will be lacking.",
    },
    author: {
      ko: "키케로",
      en: "Cicero",
    },
    original: "si hortum in bibliotheca habes, deerit nihil.",
    lang: "la",
    source: {
      ko: "바로에게 보낸 편지, 『친구들에게 보낸 편지』 9권 4",
      en: "Letter to Varro, *Letters to Friends* 9.4",
    },
    kind: "letter",
    year: -46,
    sourceUrl: "https://www.thelatinlibrary.com/cicero/fam9.shtml",
    tags: ["meaning"],
  },
  {
    id: 348,
    text: {
      ko: "어려운 때에 평정한 마음을 지킬 것을 기억하라.",
      en: "Remember to keep a level mind when the way is steep.",
    },
    author: {
      ko: "호라티우스",
      en: "Horace",
    },
    original: "Aequam memento rebus in arduis / servare mentem",
    lang: "la",
    source: {
      ko: "『송가』 2권 3",
      en: "*Odes* 2.3",
    },
    year: -23,
    sourceUrl: "https://www.thelatinlibrary.com/horace/carm2.shtml",
    tags: ["challenge", "despair"],
  },
  {
    id: 349,
    text: {
      ko: "작은 불씨 하나에 큰 불길이 뒤따른다.",
      en: "A little spark is followed by great flame.",
    },
    author: {
      ko: "단테 알리기에리",
      en: "Dante Alighieri",
    },
    translator: {
      en: "Henry Wadsworth Longfellow",
      enUrl: "https://www.gutenberg.org/cache/epub/1004/pg1004.txt",
    },
    original: "Poca favilla gran fiamma seconda",
    lang: "it",
    source: {
      ko: "『신곡』 천국편 1곡 34행",
      en: "*Divine Comedy*, Paradiso 1.34",
    },
    year: 1320,
    circa: true,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1012/pg1012.txt",
    tags: ["energy", "hope"],
  },
  {
    id: 350,
    text: {
      ko: "스승을 뛰어넘지 못하는 제자는 딱한 제자다.",
      en: "He is a poor disciple who does not excel his master.",
    },
    author: {
      ko: "레오나르도 다 빈치",
      en: "Leonardo da Vinci",
    },
    translator: {
      en: "Jean Paul Richter",
      enUrl: "https://www.gutenberg.org/cache/epub/5000/pg5000.txt",
    },
    original: "Tristo è quel discepolo che non avanza il suo maestro.",
    lang: "it",
    source: {
      ko: "수기, 포스터 코덱스 III",
      en: "Notebooks, Codex Forster III",
    },
    kind: "diary",
    year: 1493,
    circa: true,
    sourceUrl: "https://it.wikiquote.org/wiki/Leonardo_da_Vinci",
    cited: true,
    tags: ["challenge", "success"],
  },
  {
    id: 351,
    text: {
      ko: "많이 읽고 많이 다니는 사람은 많이 보고 많이 안다.",
      en: "He who reads much and travels much sees and knows a great deal.",
    },
    author: {
      ko: "미겔 데 세르반테스",
      en: "Miguel de Cervantes",
    },
    translator: {
      en: "John Ormsby",
      enUrl: "https://www.gutenberg.org/cache/epub/996/pg996.txt",
    },
    original: "el que lee mucho y anda mucho, vee mucho y sabe mucho",
    lang: "es",
    source: {
      ko: "『돈키호테』 2부 25장, 돈키호테의 말",
      en: "*Don Quixote*, part 2, ch. 25, spoken by Don Quixote",
    },
    year: 1615,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2000/pg2000.txt",
    tags: ["preparation", "energy"],
  },
  {
    id: 352,
    text: {
      ko: "오늘은 언제나 아직이다.",
      en: "Today is always still.",
    },
    author: {
      ko: "안토니오 마차도",
      en: "Antonio Machado",
    },
    original: "Hoy es siempre todavía.",
    lang: "es",
    source: {
      ko: "『새로운 노래』, 「격언과 노래」 8",
      en: "*New Songs* (Nuevas canciones), \"Proverbs and Songs\" 8",
    },
    year: 1924,
    sourceUrl: "https://es.wikiquote.org/wiki/Antonio_Machado",
    cited: true,
    tags: ["hope", "energy"],
  },
  {
    id: 353,
    text: {
      ko: "삶에서는 규칙적이고 시민처럼 평범하라. 그래야 작품에서 거세고 독창적일 수 있다.",
      en: "Be regular in your life and ordinary like a bourgeois, so that you may be violent and original in your works.",
    },
    author: {
      ko: "귀스타브 플로베르",
      en: "Gustave Flaubert",
    },
    original: "soyez réglé dans votre vie et ordinaire comme un bourgeois, afin d’être violent et original dans vos œuvres.",
    lang: "fr",
    source: {
      ko: "테넌트 부인에게 보낸 편지, 1876년 12월 25일",
      en: "Letter to Madame Tennant, 25 December 1876",
    },
    kind: "letter",
    year: 1876,
    sourceUrl: "https://fr.wikisource.org/wiki/Correspondance_de_Gustave_Flaubert/Tome_7/1628",
    tags: ["passion", "preparation"],
  },
  {
    id: 354,
    text: {
      ko: "내 직업이자 내 기술은, 사는 것이다.",
      en: "My trade and art is to live.",
    },
    author: {
      ko: "미셸 드 몽테뉴",
      en: "Michel de Montaigne",
    },
    translator: {
      en: "Charles Cotton",
      enUrl: "https://www.gutenberg.org/cache/epub/3600/pg3600.txt",
    },
    original: "Mon mestier et mon art, c’est vivre.",
    lang: "fr",
    source: {
      ko: "『수상록』 2권 6장 「연습에 대하여」",
      en: "*Essays* 2.6, \"Use Makes Perfect\"",
    },
    year: 1590,
    circa: true,
    sourceUrl: "https://fr.wikisource.org/wiki/Essais/Livre_II/Chapitre_6",
    tags: ["meaning", "passion"],
  },
  {
    id: 355,
    text: {
      ko: "마음에는 이성이 알지 못하는 저만의 까닭이 있다.",
      en: "The heart has its reasons, which reason does not know.",
    },
    author: {
      ko: "블레즈 파스칼",
      en: "Blaise Pascal",
    },
    translator: {
      en: "William Finlayson Trotter",
      enUrl: "https://www.gutenberg.org/cache/epub/18269/pg18269.txt",
    },
    original: "Le cœur a ses raisons que la raison ne connaît point.",
    lang: "fr",
    source: {
      ko: "『팡세』 단장 277 (브룅슈빅판)",
      en: "*Pensées* 277 (Brunschvicg)",
    },
    year: 1670,
    sourceUrl: "https://fr.wikiquote.org/wiki/Blaise_Pascal",
    cited: true,
    tags: ["passion", "meaning"],
  },
  {
    id: 356,
    text: {
      ko: "목적지를 모르는 사람은 길을 가질 수 없다. 평생 같은 동그라미를 맴돌게 된다.",
      en: "Whoever does not know the goal cannot have the way, and will trot around the same circle all life long.",
    },
    author: {
      ko: "크리스티안 모르겐슈테른",
      en: "Christian Morgenstern",
    },
    original: "Wer vom Ziel nicht weiß, / kann den Weg nicht haben, / wird im selben Kreis / all sein Leben traben.",
    lang: "de",
    source: {
      ko: "『우리는 길을 찾았다』(1914) 40쪽",
      en: "*Wir fanden einen Pfad* (We Found a Path, 1914), p. 40",
    },
    year: 1914,
    sourceUrl: "https://de.wikiquote.org/wiki/Christian_Morgenstern",
    cited: true,
    tags: ["preparation", "meaning"],
  },
  {
    id: 357,
    text: {
      ko: "이제부터 나는 행운을 바라지 않는다. 나 자신이 행운이다.",
      en: "Henceforth I ask not good-fortune, I myself am good-fortune.",
    },
    author: {
      ko: "월트 휘트먼",
      en: "Walt Whitman",
    },
    original: "Henceforth I ask not good-fortune, I myself am good-fortune",
    lang: "en",
    source: {
      ko: "『풀잎』 「열린 길의 노래」 1",
      en: "*Leaves of Grass*, \"Song of the Open Road,\" 1",
    },
    year: 1856,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1322/pg1322.txt",
    tags: ["freedom", "energy"],
  },
  {
    id: 358,
    text: {
      ko: "자주, 오래 생각할수록 늘 새롭고 더 큰 감탄과 경외로 마음을 채우는 것이 둘 있다. 내 머리 위의 별이 빛나는 하늘과 내 안의 도덕 법칙이다.",
      en: "Two things fill the mind with ever new and increasing admiration and awe, the oftener and the more steadily we reflect on them: the starry heavens above and the moral law within.",
    },
    author: {
      ko: "임마누엘 칸트",
      en: "Immanuel Kant",
    },
    translator: {
      en: "Thomas Kingsmill Abbott",
      enUrl: "https://www.gutenberg.org/cache/epub/5683/pg5683.txt",
    },
    original: "Zwei Dinge erfüllen das Gemüt mit immer neuer und zunehmender Bewunderung und Ehrfurcht, je öfter und anhaltender sich das Nachdenken damit beschäftigt: Der bestirnte Himmel über mir, und das moralische Gesetz in mir.",
    lang: "de",
    source: {
      ko: "『실천이성비판』 맺음말",
      en: "*Critique of Practical Reason*, Conclusion",
    },
    year: 1788,
    sourceUrl: "https://de.wikiquote.org/wiki/Immanuel_Kant",
    cited: true,
    tags: ["meaning"],
  },
  {
    id: 359,
    text: {
      ko: "벗을 얻는 유일한 길은 스스로 벗이 되는 것이다.",
      en: "the only way to have a friend is to be one.",
    },
    author: {
      ko: "랠프 월도 에머슨",
      en: "Ralph Waldo Emerson",
    },
    original: "the only way to have a friend is to be one.",
    lang: "en",
    source: {
      ko: "『에세이 1집』 「우정」",
      en: "*Essays: First Series*, \"Friendship\"",
    },
    year: 1841,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2944/pg2944.txt",
    tags: ["challenge", "meaning"],
  },
  {
    id: 360,
    text: {
      ko: "할 수 있다는 증거는 하나뿐이다. 하는 것이다.",
      en: "For ability there is only one proof: doing.",
    },
    author: {
      ko: "마리 폰 에브너에셴바흐",
      en: "Marie von Ebner-Eschenbach",
    },
    original: "Für das Können gibt es nur einen Beweis: das Tun",
    lang: "de",
    source: {
      ko: "『아포리즘』",
      en: "*Aphorisms* (Aphorismen)",
    },
    year: 1880,
    sourceUrl: "https://de.wikiquote.org/wiki/Marie_von_Ebner-Eschenbach",
    cited: true,
    tags: ["energy", "success"],
  },
  {
    id: 361,
    text: {
      ko: "덕 앞에 신들은 땀을 놓았다. 거기 이르는 길은 멀고 가파르며 처음에는 거칠다. 그러나 꼭대기에 닿으면, 그때는 쉬워진다.",
      en: "Before virtue the gods have placed sweat. The road to her is long and steep, and rough at first; but when you reach the top, then she is easy.",
    },
    author: {
      ko: "헤시오도스",
      en: "Hesiod",
    },
    original: "τῆς δ᾽ ἀρετῆς ἱδρῶτα θεοὶ προπάροιθεν ἔθηκαν / ἀθάνατοι: μακρὸς δὲ καὶ ὄρθιος οἶμος ἐς αὐτὴν / καὶ τρηχὺς τὸ πρῶτον: ἐπὴν δ᾽ εἰς ἄκρον ἵκηται, / ῥηιδίη δὴ ἔπειτα πέλει",
    lang: "grc",
    source: {
      ko: "『일과 날』 289~292행",
      en: "*Works and Days* 289–292",
    },
    year: -700,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0131%3Acard%3D286",
    tags: ["perseverance", "challenge"],
  },
  {
    id: 362,
    text: {
      ko: "내가 나를 아낀다. 외로울수록, 벗이 없을수록, 기댈 데가 없을수록, 나는 더욱 나 자신을 존중할 것이다.",
      en: "I care for myself. The more solitary, the more friendless, the more unsustained I am, the more I will respect myself.",
    },
    author: {
      ko: "샬럿 브론테",
      en: "Charlotte Brontë",
    },
    original: "I care for myself. The more solitary, the more friendless, the more unsustained I am, the more I will respect myself.",
    lang: "en",
    source: {
      ko: "『제인 에어』 27장, 제인의 속말",
      en: "*Jane Eyre*, ch. 27, Jane's inner voice",
    },
    year: 1847,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1260/pg1260.txt",
    tags: ["freedom", "despair"],
  },
  {
    id: 363,
    text: {
      ko: "지성의 목소리는 나지막하지만, 귀 기울이게 할 때까지 쉬지 않는다.",
      en: "The voice of the intellect is quiet, but it does not rest until it has gained a hearing.",
    },
    author: {
      ko: "지그문트 프로이트",
      en: "Sigmund Freud",
    },
    original: "die Stimme des Intellekts ist leise, aber sie ruht nicht, ehe sie sich Gehör geschafft hat.",
    lang: "de",
    source: {
      ko: "『환상의 미래』 10장",
      en: "*The Future of an Illusion*, ch. 10",
    },
    year: 1927,
    sourceUrl: "https://de.wikiquote.org/wiki/Sigmund_Freud",
    cited: true,
    tags: ["perseverance", "hope"],
  },
  {
    id: 364,
    text: {
      ko: "그 누구도, 내가 그를 미워하게 만들어 내 영혼을 옹졸하고 비천하게 만들도록 두지 않으리라.",
      en: "I would permit no man, no matter what his colour might be, to narrow and degrade my soul by making me hate him.",
    },
    author: {
      ko: "부커 T. 워싱턴",
      en: "Booker T. Washington",
    },
    original: "I would permit no man, no matter what his colour might be, to narrow and degrade my soul by making me hate him.",
    lang: "en",
    source: {
      ko: "『노예의 굴레를 벗고』 11장",
      en: "*Up from Slavery*, ch. 11",
    },
    year: 1901,
    sourceUrl: "https://www.gutenberg.org/cache/epub/2376/pg2376.txt",
    tags: ["freedom", "challenge"],
  },
  {
    id: 365,
    text: {
      ko: "풀의 눈부심, 꽃의 영광이 있던 그 시간을 무엇도 되돌려 줄 수 없다 해도, 우리는 슬퍼하지 않고, 오히려 뒤에 남은 것에서 힘을 찾으리라.",
      en: "Though nothing can bring back the hour / Of splendour in the grass, of glory in the flower; / We will grieve not, rather find / Strength in what remains behind.",
    },
    author: {
      ko: "윌리엄 워즈워스",
      en: "William Wordsworth",
    },
    original: "Though nothing can bring back the hour / Of splendour in the grass, of glory in the flower; / We will grieve not, rather find / Strength in what remains behind",
    lang: "en",
    source: {
      ko: "「어린 시절을 회상하고 영생불멸을 깨닫는 노래(송시)」",
      en: "\"Ode: Intimations of Immortality from Recollections of Early Childhood\"",
    },
    year: 1807,
    sourceUrl: "https://www.gutenberg.org/cache/epub/8824/pg8824.txt",
    tags: ["despair", "hope"],
  },
  {
    id: 366,
    text: {
      ko: "사랑으로만, 오직 사랑으로만 삶은 지탱되고 움직인다.",
      en: "Only by it, only by love is life held together and moved.",
    },
    author: {
      ko: "이반 투르게네프",
      en: "Ivan Turgenev",
    },
    original: "Только ею, только любовью держится и движется жизнь.",
    lang: "ru",
    source: {
      ko: "산문시 「참새」, 1878년 4월",
      en: "Prose poem \"The Sparrow,\" April 1878",
    },
    year: 1878,
    sourceUrl: "https://ru.wikisource.org/wiki/%D0%92%D0%BE%D1%80%D0%BE%D0%B1%D0%B5%D0%B9_(%D0%A2%D1%83%D1%80%D0%B3%D0%B5%D0%BD%D0%B5%D0%B2)",
    tags: ["meaning", "fear"],
  },
  {
    id: 367,
    text: {
      ko: "자연의 법칙에 어긋나지 않는다면, 참이기에는 너무 놀라운 것이란 없다.",
      en: "Nothing is too wonderful to be true, if it be consistent with the laws of nature.",
    },
    author: {
      ko: "마이클 패러데이",
      en: "Michael Faraday",
    },
    original: "Nothing is too wonderful to be true, if it be consistent with the laws of nature",
    lang: "en",
    source: {
      ko: "실험 일지 10040번, 1849년 3월 19일",
      en: "Laboratory journal, entry 10,040, 19 March 1849",
    },
    kind: "diary",
    year: 1849,
    sourceUrl: "https://en.wikiquote.org/wiki/Michael_Faraday",
    cited: true,
    tags: ["passion", "hope"],
  },
  {
    id: 368,
    text: {
      ko: "재능은 고요 속에서 자라고, 인격은 세상의 물결 속에서 자란다.",
      en: "A talent is formed in stillness, a character in the stream of the world.",
    },
    author: {
      ko: "요한 볼프강 폰 괴테",
      en: "Johann Wolfgang von Goethe",
    },
    original: "Es bildet ein Talent sich in der Stille, ein Charakter in dem Strom der Welt.",
    lang: "de",
    source: {
      ko: "희곡 『토르콰토 타소』 1막 2장, 레오노레의 대사",
      en: "*Torquato Tasso*, act 1, scene 2, spoken by Leonore",
    },
    year: 1790,
    sourceUrl: "https://de.wikiquote.org/wiki/Johann_Wolfgang_von_Goethe",
    cited: true,
    tags: ["preparation", "challenge"],
  },
  {
    id: 369,
    text: {
      ko: "있는 그대로의 우리가 되는 것, 그리고 될 수 있는 우리가 되는 것, 그것이 삶의 유일한 목적이다.",
      en: "To be what we are, and to become what we are capable of becoming, is the only end of life.",
    },
    author: {
      ko: "로버트 루이스 스티븐슨",
      en: "Robert Louis Stevenson",
    },
    original: "To be what we are, and to become what we are capable of becoming, is the only end of life.",
    lang: "en",
    source: {
      ko: "『사람과 책에 대한 친근한 연구』 「헨리 데이비드 소로」",
      en: "*Familiar Studies of Men and Books*, \"Henry David Thoreau\"",
    },
    year: 1880,
    sourceUrl: "https://www.gutenberg.org/cache/epub/425/pg425.txt",
    tags: ["meaning", "freedom"],
  },
  {
    id: 370,
    text: {
      ko: "사람은 고난을 겪으며 배운다.",
      en: "Man by Suffering shall Learn.",
    },
    author: {
      ko: "아이스킬로스",
      en: "Aeschylus",
    },
    translator: {
      en: "Gilbert Murray",
      enUrl: "https://www.gutenberg.org/cache/epub/14417/pg14417.txt",
    },
    original: "πάθει μάθος",
    lang: "grc",
    source: {
      ko: "『아가멤논』 177행, 장로들의 합창",
      en: "*Agamemnon* 177, the chorus of elders",
    },
    year: -458,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0003%3Acard%3D176",
    tags: ["despair", "perseverance"],
  },
  {
    id: 371,
    text: {
      ko: "세상에 웃음과 좋은 기분만큼 막을 길 없이 옮는 것은 없다.",
      en: "there is nothing in the world so irresistibly contagious as laughter and good-humour.",
    },
    author: {
      ko: "찰스 디킨스",
      en: "Charles Dickens",
    },
    original: "there is nothing in the world so irresistibly contagious as laughter and good-humour.",
    lang: "en",
    source: {
      ko: "『크리스마스 캐럴』 3절",
      en: "*A Christmas Carol*, Stave Three",
    },
    year: 1843,
    sourceUrl: "https://www.gutenberg.org/cache/epub/46/pg46.txt",
    tags: ["energy", "hope"],
  },
  {
    id: 372,
    text: {
      ko: "땅은 하늘로 가득하고, 흔한 떨기나무마다 신으로 불타고 있다. 그러나 보는 이만이 신발을 벗는다.",
      en: "Earth’s crammed with heaven, / And every common bush afire with God: / But only he who sees, takes off his shoes.",
    },
    author: {
      ko: "엘리자베스 배럿 브라우닝",
      en: "Elizabeth Barrett Browning",
    },
    original: "Earth’s crammed with heaven, / And every common bush afire with God: / But only he who sees, takes off his shoes",
    lang: "en",
    source: {
      ko: "『오로라 리』 7권",
      en: "*Aurora Leigh*, book 7",
    },
    year: 1856,
    sourceUrl: "https://www.gutenberg.org/cache/epub/56621/pg56621.txt",
    tags: ["meaning"],
  },
  {
    id: 373,
    text: {
      ko: "네가 어떤 사람인지 배우고, 그런 사람이 되어라.",
      en: "Learn what you are, and become it.",
    },
    author: {
      ko: "핀다로스",
      en: "Pindar",
    },
    original: "γένοι᾽ οἷος ἐσσὶ μαθών",
    lang: "grc",
    source: {
      ko: "『피티아 송가』 2번 72행",
      en: "*Pythian Odes* 2.72",
    },
    year: -470,
    circa: true,
    sourceUrl: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0161%3Abook%3DP.%3Apoem%3D2",
    tags: ["meaning", "freedom"],
  },
  {
    id: 374,
    text: {
      ko: "운명은 우연의 문제가 아니라 선택의 문제다. 기다릴 것이 아니라 이루어 낼 것이다.",
      en: "Destiny is not a matter of chance; it is a matter of choice. It is not a thing to be waited for; it is a thing to be achieved.",
    },
    author: {
      ko: "윌리엄 제닝스 브라이언",
      en: "William Jennings Bryan",
    },
    original: "Destiny is not a matter of chance; it is a matter of choice. It is not a thing to be waited for; it is a thing to be achieved.",
    lang: "en",
    source: {
      ko: "연설 「미국의 사명」, 1899년 2월 22일 워싱턴",
      en: "\"America's Mission,\" speech in Washington, D.C., 22 February 1899",
    },
    kind: "speech",
    year: 1899,
    sourceUrl: "https://en.wikiquote.org/wiki/William_Jennings_Bryan",
    cited: true,
    tags: ["challenge", "freedom"],
  },
  {
    id: 375,
    text: {
      ko: "배움에는 끝이 없다.",
      en: "There is no end to learning.",
    },
    author: {
      ko: "로베르트 슈만",
      en: "Robert Schumann",
    },
    original: "Es ist des Lernens kein Ende.",
    lang: "de",
    source: {
      ko: "『음악의 집과 삶의 규칙』",
      en: "*Musical House-Rules and Life-Maxims* (Musikalische Haus- und Lebensregeln)",
    },
    year: 1850,
    sourceUrl: "https://de.wikiquote.org/wiki/Robert_Schumann",
    cited: true,
    tags: ["preparation", "perseverance"],
  },
  {
    id: 376,
    text: {
      ko: "우리 가운데 누구도 평생 잔잔한 물 위에만 있으리라 기대하지 않는다.",
      en: "We none of us expect to be in smooth water all our days.",
    },
    author: {
      ko: "제인 오스틴",
      en: "Jane Austen",
    },
    original: "We none of us expect to be in smooth water all our days.",
    lang: "en",
    source: {
      ko: "『설득』 8장, 크로프트 부인의 말",
      en: "*Persuasion*, ch. 8, spoken by Mrs. Croft",
    },
    year: 1817,
    sourceUrl: "https://www.gutenberg.org/cache/epub/105/pg105.txt",
    tags: ["challenge", "fear"],
  },
  {
    id: 377,
    text: {
      ko: "하루의 질을 바꾸는 것, 그것이 가장 높은 예술이다.",
      en: "To affect the quality of the day, that is the highest of arts.",
    },
    author: {
      ko: "헨리 데이비드 소로",
      en: "Henry David Thoreau",
    },
    original: "To affect the quality of the day, that is the highest of arts.",
    lang: "en",
    source: {
      ko: "『월든』 2장 「나는 어디서, 무엇을 위해 살았는가」",
      en: "*Walden*, ch. 2, \"Where I Lived, and What I Lived For\"",
    },
    year: 1854,
    sourceUrl: "https://www.gutenberg.org/cache/epub/205/pg205.txt",
    tags: ["meaning", "energy"],
  },
  {
    id: 378,
    text: {
      ko: "우리 마음이 준비되었다면, 모든 것이 준비된 것이다.",
      en: "All things are ready, if our minds be so.",
    },
    author: {
      ko: "윌리엄 셰익스피어",
      en: "William Shakespeare",
    },
    original: "All things are ready, if our minds be so.",
    lang: "en",
    source: {
      ko: "『헨리 5세』 4막 3장, 헨리 왕의 대사",
      en: "*Henry V*, act 4, scene 3, spoken by King Henry",
    },
    year: 1599,
    sourceUrl: "https://www.gutenberg.org/cache/epub/1521/pg1521.txt",
    tags: ["preparation", "fear"],
  },
  {
    id: 379,
    text: {
      ko: "용기는 평화를 내주는 대가로 삶이 요구하는 값이다.",
      en: "Courage is the price that Life exacts for granting peace.",
    },
    author: {
      ko: "아멜리아 이어하트",
      en: "Amelia Earhart",
    },
    original: "Courage is the price that Life exacts for granting peace.",
    lang: "en",
    source: {
      ko: "시 「용기」",
      en: "Poem, \"Courage\"",
    },
    year: 1928,
    circa: true,
    sourceUrl: "https://en.wikiquote.org/wiki/Amelia_Earhart",
    cited: true,
    tags: ["fear", "freedom"],
  },
  {
    id: 380,
    text: {
      ko: "나는 나를 속여 스스로를 혐오하느니, 남들의 비웃음을 살지라도 나 자신에게 진실하고 싶다.",
      en: "I prefer to be true to myself, even at the hazard of incurring the ridicule of others, rather than to be false, and incur my own abhorrence.",
    },
    author: {
      ko: "프레더릭 더글러스",
      en: "Frederick Douglass",
    },
    original: "I prefer to be true to myself, even at the hazard of incurring the ridicule of others, rather than to be false, and incur my own abhorrence.",
    lang: "en",
    source: {
      ko: "『미국 노예, 프레더릭 더글러스의 삶에 관한 이야기』 5장",
      en: "*Narrative of the Life of Frederick Douglass*, ch. 5",
    },
    year: 1845,
    sourceUrl: "https://www.gutenberg.org/cache/epub/23/pg23.txt",
    tags: ["freedom", "fear"],
  },
  {
    id: 381,
    text: {
      ko: "시월이 있는 세상에 살고 있어서 정말 기뻐요.",
      en: "I’m so glad I live in a world where there are Octobers.",
    },
    author: {
      ko: "루시 모드 몽고메리",
      en: "L. M. Montgomery",
    },
    original: "I’m so glad I live in a world where there are Octobers.",
    lang: "en",
    source: {
      ko: "『빨간 머리 앤』 16장, 앤의 말",
      en: "*Anne of Green Gables*, ch. 16, spoken by Anne",
    },
    year: 1908,
    sourceUrl: "https://www.gutenberg.org/cache/epub/45/pg45.txt",
    tags: ["energy", "hope"],
  },
  {
    id: 382,
    text: {
      ko: "천사들이 날 수 있는 것은 스스로를 가볍게 여길 줄 알기 때문이다.",
      en: "Angels can fly because they can take themselves lightly.",
    },
    author: {
      ko: "G. K. 체스터턴",
      en: "G. K. Chesterton",
    },
    original: "Angels can fly because they can take themselves lightly.",
    lang: "en",
    source: {
      ko: "『정통』 7장 「영원한 혁명」",
      en: "*Orthodoxy*, ch. 7, \"The Eternal Revolution\"",
    },
    year: 1908,
    sourceUrl: "https://www.gutenberg.org/cache/epub/16769/pg16769.txt",
    tags: ["freedom"],
  },
  {
    id: 383,
    text: {
      ko: "아름다움을 위해 가진 것을 모두 써라. 그것을 사고, 결코 값을 헤아리지 마라.",
      en: "Spend all you have for loveliness, / Buy it and never count the cost.",
    },
    author: {
      ko: "세라 티즈데일",
      en: "Sara Teasdale",
    },
    original: "Spend all you have for loveliness, / Buy it and never count the cost",
    lang: "en",
    source: {
      ko: "『사랑의 노래』 「맞바꿈(Barter)」",
      en: "*Love Songs*, \"Barter\"",
    },
    year: 1917,
    sourceUrl: "https://www.gutenberg.org/cache/epub/442/pg442.txt",
    tags: ["passion", "energy"],
  },
  {
    id: 384,
    text: {
      ko: "우리의 처지가 새로우니, 우리는 새롭게 생각하고 새롭게 행동해야 한다.",
      en: "As our case is new, so we must think anew, and act anew.",
    },
    author: {
      ko: "에이브러햄 링컨",
      en: "Abraham Lincoln",
    },
    original: "As our case is new, so we must think anew, and act anew.",
    lang: "en",
    source: {
      ko: "의회에 보낸 연례 교서, 1862년 12월 1일",
      en: "Annual Message to Congress, 1 December 1862",
    },
    kind: "speech",
    year: 1862,
    sourceUrl: "https://en.wikiquote.org/wiki/Abraham_Lincoln",
    cited: true,
    tags: ["challenge", "energy"],
  },
  {
    id: 385,
    text: {
      ko: "자연과 함께 걸을 때마다 사람은 구한 것보다 훨씬 많은 것을 받는다.",
      en: "in every walk with Nature one receives far more than he seeks.",
    },
    author: {
      ko: "존 뮤어",
      en: "John Muir",
    },
    original: "in every walk with Nature one receives far more than he seeks.",
    lang: "en",
    source: {
      ko: "『가파른 산길(Steep Trails)』 9장",
      en: "*Steep Trails*, ch. 9",
    },
    year: 1918,
    sourceUrl: "https://www.gutenberg.org/cache/epub/326/pg326.txt",
    tags: ["energy", "meaning"],
  },
  {
    id: 386,
    text: {
      ko: "서두를 필요 없다. 반짝일 필요 없다. 자기 자신 말고는 그 누구도 될 필요 없다.",
      en: "No need to hurry. No need to sparkle. No need to be anybody but oneself.",
    },
    author: {
      ko: "버지니아 울프",
      en: "Virginia Woolf",
    },
    original: "No need to hurry. No need to sparkle. No need to be anybody but oneself.",
    lang: "en",
    source: {
      ko: "『자기만의 방』 1장",
      en: "*A Room of One's Own*, ch. 1",
    },
    year: 1929,
    sourceUrl: "https://en.wikiquote.org/wiki/Virginia_Woolf",
    cited: true,
    tags: ["freedom", "meaning"],
  },
];
