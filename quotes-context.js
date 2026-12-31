/* 문맥 해설 — 출처 쪽지의 「이 문장이 나온 자리」. (스테이징 실험, 2026-10-16)
 *
 * 명언이 나온 자리를 짧게 이야기한다: 누가, 언제, 어떤 처지에서, 무엇에 이어 이 말을 했는지.
 * 말투는 책의 저자가 독자에게 건네듯 — 배움으로 가는 길을 가리키는 쪽으로(반말 평서체).
 * 사실은 정확하게, 해석은 조금 들어가도 된다. 실시간 AI 생성이 아니라 미리 쓰고 대조해서 싣는다.
 * 베트남어 화면은 영어를 보여 준다. 영어는 책 제목을 *별표* 로 감싼다(쪽지에서 기울임).
 * 기준은 QUOTE_STANDARDS.md 「문맥 해설」. */
const QUOTES_CONTEXT = {
  3: {
    ko: "프랭클린은 25년 동안 「가난한 리처드」라는 가짜 이름으로 해마다 달력을 냈고, 그 귀퉁이마다 짧은 격언을 실었다. 마지막 해인 1758년 머리말에서, 그는 경매장에 모인 사람들 앞에서 에이브러햄 영감이 그 격언들을 줄줄이 엮어 연설하는 장면을 지어냈다. 이 문장도 그 연설 속에 있다. 이 머리말은 『부자가 되는 길』이라는 이름으로 따로 퍼져 나갔다.",
    en: "For twenty-five years Franklin published an almanac every year under a made-up name, \"Poor Richard,\" filling its margins with short sayings. In the preface to the last one, in 1758, he invented a scene: an old man, Father Abraham, standing before a crowd at an auction and stringing those sayings together into a speech. This line is part of it. The preface went on to travel on its own as *The Way to Wealth*.",
  },
  4: {
    ko: "『도덕경』 64장은 일이 커지기 전에 다스리라는 이야기를 한다. 이 문장 바로 앞에 「아름드리나무도 털끝 같은 싹에서 자라고, 아홉 층 누대도 한 줌 흙을 쌓아 올린 것이다」가 놓여 있다. 크고 먼 것일수록 작고 가까운 데서 시작한다는 것이다. 오천 자 남짓한 짧은 책이니, 한 장씩 천천히 걸어 보기 좋다.",
    en: "Chapter 64 of the *Tao Te Ching* is about dealing with things before they grow. Just before this line it says: \"The tree that fills a man's arms grew from a tiny sprout; the tower of nine storeys rose from a heap of earth.\" The greater and farther the goal, the smaller and nearer the place it begins. The book is barely five thousand characters long — good for walking through one chapter at a time.",
  },
  6: {
    ko: "2005년 스탠퍼드대 졸업식에서 잡스는 「세 가지 이야기」를 들려주었다. 이 문장은 두 번째, 사랑과 상실에 관한 이야기 끝에 나온다. 서른 살에 자기가 세운 애플에서 쫓겨났지만, 그래도 여전히 자기 일을 사랑하고 있다는 걸 알았기에 다시 시작할 수 있었다는 이야기다. 그는 이렇게 덧붙였다. 「아직 찾지 못했다면 계속 찾아라. 안주하지 마라.」",
    en: "At Stanford's 2005 commencement Jobs told \"three stories.\" This line closes the second, about love and loss. At thirty he was fired from Apple, the company he had started, but he found he still loved what he did — and that was what let him begin again. Then he added: \"If you haven't found it yet, keep looking. Don't settle.\"",
  },
  21: {
    ko: "1955년 4월, 아인슈타인이 세상을 떠나자 잡지 『라이프』는 그를 추모하는 기사를 실었다. 생전에 그를 만났던 『라이프』의 윌리엄 밀러가 그때 들은 말을 옮겨 적은 것이 이 문장이다. 아인슈타인의 말이라며 떠도는 글은 많지만, 이처럼 언제 누가 들었는지가 남아 있는 말은 드물다. 그래서 이 책에 실을 수 있었다.",
    en: "When Einstein died in April 1955, *LIFE* ran a piece in his memory. William Miller of *LIFE*, who had met him while he was alive, set down these words as he had heard them. Plenty of sayings float around with Einstein's name on them; few come with a record of who heard them and when. That is why this one could go into the book.",
  },
  30: {
    ko: "『파우스트』 1부, 악마 메피스토펠레스와 계약을 맺은 파우스트는 막상 세상으로 나서려니 겁이 난다. 수염도 길고, 세상 사는 법도 모르고, 남들 앞에선 늘 작아진다고. 그때 메피스토펠레스가 건네는 말이 이것이다. 악마의 입에서 나온 위로라는 게 묘하다. 괴테는 이 작품을 거의 60년에 걸쳐 썼다.",
    en: "In Part One of *Faust*, having made his pact with the devil Mephistopheles, Faust suddenly balks at going out into the world: his beard is long, he never learned how to live among people, he always feels small beside others. These are the words Mephistopheles gives him in reply. Strange, that the comfort comes from the devil. Goethe worked on *Faust* for nearly sixty years.",
  },
  37: {
    ko: "1854년, 서른한 살의 파스퇴르는 새로 세워진 릴 대학 이학부의 학장이 되어 첫 강연을 했다. 그는 외르스테드가 강의 중에 전류 옆의 나침반 바늘이 움직이는 것을 보고 전자기를 발견한 일을 들려주며, 「우연이라고 하겠지만」 하고 괄호를 열어 이 말을 덧붙였다. 가장 유명한 문장이 사실은 괄호 속 한마디였던 셈이다.",
    en: "In 1854 Pasteur, thirty-one, became dean of the new Faculty of Sciences at Lille and gave its opening address. Telling how Ørsted saw a compass needle swing beside an electric current and so discovered electromagnetism, he paused — \"by chance, you might say\" — and added these words in parentheses. His most famous sentence was, in fact, an aside.",
  },
  41: {
    ko: "1597년, 칠천량에서 조선 수군이 거의 무너진 뒤 이순신에게 남은 배는 13척뿐이었다. 명량에서 130여 척의 왜선을 맞기 전날, 그는 장수들을 모아 「병법에 이르기를」 하며 이 말을 건넸다고 일기에 적었다. 옛 병서 『오자』의 구절을 빌린 것이다. 이튿날의 결과는 우리가 아는 그대로다. 그 하루하루가 궁금하다면 『난중일기』를 직접 펼쳐 보자.",
    en: "By 1597 the Joseon navy had been all but destroyed at Chilcheollyang, and Yi Sun-sin had just thirteen ships left. The day before he met some 130 Japanese ships at Myeongnyang, he gathered his captains and, \"as the art of war says,\" gave them these words — borrowed from the old military classic *Wuzi*. He wrote it down in his diary. What happened the next day is history. If you want to live those days with him, open his *War Diary*.",
  },
  42: {
    ko: "1909년 하얼빈에서 이토 히로부미를 쏜 안중근은 뤼순 감옥에 갇혔다. 사형을 기다리던 몇 달 동안 그는 『동양평화론』을 쓰고 많은 글씨를 남겼는데, 이 글귀도 그중 하나다. 끝에 「경술년 3월, 뤼순 옥중에서」라고 적혀 있다. 죽음을 앞둔 사람이 남긴 말이 책 이야기라는 것, 한 번쯤 곱씹어 볼 만하다.",
    en: "In 1909 An Jung-geun shot Itō Hirobumi at Harbin and was locked up in Lüshun Prison. In the months he waited for execution he wrote *On Peace in East Asia* and left many pieces of calligraphy; this is one of them, signed \"Third month of 1910, in Lüshun Prison.\" A man facing death chose to write about books. That is worth turning over in your mind.",
  },
  43: {
    ko: "삼군(三軍)은 큰 나라의 군대 전체, 필부(匹夫)는 이름 없는 보통 사람이다. 공자가 살던 춘추시대는 나라끼리 땅과 군대를 빼앗고 빼앗기던 때였다. 그런 세상에서도 수만 대군의 장수는 사로잡을 수 있지만, 한 사람이 품은 뜻만은 아무도 빼앗지 못한다는 것이다. 공자는 사연 없이 이 한 줄만 남겼고, 그래서 읽는 사람마다 자기 사연을 채워 넣게 된다.",
    en: "\"Three armies\" meant a great state's whole army; \"a common man\" is anyone without a name. Confucius lived in an age when states seized each other's land and armies. Even then, you could capture the commander of tens of thousands — but no one could take away what one person had set his heart on. Confucius left only the line, no story, so every reader ends up filling in a story of their own.",
  },
  44: {
    ko: "맹자는 이 말 앞에, 밭 갈던 순임금과 담 쌓던 부열, 감옥에 갇혔던 관중처럼 낮은 데서 일어선 사람들을 늘어놓는다. 뒤로는 「굶주리게 하고 하는 일마다 어긋나게 하는 것은, 마음을 흔들고 성질을 참게 하여 못 하던 일을 할 수 있게 하려는 것이다」가 이어진다. 그리고 이렇게 맺는다. 「근심 속에서 살고, 안락 속에서 죽는다.」",
    en: "Before this line Mencius lists people who rose from low places: Shun, who ploughed the fields; Fu Yue, who built earthen walls; Guan Zhong, raised from a jailer's keeping. After it he goes on: hunger, want and thwarted plans are sent \"to stir the mind, toughen the nature, and make one able to do what one could not do before.\" And he ends: \"We live in sorrow and calamity, and die in ease and pleasure.\"",
  },
  45: {
    ko: "루쉰의 단편 「고향」에서, 화자는 이십여 년 만에 고향 집을 팔러 돌아온다. 어린 시절 단짝이던 룬투는 가난한 농사꾼이 되어 그를 「나리」라고 부르고, 화자는 둘 사이에 생긴 두꺼운 벽을 느낀다. 배를 타고 떠나며 그는 희망이란 있다고도 없다고도 할 수 없다고 생각한다. 그리고 소설의 마지막 문장이 이것이다.",
    en: "In Lu Xun's short story \"My Old Home,\" the narrator returns after more than twenty years to sell the family house. Runtu, his best friend as a boy, is now a poor farmer who calls him \"Master,\" and the narrator feels a thick wall between them. Leaving by boat, he thinks that hope can be said neither to exist nor not to exist. Then comes this, the story's last sentence.",
  },
  46: {
    ko: "세네카는 말년에 시칠리아에 있던 친구 루킬리우스에게 백여 통의 편지를 보냈다. 104번째 편지는 열병을 앓다 로마를 떠나 시골 별장으로 간 이야기로 시작해, 어디로 떠나든 마음은 따라온다는 이야기로 이어진다. 그 뒷부분에 이 문장이 있다. 편지라지만 처음부터 읽힐 것을 생각하고 쓴 글이라, 오늘 읽어도 한 통 한 통이 짧은 에세이 같다.",
    en: "Late in life Seneca sent more than a hundred letters to his friend Lucilius in Sicily. Letter 104 begins with him leaving Rome for his country house to shake off a fever, and moves on to how your mind comes with you wherever you go. This line comes in its later part. They are letters, but written to be read by others, and each still reads like a short essay today.",
  },
  47: {
    ko: "소로는 월든 호숫가에 오두막을 짓고 2년 2개월을 혼자 살았다. 무엇이 정말 필요한지 몸으로 따져 보려는 실험이었다. 『월든』의 맺음말은 그 실험에서 얻은 것을 이렇게 시작한다. 「적어도 이것 하나는 배웠다.」 그리고 이 문장이 이어진다. 거창한 결심보다, 2년을 살아 보고 나서 한 말이라 무게가 다르다.",
    en: "Thoreau built a cabin by Walden Pond and lived there alone for two years and two months — an experiment to find out in his own life what was truly necessary. The Conclusion of *Walden* sums up what he gained this way: \"I learned this, at least, by my experiment,\" and then comes this sentence. It carries a different weight coming after two years of actually living it, rather than from a grand resolution.",
  },
  48: {
    ko: "헬렌 켈러는 생후 19개월에 병으로 보고 듣는 힘을 잃었다. 일곱 살에 설리번 선생님을 만나 손바닥에 쓰는 글자로 세상을 다시 배웠고, 이 글은 래드클리프 대학에 다니던 스물세 살에 썼다. 제목이 『낙관론』인 이 짧은 에세이에서, 그녀는 어둠을 모르는 낙관은 가볍다고 말한다. 그러니 이 문장은 고통을 지나온 사람의 낙관이다.",
    en: "Helen Keller lost her sight and hearing to an illness at nineteen months. At almost seven she met her teacher Anne Sullivan and learned the world again through letters spelled into her palm; she wrote this at twenty-three, while a student at Radcliffe. In the short essay *Optimism* she says that optimism which has never known darkness is shallow. This sentence is the optimism of someone who has come through suffering.",
  },
  50: {
    ko: "크림 전쟁에서 돌아온 뒤 나이팅게일은 병으로 거의 누워 지냈다. 그래도 그 침대에서 간호 학교를 세우고 병원과 군 위생을 고치는 보고서를 써 냈다. 이 말은 1861년 사촌 힐러리에게 보낸 편지에 있고, 뒷날 그녀의 전기를 쓴 쿡이 그 편지를 책에 옮겨 실었다. 「등불을 든 천사」보다 훨씬 고집스러운 사람이 보인다.",
    en: "After the Crimean War, Nightingale spent much of her life confined to bed by illness. Yet from that bed she founded a school of nursing and wrote reports that reformed hospitals and army sanitation. These words are from an 1861 letter to her cousin Hilary; her biographer Cook later printed the letter in his book. You see someone far more stubborn than \"the lady with the lamp.\"",
  },
  51: {
    ko: "1883년 가을, 서른 살의 반 고흐는 네덜란드 북동부 드렌터의 황야에서 홀로 그림을 그리고 있었다. 화가가 되겠다고 마음먹은 지 3년, 그림은 한 점도 팔리지 않았고 동생 테오가 보내 주는 돈으로 살았다. 이 문장은 바로 그 테오에게 쓴 긴 편지 속에 있다. 반 고흐의 편지는 800통 넘게 남아 있는데, 그림만큼이나 좋은 읽을거리다.",
    en: "In the autumn of 1883 Van Gogh, thirty years old, was painting alone on the heaths of Drenthe in the north-east of the Netherlands. Three years after deciding to become an artist he had not sold a single picture, and he lived on money from his brother Theo. These words come from one of his long letters to Theo. More than eight hundred of his letters survive, and they are as rewarding to read as his paintings are to look at.",
  },
  52: {
    ko: "1801년, 서른 살의 베토벤은 고향 본의 오랜 친구 베겔러에게 귀가 점점 들리지 않는다는 비밀을 처음 털어놓았다. 몇 달 뒤 보낸 이 편지에서 그는 사랑하는 사람이 생겼다는 이야기와 함께 이 말을 적었다. 이듬해 그는 절망 속에서 유서를 썼지만 부치지 않았고, 그 뒤로 「영웅」과 「운명」 교향곡을 써 나갔다.",
    en: "In 1801 Beethoven, thirty, confided to Wegeler, an old friend from his hometown of Bonn, the secret that he was losing his hearing. In this letter a few months later he wrote these words — along with the news that he had fallen in love. The next year, in despair, he wrote a testament he never sent; after it he went on to write the \"Eroica\" and the Fifth Symphony.",
  },
  53: {
    ko: "더글러스는 노예로 태어나 스무 살에 북부로 탈출했다. 1857년, 영국이 서인도 제도의 노예를 해방한 날을 기념하는 자리에서 그는 이 연설을 했다. 이 문장 뒤에는 「소란 없이 자유를 바라는 사람은 땅을 갈지 않고 곡식을 바라는 사람」이라는 말과, 「권력은 요구 없이는 아무것도 내주지 않는다」가 이어진다.",
    en: "Douglass was born into slavery and escaped to the North at twenty. In 1857 he gave this speech on the anniversary of Britain's emancipation of slaves in the West Indies. Right after this line come two more: those who want freedom without agitation \"want crops without plowing up the ground,\" and \"Power concedes nothing without a demand.\"",
  },
  54: {
    ko: "1941년 10월, 처칠은 모교 해로 스쿨을 찾아 학생들 앞에 섰다. 프랑스가 무너진 뒤 영국이 한동안 홀로 버텨 온 때였고, 미국은 아직 전쟁에 뛰어들기 전이었다. 그런데 이 말에는 뒷부분이 있다. 「크든 작든, 명예와 분별에 따른 신념이 아니라면」. 무조건 버티라는 말이 아니라, 지켜야 할 것을 끝까지 지키라는 말이었던 셈이다.",
    en: "In October 1941 Churchill went back to his old school, Harrow, and stood before the boys. Britain had held out for months after the fall of France, much of that time alone, and America was not yet in the war. And the sentence goes on: \"in nothing, great or small, large or petty — never give in except to convictions of honour and good sense.\" It was never a call to hold on to everything — only to what is worth holding.",
  },
  55: {
    ko: "에디슨이 세상을 떠난 이듬해인 1932년, 그의 연구소에서 일했던 로자노프가 『하퍼스』에 「연구소의 에디슨」이라는 회고를 실었다. 거기서 에디슨은 「사람들이 내 말이라며 되풀이하는 걸 들었겠지만」 하고 이 말을 꺼낸다. 이미 1901년부터 그의 말로 신문에 오르내리던 문장이다. 이 책의 다른 에디슨 명언 두 편을 함께 읽으면, 그 「땀」이 어떤 것이었는지 보인다.",
    en: "In 1932, the year after Edison died, Rosanoff, who had worked in his laboratory, published a memoir in *Harper's*, \"Edison in His Laboratory.\" There Edison brings this up himself: \"You may have heard people repeat what I have said.\" The line had already been in the papers as his since 1901. Read it with the two other Edison quotes in this book and you'll see what that \"perspiration\" looked like.",
  },
  56: {
    ko: "「권학」은 배움을 권하는 글이고, 『순자』의 첫 편이다. 「배움은 그쳐서는 안 된다」로 시작하고, 우리가 아는 「청출어람」도 바로 이 편에서 나왔다. 순자는 사람의 본성이 저절로 선하지 않다고 보았다. 그래서 배움이란 칼로 새기듯 꾸준히 사람을 다듬는 일이라고 말한다. 이 문장이 그 비유의 한가운데에 있다.",
    en: "\"An Exhortation to Learning\" is the first chapter of the *Xunzi*. It opens with \"Learning must never stop,\" and the saying that the student can surpass the teacher — blue dye bluer than the plant it comes from — also comes from here. Xunzi held that human nature is not good on its own, so learning is the steady work of carving and shaping a person. This sentence sits right in the middle of that image.",
  },
  57: {
    ko: "『제인 에어』 23장. 가정교사 제인은 고용주 로체스터가 다른 여자와 결혼하려 한다고 믿고, 아일랜드의 새 일자리로 떠나라는 말까지 듣는다. 그 자리에서 제인은 가난하고 신분이 낮아도 영혼은 대등하다고 맞선다. 1847년, 브론테는 이 소설을 「커러 벨」이라는 남자 이름으로 냈다. 여자가 쓴 책은 편견 어린 눈으로 읽히던 시절이었다.",
    en: "*Jane Eyre*, chapter 23. Jane, a governess, believes her employer Mr Rochester is about to marry another woman, and he even talks of sending her to a new post in Ireland. Here she stands up to him: poor and low-born she may be, but her soul is his equal. In 1847 Brontë published the novel under a man's name, \"Currer Bell\" — books by women were read through a haze of prejudice then.",
  },
  58: {
    ko: "디킨슨은 평생 1,800편 가까운 시를 썼지만, 살아서 발표한 것은 열 편 남짓이었다. 그녀가 세상을 떠난 뒤 동생이 서랍에서 시 묶음을 찾아냈고, 몇 해에 걸쳐 시집으로 나왔다. 「희망」이라는 제목도 편집자가 붙인 것이다. 이 시의 마지막 연은 이렇다. 「그래도 아무리 궁할 때에도, 그것은 내게 빵 부스러기 하나 청하지 않았다.」",
    en: "Dickinson wrote nearly 1,800 poems but published only about ten in her lifetime. After her death her sister found bundles of poems in her drawers, and they came out over several years as books. Even the title \"Hope\" was added by an editor. The poem ends: \"Yet, never, in extremity, / It asked a crumb of me.\"",
  },
  59: {
    ko: "광복 뒤 김구는 『백범일지』에 「나의 소원」이라는 글을 덧붙였다. 그 가운데 「내가 원하는 우리 나라」는 이렇게 시작한다. 「나는 우리나라가 세계에서 가장 아름다운 나라가 되기를 원한다. 가장 부강한 나라가 되기를 원하는 것은 아니다.」 그리고 이 문장이 이어진다. 독립운동에 평생을 바친 사람의 마지막 소원이 문화였다.",
    en: "After Korea's liberation, Kim Gu added an essay, \"My Wish,\" to his autobiography *Baekbeom Ilji*. Its section \"The Country I Want\" begins: \"I want our country to be the most beautiful country in the world. I do not wish it to be the richest and strongest.\" Then comes this sentence. A man who gave his whole life to the independence movement had, as his last wish, culture.",
  },
  60: {
    ko: "정약용은 전라도 강진에서 18년을 유배객으로 지냈다. 그 긴 시간 동안 책 수백 권을 썼고, 『목민심서』는 유배가 끝나던 해에 마쳤다. 고을을 다스리는 수령이 지켜야 할 일을 적은 책인데, 그 첫머리 「율기」는 남을 다스리기 전에 자기 몸가짐부터 다스리라는 장이다. 그 첫 조목에 이 짧은 두 마디가 있다.",
    en: "Jeong Yak-yong spent eighteen years in exile at Gangjin, in the far south-west of Korea. In that long time he wrote hundreds of volumes, and *Admonitions on Governing the People* was finished the year the exile ended. It is a book of duties for a county magistrate, and its first part, \"Yulgi,\" asks him to govern his own conduct before governing anyone else. These two short commands are in its very first article.",
  },
  61: {
    ko: "울스턴크래프트는 여자아이는 집에서만 가르치면 된다는 당시의 생각에 맞서 『여성의 권리 옹호』를 썼다. 그녀가 바란 것은 여성이 남성 위에 서는 것이 아니라, 교육을 받아 스스로를 다스리는 것이었다. 그녀는 딸을 낳고 며칠 만에 세상을 떠났는데, 그 딸이 『프랑켄슈타인』을 쓴 메리 셸리다. 이 책에 모녀가 함께 실려 있다.",
    en: "Wollstonecraft wrote *A Vindication of the Rights of Woman* against the view of her day that girls needed only to be taught at home. What she wanted was not for women to stand above men, but to be educated and so to govern themselves. She died days after giving birth to a daughter — Mary Shelley, who wrote *Frankenstein*. Mother and daughter are both in this book.",
  },
  63: {
    ko: "「유로」는 노자의 말을 이야기로 풀어 쓴 편이다. 「천하의 큰일은 반드시 작은 데서 시작된다」는 노자의 말을, 한비는 둑과 개미구멍으로 보여 준다. 바로 뒤에는 「백 척 높은 집도 굴뚝 틈의 불티 하나로 탄다」가 이어진다. 한비는 순자의 제자였으니, 이 책의 노자와 순자를 함께 떠올리며 읽으면 재미있다.",
    en: "\"Illustrations of Laozi\" retells Laozi's sayings as stories. Laozi says the great affairs of the world always begin in small things; Han Fei shows it with a dike and an ant hole. Right after comes: \"A hall a hundred feet high burns down from a spark through a crack in the chimney.\" Han Fei was a student of Xunzi, so it's fun to read him with this book's Laozi and Xunzi in mind.",
  },
  64: {
    ko: "굴원은 초나라의 신하였지만 모함을 받아 쫓겨났고, 끝내 멱라강에 몸을 던졌다고 전한다. 「이소」는 「근심을 만나다」라는 뜻으로, 그 억울함과 뜻을 370여 행에 쏟아 낸 긴 노래다. 이 구절은 시인이 하늘 끝까지 뜻 맞는 이를 찾아 길을 떠나는 대목에 나온다. 단오에 먹는 쫑즈가 그를 기리는 데서 왔다는 이야기도 전한다.",
    en: "Qu Yuan served the state of Chu but was slandered and banished, and he is said in the end to have drowned himself in the Miluo River. \"Li Sao\" means \"Encountering Sorrow\": a long song of some 370 lines pouring out his grief and his ideals. This line comes as the poet sets out to the ends of heaven in search of a kindred spirit. The rice dumplings eaten at the Dragon Boat Festival are said to have begun in his memory.",
  },
  65: {
    ko: "『작은 아씨들』 15장, 남북전쟁에 나간 아버지가 워싱턴에서 앓아누웠다는 전보가 온다. 간호하러 떠나는 마치 부인이 네 딸에게 남긴 말이 이것이다. 「희망을 품고, 바쁘게 지내렴. 무슨 일이 있어도 너희에게 아버지가 없어지는 일은 없다는 걸 기억하고.」 같은 장에서 조는 어머니의 여비를 보태려고 머리카락을 판다.",
    en: "*Little Women*, chapter 15: a telegram comes saying their father, away in the Civil War, lies ill in Washington. Leaving to nurse him, Mrs. March says this to her four daughters: \"Hope and keep busy, and whatever happens, remember that you never can be fatherless.\" In the same chapter Jo sells her hair to help pay for her mother's journey.",
  },
  66: {
    ko: "로마 황제 마르쿠스 아우렐리우스는 북쪽 국경에서 전쟁을 치르던 막사에서, 그리스어로 자기 자신에게 쓰는 글을 남겼다. 남에게 보이려고 쓴 글이 아니어서 원래 제목도 「자기 자신에게」다. 이 문장 뒤에는 「그러니 이런 생각들로 영혼을 물들여라」가 이어진다. 황제가 아니라, 날마다 마음을 다잡는 한 사람의 수첩이다.",
    en: "The Roman emperor Marcus Aurelius, fighting on the northern frontier, wrote in Greek notes addressed to himself in his tent. They were never meant for others; the original title is simply \"To Himself.\" After this line comes: \"Dye it, then, with a continuous series of such thoughts.\" Not an emperor's book so much as one man's notebook for steadying his mind each day.",
  },
  67: {
    ko: "에픽테토스는 노예로 태어나 다리를 절었고, 자유를 얻은 뒤 철학을 가르쳤다. 그는 한 줄도 쓰지 않았고, 제자 아리아노스가 스승의 말을 받아 적어 손에 쥐고 다닐 만한 작은 책으로 엮었다. 그게 「손안의 책」, 『엥케이리디온』이다. 이 문장 뒤로 그는 죽음을 예로 든다. 죽음이 끔찍한 게 아니라, 죽음이 끔찍하다는 생각이 끔찍한 것이라고.",
    en: "Epictetus was born a slave and walked with a limp; once free, he taught philosophy. He never wrote a line himself — his student Arrian took down his words and boiled them into a little book you could carry in your hand: the *Enchiridion*, \"handbook.\" After this line he takes death as his example: death is not terrible; the belief that death is terrible — that is what's terrible.",
  },
  68: {
    ko: "『우상의 황혼』은 니체가 정신을 놓기 직전인 1888년에 써서, 이듬해 1월에 나왔다. 「잠언과 화살」은 그 첫머리의 짧은 화살 같은 말 마흔네 개다. 사실 이 문장은 이렇게 이어진다. 「사람은 행복을 바라고 애쓰지 않는다. 영국인만 그런다.」 행복을 셈하던 영국 철학자들을 꼬집는 농담인데, 앞부분만 떼어 놓고 보아도 충분히 단단하다.",
    en: "Nietzsche wrote *Twilight of the Idols* in 1888, just before his mind gave way; it came out the next January. \"Maxims and Arrows\" opens the book with forty-four short, arrow-like sayings. This one actually continues: \"Man does not strive after happiness; only the Englishman does.\" It's a jab at the English philosophers who did sums with happiness — but the first half holds up perfectly well on its own.",
  },
  69: {
    ko: "에머슨은 목사직을 내려놓고 강연과 글로 살아가던 사람이다. 1841년에 나온 「자기 신뢰」는 남의 생각을 따라 사는 대신 자기 안의 목소리를 믿으라는 글이다. 「사람이 되려는 자는 순응하지 않아야 한다」, 「어리석은 일관성은 좁은 마음의 도깨비다」 같은 말이 다 이 글에 있다. 짧은 글이니 통째로 읽어 보길 권한다.",
    en: "Emerson gave up the ministry and lived by lecturing and writing. \"Self-Reliance,\" published in 1841, tells you to trust the voice within rather than live by other people's opinions. \"Whoso would be a man must be a nonconformist\" and \"A foolish consistency is the hobgoblin of little minds\" are both in it. It's a short essay — worth reading whole.",
  },
  70: {
    ko: "노예로 태어난 워싱턴은 열여섯 살에 햄프턴 학교에 가려고 수백 킬로미터를 걷고 얻어 타며 갔다. 돈이 떨어져 길바닥 판자 밑에서 잠을 자기도 했다. 겨우 도착하자 입학 시험 대신 교실 청소를 맡았고, 그는 세 번 쓸고 네 번 닦았다. 이 문장은 그 이야기가 담긴 3장에 있다. 그는 훗날 터스키기 학교를 세웠다.",
    en: "Born into slavery, Washington set out at sixteen for Hampton Institute, hundreds of miles away, on foot and by begged rides. When his money ran out he slept under a board sidewalk. On arrival, instead of an entrance exam he was told to clean a classroom — he swept it three times and dusted it four. This line is in chapter 3, which tells that story. He later founded the Tuskegee Institute.",
  },
  71: {
    ko: "사마천은 흉노에 항복한 장수 이릉을 변호하다가 한 무제의 노여움을 사 궁형을 받았다. 이 문장은 훗날 사형을 앞둔 친구 임안에게 보낸 답장에 있다. 그는 죽음 대신 치욕을 견딘 까닭을, 아버지가 남긴 역사서를 끝내기 위해서였다고 털어놓는다. 그렇게 끝낸 책이 『사기』다. 무거운 죽음이란 무엇인지, 그 책이 대답하고 있는 셈이다.",
    en: "Sima Qian defended the general Li Ling, who had surrendered to the Xiongnu, and Emperor Wu punished him with castration. These words come from a letter he later wrote to his friend Ren An, who was awaiting execution. He explains why he chose disgrace over death: to finish the history his father had left him. That history is the *Records of the Grand Historian* — his own answer to what makes a death weigh as much as a mountain.",
  },
  72: {
    ko: "헨리는 어려서 뼈 결핵을 앓아 한쪽 다리를 잘라 냈고, 남은 다리마저 잃을 뻔했다. 에든버러의 병원에서 외과의 리스터에게 치료받으며 오래 누워 지내던 시절에 이 시를 썼다. 「인빅터스」, 곧 「정복되지 않는 자」라는 제목은 나중에 붙었다. 그의 친구 스티븐슨은 『보물섬』의 외다리 선장 실버를 헨리에게서 떠올렸다고 했다.",
    en: "As a boy Henley had tuberculosis of the bone and lost one leg below the knee, and nearly lost the other. He wrote this poem during a long stay in an Edinburgh hospital, under the care of the surgeon Joseph Lister. The title \"Invictus\" — \"unconquered\" — was added later. His friend Robert Louis Stevenson said Henley was the inspiration for Long John Silver in *Treasure Island*.",
  },
  73: {
    ko: "『실낙원』 1권, 하늘에서 쫓겨나 지옥 불바다에 떨어진 사탄이 정신을 차리고 처음 하는 말 가운데 하나다. 조금 뒤에는 「하늘에서 섬기느니 지옥에서 다스리는 게 낫다」가 나온다. 그러니 이 말은 사탄의 오기이기도 하다. 밀턴은 앞을 보지 못하게 된 뒤 이 긴 서사시를 입으로 불러 받아 적게 했다.",
    en: "*Paradise Lost*, Book 1: Satan, cast out of Heaven into a lake of fire, comes to his senses, and this is among the first things he says. A little later comes \"Better to reign in Hell, than serve in Heav'n.\" So the line is also Satan's defiance. Milton, by then blind, composed this long epic by dictating it.",
  },
  74: {
    ko: "『자에는 자로』에서, 젊은 클라우디오는 엄한 법에 걸려 사형 선고를 받는다. 수녀가 되려던 누이 이사벨라는 자기가 나서 봐야 소용없을 거라며 망설인다. 그때 클라우디오의 친구 루치오가 그녀를 떠미는 말이 이것이다. 이사벨라는 결국 법을 쥔 앤젤로에게 찾아가고, 이야기는 거기서부터 뒤틀린다.",
    en: "In *Measure for Measure* young Claudio is condemned to death under a harsh law. His sister Isabella, about to become a nun, hesitates — what could her pleading do? These are the words with which Claudio's friend Lucio pushes her on. She goes to Angelo, the man who holds the law, and from there the story takes its twist.",
  },
  75: {
    ko: "『윈더미어 부인의 부채』 3막, 밤늦게 달링턴 경의 방에 신사들이 모여 잡담을 나눈다. 사랑에 빠졌다는 달링턴 경이 이 말을 하자, 친구는 「오늘 밤 꽤 낭만적이군」 하고 받아친다. 재치 있는 대사로 가득한 희극 속에서 문득 진심이 새어 나온 한 줄이다. 와일드의 말장난 사이에는 이런 문장이 숨어 있다.",
    en: "*Lady Windermere's Fan*, Act 3: late at night, gentlemen chatting in Lord Darlington's rooms. Darlington, who is in love, says this, and a friend comes back with \"You are very romantic to-night, Darlington.\" In a comedy full of quips it is a line where sincerity slips through. Lines like this are hidden among Wilde's wordplay.",
  },
  76: {
    ko: "밀은 『자유론』을 아내 해리엇 테일러와 함께 다듬었고, 그녀가 세상을 떠난 이듬해인 1859년에 펴내며 그녀에게 바쳤다. 1장은 사회가 개인에게 간섭해도 되는 선을 긋는 장이다. 이 문장도 끝까지 읽어야 한다. 「다른 사람의 자유를 빼앗거나 그것을 얻으려는 노력을 막지 않는 한에서.」",
    en: "Mill worked on *On Liberty* with his wife Harriet Taylor; she died in 1858, and he published it the next year with a dedication to her. Chapter 1 draws the line beyond which society may not interfere with the individual. This sentence, too, must be read to the end: \"so long as we do not attempt to deprive others of theirs, or impede their efforts to obtain it.\"",
  },
  77: {
    ko: "존슨은 어머니의 장례비를 마련하려고 『라셀라스』를 일주일 저녁 만에 써냈다고 한다. 13장에서 왕자 라셀라스는 「행복의 골짜기」를 빠져나가려 산에 굴을 파려 한다. 큰일 앞에서 망설이는 그에게 스승 임락이 하는 말이다. 「하루 세 시간씩 힘차게 걸으면, 7년이면 지구 한 바퀴를 도는 거리를 걷게 된다.」",
    en: "Johnson is said to have written *Rasselas* in the evenings of a single week to pay for his mother's funeral. In chapter 13 Prince Rasselas wants to tunnel through the mountain to escape the Happy Valley. When he hesitates before so great a task, his teacher Imlac says this — and adds: \"He that shall walk with vigour three hours a day will pass in seven years a space equal to the circumference of the globe.\"",
  },
  78: {
    ko: "「안드레아 델 사르토」는 르네상스 화가의 독백이다. 사람들은 그를 「흠 없는 화가」라 불렀지만, 그는 자기 그림에 영혼이 모자라다는 걸 안다. 해 질 녘, 아내 앞에서 라파엘로와 미켈란젤로를 떠올리며 하는 말이 이것이다. 손에 잡히는 데서 멈춘 사람의 아쉬움이라서, 이 말이 더 아프게 들린다.",
    en: "\"Andrea del Sarto\" is the monologue of a Renaissance painter. People called him \"the faultless painter,\" but he knows his work lacks soul. At dusk, before his wife, thinking of Raphael and Michelangelo, he says this. Coming from a man who stopped at what he could grasp, the line hurts all the more.",
  },
  79: {
    ko: "두보는 스물네 살 무렵 과거에 떨어지고 산동 지방을 떠돌다 태산을 바라보며 이 시를 썼다. 「망악」은 「큰 산을 바라보다」라는 뜻이다. 이 구절은 시의 마지막 두 줄이다. 두보는 평생 높은 자리에 오르지 못하고 떠돌았지만, 훗날 「시성」이라 불리며 시의 정상에 올랐다.",
    en: "Around the age of twenty-four, after failing the imperial examination, Du Fu was wandering in Shandong when he wrote this poem looking up at Mount Tai. \"Wang Yue\" means \"Gazing at the Great Mountain.\" These are its last two lines. Du Fu never rose to high office and spent his life on the road, yet later generations called him the Sage of Poetry — he reached the summit after all.",
  },
  80: {
    ko: "이 말은 이렇게 이어진다. 「그 좋은 점을 골라 따르고, 좋지 않은 점은 보고 내 것을 고친다.」 그러니 스승은 훌륭한 사람만이 아니다. 나보다 못해 보이는 사람에게서도 배울 것이 있다는 뜻이다. 『논어』에는 이처럼 앞부분만 유명하고 뒷부분은 잘 알려지지 않은 구절이 많다. 뒷부분까지 읽을 때 비로소 온전해진다.",
    en: "The saying goes on: \"I will select their good qualities and follow them, their bad qualities and avoid them.\" So a teacher is not only someone admirable; there is something to learn even from those who seem lesser than you. The *Analects* is full of lines whose first half is famous and second half forgotten. They only become whole when you read on.",
  },
  81: {
    ko: "윌리엄 제임스는 미국 심리학의 아버지로 불린다. 이 책은 교사들에게 한 강연을 묶은 것이고, 8장은 습관을 다룬다. 이 문장은 이렇게 이어진다. 「그러면 어느 맑은 아침, 자신이 그 세대에서 손꼽히는 실력자가 되어 있음을 알게 될 것이다.」 매일의 작은 습관이 쌓여 사람이 된다는 이야기다.",
    en: "William James is often called the father of American psychology. This book gathers talks he gave to teachers, and chapter 8 is about habit. The sentence goes on: \"He can with perfect certainty count on waking up some fine morning, to find himself one of the competent ones of his generation.\" A person, in other words, is built from small daily habits.",
  },
  82: {
    ko: "1776년 겨울, 워싱턴의 군대는 패배를 거듭하며 뉴저지를 가로질러 물러나고 있었다. 그 행렬 속에 있던 페인은 「지금은 사람의 영혼을 시험하는 때다」로 시작하는 이 글을 썼다. 워싱턴은 델라웨어강을 건너 트렌턴을 기습하기 전, 병사들에게 이 글을 읽어 주게 했다고 전한다.",
    en: "In the winter of 1776 Washington's army was retreating across New Jersey after defeat upon defeat. Paine, marching with it, wrote this pamphlet, which begins \"These are the times that try men's souls.\" Washington is said to have had it read to his soldiers before they crossed the Delaware to surprise Trenton.",
  },
  83: {
    ko: "『자조론』은 스마일스가 리즈의 젊은 노동자들에게 한 강연에서 시작된 책이다. 1859년에 나와 날개 돋친 듯 팔렸는데, 같은 해에 다윈의 『종의 기원』과, 이 책에도 실린 밀의 『자유론』이 나왔다. 이 문장 바로 뒤에는 「무엇이 안 되는지를 알아내면서, 무엇이 되는지를 알게 된다」가 이어진다. 실패를 지도처럼 쓰라는 이야기다.",
    en: "*Self-Help* grew out of talks Smiles gave to young working men in Leeds. It came out in 1859 and sold like wildfire — the same year as Darwin's *On the Origin of Species* and Mill's *On Liberty*, which is also in this book. Right after this line comes: \"We often discover what will do, by finding out what will not do.\" Use failure as a map, in other words.",
  },
  84: {
    ko: "「엘도라도」는 전설 속 황금의 도시다. 끝내 아무도 찾지 못한 곳이니, 스티븐슨은 그 이름을 빌려 「닿지 못하는 곳을 향해 가는 즐거움」에 대한 짧은 에세이를 썼다. 이 문장은 그 글의 마지막 문장이다. 그는 평생 폐병을 안고 살면서도 먼 바다와 섬으로 여행을 멈추지 않았고, 사모아에서 생을 마쳤다.",
    en: "El Dorado is the legendary city of gold that no one ever found. Stevenson borrowed the name for a short essay on the pleasure of heading toward a place you never reach, and this is its last sentence. He lived all his life with weak lungs, yet never stopped travelling to far seas and islands, and he died in Samoa.",
  },
  85: {
    ko: "테니슨은 가장 가까운 친구 아서 핼럼이 스물두 살에 갑자기 세상을 떠난 뒤 이 시를 썼다. 시 속의 율리시스는 긴 방랑 끝에 고향에 돌아왔지만, 늙은 몸으로 다시 바다로 나서려 한다. 이 구절은 그 시의 마지막 줄이다. 테니슨은 단테의 『신곡』에서 율리시스를 빌려 왔는데, 그 단테의 율리시스도 이 책에 실려 있다.",
    en: "Tennyson wrote this poem after his closest friend, Arthur Hallam, died suddenly at twenty-two. Ulysses has come home to Ithaca after long wandering, yet old as he is, he means to set out to sea again. This is the poem's last line. Tennyson took his Ulysses from Dante's *Divine Comedy* — and Dante's Ulysses is in this book too.",
  },
  86: {
    ko: "롱펠로는 첫 아내를 잃고 몇 해 뒤 이 시를 썼다. 부제는 「젊은이의 마음이 시편 작가에게 한 말」. 삶은 헛된 꿈이라는 탄식에 맞서, 지금 여기서 살아가자고 대답하는 시다. 이 구절은 마지막 연의 첫머리이고, 「애써 일하고, 기다리는 법을 배우자」로 시가 끝난다. 19세기 미국에서 가장 많이 외워진 시 가운데 하나였다.",
    en: "Longfellow wrote this poem a few years after losing his first wife. Its subtitle: \"What the Heart of the Young Man Said to the Psalmist.\" Against the lament that life is an empty dream, it answers: live here and now. These words open the last stanza, and the poem ends: \"Learn to labor and to wait.\" It was one of the most memorized poems in nineteenth-century America.",
  },
  87: {
    ko: "『아이네이스』 1권, 트로이에서 살아남은 아이네아스의 배들이 폭풍에 흩어지고 몇 척만 겨우 리비아 해안에 닿는다. 지치고 겁먹은 부하들 앞에서, 아이네아스는 속으로는 근심을 감춘 채 이 말로 그들을 북돋운다. 베르길리우스는 이 서사시를 11년 동안 쓰다 끝내지 못하고 세상을 떠났다. 같은 시의 5권 구절도 이 책에 있다.",
    en: "*Aeneid*, Book 1: the ships of Aeneas, survivors of Troy, are scattered by a storm, and only a few reach the Libyan shore. Before his exhausted, frightened men, hiding his own worry, Aeneas lifts their spirits with these words. Virgil worked on the epic for eleven years and died before finishing it. A line from Book 5 of the same poem is also in this book.",
  },
  88: {
    ko: "뜻밖에도 이 말은 사랑의 시에서 나왔다. 『사랑의 노래』 3권 11편에서, 시인은 자신을 속여 온 연인에게서 이제 마음을 떼어 내려 하며 스스로를 다그친다. 「참고 견뎌라.」 오비디우스는 훗날 황제의 노여움을 사 흑해 끝으로 쫓겨났는데, 그곳에서 쓴 편지시의 구절도 이 책에 실려 있다.",
    en: "Surprisingly, these words come from a love poem. In *Amores* 3.11 the poet is tearing his heart away from a mistress who has deceived him, and he spurs himself on: \"Be patient and endure.\" Later Ovid angered the emperor and was banished to the far shore of the Black Sea; a line from the verse letters he wrote there is in this book as well.",
  },
  89: {
    ko: "세네카가 친구 루킬리우스에게 보낸 열세 번째 편지는 쓸데없는 두려움에 대한 이야기다. 그는 아직 오지 않은 일, 어쩌면 끝내 오지 않을 일 때문에 미리 괴로워하지 말라고 말한다. 이 책에는 세네카의 편지 세 통에서 나온 문장이 실려 있다. 세 통 모두 친구에게 쓴 글이라, 철학이라기보다 다정한 충고처럼 읽힌다.",
    en: "Seneca's thirteenth letter to his friend Lucilius is about needless fear. Don't suffer in advance, he says, over what hasn't come yet — and may never come. This book has lines from three of Seneca's letters. All three were written to a friend, so they read less like philosophy than like kind advice.",
  },
  90: {
    ko: "『논어』에는 잘못에 대한 말이 여러 번 나온다. 학이편에는 「잘못하면 고치기를 꺼리지 마라」가 있고, 이 책에 실린 자공의 말은 군자의 잘못을 일식과 월식에 견준다. 모두가 보지만, 고치면 모두가 우러러본다고. 이 문장은 그 이야기들을 한 줄로 줄인 것 같다. 잘못 자체보다, 고치지 않는 것이 진짜 잘못이라는 것이다.",
    en: "The *Analects* returns to mistakes again and again. In Book 1: \"When you have faults, do not fear to abandon them.\" Zigong's saying in this book compares a gentleman's faults to eclipses of the sun and moon: everyone sees them, and when he corrects them, everyone looks up to him. This line seems to fold all of that into one: the real fault is not the mistake but leaving it uncorrected.",
  },
  91: {
    ko: "『중용』은 공자의 손자 자사가 지었다고 전한다. 20장은 노나라 임금이 나라 다스리는 법을 묻자 공자가 답하는 긴 장인데, 그 끝에 배우고 묻고 생각하고 가리고 행하라는 다섯 가지 공부가 나오고 이 문장이 이어진다. 그리고 이렇게 맺는다. 「이 길을 해낼 수 있다면, 어리석은 이도 반드시 밝아지고 약한 이도 반드시 강해진다.」",
    en: "The *Doctrine of the Mean* is traditionally attributed to Zisi, Confucius's grandson. Chapter 20 is Confucius's long answer to the Duke of Lu on how to govern. Near its end come five kinds of study — learn widely, inquire, reflect, discern, practise — and then this line. It closes: \"Let a man proceed in this way, and though dull, he will surely become intelligent; though weak, he will surely become strong.\"",
  },
  92: {
    ko: "포드의 첫 자동차 회사는 2년도 못 가 문을 닫았고, 두 번째 회사에서는 투자자들과 부딪혀 나왔다. 1903년에 세운 세 번째 회사가 포드 자동차다. 그리고 몇 해 뒤 모델 T가 나와 자동차를 보통 사람의 물건으로 바꿔 놓았다. 그러니 이 말은 실패를 두 번 겪은 사람이 자서전 첫머리에 적은 말이다.",
    en: "Ford's first car company folded in less than two years, and he left his second after clashing with its investors. The third, founded in 1903, was the Ford Motor Company — and a few years later the Model T turned the car into an ordinary person's possession. So this is something a man who had failed twice wrote at the start of his autobiography.",
  },
  93: {
    ko: "이 문장은 남들이 내 일을 막아설 때 어떻게 할 것인가를 다룬 대목에 있다. 마르쿠스는 마음이 그 방해를 오히려 일의 재료로 바꿀 수 있다고 말한다. 원문을 그대로 옮기면 「길을 막는 것이 길을 앞으로 나아가게 한다」에 가깝다. 전쟁과 역병 속에서 나라를 다스리던 사람이 막사에서 스스로에게 쓴 말이다.",
    en: "This line sits in a passage about what to do when others obstruct your work. Marcus says the mind can turn the obstruction itself into material for the work. Rendered closely, the Greek is nearer to \"what stands in the way moves the way forward.\" Words written in a tent, to himself, by a man governing an empire through war and plague.",
  },
  94: {
    ko: "『작은 아씨들』 44장. 막내 에이미와 로리가 결혼하고 집에 돌아온 날, 로리는 식구들 앞에서 결혼 생활을 날씨에 빗대 「결혼하고 나서는 늘 따뜻하고 화창하다」고 너스레를 떤다. 에이미는 「지금까지는 좋은 날씨예요. 얼마나 갈지는 모르지만」 하고 받으며 이 말을 한다. 폭풍은 살면서 닥칠 어려움이고, 배를 모는 건 자기 삶의 키를 스스로 잡는 일이다. 철없던 막내가 그렇게 자랐다.",
    en: "*Little Women*, chapter 44. The day Amy and Laurie come home married, Laurie teases the family by describing married life as weather — \"altogether salubrious and balmy.\" Amy answers: \"Lovely weather so far. I don't know how long it will last,\" and then says this. The storms are the troubles life will bring; sailing the ship is taking the helm of your own life. The flighty youngest sister has grown up.",
  },
  95: {
    ko: "『미들마치』 72장. 의사 리드게이트가 뇌물 추문에 휘말리자, 도러시아는 그의 결백을 밝혀 주고 싶어 한다. 주변에서는 남의 일에 끼어들지 말라고 말리지만, 저녁 식탁에서 그녀는 다시 그 이야기를 꺼낸다. 이 문장은 그때 나온다. 엘리엇은 이 긴 소설을 「평범한 사람들의 숨은 선함」에 대한 이야기로 맺는데, 그 맺음말도 이 책에 실려 있다.",
    en: "*Middlemarch*, chapter 72. When the doctor Lydgate is caught up in a bribery scandal, Dorothea wants to clear his name. Those around her tell her not to meddle, but at dinner she brings it up again, and this is what she says. Eliot ends her long novel with the hidden goodness of ordinary lives — and that ending is in this book too.",
  },
  96: {
    ko: "「원」은 우리 삶과 생각이 하나의 원에서 더 큰 원으로 끝없이 넓어진다는 에세이다. 어떤 원도 마지막이 아니고, 어제의 생각은 오늘의 생각에 둘러싸인다. 이 문장은 그 글의 끝머리에 있고, 바로 뒤에 「삶의 길은 놀랍다. 자신을 내맡길 때 열린다」가 이어진다. 이 책에는 같은 에머슨의 「자기 신뢰」 두 줄도 있다.",
    en: "\"Circles\" is an essay about how our lives and thoughts widen endlessly, from one circle to a larger one; no circle is the last, and yesterday's thought is surrounded by today's. This sentence comes near the end, followed by \"The way of life is wonderful; it is by abandonment.\" This book also has two lines from Emerson's \"Self-Reliance.\"",
  },
  97: {
    ko: "『도덕경』 33장은 짧은 대구 여덟 줄로 되어 있다. 첫 줄은 「남을 아는 이는 슬기롭고, 자기를 아는 이는 밝다」이고, 이 문장 바로 뒤에는 「만족할 줄 아는 이가 부유하다」가 이어진다. 바깥을 이기는 힘보다 안을 다스리는 힘을 더 높이 친다. 한 장이 한 숨에 읽힐 만큼 짧으니, 오늘 한 장만 펼쳐 보자.",
    en: "Chapter 33 of the *Tao Te Ching* is just eight short paired lines. The first: \"He who knows other men is discerning; he who knows himself is intelligent.\" Right after this line comes \"He who is content is rich.\" It rates the power to govern what is inside above the force to conquer what is outside. A chapter short enough to read in one breath — try opening just one today.",
  },
  98: {
    ko: "몽테뉴는 서른여덟에 공직에서 물러나 자기 성의 탑 꼭대기 서재로 들어갔다. 그곳에서 마음 가는 대로 써 내려간 글을 「에세」, 곧 「시도」라 불렀고, 에세이라는 말이 여기서 나왔다. 「고독에 대하여」에서 그는 가게 뒤편에 나만의 작은 방을 하나 마련해 두라고 권한다. 남에게 다 내어 주지 않은, 나에게만 속한 방 말이다.",
    en: "At thirty-eight Montaigne retired from public life to the library at the top of a tower on his estate. There he wrote whatever came to mind and called the pieces *essais* — \"attempts\" — which is where the word essay comes from. In \"Of Solitude\" he advises keeping a little back room behind the shop, all your own: a room you never hand over to anyone else.",
  },
  99: {
    ko: "헬렌 켈러의 『낙관론』은 두 부분으로 되어 있다. 1부는 자기 안의 낙관, 2부는 세상을 향한 낙관이고, 이 문장은 2부에 있다. 바로 뒤에서 그녀는 미국을 세운 사람들을 버티게 한 것도 희망이었다고 말한다. 같은 에세이에서 나온 「세상은 고통으로 가득하지만」도 이 책에 있으니, 두 문장을 나란히 읽어 보자.",
    en: "Helen Keller's *Optimism* has two parts — optimism within and optimism without — and this sentence comes in the second. Right after it she says it was hope, too, that steadied the people who founded the American commonwealths. \"Although the world is full of suffering\" comes from the same essay and is also in this book; read the two side by side.",
  },
  100: {
    ko: "1843년의 영국은 공장은 돌아가는데 일자리를 잃은 사람들이 굶주리던 때였다. 칼라일은 『과거와 현재』에서 12세기 한 수도원장의 이야기를 꺼내 당시의 영국과 견준다. 「노동」 장은 「일에는 오래가는 고귀함과 거룩함마저 있다」로 시작한다. 이 문장은 그 장의 한가운데에서, 일이 사람을 어떻게 세우는지 이야기하는 대목에 있다.",
    en: "England in 1843: the factories ran, while those who had lost their work went hungry. In *Past and Present* Carlyle sets the story of a twelfth-century abbot beside the England of his day. The chapter \"Labour\" opens: \"For there is a perennial nobleness, and even sacredness, in Work.\" This line sits in the middle of it, where he talks about how work makes a person.",
  },
  101: {
    ko: "앤은 브론테 세 자매 가운데 막내이고, 『아그네스 그레이』와 『와일드펠 홀의 소작인』을 썼다. 「좁은 길」은 그녀가 세상을 떠나기 한 해 전에 쓴 시로, 바르게 사는 좁은 길을 가자고 스스로를 다독인다. 앤은 이듬해 스물아홉에 세상을 떠났다. 언니들의 그늘에 가려 있었지만, 지금은 다시 읽히는 작가다.",
    en: "Anne was the youngest of the three Brontë sisters and wrote *Agnes Grey* and *The Tenant of Wildfell Hall*. \"The Narrow Way,\" written a year before her death, encourages herself to keep to the narrow path of a right life. She died the next year at twenty-nine. Long overshadowed by her sisters, she is read again today.",
  },
  102: {
    ko: "이 시는 디킨슨이 세상을 떠난 지 10년 뒤인 1896년, 세 번째 시집에 실려 처음 나왔다. 새벽이 언제 올지 모르니 모든 문을 열어 둔다는 두 줄 뒤에, 그녀는 이렇게 묻는다. 「새벽은 새처럼 깃털이 있을까, 바닷가처럼 물결이 칠까?」 이 책에 실린 그녀의 「희망은 깃털 달린 것」과 이어 읽으면 재미있다.",
    en: "This poem first appeared in 1896, ten years after Dickinson's death, in the third series of her poems. After the two lines about opening every door because she doesn't know when dawn will come, she asks: \"Or has it feathers like a bird, / Or billows like a shore?\" Read it beside her \"Hope is the thing with feathers,\" also in this book.",
  },
  103: {
    ko: "1899년, 루스벨트는 미국-스페인 전쟁에서 의용 기병대를 이끌고 돌아와 뉴욕 주지사가 되어 있었다. 시카고에서 한 이 연설에서 그는 편안함보다 분투하는 삶을 택하자고 말했다. 이 문장 바로 뒤에는 「이 삶에서 우리는 애쓰지 않고는 아무것도 얻지 못한다」가 이어진다. 2년 뒤 그는 대통령이 되었다.",
    en: "By 1899 Roosevelt had come back from the Spanish-American War, where he led a volunteer cavalry regiment, and was governor of New York. In this Chicago speech he urged choosing the strenuous life over ease. Right after this line: \"In this life we get nothing save by effort.\" Two years later he was president.",
  },
  104: {
    ko: "메리 셸리는 열여덟 살 여름, 스위스 제네바 호숫가에서 바이런과 친구들이 무서운 이야기 짓기 내기를 하던 중 『프랑켄슈타인』을 떠올렸다. 소설은 북극 탐험에 나선 월턴이 누나에게 보내는 편지로 시작하고, 이 문장은 그 첫 편지에 있다. 그녀의 어머니 울스턴크래프트의 문장도 이 책에 실려 있다.",
    en: "Mary Shelley was eighteen that summer on Lake Geneva when Byron and his friends held a contest to write ghost stories, and the idea of *Frankenstein* came to her. The novel opens with letters from Walton, bound for the Arctic, to his sister, and this line is in the first one. A sentence by her mother, Mary Wollstonecraft, is also in this book.",
  },
  105: {
    ko: "탕왕은 은나라를 세운 임금이다. 그는 날마다 얼굴을 씻는 세숫대야에 이 글을 새겨 두고, 씻을 때마다 마음도 새로 하자고 다짐했다고 전한다. 이 글은 『대학』에 인용되어 오늘까지 전한다. 『대학』은 백성을 새롭게 한다는 「신민」을 이야기하며 이 글을 꺼내는데, 그 시작이 임금 자신의 세수였다는 게 재미있다.",
    en: "King Tang founded the Shang dynasty. He is said to have had these words engraved on the basin he washed in each day, so that every washing would renew his mind as well. The words survive because *The Great Learning* quotes them, while speaking of renewing the people — and it's rather charming that the renewal starts with the king washing his own face.",
  },
  106: {
    ko: "맹자는 여러 나라 임금을 찾아다니며 뜻을 펴려 했지만, 원칙에 맞지 않는 자리와 선물은 끝내 받지 않았다. 이 짧은 한 줄은 그런 그의 삶과 겹쳐 읽힌다. 하지 않을 것을 먼저 정해 둔 사람이라야, 정말 해야 할 일을 해낼 수 있다는 뜻이다. 무엇이든 다 하려는 사람은 결국 아무것도 해내지 못한다. 오늘 하지 않을 일을 하나 정해 보는 것도 방법이다.",
    en: "Mencius travelled from court to court hoping to put his ideas into practice, yet he refused every post and gift that didn't fit his principles. This short line reads alongside that life. Only someone who has first decided what he will not do can accomplish what he truly must; whoever tries to do everything ends up doing nothing. Try it: decide on one thing you won't do today.",
  },
  107: {
    ko: "호라티우스가 로마에서 수사학을 공부하던 젊은 친구 롤리우스에게 보낸 시 편지다. 그는 시골에서 호메로스를 다시 읽었더니, 무엇이 바르고 무엇이 그른지를 철학자들보다 더 잘 가르쳐 주더라고 말한다. 그러니 미루지 말고 지금 지혜롭게 살기 시작하라고. 「감히 지혜로워져라」는 1,800년 뒤 칸트가 계몽의 표어로 빌려 썼다.",
    en: "A verse letter from Horace to his young friend Lollius, who was studying rhetoric in Rome. Horace says he has been rereading Homer in the country, and that Homer teaches right and wrong better than the philosophers do — so don't put it off; start living wisely now. Eighteen centuries later Kant borrowed \"Dare to be wise\" as the motto of the Enlightenment.",
  },
  108: {
    ko: "『얼간이 윌슨』의 주인공 데이비드 윌슨은 마을에 와서 한 농담 하나 때문에 「얼간이」라는 별명을 얻는다. 그는 남몰래 비꼬는 격언을 모은 「달력」을 쓰는데, 트웨인은 이 소설의 장마다 그 달력의 한 구절을 머리에 달았다. 이 말도 그중 하나다. 별명과 달리 윌슨은 끝내 지문으로 살인 사건을 풀어 마을을 놀라게 한다.",
    en: "David Wilson, the hero of *Pudd'nhead Wilson*, earns the nickname \"Pudd'nhead\" — fool — from a single joke he makes on arriving in town. In private he keeps a \"calendar\" of wry maxims, and Twain heads each chapter with one of them; this is one. Despite the nickname, Wilson ends up astonishing the town by solving a murder with fingerprints.",
  },
  109: {
    ko: "『줄리어스 시저』 2막 2장, 운명의 3월 15일 아침이다. 아내 칼푸르니아는 남편이 살해되는 꿈을 꾸고 오늘은 집에 있으라고 애원한다. 시저는 이 말로 두려움을 물리치고 원로원으로 간다. 그리고 그날 그곳에서 브루투스 일행의 칼에 쓰러진다. 용기에 대한 이 멋진 말이, 극 안에서는 비극의 문턱이다.",
    en: "*Julius Caesar*, Act 2, Scene 2: the morning of the Ides of March. His wife Calpurnia has dreamed of his murder and begs him to stay home. Caesar brushes off her fear with these words and goes to the Senate — where, that day, he falls to the daggers of Brutus and the others. A fine line about courage, and within the play, the threshold of tragedy.",
  },
  110: {
    ko: "『제인 에어』 6장, 고아원 학교 로우드에서 어린 제인은 억울한 일에 분노를 삭이지 못한다. 친구 헬렌 번스는 부당한 벌을 받고도 조용히 견디며, 제인에게 이 말을 건넨다. 헬렌은 얼마 뒤 폐병으로 세상을 떠난다. 브론테는 같은 학교에서 어린 나이에 세상을 떠난 큰언니 마리아를 떠올리며 헬렌을 그렸다고 한다.",
    en: "*Jane Eyre*, chapter 6: at Lowood, a charity school, young Jane can't get over her rage at injustice. Her friend Helen Burns, who bears unfair punishment quietly, says this to her. Helen soon dies of consumption. Brontë is said to have drawn Helen from her eldest sister Maria, who died young after attending a school like it.",
  },
  111: {
    ko: "세네카가 루킬리우스에게 보낸 백여 통의 편지 가운데 맨 첫 편지의 첫머리다. 「나 자신을 되찾아라」로 시작해, 시간이 어떻게 우리 손에서 빠져나가는지 이야기한다. 철학 편지를 시간 이야기로 시작했다는 것 자체가 그의 대답이다. 이 책에는 같은 편지들에서 나온 세네카의 문장이 두 개 더 있다.",
    en: "These words open the very first of Seneca's hundred-odd letters to Lucilius. It begins \"Claim yourself for yourself\" and goes on to how time slips out of our hands. That he started a set of philosophical letters with time is itself his answer. This book has two more sentences of Seneca's from the same letters.",
  },
  112: {
    ko: "『돈키호테』 21장. 지난밤 무시무시한 소리에 밤새 떨었는데 날이 밝고 보니 물레방아 소리였던 망신 뒤, 돈키호테는 저 멀리 황금처럼 반짝이는 것을 쓴 사람을 본다. 그는 「한 문이 닫히면 다른 문이 열린다」는 속담을 꺼내며, 어젯밤 놓친 모험 대신 더 나은 모험이 왔다고 기뻐한다. 그 반짝이는 것은 이발사의 놋대야였다.",
    en: "*Don Quixote*, chapter 21. After a night spent trembling at a terrible noise that turned out, at dawn, to be fulling mills, Don Quixote spots a rider wearing something that gleams like gold. Quoting the proverb \"where one door shuts, another opens,\" he rejoices that a better adventure has come in place of the one they missed. The gleaming thing was a barber's brass basin.",
  },
  113: {
    ko: "1758년 달력 머리말 속 장면이다. 경매장에서 사람들이 세금이 너무 무겁다고 투덜대자, 에이브러햄 영감이 「가난한 리처드」의 격언들을 엮어 게으름이야말로 가장 무거운 세금이라고 연설한다. 이 문장도 그 가운데 하나다. 그런데 이야기의 끝이 재미있다. 사람들은 연설에 고개를 끄덕이고는, 경매가 열리자마자 정반대로 마구 사들였다.",
    en: "A scene from the 1758 almanac's preface. At an auction, people grumble that taxes are too heavy, and Father Abraham answers with a speech woven from Poor Richard's sayings: idleness is the heaviest tax of all. This line is one of them. The ending is the fun part: the crowd nodded along — and the moment the auction opened, did exactly the opposite and bought extravagantly.",
  },
  114: {
    ko: "한용운은 승려이자 3·1 독립선언서에 이름을 올린 33인 가운데 한 사람이다. 1926년에 낸 시집 『님의 침묵』의 첫 시가 이 시이고, 「님은 갔습니다. 아아 사랑하는 나의 님은 갔습니다」로 시작한다. 그 「님」이 떠난 연인인지, 잃어버린 나라인지, 부처인지는 읽는 사람의 몫으로 남아 있다. 이별을 다시 만날 믿음으로 바꾸는 이 구절은 시의 끝자락에 놓여 있다.",
    en: "Han Yong-un was a Buddhist monk and one of the thirty-three signers of Korea's 1919 Declaration of Independence. This is the title poem of his 1926 collection *The Silence of Love*, and it begins \"My love has gone. Ah, my beloved has gone.\" Whether that love is a lost lover, a lost country or the Buddha is left to the reader. This line, turning parting into faith in meeting again, comes near the poem's end.",
  },
  115: {
    ko: "윤동주는 1941년 11월, 대학 졸업을 앞두고 손수 묶은 시집 원고의 맨 앞에 이 시를 붙였다. 시집은 끝내 그의 손으로 나오지 못했다. 일본 유학 중 독립운동 혐의로 붙잡힌 그는 해방을 반년 앞둔 1945년 2월, 스물일곱에 후쿠오카 감옥에서 세상을 떠났다. 친구가 간직한 원고로 1948년에야 시집이 나왔다. 「부끄럼」이라는 말이 그래서 더 무겁다.",
    en: "In November 1941, about to graduate, Yun Dong-ju put this poem at the front of a collection he had bound by hand. He never saw it published. Arrested in Japan on charges of independence activity, he died in a Fukuoka prison in February 1945, aged twenty-seven, half a year before liberation. A friend kept the manuscript, and the book came out in 1948. That is why the word \"shame\" weighs so much here.",
  },
  116: {
    ko: "블레이크는 시를 쓰고, 그 시를 손수 동판에 새겨 찍고, 한 장 한 장 물감을 칠해 책을 만들었다. 『천국과 지옥의 결혼』은 그렇게 만든 책이다. 「악마의 목소리」에서 악마는 몸과 영혼이 따로라는 생각, 에너지는 악이라는 생각이 틀렸다고 말하고, 이 문장으로 끝맺는다. 같은 책의 「지옥의 격언」도 기막히게 엉뚱하니 함께 읽어 보자.",
    en: "Blake wrote his poems, etched them himself on copper plates, printed them and colored every page by hand. *The Marriage of Heaven and Hell* was made that way. In \"The Voice of the Devil,\" the devil says it is an error to think body and soul are separate, or that energy is evil — and ends with this line. The same book's \"Proverbs of Hell\" are wonderfully strange; read them too.",
  },
  117: {
    ko: "프로스트는 영국에 머물던 시절, 친구인 시인 에드워드 토머스와 자주 숲길을 걸었다. 토머스는 어느 길을 고르든 늘 다른 길을 아쉬워했고, 프로스트는 그 친구를 슬쩍 놀리려고 이 시를 썼다고 했다. 시를 처음부터 읽어 보면 두 길이 「사실 거의 같았다」는 구절이 나온다. 마지막 줄이 조금 다르게 들릴 것이다.",
    en: "While living in England, Frost often walked the woods with his friend the poet Edward Thomas. Whichever path Thomas chose, he always regretted the other one, and Frost said he wrote this poem to tease him gently. Read it from the start and you'll find the two roads were \"really about the same.\" The last lines may sound a little different after that.",
  },
  118: {
    ko: "셸리는 1819년 가을, 피렌체 근처 숲에서 폭풍을 몰고 오는 서풍을 맞으며 이 시를 썼다고 적었다. 시인은 바람에게 낙엽처럼 자신을 실어 가 달라고, 자기 말을 온 세상에 흩뿌려 달라고 외친다. 이 물음은 그 시의 마지막 줄이다. 셸리는 3년 뒤 스물아홉에 바다에서 배가 뒤집혀 세상을 떠났다.",
    en: "Shelley noted that he wrote this poem in a wood near Florence in the autumn of 1819, as the west wind gathered a storm. The poet begs the wind to lift him like a dead leaf and scatter his words across the world. This question is the poem's last line. Three years later, at twenty-nine, Shelley drowned when his boat went down at sea.",
  },
  119: {
    ko: "『파우스트』는 하늘에서 시작한다. 욥기처럼, 악마 메피스토펠레스가 주님께 파우스트를 타락시킬 수 있다고 내기를 건다. 주님은 이 말로 답하고, 이렇게 덧붙인다. 「착한 사람은 어두운 충동 속에서도 바른 길을 잘 알고 있다.」 헤매는 것은 애쓰는 사람의 몫이라는 것이다. 이 책에는 같은 작품의 두 대목이 더 실려 있다.",
    en: "*Faust* begins in Heaven. As in the Book of Job, the devil Mephistopheles bets the Lord he can lead Faust astray. The Lord answers with this line, and adds: \"A good man, in his dark striving, is well aware of the right way.\" Going astray is the lot of anyone who strives. This book has two more passages from the same work.",
  },
  120: {
    ko: "『예언자』에서, 알무스타파는 낯선 도시에서 12년을 기다린 끝에 고향으로 가는 배를 맞는다. 떠나기 전 사람들이 사랑, 결혼, 아이, 일에 대해 묻고, 그는 하나씩 답한다. 「일에 대하여」에서 이 문장 뒤에는 이런 말이 이어진다. 사랑 없이 마지못해 일하느니, 차라리 일을 그만두고 성전 문 앞에 앉아 동냥을 하라고.",
    en: "In *The Prophet*, Almustafa has waited twelve years in a foreign city when at last the ship that will take him home arrives. Before he leaves, the people ask him about love, marriage, children, work, and he answers each. In \"On Work,\" this line is followed by: if you cannot work with love but only with distaste, better to leave your work and sit at the temple gate and take alms.",
  },
  121: {
    ko: "「자기 신뢰」의 맨 마지막 문장이다. 남의 생각과 관습에 기대지 말고 자기 안의 목소리를 믿으라는 긴 글이, 결국 평화도 바깥에서 오지 않는다는 말로 끝난다. 바로 이어서 「원칙의 승리 말고는 그 무엇도 평화를 가져다주지 못한다」가 붙어 있다. 이 책에는 같은 글의 첫머리 쪽 문장 「너 자신을 믿어라」도 실려 있다.",
    en: "This is the very last sentence of \"Self-Reliance.\" A long essay urging you to trust the voice within rather than lean on others' opinions and customs ends by saying that peace, too, does not come from outside. Right after it: \"Nothing can bring you peace but the triumph of principles.\" This book also has \"Trust thyself,\" from earlier in the same essay.",
  },
  122: {
    ko: "포프의 『인간론』은 사람이 우주에서 어떤 자리에 있는지를 운율 맞춘 2행 연구로 풀어낸 긴 철학시다. 이 줄 바로 뒤에는 「사람은 지금 복된 적이 없고, 언제나 복될 것이다」가 이어진다. 희망이 솟는 까닭은 아직 이루지 못했기 때문이라는 것이다. 포프는 키가 140센티미터도 안 됐고 평생 병에 시달렸지만, 당대 최고의 시인이었다.",
    en: "Pope's *An Essay on Man* is a long philosophical poem in rhymed couplets about man's place in the universe. The next line is \"Man never Is, but always To be blest\" — hope springs precisely because we haven't arrived. Pope stood under four and a half feet tall and was ill all his life, yet he was the leading poet of his age.",
  },
  123: {
    ko: "『작은 아씨들』 13장, 여름 오후 언덕 위에서 네 자매와 로리는 저마다의 「공중누각」, 곧 꿈을 이야기한다. 메그는 아름다운 집, 베스는 가족과 함께 지내는 것, 에이미는 로마에서 그림을 그리는 것. 그리고 조가 이 말을 하고는 덧붙인다. 「아마 책을 써서 부자가 되고 유명해질 거야.」 조처럼, 올컷 자신도 글을 써서 가족을 먹여 살렸다.",
    en: "*Little Women*, chapter 13: on a summer afternoon on a hill, the four sisters and Laurie each describe their \"castle in the air.\" Meg wants a lovely house, Beth to stay safe at home with Father and Mother, Amy to paint in Rome. Jo says this, then adds: \"I think I shall write books, and get rich and famous.\" Like Jo, Alcott herself wrote to support her family.",
  },
  124: {
    ko: "『아이네이스』 5권, 아이네아스는 세상을 떠난 아버지를 기리며 배 경주를 연다. 결승선을 앞두고 앞서가던 배를 다른 배가 맹렬히 쫓고, 모두가 함성을 지른다. 이 구절은 그 숨 막히는 순간에 나온다. 성공이 그들을 키우고, 할 수 있다고 믿으니 할 수 있다. 승부는 마지막에 바다의 신들에게 올린 기도로 갈린다. 경기 장면만 읽어도 손에 땀이 난다.",
    en: "*Aeneid*, Book 5: Aeneas holds a boat race in memory of his father. Near the finish one ship chases the leader furiously while everyone roars. This line comes at that breathless moment: success feeds them; they can because they think they can. In the end the race is decided by a prayer to the gods of the sea. The race alone is worth reading — it will have your palms sweating.",
  },
  125: {
    ko: "이 시는 레우코노에라는 여인에게 건네는 짧은 노래다. 그녀는 바빌론의 점성술로 앞날을 알아보려 한다. 시인은 묻지 말라고, 신들이 정한 끝은 알 수 없다고 말한다. 「포도주를 거르고, 먼 희망은 짧게 잘라라. 우리가 말하는 사이에도 시샘하는 시간은 달아났다.」 그리고 이 말로 맺는다. 그 유명한 「카르페 디엠」이 여기서 나왔다.",
    en: "A short song addressed to a woman, Leuconoe, who wants to know the future from Babylonian astrology. Don't ask, says the poet; the end the gods have set can't be known. \"Strain the wine, and cut long hope short. Even as we speak, envious time has fled.\" Then he closes with this. The famous *carpe diem* comes from here.",
  },
  126: {
    ko: "오비디우스는 황제의 노여움을 사 흑해 끝 토미스로 쫓겨났고, 이 편지는 그곳에서 맞은 여섯 번째 여름에 친구에게 썼다. 그는 물방울은 바위를 뚫고, 반지는 닳고, 쟁기 날도 무뎌진다고 늘어놓는다. 그런데 하고 싶은 말은 그다음이다. 시간이 모든 것을 갉아먹는데, 나만은 닳지 않고 버티고 있다고. 끈기의 말로 알려진 구절이 사실은 유배자의 한탄이었다.",
    en: "Ovid had angered the emperor and been banished to Tomis on the Black Sea; he wrote this letter to a friend in his sixth summer there. Dripping water hollows stone, he says; a ring wears thin; even a plough's share is worn down. But his real point comes next: time devours everything — except him, who is not worn away. A line known as praise of persistence was really an exile's lament.",
  },
  127: {
    ko: "『신곡』 지옥편 26곡. 단테는 불꽃에 싸여 고통받는 율리시스를 만나고, 율리시스는 자기의 마지막 항해를 들려준다. 늙은 동료들과 세상의 끝이라던 헤라클레스의 기둥에 이르렀을 때, 그는 이 말로 그들을 설득해 그 너머 미지의 바다로 나아간다. 배는 끝내 가라앉는다. 테니슨의 「율리시스」가 바로 이 장면에서 태어났고, 그 시도 이 책에 있다.",
    en: "*Inferno*, Canto 26: Dante meets Ulysses, wrapped in flame, who tells of his last voyage. Reaching with his aging companions the Pillars of Hercules, the supposed end of the world, he persuades them with these words to sail on into the unknown sea. The ship goes down. Tennyson's \"Ulysses\" was born from this scene — and that poem is in this book too.",
  },
  128: {
    ko: "라퐁텐은 이솝 우화를 시로 다시 지었는데, 이 이야기는 교훈부터 먼저 말하고 시작한다. 거북이 토끼에게 내기를 걸자, 토끼는 비웃으며 풀을 뜯고, 바람 냄새를 맡고, 딴청을 부리다 뒤늦게 달린다. 결승선에는 이미 거북이 와 있다. 라퐁텐의 첫 우화집은 여섯 살 왕세자에게 바쳐졌다. 아이에게 읽히려던 책인데, 어른이 읽어야 할 책이 되었다.",
    en: "La Fontaine retold Aesop's fables in verse, and this one starts with its moral. The tortoise challenges the hare; the hare scoffs, nibbles grass, sniffs which way the wind blows, dawdles — and runs too late. The tortoise is already at the line. La Fontaine dedicated his first book of fables to the six-year-old Dauphin. Written for a child, it became a book for grown-ups.",
  },
  129: {
    ko: "윤동주가 연희전문학교에 들어간 해인 1938년에 쓴 시다. 「내를 건너서 숲으로 / 고개를 넘어서 마을로」 날마다 같은 길을 걷는다. 그런데 시인은 그 길을 어제도 가고 오늘도 갈 「새로운 길」이라고 부른다. 같은 길도 오늘의 마음으로 걸으면 새 길이 된다. 「서시」보다 3년 앞서 쓴, 젊고 밝은 시다.",
    en: "Yun Dong-ju wrote this in 1938, the year he entered Yonhi College in Seoul. \"Across the stream to the woods, over the pass to the village\" — the same road every day. Yet he calls it \"my road, a new road,\" walked yesterday and to be walked today. The same road, walked with today's heart, becomes new. A young, bright poem, written three years before his \"Prologue.\"",
  },
  130: {
    ko: "이백은 당나라 황제의 부름을 받고 장안에 갔지만, 궁정에서 뜻을 펴지 못하고 쫓겨나듯 떠났다. 「행로난」은 그 무렵의 노래다. 만 냥짜리 술과 안주를 앞에 두고도 넘어가지 않아, 칼을 뽑아 사방을 둘러봐도 마음이 아득하다. 「갈 길이 어렵구나, 갈림길은 많은데 내 길은 어디 있나」 하고 탄식한 끝에, 시는 이 두 줄로 몸을 일으킨다.",
    en: "Li Bai was summoned to the court at Chang'an but could not make his way there and left, more or less driven out. \"The Hard Road\" belongs to that time. Before wine and dishes worth ten thousand coins he cannot eat; he draws his sword and looks around, lost. \"The road is hard! So many forks — where is mine?\" After that cry, the poem lifts itself with these two lines.",
  },
  131: {
    ko: "『오만과 편견』 31장, 엘리자베스는 로징스 저택에서 피아노를 치고 있다. 다아시가 일부러 다가와 가까이 서서 듣자, 그녀는 웃으며 쏘아붙인다. 「저를 겁주려고 그렇게 위엄 있게 오셨나요?」 그리고 이 말을 덧붙인다. 아직 서로를 오해하고 있는 두 사람이 은근히 끌리는 장면이다. 이 고집 덕분에, 엘리자베스는 지금도 가장 사랑받는 주인공 가운데 하나다.",
    en: "*Pride and Prejudice*, chapter 31: Elizabeth is playing the piano at Rosings. When Darcy deliberately comes and stands close to listen, she teases him: \"You mean to frighten me, Mr. Darcy, by coming in all this state to hear me.\" Then she adds this. Two people who still misjudge each other, quietly drawn together. Thanks to this stubbornness, Elizabeth remains one of the best-loved heroines ever written.",
  },
  132: {
    ko: "1860년 2월, 일리노이의 시골 변호사 링컨은 뉴욕의 쿠퍼 유니언에서 노예제 확대에 맞서는 연설을 했다. 이 문장은 그 연설의 마지막 문장이다. 동부 사람들 앞에서 처음 선 이 연설로 그는 단숨에 전국적인 인물이 되었고, 몇 달 뒤 대통령 후보가 되었다. 그날 찍은 사진과 이 연설이 자기를 대통령으로 만들었다고 그는 훗날 말했다고 전한다.",
    en: "In February 1860 Lincoln, a country lawyer from Illinois, spoke at Cooper Union in New York against the spread of slavery. This is the speech's last sentence. His first appearance before an Eastern audience made him a national figure overnight, and within months he was the party's candidate for president. He is said to have credited that day's photograph and this speech with making him president.",
  },
  133: {
    ko: "마르쿠스는 열두 살에 철학자의 옷을 입고 다닐 만큼 철학을 사랑했고, 황제가 된 뒤에도 공부를 놓지 않았다. 그런 그가 『명상록』 10권에서 스스로를 다그친다. 좋은 사람이 어때야 하는지 그만 논하고, 그런 사람이 되라고. 평생 철학을 읽고 논한 사람이 내린 결론이라 무게가 있다. 철학을 읽기만 하는 우리에게도 하는 말 같다.",
    en: "Marcus loved philosophy so much that at twelve he took to wearing a philosopher's rough cloak, and even as emperor he never stopped studying. Yet here, in Book 10, he scolds himself: stop arguing about what a good man should be, and be one. Coming from a man who read and argued philosophy all his life, the conclusion carries weight. It sounds meant for those of us who only read philosophy, too.",
  },
  134: {
    ko: "『미들마치』 51장. 윌 래디슬로는 사랑하는 도러시아와 결코 맺어질 수 없다고 생각한다. 그녀의 죽은 남편이 유언장에, 그녀가 윌과 결혼하면 재산을 잃게 해 두었기 때문이다. 「우리는 영영 갈라졌어」라고 중얼거리는 그 뒤에 작가가 이 문장을 덧붙인다. 그러니 이 말은 절망 속에 아직 희망이 살아 있다는 작가의 귀띔이다.",
    en: "*Middlemarch*, chapter 51. Will Ladislaw believes he can never be with Dorothea, because her late husband's will strips her of her fortune if she marries Will. \"We are forever divided,\" he says — and after that the author adds this sentence. It is Eliot's quiet hint that hope is still alive inside his despair.",
  },
  135: {
    ko: "『월든』 2장은 소로가 왜 숲으로 들어갔는지를 말하는 장이다. 「나는 삶을 의도한 대로 살고 싶어서 숲으로 갔다」는 그 유명한 문장도 여기 있다. 바로 앞에서 그는 「우리 삶은 자잘한 일로 조각조각 흩어진다」고 말한다. 그리고 이 짧은 말을 두 번 되풀이한다. 할 일을 백 가지에서 두세 가지로, 끼니를 세 번에서 한 번으로 줄이라고.",
    en: "Chapter 2 of *Walden* tells why Thoreau went to the woods; the famous \"I went to the woods because I wished to live deliberately\" is here. Just before this he writes, \"Our life is frittered away by detail.\" Then he says these two words, twice: keep your affairs to two or three, not a hundred; eat one meal a day instead of three, if need be.",
  },
  136: {
    ko: "『햄릿』 1막 3장, 대신 폴로니어스가 파리로 떠나는 아들에게 이것저것 당부를 늘어놓는다. 「돈은 빌려주지도 빌리지도 마라」 같은 잔소리 끝에 나오는 말이 이것이다. 이어서 「그러면 밤이 낮을 따르듯, 누구에게도 거짓되지 않으리라」고 말한다. 그런데 정작 폴로니어스는 극 내내 엿듣고 꾸미는 인물이다. 그래서 이 말이 더 묘하게 들린다.",
    en: "*Hamlet*, Act 1, Scene 3: Polonius showers his son, leaving for Paris, with advice. After nagging like \"Neither a borrower nor a lender be\" comes this — and then: \"And it must follow, as the night the day, / Thou canst not then be false to any man.\" Yet Polonius himself spends the play eavesdropping and scheming, which makes the line ring rather strangely.",
  },
  137: {
    ko: "1900년대 초, 에디슨은 새 축전지를 만들려고 실험을 거듭하고 있었다. 동료 맬러리가 연구소에 가 보니, 그는 이미 9천 번 넘게 실험하고도 쓸 만한 결과를 하나도 얻지 못한 상태였다. 안쓰러운 마음에 「그 많은 일을 하고도 결과가 없다니 안타깝다」고 하자, 에디슨은 웃으며 이렇게 받아쳤다. 그 축전지는 몇 해 뒤 결국 완성되었다.",
    en: "In the early 1900s Edison was experimenting endlessly to build a new storage battery. When his colleague Mallory visited the lab, Edison had done over nine thousand experiments without a single promising result. Sympathizing, Mallory said it was a shame to have done so much work without getting any results — and Edison, smiling, shot back with this. The battery was finished a few years later.",
  },
  138: {
    ko: "1910년 4월, 대통령에서 물러난 루스벨트는 유럽을 돌다 파리 소르본에서 연설했다. 이 문장은 「중요한 것은 비평하는 사람이 아니라, 경기장에 서서 먼지와 땀과 피로 얼굴이 범벅된 사람이다」로 시작하는 대목 안에 있다. 사람들은 이 대목을 「경기장의 사나이」라 부르며 지금도 즐겨 인용한다. 연설 전문은 꽤 길지만, 이 한 단락만은 꼭 읽어 보자.",
    en: "In April 1910, a year out of the presidency, Theodore Roosevelt was touring Europe and spoke at the Sorbonne in Paris. This sentence sits inside the passage that begins \"It is not the critic who counts\" and praises the man \"actually in the arena, whose face is marred by dust and sweat and blood.\" People call it \"The Man in the Arena\" and still quote it often. The whole speech is long, but this one paragraph is worth reading in full.",
  },
  139: {
    ko: "1818년, 키츠의 긴 시 『엔디미온』은 잡지 비평가들에게 혹평을 받았다. 이 문장은 그 뒤 출판인 헤시에게 보낸 편지에 있다. 그는 칭찬도 비난도 잠깐일 뿐, 자기 작품을 가장 엄하게 비판하는 사람은 자기 자신이라고 말한다. 그때 그는 스물두 살이었다. 2년 남짓 뒤, 키츠는 스물다섯에 폐병으로 세상을 떠났지만, 끝내 가장 위대한 시인들 사이에 들었다.",
    en: "In 1818 Keats's long poem *Endymion* was savaged by the magazine critics. These words come from a letter he then wrote to his publisher Hessey: praise or blame lasts only a moment; his harshest critic is himself. He was twenty-two. Little more than two years later he died of consumption at twenty-five — and did, in the end, take his place among the greatest.",
  },
  140: {
    ko: "제목은 성 아우구스티누스의 말에서 왔다. 우리 잘못들을 발밑에 밟고 오르면, 그것으로 사다리를 만들 수 있다는 것이다. 롱펠로는 이 생각을 시로 옮겨, 큰 사람들이 높은 곳에 오른 것은 단번이 아니라 남들 잠든 밤에 한 칸씩 오른 덕이라고 말한다. 이 책에는 롱펠로의 시와 소설 구절이 두 편 더 있다.",
    en: "The title comes from a saying of St. Augustine: if we tread our vices underfoot, we can make a ladder of them. Longfellow turns the thought into verse — the great reached their heights not in a single flight, but rung by rung while others slept. This book has two more passages by Longfellow, from a poem and from a novel.",
  },
  141: {
    ko: "『도덕경』 41장은 뒤집힌 말들의 목록이다. 「큰 네모는 모서리가 없고, 큰 그릇은 늦게 이루어지며, 큰 소리는 들리지 않고, 큰 형상은 모양이 없다.」 그런데 1970년대 중국 마왕퇴 무덤에서 나온 비단 사본에는 이 구절이 「큰 그릇은 이루어짐이 없다」로 적혀 있다. 늦게 이루어지는 걸까, 끝내 완성되지 않는 걸까. 둘 다 곱씹어 볼 만하다.",
    en: "Chapter 41 of the *Tao Te Ching* is a list of reversals: \"The great square has no corners; the great vessel is late in the making; the great sound is hard to hear; the great image has no shape.\" But a silk manuscript found in a tomb at Mawangdui in the 1970s writes this line as \"the great vessel is never completed.\" Late in the making, or never finished at all? Both are worth chewing on.",
  },
  142: {
    ko: "맹자는 이 말 앞에 「무엇을 하는 것은 우물을 파는 것과 같다」고 먼저 말한다. 한 길은 사람 키쯤이니, 아홉 길이면 꽤 깊다. 그만큼 팠어도 물이 나오기 전에 멈추면, 처음부터 안 판 것과 다르지 않다는 것이다. 짧지만 아픈 말이다. 이 책에는 『맹자』의 다른 두 구절도 실려 있다.",
    en: "Before this line Mencius says, \"To do something is like digging a well.\" A ren was about a man's height, so nine is deep indeed. Dig that far, stop before you reach water, and it's no different from never having dug. Short, and it stings. This book has two other passages from the *Mencius*.",
  },
  143: {
    ko: "『월든』의 맺음말에서 소로는 가난을 탓하지 말라고 말한다. 이 문장 바로 뒤에는 「구빈원에서도 즐겁고 가슴 설레는 빛나는 시간을 가질 수 있을 것이다」가 이어지고, 「지는 해는 부자의 집 창에도 구빈원의 창에도 똑같이 밝게 비친다」고 덧붙인다. 2년 넘게 오두막에서 살아 본 사람이 하는 말이라 허투루 들리지 않는다.",
    en: "In the Conclusion of *Walden*, Thoreau tells us not to blame poverty. Right after this sentence comes: \"You may perhaps have some pleasant, thrilling, glorious hours, even in a poor-house,\" and \"the setting sun is reflected from the windows of the alms-house as brightly as from the rich man's abode.\" From someone who lived over two years in a cabin, it doesn't ring hollow.",
  },
  144: {
    ko: "디킨슨이 세상을 떠난 뒤 1890년에 처음 나온 시집에서, 「삶」이라는 묶음의 여섯 번째 시다. 이 시는 「한 사람의 아픔을 덜어 주거나 / 지친 울새 한 마리를 둥지로 돌려보낼 수 있다면」으로 이어진다. 거창한 업적이 아니라 아주 작은 도움 하나로도 삶은 헛되지 않다는 것이다. 평생 집 밖을 잘 나서지 않은 시인의 말이라 더 다정하다.",
    en: "This is the sixth poem in the section \"Life\" of the first book of Dickinson's poems, published in 1890 after her death. It goes on: \"If I can ease one life the aching, / Or cool one pain, / Or help one fainting robin / Unto his nest again.\" Not grand achievements — even one small kindness keeps a life from being in vain. From a poet who rarely left her house, it is all the tenderer.",
  },
  145: {
    ko: "『대사들』의 주인공 스트레더는 쉰다섯 살이다. 그는 약혼녀의 부탁으로 파리에 간 그 집 아들을 데려오러 왔다가, 오히려 파리에 마음을 빼앗긴다. 한 조각가의 정원 파티에서 그는 젊은 친구에게 이 말을 쏟아 낸다. 자기는 너무 늦었지만 너는 그러지 말라고. 헨리 제임스는 실제로 한 작가가 파리의 정원에서 젊은이에게 한 말에서 이 소설을 떠올렸다고 밝혔다.",
    en: "Strether, the hero of *The Ambassadors*, is fifty-five. Sent to Paris by his fiancée to bring her son home, he finds himself captivated by Paris instead. At a sculptor's garden party he pours this out to a young friend: it's too late for me, but don't you make the mistake. James said the novel grew from a remark an older writer actually made to a young man in a Paris garden.",
  },
  146: {
    ko: "812년, 한유는 나라의 최고 학교에서 학생들을 가르치고 있었다. 이 글은 그가 학생들에게 이 말로 훈계하자, 한 학생이 웃으며 대드는 장면으로 이어진다. 「선생님은 그렇게 부지런하신데, 왜 벼슬길에서는 늘 밀려나고 살림은 가난하십니까?」 한유는 그 물음에 차분히 답한다. 자기 처지를 웃음으로 버무린 이 글은 당나라 문장의 명편으로 꼽힌다.",
    en: "In 812 Han Yu was teaching at the empire's highest academy. This piece has him lecture the students with these words — and then a student laughs and talks back: \"Sir, if you're so diligent, why are you always passed over in office, and so poor?\" Han Yu answers him calmly. Wrapping his own lot in humor, the essay is counted among the masterpieces of Tang prose.",
  },
  147: {
    ko: "1783년 베를린의 한 월간지에 「계몽이란 무엇인가」라는 물음이 실렸고, 이듬해 칸트가 같은 잡지에 짧은 글로 답했다. 계몽이란 「스스로 초래한 미성년 상태에서 벗어나는 것」이고, 그 표어가 바로 이 말이다. 원문 「Sapere aude」는 호라티우스의 시구에서 빌린 것인데, 이 책에도 그 구절이 실려 있다. 「감히 지혜로워져라. 시작하라.」 언젠가 넘기다 만나게 될 것이다.",
    en: "In 1783 a Berlin monthly asked \"What is enlightenment?\", and the next year Kant answered in the same journal with a short essay. Enlightenment, he wrote, is \"man's emergence from his self-incurred immaturity,\" and this was its motto. The Latin, *Sapere aude*, comes from a line of Horace — a line that is also in this book: \"Dare to be wise; begin!\" You may come across it one day as you turn the pages.",
  },
  148: {
    ko: "1643년 영국 의회는 모든 책을 출판 전에 허가받게 하는 법을 만들었다. 밀턴은 이에 맞서 『아레오파기티카』를 썼고, 허가 없이 그대로 펴냈다. 그는 좋은 책을 죽이는 것은 사람을 죽이는 것과 거의 같다고 말한다. 이 문장은 그 글의 절정이다. 표현의 자유를 말할 때 지금도 가장 먼저 꺼내 드는 글 가운데 하나다.",
    en: "In 1643 the English Parliament required every book to be licensed before printing. Milton answered with *Areopagitica* — and published it without a license. To kill a good book, he says, is almost to kill a man. This sentence is the essay's climax, and it is still among the first texts quoted whenever freedom of expression is at stake.",
  },
  149: {
    ko: "『파우스트』 2부의 마지막. 늙고 눈먼 파우스트는 바다를 막아 새 땅을 일구는 꿈을 꾸고 있다. 사실 그 소리는 일꾼들이 아니라 그의 무덤을 파는 소리지만, 그는 자유로운 땅에서 자유로운 사람들이 사는 모습을 그리며 이 말을 하고 숨을 거둔다. 괴테는 이 결말을 세상을 떠나기 몇 달 전에 마쳤다. 60년 걸린 작품의 마지막 말이다.",
    en: "The end of *Faust*, Part Two. Old and blind, Faust dreams of holding back the sea to make new land. The digging he hears is not workers but men digging his grave — yet, picturing free people on free land, he speaks these words and dies. Goethe finished this ending months before his own death. The last word of a work sixty years in the making.",
  },
  150: {
    ko: "열여섯 살의 더글러스는 노예를 길들이기로 이름난 코비에게 보내져 매질을 견디며 살았다. 이 문장은 그가 마침내 코비에게 맞서 싸운 날의 이야기를 시작하는 말이다. 그 싸움 뒤로 코비는 다시는 그를 때리지 못했고, 그는 그날을 자유를 향한 전환점으로 꼽았다. 이 책은 그가 탈출한 지 7년 뒤 실명을 걸고 펴낸 것이다.",
    en: "At sixteen Douglass was sent to Covey, a notorious \"slave-breaker,\" and endured his whippings. This sentence opens the story of the day he finally fought back. After that fight Covey never laid a hand on him again, and Douglass called that day the turning point of his life. He published this book seven years after his escape, under his real name — at great risk.",
  },
  151: {
    ko: "안데르센의 짧은 동화다. 나비 한 마리가 신붓감을 찾아 꽃들 사이를 오가는데, 너무 오래 고르다 그만 홀로 늙어 버린다. 늦가을 비바람을 피해 난롯불 따뜻한 방 안에 들어오니 살 수는 있었지만, 그는 이렇게 외치며 창으로 날아간다. 그리고 사람 눈에 띄어 핀에 꽂힌 채 진열 상자에 들어간다. 웃기면서도 쓸쓸한, 안데르센다운 이야기다.",
    en: "A short tale by Andersen. A butterfly flits among the flowers looking for a bride, but takes so long choosing that he grows old alone. In late autumn he comes indoors out of the wind and rain, where a stove makes it summer-warm; he can live there — but cries this and flies at the window. He is spotted, admired, and pinned in a curiosity box. Funny and lonely at once, pure Andersen.",
  },
  152: {
    ko: "랍비 벤 에즈라는 12세기 스페인의 실제 유대인 학자다. 브라우닝은 그의 입을 빌려, 늙음은 쇠퇴가 아니라 삶이 완성되는 때라고 노래한다. 이 구절 바로 뒤에 「삶의 마지막, 처음은 그것을 위해 지어졌다」가 이어진다. 젊음은 늙음을 위한 준비였다는 것이다. 이 책에는 같은 시인의 「안드레아 델 사르토」도 있다.",
    en: "Rabbi Ben Ezra was a real twelfth-century Jewish scholar from Spain. Through his voice Browning sings that age is not decline but life's fulfilment. Right after these words: \"The last of life, for which the first was made.\" Youth, that is, was preparation for age. This book also has Browning's \"Andrea del Sarto.\"",
  },
  153: {
    ko: "1895년 애틀랜타 박람회에서 워싱턴은 흑인으로서는 드물게 백인과 흑인이 섞인 청중 앞에 섰다. 이 연설로 그는 하루아침에 전국적인 지도자가 되었지만, 차별을 너무 순순히 받아들였다는 비판도 받았다. 대표적인 비판자가 훗날의 사상가 W. E. B. 듀보이스다. 두 사람의 논쟁까지 찾아 읽으면 이 문장이 훨씬 입체적으로 보인다.",
    en: "At the 1895 Atlanta Exposition, Washington stood — rarely for a Black man then — before an audience of both Black and white listeners. The speech made him a national leader overnight, but he was also criticized for accepting segregation too readily; his best-known critic was W. E. B. Du Bois. Read their debate too, and this sentence becomes far more three-dimensional.",
  },
  154: {
    ko: "증자는 공자의 제자이고, 공자의 손자 자사를 가르쳤다고 전한다. 이 말은 이렇게 이어진다. 「어짊을 자기 짐으로 삼았으니 무겁지 않은가. 죽은 뒤에야 내려놓으니 멀지 않은가.」 그러니 넓고 굳센 뜻이 필요하다는 것이다. 「임중도원」, 짐은 무겁고 길은 멀다는 말이 바로 여기서 나왔다.",
    en: "Zengzi was a disciple of Confucius and is said to have taught Confucius's grandson Zisi. The saying goes on: \"Perfect virtue is the burden he takes upon himself — is it not heavy? Only with death does his course stop — is it not long?\" Hence the need for breadth and strength of mind. The Chinese idiom \"the burden is heavy and the road is long\" comes from here.",
  },
  155: {
    ko: "에이브러햄 영감이 시간에 대해 이야기하는 대목이다. 「삶을 사랑하는가? 그렇다면 시간을 낭비하지 마라. 삶은 시간으로 지어졌으니까.」 그리고 이 격언이 이어진다. 머리말 끝에서 프랭클린은 이 격언들 가운데 자기 지혜는 십 분의 일도 안 되고, 온 시대와 나라의 지혜를 주워 모은 것이라고 털어놓는다.",
    en: "This is from Father Abraham's passage on time: \"Dost thou love life, then do not squander time, for that is the stuff life is made of.\" Then comes this proverb. At the end of the preface Franklin admits that not a tenth part of this wisdom was his own — rather \"the gleanings I had made of the sense of all ages and nations.\"",
  },
  156: {
    ko: "타고르는 1913년 아시아 사람으로는 처음 노벨 문학상을 받았다. 『길 잃은 새』는 1916년 일본을 여행하며 하이쿠의 짧은 시에 끌려 쓴 짧은 시 300여 편을 모은 책이다. 이 구절은 그 여섯 번째다. 한두 줄짜리 시들이라 아무 쪽이나 펼쳐 읽기 좋다. 이 앱처럼.",
    en: "In 1913 Tagore became the first Asian to win the Nobel Prize in Literature. *Stray Birds* collects some three hundred short poems he wrote in 1916 while travelling in Japan, drawn to the brevity of haiku. This is the sixth. One- and two-line poems, made for opening at any page — like this app.",
  },
  157: {
    ko: "1933년 3월, 대공황이 가장 깊던 때다. 은행들이 줄줄이 문을 닫고 노동자 넷 중 하나가 일자리를 잃었다. 취임식 연단에 선 루스벨트는 이 말로 연설을 시작했다. 이어서 두려움을 「후퇴를 전진으로 바꾸려는 노력을 마비시키는, 이름 없고 이유 없는 공포」라고 불렀다. 그는 이틀 뒤 모든 은행의 문을 잠시 닫게 하고 은행 정리에 들어갔다.",
    en: "March 1933, the depth of the Great Depression: banks were failing one after another and a quarter of workers had lost their jobs. Taking the oath, Roosevelt opened his speech with this, and went on to call that fear a \"nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance.\" Two days later he closed all the banks to set them in order.",
  },
  158: {
    ko: "「경험에 대하여」는 『에세』의 맨 마지막 글이다. 몽테뉴는 말년에 신장 결석으로 지독한 통증을 겪었고, 이 글에서 그 아픔을 숨김없이 이야기한다. 이 문장도 아플까 봐 미리 겁내는 것이 아픔보다 더 괴롭다는 이야기 속에 있다. 철학자의 말이라기보다, 아파 본 사람의 말이다.",
    en: "\"Of Experience\" is the very last of the *Essays*. In his later years Montaigne suffered agonizing kidney stones, and here he writes about the pain openly. This sentence sits in that discussion: dreading pain hurts more than the pain itself. Less a philosopher's maxim than the words of someone who has hurt.",
  },
  159: {
    ko: "『라셀라스』 6장, 행복의 골짜기에 사는 한 장인이 하늘을 나는 날개를 만들겠다고 나선다. 왕자가 이런저런 걱정을 늘어놓자, 장인은 이 말로 받아친다. 1년 뒤 마침내 그는 날개를 달고 벼랑에서 뛰어내렸다. 그리고 곧장 호수에 빠졌는데, 날개가 물에 떠서 목숨은 건졌다. 그래도 그는 시도했다.",
    en: "*Rasselas*, chapter 6: an artist in the Happy Valley sets out to build wings for flying. When the prince raises one doubt after another, the artist replies with this. A year later he finally straps on the wings and leaps from a cliff — and drops straight into the lake, where the wings, useless in the air, keep him afloat. Still, he tried.",
  },
  160: {
    ko: "『하이페리온』의 주인공 플레밍은 사랑을 거절당한 상처를 안고 유럽을 떠돈다. 어느 날 더위를 피해 들어간 작은 예배당에서, 그는 무너지듯 무릎을 꿇고 울다가 벽의 대리석 묘비에 새겨진 이 글을 읽는다. 무덤 속 이름 모를 이가 입을 열어, 어떤 친구도 해 주지 못한 위로를 건네는 것 같았다. 플레밍은 롱펠로 자신이다. 그는 자신을 거절했던 그 사람과 몇 해 뒤 끝내 결혼했다.",
    en: "Flemming, the hero of *Hyperion*, wanders Europe nursing the wound of rejected love. One hot day he steps into a little chapel, falls to his knees weeping, and reads this inscription on a marble tablet in the wall. It seemed as if the unknown occupant of that grave had spoken the comfort no friend had yet given him. Flemming is Longfellow himself — who, years later, did marry the woman who had turned him down.",
  },
  161: {
    ko: "이 책에 실린 「자기 일을 찾은 사람은 복되다」와 같은 「노동」 장에 있는 말이다. 칼라일은 이 말을 몸으로 겪었다. 1835년, 그가 쓴 『프랑스 혁명사』 1권 원고를 친구 밀이 빌려 갔는데, 그 집 하녀가 휴지인 줄 알고 불쏘시개로 태워 버렸다. 칼라일은 처음부터 다시 썼다. 그 친구가 바로 이 책에 실린 『자유론』의 존 스튜어트 밀이다.",
    en: "From the same chapter, \"Labour,\" as \"Blessed is he who has found his work,\" also in this book. Carlyle lived this line. In 1835 his friend borrowed the manuscript of the first volume of *The French Revolution*, and a maid in that house took it for waste paper and burned it as kindling. Carlyle wrote it all again. The friend was John Stuart Mill, whose *On Liberty* is in this book.",
  },
  162: {
    ko: "『자조론』이 성공만 떠받든다는 비판이 나오자, 스마일스는 머리말에서 이렇게 답했다. 가장 훌륭한 사람들도 좋은 일에서 실패할 수 있고, 그들도 실패하려고 애쓴 것은 아니라고. 그리고 이 문장을 덧붙였다. 무엇을 이루었느냐보다 무엇을 위해 애썼느냐가 먼저라는 것이다. 이 책에는 같은 책의 「실패에서 더 많은 지혜를 배운다」도 있다.",
    en: "When critics said *Self-Help* worshipped success, Smiles answered in his preface: even the best people may fail in the best of causes, and they didn't try to fail either. Then he added this. What you strove for comes before what you achieved. This book also has \"We learn wisdom from failure much more than from success,\" from the same work.",
  },
  163: {
    ko: "675년, 스물여섯 살 무렵의 왕발은 지금의 베트남 북부에서 벼슬하던 아버지를 뵈러 가던 길에 남창의 등왕각 잔치에 들렀다가, 그 자리에서 이 글을 단숨에 지었다고 전한다. 「지는 노을은 외로운 따오기와 나란히 날고, 가을 물은 긴 하늘과 한 빛이다」라는 구절로 유명하다. 이 문장 바로 앞에는 「늙을수록 더욱 씩씩해야 한다」가 있다. 왕발은 이듬해 아버지를 뵙고 돌아오다 바다에 빠져 세상을 떠났다.",
    en: "In 675 Wang Bo, about twenty-six, was on his way to visit his father, an official in what is now northern Vietnam, when he stopped at a banquet at the Pavilion of Prince Teng in Nanchang and is said to have written this preface then and there. It is famous for \"the sunset clouds fly with a lone wild duck; the autumn water shares one color with the endless sky.\" Just before this line: \"Old, one should grow all the bolder.\" Returning from his father the next year, he drowned.",
  },
  164: {
    ko: "헬렌 켈러가 아홉 살 때 시인이자 의사인 올리버 웬델 홈스에게 보낸 편지다. 그녀는 맹아학교에서 「꼬마 제이키」라는 슬픈 이야기를 읽고 있었다. 제이키는 가난하고 앞을 못 보는 아이였다. 어릴 땐 모두가 늘 행복한 줄 알았는데, 이제는 고통을 안다고 쓰고, 이 문장을 덧붙인다. 아홉 살 아이의 편지라는 게 믿기지 않는다.",
    en: "A letter nine-year-old Helen Keller wrote to Oliver Wendell Holmes, poet and physician. At the school for the blind she was reading a sad story, \"Little Jakey,\" about a poor blind boy. When she was small, she writes, she thought everybody was always happy; now she knows about pain — and she adds this. Hard to believe it's from a nine-year-old.",
  },
  165: {
    ko: "「장진주」는 「술을 권하노라」라는 뜻의 노래다. 「그대는 보지 못했는가, 황하의 물이 하늘에서 내려와 바다로 달려가 다시 오지 않는 것을」로 시작한다. 이백은 덧없는 인생을 한탄하다가 이 구절에서 자신을 일으켜 세운다. 바로 뒤에 「천금은 다 써 버려도 다시 돌아온다」가 이어진다. 소리 내어 읽어야 제맛인 시다.",
    en: "\"Bring In the Wine\" is a drinking song. It opens: \"Do you not see the waters of the Yellow River coming down from heaven, rushing to the sea, never to return?\" Lamenting how fleeting life is, Li Bai pulls himself up with this line — followed by \"Spend a thousand pieces of gold, and they'll come back again.\" A poem that only truly works read aloud.",
  },
  166: {
    ko: "제갈량이 세상을 떠나기 얼마 전, 여덟 살 아들 첨에게 남긴 짧은 편지다. 86자밖에 안 되는 이 글은 「군자는 고요함으로 몸을 닦고, 검소함으로 덕을 기른다」로 시작한다. 천하를 놓고 싸우던 재상이 아들에게 남긴 말이 고요함과 담박함이었다. 그 아들 첨은 훗날 나라를 지키다 전사했다.",
    en: "A short letter Zhuge Liang left his eight-year-old son Zhan not long before his death. Just eighty-six characters, it begins: \"A gentleman cultivates himself through stillness and nourishes his virtue through frugality.\" The chancellor who fought over an empire left his son stillness and simplicity. That son later died in battle defending their state.",
  },
  167: {
    ko: "기원전 43년, 로마는 카이사르 암살 뒤 내전으로 치닫고 있었다. 키케로는 안토니우스를 탄핵하는 연설을 잇달아 했는데, 열두 번째 연설에서 그는 안토니우스에게 평화 사절을 보내자는 안에 처음엔 자기도 찬성했다고 털어놓는다. 그리고 이 말로 생각을 바꾼다. 그해 겨울, 키케로는 안토니우스가 보낸 병사들의 손에 목숨을 잃었다.",
    en: "In 43 BC Rome was sliding into civil war after Caesar's murder. Cicero gave speech after speech against Mark Antony; in the twelfth he admits that he himself had at first supported sending a peace embassy to Antony, and with these words changes his mind. That December, Cicero was killed by soldiers Antony sent after him.",
  },
  168: {
    ko: "자공은 공자의 제자 가운데 말을 가장 잘하고 장사로 큰 부자가 된 사람이다. 이 말은 그가 스승을 이어 군자를 설명한 대목이다. 해와 달이 가려지면 모든 사람이 보지만, 다시 밝아지면 모두가 우러러본다. 잘못을 숨기지 말라는 말이다. 이 책의 공자 「잘못하고도 고치지 않는 것」과 나란히 읽어 보자.",
    en: "Zigong was the most eloquent of Confucius's disciples, and a merchant who grew very rich. Here he follows his teacher in describing the gentleman: when the sun or moon is eclipsed, everyone sees it; when it shines again, everyone looks up. Don't hide your mistakes. Read it beside Confucius's \"To have faults and not to reform them,\" also in this book.",
  },
  169: {
    ko: "『중용』 20장, 공자가 노나라 임금에게 나라 다스리는 법을 답하는 대목이다. 이 문장 바로 뒤에 「말을 미리 정하면 막히지 않고, 일을 미리 정하면 곤란하지 않고, 행동을 미리 정하면 탈이 없다」가 이어진다. 같은 장의 「남이 한 번에 해내면 나는 백 번을 한다」도 이 책에 있다.",
    en: "*Doctrine of the Mean*, chapter 20, from Confucius's answer to the Duke of Lu on governing. Right after this line: \"If words are settled beforehand, there will be no stumbling; if affairs, no difficulty; if conduct, no remorse.\" \"If another man succeeds by one effort, he will use a hundred,\" from the same chapter, is also in this book.",
  },
  170: {
    ko: "디킨스가 마지막으로 완성한 소설 『우리 서로의 친구』의 한 장면이다. 부잣집에서 자란 철없는 아가씨 벨라가 「저는 세상에 쓸모없는 사람이에요」라고 하자, 비서 로크스미스가 이렇게 받는다. 벨라는 울먹이며 「그런데 저는 누구의 짐도 덜어 주지 않는걸요」 하고 대꾸한다. 그 로크스미스에게는 큰 비밀이 있다. 그 비밀이 이 긴 소설을 끌고 간다.",
    en: "A scene from *Our Mutual Friend*, the last novel Dickens completed. When Bella, a spoiled young woman brought up in a rich house, says she is useless enough in this world, the secretary Rokesmith answers with this. Half-crying, Bella protests that she doesn't lighten anyone's burden. Rokesmith hides a great secret — and that secret drives this long novel.",
  },
  171: {
    ko: "『미들마치』의 맨 마지막 문단이다. 엘리엇은 이 긴 소설의 주인공 도러시아가 세상에 이름을 남기지 못했다고 말하며, 이렇게 맺는다. 세상이 나쁘지 않은 것은 「숨은 삶을 성실히 살다가, 아무도 찾지 않는 무덤에 잠든 사람들」 덕분이라고. 소설의 마지막 문장이 이토록 따뜻한 경우는 드물다.",
    en: "This is the closing paragraph of *Middlemarch*. Eliot says her heroine Dorothea left no name in the world, and ends: things are not so ill with you and me as they might have been, thanks to those \"who lived faithfully a hidden life, and rest in unvisited tombs.\" Rarely is a novel's last sentence so warm.",
  },
  172: {
    ko: "『순자』의 첫 편 「권학」의 첫 문장들이다. 「청출어람」, 제자가 스승보다 나을 수 있다는 그 말이 바로 여기서 나왔다. 순자는 사람이 타고난 그대로는 선하지 않다고 보았다. 그러니 배움은 쪽빛을 더 푸르게, 물을 더 차게 만드는 일이다. 같은 편의 「새기기를 그치지 않으면 쇠와 돌도 새긴다」도 이 책에 있다.",
    en: "These are the opening sentences of \"An Exhortation to Learning,\" the first chapter of the *Xunzi* — the source of the saying that the student can be bluer than the indigo he came from. Xunzi held that human nature, left as it is, is not good; learning is what makes the blue bluer and the water colder. \"Carve without giving up, and metal and stone can be engraved,\" from the same chapter, is also in this book.",
  },
  173: {
    ko: "자하는 공자의 제자 가운데 문학과 학문으로 이름난 사람이다. 공자가 세상을 떠난 뒤 위나라에서 제자들을 길렀고, 아들을 잃고 너무 울어 눈이 멀었다는 이야기도 전한다. 날마다 새것을 알고 달마다 아는 것을 잃지 않는다는 이 말은, 『논어』 첫 구절 「배우고 때때로 익히면」과 같은 이야기다. 이 앱의 모토와 나란히 놓아 보자.",
    en: "Zixia was the disciple of Confucius best known for letters and learning; after Confucius's death he taught in the state of Wei, and it is said he wept so much when he lost his son that he went blind. Knowing something new each day and not forgetting what you know each month is the same idea as the *Analects*' first line, \"Is it not pleasant to learn with a constant perseverance and application?\" Set it beside this app's motto.",
  },
  174: {
    ko: "키츠가 미국으로 건너간 동생 부부에게 석 달에 걸쳐 쓴 긴 편지의 한 대목이다. 같은 편지에 세상을 「영혼을 만드는 골짜기」라 부른 유명한 구절도 있다. 키츠는 이 편지를 쓰던 무렵, 동생 톰을 폐병으로 잃은 지 얼마 되지 않았다. 직접 겪어야 진짜가 된다는 말이 그래서 가볍지 않다.",
    en: "From a long letter Keats wrote over three months to his brother and sister-in-law, who had emigrated to America. The same letter calls the world \"the vale of Soul-making.\" When he wrote it, he had not long lost his brother Tom to consumption. So the idea that nothing becomes real until it is lived is anything but light.",
  },
  175: {
    ko: "『의상 철학』은 독일의 괴짜 철학자 토이펠스드뢰크라는 가짜 인물의 책을 칼라일이 소개하는 척 쓴 기묘한 소설이다. 주인공은 「영원한 부정」의 절망을 지나 「영원한 긍정」에 이르고, 이 장에서 이 말을 한다. 칼라일 자신의 젊은 날의 위기가 그대로 녹아 있다. 해야 할 일 하나를 하면 다음 길이 보인다는 것이다.",
    en: "*Sartor Resartus* is a strange novel in which Carlyle pretends to introduce the book of an eccentric German philosopher, Teufelsdröckh, who never existed. Its hero passes through the despair of the \"Everlasting No\" to the \"Everlasting Yea,\" and in that chapter says this. Carlyle's own youthful crisis is in it. Do the one duty in front of you, and the next path appears.",
  },
  176: {
    ko: "『라셀라스』 35장, 공주 네카야는 가장 아끼던 시녀 페쿠아를 아랍 도적들에게 빼앗기고 깊은 슬픔에 빠져 있다. 스승 임락은 시간은 흘러가고 흐르는 동안 슬픔도 작아진다며, 이 말로 공주를 위로한다. 그리고 몇 장 뒤, 페쿠아는 무사히 돌아온다. 슬픔에 갇혀 있지 말라는 존슨의 말은, 그 자신이 우울과 싸우며 얻은 것이다.",
    en: "*Rasselas*, chapter 35: Princess Nekayah is sunk in grief after Arab raiders carry off her beloved companion Pekuah. Her teacher Imlac tells her that time flows on and sorrow shrinks as it flows, and comforts her with these words. A few chapters later Pekuah comes back safe. Johnson's advice not to let grief stagnate came from his own lifelong fight with melancholy.",
  },
  177: {
    ko: "『논어』는 공자가 세상을 떠난 뒤 제자들이 스승의 말을 모아 엮은 책이고, 이 문장은 그 맨 첫 줄이다. 바로 뒤에 「벗이 먼 곳에서 찾아오면 또한 즐겁지 아니한가」가 이어지니, 배움과 벗과 기쁨이 한자리에 놓인 셈이다. 주희는 익힐 습(習)을 어린 새가 날기 위해 날갯짓을 거듭하는 모습으로 풀었다. 한 번 읽고 끝내지 말고, 날갯짓하듯 다시 펼쳐 보자.",
    en: "The *Analects* were gathered by Confucius's students after his death, and this is their very first line. Right after it comes \"Is it not delightful to have friends coming from distant quarters?\" — learning, friendship and joy, set side by side. Zhu Xi read the character for practice, 習, as a young bird beating its wings again and again before it can fly. Don't read it once and stop; come back to it, the way a bird tries its wings.",
  },
  178: {
    ko: "『에티카』의 맨 마지막 문장이다. 스피노자는 이 책을 기하학책처럼 정의와 정리와 증명으로 쌓아 올려, 감정에 끌려다니는 예속에서 정신의 자유로 가는 길을 그렸다. 바로 앞에서 그는 털어놓는다. 「내가 보인 길이 몹시 험해 보여도 찾을 수는 있다. 이렇게 드물게 발견되니 험할 수밖에 없다.」 이 책은 그가 세상을 떠난 1677년에 유고집으로 나왔다.",
    en: "This is the very last sentence of the *Ethics*. Spinoza built the book like a geometry text — definitions, propositions, proofs — to map a way out of bondage to the passions and into freedom of mind. Just before it he admits: \"If the way which I have pointed out as leading to this result seems exceedingly hard, it may nevertheless be discovered. Needs must it be hard, since it is so seldom found.\" The book appeared among his posthumous works in 1677, the year he died.",
  },
  179: {
    ko: "「아보트」는 랍비들의 짧은 가르침을 스승에서 제자로 이어진 차례대로 모은 『미쉬나』의 한 편이다. 힐렐은 기원전 1세기 말 예루살렘의 이름난 스승으로, 조금 앞에서는 「평화를 사랑하고 평화를 좇으라」고 가르친다. 세 물음은 나를 지키는 일, 남을 향하는 일, 미루지 않는 일을 한 호흡에 묶는다. 그의 말은 200년쯤 입으로 전해지다 『미쉬나』에 글로 정리되었다.",
    en: "Avot is the tractate of the *Mishnah* that gathers the rabbis' short teachings in the order they passed from teacher to student. Hillel was a famed teacher in Jerusalem in the late first century BCE; a few lines earlier he says, \"Love peace and pursue peace.\" These three questions bind together looking after yourself, turning toward others and not putting things off. His words were handed down by mouth for about two centuries before the *Mishnah* set them in writing.",
  },
  180: {
    ko: "랍비 타르폰은 예루살렘 성전이 무너지던 1세기 후반을 산 스승이다. 「아보트」에서 이 말 바로 앞에 그의 다른 말이 있다. 「날은 짧고 일은 많은데, 일꾼들은 게으르고, 품삯은 크며, 집주인은 재촉한다.」 한 사람이 끝낼 수 없을 만큼 큰 일 앞에서, 그는 다 끝내라고 하지 않는다. 다만 손을 놓지는 말라고 한다.",
    en: "Rabbi Tarfon was a teacher of the late first century, the time when the Temple in Jerusalem was destroyed. In Avot this saying comes right after another of his: \"The day is short, the task is great, the laborers are sluggish, the reward is much, and the Master of the house is urgent.\" Facing work too large for any one life, he does not ask you to finish it. He only asks you not to let go of it.",
  },
  181: {
    ko: "파스칼은 그리스도교를 변호하는 책을 쓰려고 떠오르는 생각을 쪽지에 적어 두었지만, 서른아홉에 세상을 떠나 책을 끝내지 못했다. 남은 쪽지를 엮은 것이 『팡세(생각들)』다. 이 문장 뒤에는 이렇게 이어진다. 「우주가 그를 짓눌러도 인간은 자기를 죽이는 것보다 더 고귀하다. 자기가 죽는다는 것을 알기 때문이다.」 그리고 맺는다. 「그러니 잘 생각하도록 힘쓰자.」",
    en: "Pascal jotted his thoughts on slips of paper for a book defending Christianity, but he died at thirty-nine before he could write it. The slips he left became the *Pensées* — \"thoughts.\" The passage goes on: \"if the universe were to crush him, man would still be more noble than that which killed him, because he knows that he dies.\" And it ends: \"Let us endeavour, then, to think well.\"",
  },
  182: {
    ko: "1825년, 푸시킨은 황제의 눈 밖에 나 미하일롭스코예 영지에 유배되어 있었다. 이 시는 이웃 영지에 살던 열다섯 살 소녀 예브프락시야 불프의 앨범에 적어 준 여덟 줄이다. 둘째 연은 이렇게 이어진다. 「마음은 미래에 산다. 지금은 우울하다. 모든 것은 순간이고, 모든 것은 지나간다. 지나간 것은 그리워지리라.」 그해 잡지에 실렸다.",
    en: "In 1825 Pushkin, out of favour with the tsar, was living in exile on the estate of Mikhailovskoye. He wrote these eight lines in the album of Evpraksia Wulf, a fifteen-year-old girl on the neighbouring estate. The second stanza runs: \"The heart lives in the future; the present is gloomy. Everything is fleeting, everything will pass; what passes will become dear.\" It was printed in a magazine that same year.",
  },
  183: {
    ko: "조조가 북쪽 오환을 치고 돌아오던 207년 무렵 지은 악부 「보출하문행」의 마지막 노래다. 그는 이미 쉰을 넘긴 나이였다. 시는 「신령한 거북이 오래 산다 해도 끝날 때가 있다」로 시작한다. 목숨에 끝이 있음을 먼저 받아들이고 나서, 그래도 뜻은 멈추지 않는다고 노래한다. 그리고 덧붙인다. 「목숨이 길고 짧은 것은 하늘에만 달린 것이 아니다.」",
    en: "This is the last song of Cao Cao's \"Walking Out of the Xia Gate,\" written around 207 as he returned from a campaign against the Wuhuan in the north. He was past fifty. The poem opens: \"Though the divine tortoise lives long, its time too has an end.\" He accepts that life is finite first, and only then sings that the will does not stop. Then he adds: \"Whether our span is long or short does not rest with Heaven alone.\"",
  },
  184: {
    ko: "『장자』의 첫 편은 등 길이가 몇천 리인지 모를 큰 새 붕(鵬)의 이야기로 시작한다. 붕은 구만 리를 솟구쳐 남쪽 바다로 날아간다. 장자는 이 문장에 이어 말한다. 「잔의 물을 마루의 움푹한 데 부으면 겨자씨는 배가 되지만, 잔을 얹으면 바닥에 붙는다. 물은 얕고 배는 크기 때문이다.」 바람도 그렇게 두텁게 쌓여야 큰 날개를 띄운다는 것이다.",
    en: "The *Zhuangzi* opens with Peng, a bird whose back stretches who knows how many thousand li, rising ninety thousand li to fly to the southern sea. Right after this line Zhuangzi goes on: \"Pour a cup of water into a hollow in the floor and a mustard seed will float as a boat; set the cup there and it sticks fast — the water is shallow and the boat is large.\" Wind, too, must be heaped up deep before it can carry great wings.",
  },
  185: {
    ko: "1166년, 육유는 금나라와 맞서 싸우자고 주장하다 벼슬에서 쫓겨나 고향 산음(지금의 사오싱)으로 돌아왔다. 이듬해 봄 이웃 마을들을 거닐다 지은 시가 이것이다. 농가에서 탁한 섣달 술과 풍년의 닭과 돼지로 손님을 붙잡는 장면 다음에 이 두 줄이 놓인다. 길이 끊긴 듯한 자리에서 마을을 만난 것이다. 그는 여든다섯까지 살며 시를 만 편 가까이 남겼다.",
    en: "In 1166 Lu You was dismissed from office for urging war against the Jin and went home to Shanyin, today's Shaoxing. The next spring he wrote this poem while wandering the nearby villages. Just before these two lines, farmers press their guest to stay with cloudy year-end wine and the chickens and pork of a good harvest. Where the road seemed to end, he found a village. He lived to eighty-five and left close to ten thousand poems.",
  },
  186: {
    ko: "『굴리스탄』은 사디가 1258년에 산문과 시를 엮어 지은 이야기책이다. 이 시는 다마스쿠스의 대모스크에서 생긴 일로 나온다. 사디가 세례 요한(야히야)의 무덤 곁에 머물 때, 백성에게 가혹하다는 아랍의 한 왕이 찾아와 강한 적이 두렵다며 기도를 부탁한다. 사디는 약한 백성에게 자비를 베풀어야 강한 적에게 시달리지 않는다고 답하고 이 시를 읊는다.",
    en: "Saadi finished the *Gulistan*, a book of tales in prose and verse, in 1258. These lines belong to a story set in the Great Mosque of Damascus. Saadi was keeping vigil by the tomb of John the Baptist (Yahya) when an Arab king known for his harshness came to pray and asked for his prayers too, saying he feared a powerful enemy. Saadi told him to show mercy to his weak subjects if he wished to be spared by the strong — and then recited these verses.",
  },
  187: {
    ko: "기원전 399년, 일흔이 넘은 소크라테스는 신을 믿지 않고 젊은이를 타락시켰다는 죄로 아테네 법정에 섰다. 유죄가 정해진 뒤 형벌을 스스로 제안하는 자리에서, 그는 입 다물고 조용히 살 수는 없느냐는 물음에 답한다. 날마다 덕을 이야기하고 자신과 남을 캐묻는 것이 사람에게 가장 큰 좋은 일이라고. 그 자리에 있던 제자 플라톤이 이 변론을 글로 남겼다.",
    en: "In 399 BCE Socrates, past seventy, stood trial in Athens for not believing in the city's gods and corrupting the young. Found guilty and asked to propose his own penalty, he was pressed: couldn't he simply hold his tongue and live quietly? No, he said — to talk about virtue every day, examining himself and others, is the greatest good for a human being. His student Plato, who was in the courtroom, wrote the defence down.",
  },
  188: {
    ko: "키르케고르는 평생 수천 쪽에 이르는 일기를 썼다. 1843년은 『이것이냐 저것이냐』와 『공포와 전율』을 낸 해다. 일기의 이 대목은 이렇게 이어진다. 이 명제를 깊이 생각할수록, 삶은 어느 순간에도 온전히 이해될 수 없다는 결론에 이른다고. 뒤돌아보려고 시간이 완전히 멈추는 순간은 없기 때문이다. 이해를 다 마친 뒤에 살려 하면 늦는다는 것이다.",
    en: "Kierkegaard kept journals that ran to thousands of pages. 1843 was the year he published *Either/Or* and *Fear and Trembling*. In the journal the thought goes on: the more you think it through, the more you conclude that life at any given moment can never really be fully understood — because there is no moment when time stops completely so that you can take your stand and look back. Wait to understand everything before you live, and you will wait too long.",
  },
  189: {
    ko: "1812년 여름, 나폴레옹의 군대가 모스크바로 다가오던 때다. 막 총사령관이 된 늙은 장군 쿠투조프가 안드레이 공작에게 하는 말이다. 그는 튀르크와 싸울 때 요새를 무리하게 치지 않고 기다려서 더 많은 요새를 얻었다고 회상한다. 「서둘러 봐야 오래 걸린다」, 「기다릴 줄 아는 사람에게 모든 것은 제때 온다」. 톨스토이는 이 기다림을 소설 끝까지 그의 힘으로 그린다.",
    en: "It is the summer of 1812 and Napoleon's army is closing on Moscow. Kutuzov, the old general just made commander-in-chief, is talking to Prince Andrew. He recalls how, against the Turks, he took more fortresses by waiting than others did by storming them: \"more haste, less speed,\" and \"everything comes in time to him who knows how to wait.\" Tolstoy makes that patience Kutuzov's strength to the end of the novel.",
  },
  190: {
    ko: "레오나르도는 평생 수천 쪽의 노트를 거울 글씨로 채웠지만 책으로 내지는 않았다. 그가 죽은 뒤 흩어진 노트에서 사람들이 문장을 골라 엮었다. 리히터의 판에서 이 문장은 「삶을 어떻게 쓸까」 언저리에 놓이고, 바로 뒤에는 이런 문장이 온다. 「잘 쓴 삶은 길다.」 그림 그리는 법과 물의 흐름 사이사이에 이런 생각이 끼어 있다.",
    en: "Leonardo filled thousands of pages of notebooks in mirror writing but never published a book. After his death the notebooks were scattered, and later editors gathered sentences from them. In Richter's edition this one sits among thoughts on how to spend a life, and right after it comes: \"Life if well spent, is long.\" Thoughts like these turn up between notes on painting and the flow of water.",
  },
  191: {
    ko: "1849년, 메릴랜드의 노예였던 터브먼은 북극성 하나를 길잡이 삼아 혼자 북쪽으로 달아났다. 이 문장은 그때 무슨 생각이었는지를 브래드퍼드에게 들려준 말이다. 그는 이렇게 이어 말했다. 「하나를 가질 수 없다면 다른 하나를 갖겠다. 누구도 나를 산 채로 잡아가지 못할 테니까.」 그 뒤로 그는 여러 번 남부로 되돌아가 다른 노예들을 이끌어 냈다.",
    en: "In 1849 Tubman, enslaved in Maryland, fled north alone with only the North Star for her guide. This is how she later described her thinking to Sarah Bradford, who first published her story in 1869. She went on: if she could not have one, she would have the other, \"for no man should take me alive; I should fight for my liberty as long as my strength lasted.\" Afterwards she went back south again and again to lead others out.",
  },
  192: {
    ko: "알무타납비는 아랍어 시의 가장 큰 이름 가운데 하나다. 「예언자를 자처한 자」라는 뜻의 별명으로 불린다. 954년, 알레포의 군주 사이프 앗다울라는 비잔티움과의 국경에 있는 하다스 요새를 다시 쌓고, 그곳을 치러 온 비잔티움 군을 물리쳤다. 이 시는 그 승리를 기린 송시의 첫머리다. 뒤에서 시인은 큰 군대도 감당하지 못한 일을 군주의 뜻이 해냈다고 노래한다.",
    en: "Al-Mutanabbi is one of the greatest names in Arabic poetry; his nickname means \"the one who claimed to be a prophet.\" In 954 Sayf al-Dawla, ruler of Aleppo, rebuilt the frontier fortress of al-Hadath and beat off the Byzantine army sent against it. These are the opening lines of the ode celebrating that victory. Further on, the poet sings that the prince's will achieved what great armies could not.",
  },
  193: {
    ko: "『쭈옌끼에우』는 베트남 사람이면 누구나 몇 구절은 외는 3,254행의 시다. 재주와 미모를 타고난 끼에우가 아버지를 구하려고 몸을 팔고, 열다섯 해를 떠돈 끝에 돌아오는 이야기다. 끝부분에서 응우옌주는 재주(才)와 재앙(災)이 같은 운으로 이어진다며 재주를 믿지 말라고 한 뒤, 이 두 줄로 맺는다. 「마음」은 한자 心, 「재주」는 才를 가리킨다.",
    en: "*The Tale of Kiều* is a poem of 3,254 lines that most Vietnamese can quote in part. Kiều, gifted with talent and beauty, sells herself to save her father and wanders fifteen years before coming home. Near the end Nguyễn Du warns against trusting talent — the word for talent, he notes, rhymes with the word for disaster — and then closes with these two lines. \"Heart\" is the character 心, \"talent\" is 才.",
  },
  194: {
    ko: "1847년 새해 첫날, 스물셋의 페퇴피가 페스트에서 쓴 여섯 줄짜리 시다. 이듬해 3월 15일 그는 헝가리 혁명의 첫날 군중 앞에서 「민족의 노래」를 읽었다. 그리고 1849년 7월, 독립 전쟁의 한 전투에서 스물여섯의 나이로 돌아오지 않았다. 사랑보다 자유를 위에 둔 이 짧은 시를 그는 그대로 살았다.",
    en: "Petőfi wrote these six lines in Pest on New Year's Day 1847, at twenty-three. On 15 March of the next year he read his \"National Song\" to the crowds on the first day of the Hungarian revolution. In July 1849, aged twenty-six, he fell in a battle of the war of independence. He lived out the order this short poem sets — freedom above love.",
  },
  195: {
    ko: "마들렌 씨는 공장을 세워 작은 도시를 일으킨 존경받는 시장이다. 사실 그는 빵 한 덩이를 훔친 죄로 열아홉 해를 감옥에서 보낸 장 발장이다. 그는 쐐기풀을 뽑는 농부들에게 말한다. 조금만 손을 쓰면 쓸모 있는 풀인데, 내버려 두니 해로워지고, 그러면 뽑아 버린다고. 「쐐기풀을 닮은 사람이 얼마나 많은가!」 그리고 잠시 말을 멈췄다가 이 말을 덧붙인다.",
    en: "Monsieur Madeleine is the respected mayor who built a factory and revived a small town. In truth he is Jean Valjean, who spent nineteen years in prison for stealing a loaf of bread. He tells villagers pulling up nettles that with a little care the nettle could be made useful; neglected, it becomes hurtful, and then it is exterminated. \"How many men resemble the nettle!\" After a pause he adds these words.",
  },
  196: {
    ko: "1894년, 유대인 장교 드레퓌스는 간첩죄로 몰려 종신형을 받고 악마의 섬에 갇혔다. 진범이 따로 있다는 증거가 나왔는데도 군은 그를 무죄로 풀어 주었다. 졸라는 신문 첫 면에 대통령에게 보내는 편지를 실어 책임자들을 하나하나 고발했다. 이 문장 앞에 그는 「다시 말하지만」이라고 쓴다. 그는 명예훼손으로 유죄를 받고 영국으로 피했고, 드레퓌스는 1906년에야 결백을 인정받았다.",
    en: "In 1894 Alfred Dreyfus, a Jewish army officer, was convicted of spying and shut away on Devil's Island. When evidence pointed to the real culprit, the army acquitted that man instead. Zola filled a newspaper's front page with an open letter to the President, naming those responsible one by one. Before this sentence he writes \"I repeat it.\" He was convicted of libel and fled to England; Dreyfus was cleared only in 1906.",
  },
  197: {
    ko: "이육사는 독립운동으로 여러 차례 옥에 갇혔고, 1944년 1월 베이징의 감옥에서 세상을 떠났다. 「광야」는 그가 죽은 뒤인 1945년 12월 『자유신문』에 실렸다. 시는 하늘이 처음 열리던 까마득한 날에서 시작해, 눈 내리는 지금 이 자리에 노래의 씨를 뿌리고, 천 년 뒤 백마 타고 올 초인이 그 노래를 목놓아 부르게 하리라는 다짐으로 끝난다. 해방은 그가 죽고 1년 반 뒤에 왔다.",
    en: "Yi Yuk-sa was jailed again and again for the independence movement and died in a Beijing prison in January 1944. \"The Wilderness\" was printed after his death, in December 1945. The poem starts on the far-off day the sky first opened, sows the seed of a song here, now, in the falling snow — and ends vowing that a thousand years on a superman riding a white horse will sing it aloud in this wilderness. Liberation came a year and a half after he died.",
  },
  198: {
    ko: "후한을 세운 광무제가 장군 경엄에게 한 말이다. 경엄은 일찍이 북쪽 군사를 모아 제(齊) 땅까지 평정하겠다는 큰 계획을 내놓았다. 황제는 그 계획이 「너무 커서 들어맞기 어렵겠다」고 늘 여겼다고 털어놓는다. 그런데 경엄은 정말로 제 땅의 강적 장보를 무너뜨렸다. 황제는 임치까지 찾아와 군사들을 위로하고, 신하들 앞에서 이렇게 인정했다.",
    en: "Emperor Guangwu, founder of the Later Han, says this to his general Geng Yan. Geng had once proposed a sweeping plan: gather troops in the north and go on to pacify all of Qi. The emperor admits he had always thought it too grand to come off. Then Geng really did break Zhang Bu, the strong enemy who held Qi. The emperor came to Linzi to thank the army and, before his assembled ministers, conceded the point.",
  },
  199: {
    ko: "시는 「스물세 해를 버려진 몸」이라는 말로 시작한다. 유우석은 오래 변방으로 밀려나 있었고, 돌아오는 길에 양주의 술자리에서 백거이를 만났다. 백거이가 그의 불운을 안타까워하는 시를 건네자 이 시로 답했다. 가라앉은 배와 병든 나무는 자기 자신이다. 그래도 세상의 봄은 온다고 하고, 「그대 노래를 듣고 술 한 잔에 기운을 낸다」로 맺는다.",
    en: "The poem opens with \"twenty-three years, a man cast aside.\" Liu Yuxi had long been pushed out to remote posts, and on his way back he met Bai Juyi at a banquet in Yangzhou. Bai handed him a poem lamenting his bad luck; this is the reply. The sunken boat and the ailing tree are Liu himself, yet spring comes all the same. He ends by saying that Bai's song, and a cup of wine, have lifted his spirits.",
  },
  200: {
    ko: "들판의 풀을 두고 한 말이다. 바로 앞 구절은 「한 해에 한 번 시들고 한 번 무성하다」이다. 이 시에는 이야기가 하나 따라다닌다. 젊은 백거이(居易)가 장안의 시인 고황을 찾아가자, 고황은 이름을 보고 「쌀값이 비싸 살기(居)가 쉽지(易) 않을 텐데」 하고 놀렸다. 그러다 이 구절을 읽고는 「이런 말을 쓴다면 사는 것도 쉽겠다」며 감탄했다고 한다.",
    en: "This is about the grass on the plain; the line before says it withers and flourishes once each year. A story follows the poem around. When the young Bai Juyi called on the poet Gu Kuang in the capital, Gu saw his given name, Juyi — \"living is easy\" — and joked that with rice so dear, living there would not be easy at all. Then he read these lines and is said to have sighed: for one who can write this, living will be easy.",
  },
  201: {
    ko: "친구 등자경이 좌천된 고을에서 악양루를 고쳐 짓고 글을 청했다. 범중엄 자신도 개혁이 꺾여 지방으로 나와 있던 때다. 그는 누각에서 보는 비 오는 날의 슬픔과 갠 날의 기쁨을 길게 그린 뒤, 옛 어진 사람은 「바깥일로 기뻐하지 않고 자기 일로 슬퍼하지 않는다」고 쓴다. 그럼 언제 즐거워하느냐는 물음에 그들이 했을 대답이 이 말이다.",
    en: "A friend, Teng Zijing, sent down to a provincial post, had rebuilt Yueyang Tower and asked for a piece to mark it. Fan himself was out in the provinces after his reforms had been halted. He describes at length the sorrow of the view in rain and the joy of it in sun, then writes that the good people of old were not made glad by things nor sad for themselves. When, then, were they happy? This is the answer he gives them.",
  },
  202: {
    ko: "소동파로 널리 알려진 소식이 한나라 대신 조조(鼂錯)를 두고 쓴 글이다. 삼국지의 조조와는 다른 사람이다. 조조는 제후들의 힘을 깎으려다 일곱 나라의 반란을 불렀고, 결국 죽임을 당했다. 소식은 그가 위기 앞에서 스스로 나서지 않았다고 꼬집는다. 이 문장 바로 뒤에는 우임금이 나온다. 물길을 여는 동안 둑이 터질 위험을 미리 알았기에, 닥쳐도 두려워하지 않았다고.",
    en: "Su Shi, widely known as Su Dongpo, wrote this in an essay on Chao Cuo, a minister of the Han. Chao tried to cut back the power of the feudal lords, set off a revolt of seven states, and was put to death. Su's complaint is that when the danger came, Chao would not face it himself. Right after this sentence he turns to Yu, who tamed the floods: he knew beforehand that the waters might burst out, and so was not afraid when they did.",
  },
  203: {
    ko: "겨울밤에 책을 읽던 아버지가 아들에게 써 보인 네 줄짜리 시의 뒷부분이다. 앞의 두 줄은 이렇다. 「옛사람은 배움에 남김없이 힘을 쏟았고, 젊어서 들인 공은 늙어서야 비로소 이루어졌다.」 책을 덮으라는 말이 아니다. 끝까지 읽되, 읽은 것을 손발로 옮겨야 제 것이 된다는 당부다. 이 책에 실린 「또 한 마을이 있구나」도 육유의 시다.",
    en: "These are the last two lines of a four-line poem a father wrote for his son while reading on a winter night. The first two say that the ancients spared no effort in learning, and that work begun in youth bears fruit only in old age. He is not telling the boy to close the book. Read to the end, he says, but what you read becomes yours only when you act on it. The lines on \"another village\" elsewhere in this book are Lu You's too.",
  },
  204: {
    ko: "시는 바다를 부르며 시작한다. 그 소금의 얼마가 포르투갈의 눈물이냐고. 먼 항로를 여는 동안 어머니들이 울고, 약혼한 이들이 끝내 혼인하지 못했다. 그럴 값이 있었느냐고 시인은 묻고, 스스로 이렇게 답한다. 바로 뒤에는 「보자도르 곶을 넘으려는 이는 아픔도 넘어야 한다」가 이어진다. 페소아가 세상을 떠나기 한 해 전에 나온 시집에 실렸다.",
    en: "The poem begins by asking the sea how much of its salt is the tears of Portugal. While the far routes were being opened, mothers wept and brides-to-be were never married. Was it worth it? the poet asks, and this is his own answer. Right after it he says that whoever wants to pass beyond Cape Bojador must pass beyond pain. It stands in the book of poems that came out a year before Pessoa's death.",
  },
  205: {
    ko: "멜빌이 「버몬트에서 7월을 보내는 어느 버지니아 사람」이라는 가명으로 쓴 호손 단편집 서평이다. 그는 외국의 본을 매끈하게 따라 해서 칭찬받는 작가를 비판하다가 이 말을 한다. 다음 문장은 더 세다. 「어디에서도 실패해 본 적 없는 사람은 위대할 수 없다. 실패야말로 위대함의 참된 시험이다.」 이듬해 그는 『모비 딕』을 냈다.",
    en: "This is from a review of Hawthorne's stories that Melville published as \"a Virginian spending July in Vermont.\" He is criticising a popular author praised for smoothly following a foreign model. The next sentences go further: \"He who has never failed somewhere, that man can not be great. Failure is the true test of greatness.\" The following year he brought out *Moby-Dick*.",
  },
  206: {
    ko: "머리 없이 몸통만 남은 옛 아폴로 조각 앞에서 쓴 소네트의 마지막 줄이다. 열세 줄 반 동안 시인은 돌만 들여다본다. 눈이 없는데도 온몸이 빛나는 조각이다. 그러다 「너를 보지 않는 곳이 한 군데도 없다」고 하고는, 설명 없이 이 한 문장을 던지고 끝낸다. 릴케는 한때 조각가 로댕의 비서로 일하며 사물을 끝까지 바라보는 법을 배웠다.",
    en: "This is the last line of a sonnet written before an ancient, headless statue of Apollo. For thirteen and a half lines the poet does nothing but look at the stone, which has no eyes and yet glows all over. Then he says there is no place on it \"that does not see you\" — and, with no explanation, ends on this sentence. Rilke had for a time been secretary to the sculptor Rodin, from whom he learned to look long at things.",
  },
  207: {
    ko: "아이를 지키기만 하려는 부모에게 루소가 하는 말이다. 바로 앞에서 그는 「죽지 않게 막는 것보다 살게 하는 것이 중요하다」고 쓴다. 이어서 산다는 것은 우리의 기관과 감각과 능력, 우리 자신의 모든 부분을 쓰는 일이라고 풀이한다. 그가 가장 아낀 이 책은 종교를 다룬 대목 때문에 나온 해에 파리와 제네바에서 금지되고 불태워졌다.",
    en: "Rousseau is speaking to parents who only want to keep a child safe. Just before this he writes that the point is less to keep him from dying than to make him live. To live, he goes on, is to use our organs, our senses, our faculties, every part of ourselves. He thought this the best of all his books. Because of a section on religion it was banned in Paris and Geneva and publicly burned in the year it appeared.",
  },
  208: {
    ko: "활쏘기를 배우는 사람이 화살 두 대를 쥐고 과녁 앞에 서자 스승이 한 말이다. 스승 앞에서 한 대라도 허투루 쏠 생각이었겠느냐고 겐코는 묻는다. 게으른 마음은 자기도 모르게 생기고, 스승은 그것을 안다. 그는 이 가르침이 모든 일에 통한다고 쓴다. 저녁에는 아침이 있다고, 아침에는 저녁이 있다고 미루는 우리 이야기다.",
    en: "A man learning archery stood before the target with two arrows in his hand, and his teacher said this. Would anyone, Kenkō asks, mean to waste a shot in front of his teacher? The slackness comes without our knowing it, and the teacher knows. The lesson, he writes, holds for everything: in the evening we count on the morning, in the morning on the evening, always meaning to do it properly later.",
  },
  209: {
    ko: "바위틈에 뿌리내린 대나무를 두고 쓴 시다. 앞의 두 줄은 「푸른 산을 꽉 물고 놓지 않으니, 본디 깨진 바위 속에 뿌리를 내렸다」이다. 정섭은 판교라는 호로 더 알려진 화가로, 대나무와 난초와 바위를 즐겨 그렸다. 산둥에서 고을 수령을 지낼 때 흉년이 들자, 말리는 이들을 물리치고 곳간을 열어 백성을 살린 사람이기도 하다.",
    en: "The poem is about bamboo rooted in a cleft of rock. Its first two lines say it bites into the green hill and will not let go, its roots set from the start in broken stone. Zheng Xie, better known by his art name Banqiao, was a painter who loved to draw bamboo, orchids and rocks. As a magistrate in Shandong in a famine year, he overrode those who objected and opened the granary to keep the people alive.",
  },
  210: {
    ko: "1839년, 공자진은 조정을 바꿀 수 없다는 데 실망해 벼슬을 내려놓고 베이징을 떠났다. 그 길에서 쓴 연작시의 다섯째 수다. 앞의 두 줄에서 그는 해 질 녘, 채찍이 동쪽을 가리키면 이미 하늘 끝이라며 끝없는 이별의 시름을 말한다. 그러고는 떨어진 꽃에 자신을 비춘다. 자리에서는 내려왔지만 할 일이 끝난 것은 아니라는 말이다.",
    en: "In 1839 Gong Zizhen, disillusioned at how little he could change at court, gave up his post and left Beijing. This is the fifth in the sequence of poems he wrote that year. In its first two lines the sun is setting, and wherever his whip points east is already the edge of the world. Then he sees himself in the fallen blossoms. He has come down from the branch, but his work is not over.",
  },
  211: {
    ko: "발렌슈타인은 삼십 년 전쟁을 이끄는 총사령관이지만, 중요한 결정을 앞두고 별자리가 맞을 때를 기다린다. 부하 일로가 답답해하며 이 말을 한다. 하늘의 시간을 기다리다 땅의 시간을 놓치겠다고. 그리고 덧붙인다. 「그대를 해치는 단 하나의 흉성은 의심이다.」 그 결정이 황제에 대한 반역이라는 것이 이 연극의 무서운 점이다.",
    en: "Wallenstein is the supreme commander in the Thirty Years' War, yet with a great decision before him he waits for the stars to be right. His officer Illo loses patience: waiting for the hour in the heavens, he says, you will miss the hour on earth. Then comes this line, and after it: the only evil star that harms you is doubt. What makes the scene chilling is that the decision is whether to turn against the Emperor.",
  },
  212: {
    ko: "헤라클레스가 저승에 내려간 사이, 폭군 리쿠스가 그의 아내 메가라를 윽박지른다. 남편은 지금 어둠에 눌려 있지 않으냐고. 메가라는 물러서지 않고 이 한 줄로 받아친다. 조금 앞에서는 이렇게 말했다. 「모두가 떠는 것을 다스리는 일이 용기다.」 철학자로 알려진 세네카는 비극도 썼고, 이 말은 그 연극 한복판의 말싸움에서 나왔다.",
    en: "While Hercules is down in the underworld, the tyrant Lycus bullies his wife Megara: your husband lies crushed under the dark. She does not give way, and answers with this single line. A moment earlier she had said that courage is mastering what everyone else fears. Seneca, known as a philosopher, also wrote tragedies, and this comes from a quarrel in the middle of one.",
  },
  213: {
    ko: "희극 첫머리, 이웃 노인이 밭에서 제 몸을 혹사하는 것을 보고 크레메스가 말을 건다. 노인은 쏘아붙인다. 자네와 아무 상관 없는 남의 일까지 돌볼 만큼 한가하냐고. 크레메스의 대답이 이 말이다. 참견을 둘러대는 말로도 들려 웃음이 나는 자리인데, 뒷사람들은 여기서 사람다움의 뜻을 읽었다. 전하는 말로 테렌티우스는 노예로 로마에 끌려왔다가 자유를 얻은 사람이다.",
    en: "At the start of the comedy Chremes sees his old neighbour wearing himself out in the fields and speaks to him. The old man snaps: have you so much time to spare from your own affairs that you look after other people's, which are nothing to you? This is the reply. It half sounds like a busybody's excuse, but later readers found in it what it means to be human. Terence, by ancient accounts, was brought to Rome a slave and then freed.",
  },
  214: {
    ko: "시골로 찾아가는 교사를 두자는 글이다. 마르티는 공공의 평화를 여는 열쇠인 진실들이 「벌새의 날개에 다 들어갈」 만큼 짧다고 쓴다. 바로 앞 문장은 「선하게 사는 것이 행복해지는 단 하나의 길이다」이다. 쿠바의 독립을 위해 싸우며 뉴욕에서 이 글을 썼고, 열한 해 뒤인 1895년 마흔둘에 쿠바의 도스리오스에서 전사했다.",
    en: "The essay calls for teachers who would travel out to the countryside. The truths that hold the key to public peace, Martí writes, are few enough to fit on a hummingbird's wing. The sentence just before this one says that to be good is the only way to be happy. He wrote it in New York while working for Cuba's independence, and eleven years later, in 1895, was killed in the fighting at Dos Ríos in Cuba. He was forty-two.",
  },
  215: {
    ko: "기도로 된 짧은 시의 첫 줄이다. 다음 줄들도 같은 모양으로 이어진다. 고통을 가라앉혀 달라고 빌지 않고 그것을 이길 마음을 달라고, 삶의 싸움터에서 동맹을 찾지 않고 자기 힘을 찾게 해 달라고. 마지막에는 성공에서만 신의 자비를 느끼는 겁쟁이가 되지 않게, 실패 속에서 「당신이 쥔 손」을 느끼게 해 달라고 빈다.",
    en: "This is the first line of a short poem in the form of a prayer. The lines that follow keep the same shape: not to beg for pain to be stilled but for the heart to conquer it; not to look for allies in life's battlefield but to one's own strength. It ends by asking not to be a coward who feels God's mercy in success alone, but to find \"the grasp of your hand in my failure.\"",
  },
  216: {
    ko: "베이컨은 학자들이 빠지는 잘못을 하나하나 꼽는다. 이 문장은 그중 「의심을 참지 못하고 서둘러 단정하는 버릇」을 다룬 대목이다. 그는 길 두 갈래를 견준다. 하나는 처음에 평탄하지만 끝에 가서 막히고, 다른 하나는 들머리가 거칠지만 조금 지나면 고르고 넓어진다. 생각하는 일도 그와 같다고 한 뒤 이 말로 맺는다.",
    en: "Bacon is listing the errors scholars fall into, one by one. This sentence closes the entry on \"an impatience of doubt, and haste to assertion.\" He compares two roads known to the ancients: one plain and smooth at the start but impassable in the end, the other rough and troublesome at the entrance but after a while fair and even. So it is with thinking, he says, and then writes this.",
  },
  217: {
    ko: "대학 시절의 미츠키에비치가 벗들의 모임을 위해 지은 노래다. 바로 앞 구절은 컴퍼스와 저울과 자는 죽은 덩어리에나 쓰라고 한다. 뒤에는 「가슴이 불타는 곳에서는」이라는 말이 이어진다. 나라를 잃은 폴란드의 학생들은 비밀 모임에서 함께 공부했고, 훗날 당국의 조사를 받았다. 미츠키에비치도 갇혔다가 러시아로 추방되었다.",
    en: "Mickiewicz wrote this song for a circle of friends in his student days. The lines just before say to keep compass, scales and measures for dead blocks of matter; the next stanza begins \"for where hearts are burning.\" Poland had lost its state, and its students met in secret societies to study together. The authorities later investigated them, and Mickiewicz was imprisoned and then exiled to Russia.",
  },
  218: {
    ko: "진승은 남의 밭을 갈던 사람이다. 기원전 209년, 변방으로 끌려가던 구백 명이 큰비에 길이 막혀 기한을 놓쳤다. 진나라 법으로는 모두 목을 베일 죄였다. 진승은 무리를 모아 어차피 죽을 바에는 큰 이름을 남기자며 이렇게 외쳤다. 사마천은 그가 젊은 날 밭두렁에서 「제비와 참새가 어찌 기러기와 고니의 뜻을 알겠는가」 하고 탄식한 일도 적어 두었다.",
    en: "Chen Sheng had been a hired hand in other men's fields. In 209 BCE nine hundred conscripts bound for the frontier were cut off by heavy rain and missed their deadline; under Qin law that meant beheading for all. Chen called them together, said that if they must die they should die for a great name, and cried out these words. Sima Qian also records his sigh as a young labourer: how should sparrows know the ambition of the wild swan?",
  },
  219: {
    ko: "「몸을 닦음」이라는 제목의 짧은 글에 나온다. 바로 뒤에는 「말에 믿음이 없는 사람은 행동도 열매를 맺지 못한다」가 이어지고, 「근원이 흐리면 흐르는 물도 맑지 않다」는 말도 나온다. 묵자는 말로만 가르치지 않았다. 초나라가 송나라를 치려 한다는 소식에 열흘을 걸어가, 모의 공성전으로 상대를 거듭 막아 내 전쟁을 말렸다고 전한다.",
    en: "This comes from a short chapter called \"Self-Cultivation.\" The next words are that one whose speech cannot be trusted will not see his actions bear fruit, and a little later: when the source is muddy, the stream does not run clear. Mozi did not teach by words alone. It is told that, hearing Chu meant to attack Song, he walked ten days to Chu and beat its strategist again and again in a mock siege until the war was called off.",
  },
  220: {
    ko: "『채근담』은 짧은 글을 모은 책이다. 제목의 「채근」은 나물 뿌리를 뜻한다. 이 문장은 짝을 이룬 글의 뒷짝이고, 앞짝은 「아직 이루지 못한 공을 꾀하는 것은 이미 이룬 일을 지키는 것만 못하다」이다. 뉘우치지 말라는 말은 아니다. 뒤를 돌아보던 힘을 앞으로 돌려 보라는 권유다. 한 줄씩 아무 데나 펼쳐 읽기 좋은 책이니 직접 펼쳐 보자.",
    en: "The *Caigentan* is a book of short sayings; the title means \"vegetable roots.\" This is the second half of a pair. The first half says that planning a success not yet won is not as good as keeping what has already been achieved. It does not forbid regret. It suggests turning the strength spent on looking back toward what is still to come. It is a good book to open anywhere and read a line at a time.",
  },
  221: {
    ko: "한국 사람이라면 한 번쯤 외워 본 시조다. 태산은 옛사람들이 높은 산의 대명사로 부르던 중국의 산이다. 지은이는 조선의 문인 양사언으로 알려져 있지만, 옛 노래책의 기록이 서로 다르다. 『가곡원류』는 양사언의 작품이라 하고, 『청구영언』은 이름 모를 이의 작품으로 싣는다. 끝 줄의 낱말도 책마다 조금씩 다르다. 여기서는 『가곡원류』를 따랐다.",
    en: "Most Koreans have learned this sijo, a traditional three-line poem, by heart at some point. Mount Tai, in China, was the old byword for a high mountain. The poem is known as the work of Yang Sa-eon, a writer of the Joseon dynasty, but the old songbooks disagree: *Gagok wollyu* gives it to him, while *Cheonggu yeongeon* prints it as anonymous. The wording of the last line also varies. The text here follows *Gagok wollyu*.",
  },
  222: {
    ko: "리히텐베르크는 괴팅겐의 실험 물리학 교수였다. 번개가 갈라지는 듯한 방전 무늬 「리히텐베르크 도형」에 그의 이름이 남아 있다. 그는 떠오르는 생각을 공책에 적어 두고 스스로 「잡기장」이라 불렀는데, 이 글들은 죽은 뒤에야 세상에 나왔다. 약속할 수 없는 것은 약속하지 않고, 말할 수 있는 것만 말한다. 실험하는 사람다운 문장이다.",
    en: "Lichtenberg was a professor of experimental physics at Göttingen; the branching, lightning-like discharge patterns called Lichtenberg figures keep his name. He jotted down passing thoughts in notebooks he called his \"waste books,\" and they were published only after his death. He does not promise what he cannot promise, and says only as much as he can. It is a sentence worthy of a man of experiments.",
  },
  223: {
    ko: "돈키호테와 산초는 공작 부부의 성에서 오래 대접을 받다가 마침내 길을 나섰다. 탁 트인 들판에 서자 돈키호테는 되살아난 듯 산초를 돌아보며 이 말을 한다. 땅이 품은 보물도 바다가 감춘 보물도 자유와는 견줄 수 없고, 자유를 위해서라면 목숨도 걸 만하다고. 푸짐한 대접도 갚아야 할 빚이 되면 마음을 묶는다는 것이 그의 생각이다.",
    en: "Don Quixote and Sancho have been guests for a long while at the castle of a duke and duchess and are at last on the road again. Out in the open country the knight feels himself revive, and he turns to Sancho with these words. No treasure held by the earth or hidden in the sea can compare with freedom, he says, and life itself may be ventured for it. Even generous hospitality, to him, had been a kind of tie.",
  },
  224: {
    ko: "멕시코의 수녀이자 시인이던 소르 후아나는 학문에 매달린다는 꾸짖음을 받았다. 「필로테아 수녀」라는 이름으로 편지를 보낸 사람은 사실 푸에블라의 주교였다. 이 답신에서 그는 겸손한 말투로, 그러나 물러서지 않고 자신이 왜 공부하는지 밝힌다. 몇 해 뒤 그는 아끼던 책들을 팔아야 했고, 전염병에 걸린 수녀들을 돌보다 1695년 세상을 떠났다.",
    en: "Sor Juana, a nun and poet in Mexico, had been reproached for giving herself to learning. The letter came signed \"Sor Filotea,\" but its author was in fact the Bishop of Puebla. In this reply she explains, in humble tones and without giving ground, why she studies. A few years later she was forced to sell her books, and in 1695 she died of plague caught while nursing her sisters.",
  },
  225: {
    ko: "감옥에서 쓴 원고의 왼쪽 여백에 적힌 메모다. 룩셈부르크는 혁명을 지지하면서도, 혁명 정부가 반대하는 목소리를 막는 것을 비판했다. 바로 앞 문장은 이렇다. 「정부를 따르는 이들만의 자유, 한 당의 당원들만의 자유는, 그들이 아무리 많아도 자유가 아니다.」 그는 1919년 1월 베를린에서 살해되었고, 이 원고는 그가 죽은 뒤에 책으로 나왔다.",
    en: "This is a note in the left margin of a manuscript written in prison. Luxemburg supported the revolution in Russia, and criticised its government for silencing opposition. The sentence before it reads: freedom only for the supporters of the government, only for the members of one party, however numerous they may be, is no freedom. She was murdered in Berlin in January 1919, and the manuscript was published after her death.",
  },
  226: {
    ko: "『법구경』은 붓다의 말로 전해 오는 짧은 시를 모은 팔리어 경전이다. 이 구절은 「자기」를 다룬 장에 있다. 뒤이어 「자기를 잘 다스린 사람은 얻기 어려운 주인을 얻는다」고 한다. 바로 앞 구절은 남을 가르치는 대로 먼저 자신이 행하라면서, 「참으로 자기를 다스리기가 어렵다」고 털어놓는다. 「주인」으로 옮긴 나타(nātha)에는 의지할 곳이라는 뜻도 있다.",
    en: "The *Dhammapada* is a Pali collection of short verses handed down as the Buddha's words. This one stands in the chapter on the self, and goes on: with self well subdued, a man finds a lord such as few can find. The verse before it tells us to act as we teach others to act, and admits that \"one's own self is indeed difficult to subdue.\" The word rendered \"lord,\" *nātha*, also means a protector, someone to rely on.",
  },
  227: {
    ko: "『군주론』의 마지막 장이다. 차갑게 권력을 분석하던 글이 여기서 뜨거운 호소로 바뀐다. 마키아벨리는 외세에 짓밟힌 이탈리아를 구할 때가 무르익었다며 메디치 가문에 나서라고 권한다. 그는 이 책을 쓰기 얼마 전 메디치에 맞선 음모에 얽혔다는 누명으로 고문을 받고 풀려났다. 책은 그가 죽은 뒤인 1532년에 인쇄되었다.",
    en: "This is the last chapter of *The Prince*, where the cool analysis of power turns into a burning appeal. The time is ripe, Machiavelli says, to rescue an Italy trampled by foreign powers, and he urges the Medici to take the lead. Not long before writing the book he had been falsely implicated in a plot against that same family, tortured, and released. It was printed in 1532, after his death.",
  },
  228: {
    ko: "빛을 두고 의견이 부딪쳤던 로버트 훅에게 보낸 편지의 한 줄이다. 거인의 어깨라는 비유는 뉴턴이 지어낸 것이 아니라 그보다 수백 년 앞서 쓰이던 말이다. 앞선 사람에게 기대어 섰다는 말을, 앞선 사람의 말을 빌려 한 셈이다. 「ye」와 「sholders」는 당시의 철자 그대로다. ye 는 the 와 같은 말이다.",
    en: "A line from a letter to Robert Hooke, with whom Newton had clashed over the nature of light. The image of the giants' shoulders was not his own; it had been in use for centuries. So he borrowed the words of those before him to say that he stood on those before him. \"Ye\" and \"sholders\" are the spellings of his day; \"ye\" is simply \"the.\"",
  },
  229: {
    ko: "「나 자신의 노래」는 쉰두 마디로 된 긴 시다. 이 대목에서 시인은 상대를 언덕 위로 데려가 대륙의 풍경과 큰길을 손으로 가리킨다. 거기까지가 그가 해 줄 수 있는 일이다. 바로 다음 줄은 다정하다. 「그 길은 멀지 않다. 손 닿는 곳에 있다. 어쩌면 너는 태어난 뒤로 줄곧 그 길 위에 있었는데 몰랐을 뿐이다.」",
    en: "\"Song of Myself\" is a long poem in fifty-two sections. Here the poet leads his listener up a knoll and points to the landscapes of continents and the public road. That is as much as he can do for anyone. The next lines are kind: \"It is not far, it is within reach, / Perhaps you have been on it since you were born and did not know.\"",
  },
  230: {
    ko: "「파트모스」를 여는 네 줄 가운데 뒤의 두 줄이다. 파트모스는 요한이 머물며 계시를 받았다고 전하는 에게해의 섬이다. 횔덜린은 위험이 지나간 뒤에 구원이 온다고 하지 않는다. 위험이 있는 바로 그 자리에서 함께 자란다고 한다. 그는 이 시를 쓰고 몇 해 뒤 정신의 병을 얻어, 삶의 나머지 절반을 튀빙겐의 탑에서 보냈다.",
    en: "These are the last two of the four lines that open \"Patmos,\" named for the Aegean island where John is said to have received his Revelation. Hölderlin does not say rescue comes once danger has passed. It grows in the same place, at the same time. A few years after writing this he fell ill in mind, and he spent the remaining half of his life in a tower in Tübingen.",
  },
  231: {
    ko: "서른여섯 무렵의 아우구스티누스가 고향 아프리카로 돌아와 쓴 책에 나온다. 바로 앞에서는 몸의 즐거움조차 어떤 「어울림」에서 온다고 하며, 그렇다면 가장 높은 어울림이 무엇인지 알아보라고 한다. 안으로 들어가는 것이 끝은 아니다. 문장은 「네 본성이 변하는 것임을 알게 되거든, 너 자신마저 넘어서라」로 이어진다.",
    en: "From a book Augustine wrote at about thirty-six, back home in Africa. Just before this he says that even bodily pleasure comes from a kind of harmony, and asks the reader to recognize what the highest harmony is. Going inward is not the end of the road. The sentence continues: \"and if you find that your own nature is changeable, go beyond yourself as well.\"",
  },
  232: {
    ko: "보브나르그는 군인이었다. 혹독한 행군으로 건강을 잃어 군을 떠났고, 파리에서 가난하게 지내며 글을 썼다. 이 책을 낸 이듬해에 서른한 살로 세상을 떠났다. 바로 다음 잠언은 거꾸로 절망을 말한다. 「절망은 우리의 비참함뿐 아니라 나약함까지 가득 채운다.」 참는 일을 견디기만 하는 일로 보지 않은 것이다.",
    en: "Vauvenargues was a soldier. A brutal march ruined his health, he left the army, and he wrote in poverty in Paris; he died at thirty-one, the year after this book came out. The very next maxim turns to the opposite: \"Despair fills up not only our misery but our weakness.\" Patience, for him, was more than holding on. It was something one could learn to do well.",
  },
  233: {
    ko: "『월든』의 마지막 장에서 소로는 묻는다. 「왜 우리는 그토록 필사적으로 성공을 서두르고, 그토록 필사적인 일에 매달려야 하는가?」 이 문장은 그 물음의 대답이다. 그리고 덧붙인다. 「들리는 음악에 맞추어 걷게 하라. 그 박자가 어떻든, 얼마나 멀리서 들리든.」 사과나무나 떡갈나무만큼 빨리 자랄 필요는 없다는 것이다.",
    en: "In the last chapter of *Walden* Thoreau asks, \"Why should we be in such desperate haste to succeed, and in such desperate enterprises?\" This is his answer. He goes on: \"Let him step to the music which he hears, however measured or far away.\" It is not important, he says, that a person should mature as soon as an apple-tree or an oak.",
  },
  234: {
    ko: "재치 있는 희곡으로 이름난 와일드가 쓴 정치 에세이다. 그는 재산을 모으는 일이 사람을 소모시킨다고 보았다. 바로 앞에서 그는 「아무도 물건을, 물건의 상징을 쌓느라 삶을 낭비하지 않을 것이다. 사람은 살 것이다」라고 쓴다. 그러고는 정작 사는 사람이 얼마나 드문지 돌아본다. 가진 것이 아니라 됨됨이를 보라는 글이다.",
    en: "Wilde, famous for witty plays, wrote this in a political essay. He thought the piling up of property used people up. Just before this he imagines a day when \"nobody will waste his life in accumulating things, and the symbols for things. One will live.\" Then he looks around and sees how rare that is. What a man really has, he says, is what is in him.",
  },
  235: {
    ko: "진나라가 다른 나라 출신 관리를 모두 내쫓으라는 명령을 내렸다. 초나라 사람 이사도 쫓겨날 처지였고, 그때 왕에게 올린 글이 이것이다. 이어지는 말은 「왕은 뭇 백성을 물리치지 않기에 그 덕을 밝힐 수 있다」이다. 왕은 명령을 거두었다. 그 왕이 훗날의 진시황이고, 이사는 그의 승상이 되었다.",
    en: "The state of Qin had ordered every official born elsewhere to be driven out. Li Si, a man of Chu, was among them, and this is the petition he sent the king. It goes on: \"A king turns away none of the multitude, and so he can make his virtue shine.\" The order was withdrawn. The king became the First Emperor of China, and Li Si his chancellor.",
  },
  236: {
    ko: "촉한을 세운 유비가 영안궁에서 병으로 눕게 되자 아들에게 남긴 글이다. 「사람이 쉰이면 요절했다 하지 않는데 나는 예순이 넘었으니 한스러울 것도 없다. 다만 너희 형제가 마음에 걸린다」고 적은 뒤 이렇게 당부했다. 바로 뒤에는 「네 아비는 덕이 얇으니 본받지 마라」는 말이 이어진다. 임금이기 전에 아버지의 편지다.",
    en: "Liu Bei, founder of Shu Han, left this for his son as he lay dying at Yong'an Palace. A man who reaches fifty has not died young, he writes, and he is past sixty, so he has no regrets; only the thought of his sons troubles him. Right after this line comes another: \"Your father's virtue was thin. Do not take after him.\" It reads less like an edict than a father's letter.",
  },
  237: {
    ko: "「박제가 되어 버린 천재를 아시오?」로 시작하는 소설의 마지막 말이다. 아내 방 옆 어두운 방에서 하루하루를 보내던 「나」는 거리로 나와 정오 사이렌을 듣는다. 문득 겨드랑이가 가렵다. 날개가 돋았던 자국이다. 그는 걸음을 멈추고 이렇게 외쳐 보고 싶어 한다. 이상은 이듬해 도쿄에서 스물여섯 나이로 세상을 떠났다.",
    en: "The last words of a story that begins, \"Do you know the genius who became a stuffed specimen?\" The narrator, who has been passing his days in a dark room beside his wife's, is out on the street when the noon siren sounds. His armpits itch, where wings had once grown. He stops walking and wants to cry out these words. Yi Sang died in Tokyo the following year, at twenty-six.",
  },
  238: {
    ko: "소설의 마지막 장, 폐허가 된 옛 저택 터에서 핍과 에스텔라가 여러 해 만에 다시 만난다. 차가운 사람으로 길러졌던 에스텔라가 하는 말이다. 바로 앞에서 그는 「고통이 다른 어떤 가르침보다 강했고, 당신의 마음이 어땠는지 알게 해 주었다」고 한다. 고통이 좋은 것이라는 말은 아니다. 그 뒤의 모습에 거는 바람이다.",
    en: "In the final chapter, on the site of the ruined old house, Pip and Estella meet again after many years. Estella, who was raised to be cold, says this. Just before it she tells him that \"suffering has been stronger than all other teaching, and has taught me to understand what your heart used to be.\" She does not call the suffering good. She only hopes for the shape that came after.",
  },
  239: {
    ko: "맥더프는 막 끔찍한 소식을 들었다. 맥베스가 그의 성을 덮쳐 아내와 아이들을 죽였다는 것이다. 그는 모자를 눈썹까지 눌러쓰고 입을 다문다. 그때 맬컴이 하는 말이다. 맥더프는 그제야 묻기 시작한다. 「내 아이들도?」 조금 뒤 「사내답게 견디라」는 말에는 이렇게 답한다. 「그러겠소. 하지만 사내답게 느끼기도 해야겠소.」",
    en: "Macduff has just been told that Macbeth fell on his castle and killed his wife and children. He pulls his hat down over his brows and says nothing. Malcolm speaks these words to him, and only then does Macduff begin to ask: \"My children too?\" A moment later, told to dispute it like a man, he answers that he will, but that he must also feel it as a man.",
  },
  240: {
    ko: "연인에게 바친 말로 알려졌지만, 친구를 잃고 쓴 시다. 테니슨은 스물네 살에 가장 가까운 벗 아서 핼럼을 갑작스러운 병으로 잃었다. 그 뒤 열일곱 해에 걸쳐 짧은 시를 하나씩 써 모은 것이 『인 메모리엄』이다. 바로 앞줄에는 「가장 슬플 때 나는 그것을 느낀다」고 적혀 있다. 슬픔이 끝난 뒤에 한 말이 아니다.",
    en: "It is usually quoted about lovers, but the poem mourns a friend. Tennyson was twenty-four when his closest friend, Arthur Hallam, died suddenly. Over the next seventeen years he wrote the short poems that became *In Memoriam*. The line just before this reads, \"I feel it, when I sorrow most.\" He is not speaking from the far side of grief.",
  },
  241: {
    ko: "여기서 적수는 사람이 아니라 어려움이다. 버크는 바로 앞에서 「어려움은 엄한 스승」이라고 쓴다. 우리를 우리보다 잘 아는 이가 붙여 준 스승이라는 것이다. 그가 나무란 것은 어려운 문제를 피해 쉬운 지름길로 나라를 뜯어고치려는 태도였다. 어려움과 씨름해야 대상을 속속들이 알게 되고, 얄팍해지지 않는다고 그는 말한다.",
    en: "The antagonist here is not a person but difficulty itself. \"Difficulty is a severe instructor,\" Burke writes just before, set over us by one who knows us better than we know ourselves. He was criticizing those who dodged hard problems and tried to remake a nation by short cuts. Wrestling with difficulty, he says, makes us know our object thoroughly and \"will not suffer us to be superficial.\"",
  },
  242: {
    ko: "오나라 장수 여몽은 싸움은 잘했지만 책과는 멀었다. 손권이 공부를 권하자 그는 늦게 시작해 지치지 않고 읽었다. 뒷날 노숙이 이야기를 나누다 놀라 등을 두드렸다. 「무예만 있는 줄 알았더니, 이제는 오나라의 그 아몽이 아니구려.」 여몽이 웃어넘기지 않고 돌려준 대답이 이것이다. 「괄목상대」가 여기서 나왔다.",
    en: "Lü Meng, a general of Wu, fought well but had little to do with books until his lord Sun Quan urged him to study. He started late and read without tiring. Later Lu Su, talking with him, clapped him on the back in surprise: he had taken him for a mere soldier, but this was no longer the Meng of old. This is Lü Meng's reply, and the source of a proverb still used across East Asia.",
  },
  243: {
    ko: "늘그막에 종남산 기슭에 집을 둔 왕유가 산을 거니는 이야기다. 「흥이 나면 늘 혼자 나서고, 좋은 일은 그저 혼자 안다」고 한 뒤 이 두 줄이 온다. 물길이 끊기면 길이 끊긴 셈인데, 그는 돌아서지도 애태우지도 않고 앉는다. 그러자 구름이 보인다. 시는 우연히 숲의 노인을 만나 웃고 이야기하느라 돌아갈 때를 잊는 데서 끝난다.",
    en: "In later life Wang Wei kept a house at the edge of the Zhongnan Mountains. \"When the mood comes I always go alone; its delights I keep to myself,\" he writes, and then these two lines. Where the stream gives out, the path gives out too. He neither turns back nor frets; he sits, and sees the clouds. The poem ends with him meeting an old man in the woods and talking until he forgets to go home.",
  },
  244: {
    ko: "앞의 두 줄은 스산하다. 천 리에 누런 구름이 끼어 해가 어둑하고, 북풍에 기러기가 날고 눈이 어지럽게 내린다. 그 길을 떠나는 벗에게 건넨 말이다. 고적 자신의 형편도 좋지 않았다. 둘째 수에는 「오늘 만났는데 술 살 돈이 없다」고 적혀 있다. 가진 것 없는 사람이 줄 수 있는 가장 큰 것을 준 셈이다.",
    en: "The two lines before this are bleak: yellow clouds for a thousand miles, a dim sun, wild geese in the north wind, snow coming down thick. These words go to a friend setting out into it. Gao Shi was hardly better off himself; the second poem says, \"We meet today, and I have no money for wine.\" With nothing in his purse, he gave the best thing he had.",
  },
  245: {
    ko: "루이 나폴레옹의 쿠데타에 맞서다 나라를 떠난 위고가 망명지에서 펴낸 시집에 있다. 시는 곧바로 그들이 누구인지 말한다. 「굳은 뜻이 영혼과 이마를 가득 채운 이들, 드높은 운명의 험한 봉우리를 오르는 이들.」 밤낮으로 눈앞에 「거룩한 일이나 커다란 사랑」을 두고 걷는 사람들이다. 싸움은 주먹이 아니라 품은 뜻에 있다.",
    en: "From a book of poems Hugo published in exile, having left France after resisting Louis-Napoléon's coup. The poem goes straight on to say who they are: \"those whose soul and brow are filled with a firm purpose, those who climb the rough peak of a high destiny,\" who keep before their eyes, night and day, \"some holy labor or some great love.\" The struggle he means is a matter of purpose, not of fists.",
  },
  246: {
    ko: "노래와 영화에서 수없이 되풀이된 말이지만, 니체는 앞에 조건을 하나 달아 두었다. 「삶의 사관학교에서.」 저절로 그렇게 된다는 약속이 아니라, 삶을 훈련으로 삼는 사람의 다짐에 가깝다. 오랜 두통과 병을 안고 살던 그가 이 책을 쓴 것은 1888년이고, 책이 나온 1889년 초에 그는 쓰러져 다시는 책을 쓰지 못했다.",
    en: "It has been repeated in countless songs and films, but Nietzsche put a heading in front of it: \"From life's school of war.\" It is less a promise that this happens by itself than the resolve of someone who treats life as training. He lived for years with headaches and illness. He wrote the book in 1888; early in 1889, the year it appeared, he collapsed and never wrote another book.",
  },
  247: {
    ko: "스무 해 만에 고향에 돌아온 오디세우스가 거지 차림으로 제 집 문간에 누워 있다. 집을 차지한 무리를 보며 심장이 개처럼 으르렁거리자, 그는 가슴을 치며 제 마음을 타이른다. 「더한 일」이란 외눈박이 거인이 동료들을 잡아먹던 날이다. 그때도 꾀가 동굴에서 꺼내 줄 때까지 견뎠다. 지금 견디는 힘을 지난날에서 빌려 온다.",
    en: "Home after twenty years, Odysseus lies in the porch of his own house dressed as a beggar. Watching those who have taken it over, his heart growls like a dog, and he strikes his chest and talks it down. The \"worse thing\" is the day the Cyclops devoured his companions, when he held out until his wits got him out of the cave. He borrows strength for now from what he has already survived.",
  },
  248: {
    ko: "『상식』은 아메리카 식민지가 영국에서 독립해야 한다고 주장한 얇은 책이다. 페인은 대서양을 건너온 지 두 해도 안 된 사람이었다. 뒤에 붙인 글에서 그는 새 나라의 틀을 스스로 짤 기회가 눈앞에 있다고 쓴다. 다음 문장은 이렇다. 「지금과 같은 상황은 노아의 시대 이래 한 번도 없었다. 새 세계의 생일이 가까이 와 있다.」",
    en: "*Common Sense* is the slim pamphlet that argued the American colonies should break from Britain. Its author had crossed the Atlantic less than two years before. In the appendix he writes that the chance to frame a new nation is at hand, and goes on: \"A situation, similar to the present, hath not happened since the days of Noah until now. The birthday of a new world is at hand.\"",
  },
  249: {
    ko: "블레이크는 지옥을 거닐며 격언을 모아 왔다고 너스레를 떤다. 착하고 얌전한 말만 모은 격언집을 뒤집어 본 것이다. 같은 목록에 「지금 증명된 것은 한때 상상 속에만 있었다」도 있다. 그는 글과 그림을 구리판에 직접 새기고 찍고 색칠해 책을 만들었다. 남의 날개를 빌리지 않은 사람의 격언이라 할 만하다.",
    en: "Blake pretends to have strolled through Hell collecting its proverbs, turning the well-behaved book of sayings upside down. The same list has \"What is now proved was once only imagined.\" He made his books himself, etching words and pictures together on copper plates, printing them and coloring them by hand. It is a proverb from a man who borrowed no one else's wings.",
  },
  250: {
    ko: "제임스는 젊은이들 앞에서 「삶은 살 만한 가치가 있는가?」라는 제목으로 강연했다. 그 글의 끝에서 「이것이 여러분에게 드리는 내 마지막 말」이라며 이 문장을 건넨다. 심리학자이자 철학자인 그도 젊은 날 깊은 우울을 겪었다. 옳다는 증명은 나중에야 올지 모르지만, 어떤 사실은 먼저 믿어야 생긴다는 것이 그의 생각이었다.",
    en: "James spoke to young people under the title \"Is Life Worth Living?\" and near the end he says, \"These, then, are my last words to you.\" A psychologist and philosopher, he had been through a deep depression himself as a young man. The proof that you are right may not come until much later, he admits. But some facts, he thought, only come about because someone believed in them first.",
  },
  251: {
    ko: "런던에 물난리가 났다는 소식에서 시작하는 수필이다. 체스터턴은 기차를 기다리는 일도, 바람에 날아간 모자를 쫓는 일도 놀이가 될 수 있다고 한다. 어른은 역에서 기다리며 투덜대지만, 아이에게 역은 신기한 것이 가득한 곳이다. 불편은 상황의 한 면일 뿐, 그것도 가장 상상력 없는 면이라는 것이 그의 결론이다.",
    en: "The essay starts from news of floods in London. Chesterton argues that waiting for a train, or chasing a hat in the wind, can be a kind of sport. Grown-ups grumble in railway stations; to a child, a station is full of wonders. Inconvenience, he concludes, is only one aspect of a situation, and \"the most unimaginative and accidental aspect of a really romantic situation.\"",
  },
  252: {
    ko: "희곡 『인간과 초인』에는 별난 부록이 붙어 있다. 주인공 존 태너가 썼다는 「혁명가를 위한 안내서」이고, 이 문장은 그 끝의 격언 모음에서 「이성」이라는 제목 아래 있다. 「합리적」은 여기서 칭찬이 아니다. 세상이 정해 둔 대로 자신을 깎아 맞추는 사람이라는 뜻이다. 진지함과 장난을 섞어 상식을 뒤집는 것이 쇼의 솜씨다.",
    en: "The play *Man and Superman* comes with an odd appendix, a \"Revolutionist's Handbook\" supposedly written by its hero, John Tanner. This is from the maxims at its end, under the heading \"Reason.\" \"Reasonable\" is no compliment here: it means trimming yourself to fit the world as it is. Standing common sense on its head, half in earnest and half in play, was Shaw's specialty.",
  },
  253: {
    ko: "집 앞을 막은 두 산을 옮기겠다고 나선 아흔 살 노인, 「어리석은 노인(우공)」의 이야기다. 삽으로 판 흙을 발해까지 나르는데 한 번 다녀오면 계절이 바뀐다. 「지혜로운 늙은이」가 비웃자 우공이 이렇게 대답했다. 지혜로운 늙은이는 할 말이 없었다. 이야기에서는 하늘이 그 정성에 감동해 산을 옮겨 준다. 고사성어 「우공이산」이다.",
    en: "The Foolish Old Man, nearly ninety, sets out to move two mountains that block his door, carrying the earth to the sea; the seasons change before one trip is done. When the Wise Old Man laughs at him, this is his answer, and the Wise Old Man has nothing to say. In the tale Heaven is moved by his devotion and carries the mountains off. It is still a proverb in East Asia.",
  },
  254: {
    ko: "당나라의 선승 임제가 제자들에게 한 말이다. 바로 앞에서 그는 불법은 애써 꾸밀 것이 없다며 「볼일 보고, 옷 입고, 밥 먹고, 피곤하면 눕는 것」이라고 한다. 그 평범한 자리에서 주인으로 있으라는 것이다. 이어 그러면 어떤 처지가 와도 너를 끌고 다니지 못한다고 한다. 특별한 곳을 찾아 나서라는 말이 아니다.",
    en: "Linji, a Chan (Zen) master of Tang China, says this to his students. Just before it he tells them there is nothing to strain for: \"relieve yourself, put on your clothes, eat your food, lie down when you're tired.\" In those ordinary places, be the one in charge. Then, he goes on, whatever circumstances come cannot drag you about. He is not sending anyone off to look for a special place.",
  },
  255: {
    ko: "화자가 음악을 들으며 하는 생각이다. 화성이나 금성에 간다 해도 지금과 같은 감각을 지닌 채라면 모든 것이 지구처럼 보일 것이다. 문장은 「다른 한 사람, 다른 백 사람의 눈으로 우주를 보는 것」으로 이어진다. 화가와 음악가가 그 눈을 빌려준다고 그는 말한다. 흔히 「발견의 여행」으로 바꾸어 떠돌지만 원문은 이렇다.",
    en: "The narrator thinks this while listening to music. Even on Mars or Venus, he reflects, with the same senses we would see everything as we see things on Earth. The sentence goes on: \"to see the universe with the eyes of another, of a hundred others.\" Painters and composers lend us those eyes, he says. It often circulates reworded as \"the voyage of discovery\"; this is what Proust wrote.",
  },
  256: {
    ko: "괴테가 여든을 앞두고 완성한 소설 끝에는 짧은 생각을 모은 대목이 붙어 있다. 이 문장은 거기 있다. 앞뒤로 「남을 칭찬하는 사람은 자신을 그와 나란히 놓는다」, 「애국적인 예술도 애국적인 학문도 없다」 같은 말이 줄지어 있다. 젊어서는 시로, 나이 들어서는 광학과 식물 연구로 스스로 해 본 사람의 말이다.",
    en: "The novel Goethe finished as he neared eighty ends with a gathering of short reflections, and this is one of them. Around it stand others, such as \"There is no patriotic art and no patriotic science.\" It comes from a man who had tried things for himself, first in poetry, and then in years of work on optics and plants.",
  },
  257: {
    ko: "두 오빠가 서로 싸우다 함께 죽었다. 왕 크레온은 하나는 장사 지내고, 나라를 친 다른 하나는 버려두라고 명한다. 안티고네는 명을 어기고 흙을 덮어 주었다. 「적은 죽어서도 친구가 아니다」라는 크레온에게 그가 돌려준 말이 이 한 줄이다. 크레온은 「그렇다면 저 아래로 가서 그들을 사랑하라」고 한다. 그 뒤의 일은 직접 펼쳐 보자.",
    en: "Two brothers have killed each other in battle. King Creon grants one a burial and orders the other, who attacked the city, left where he lies. Antigone defies him and covers the body with earth. \"An enemy is never a friend, not even in death,\" says Creon, and this one line is her answer. \"Then go below,\" he replies, \"and love them there.\" The rest is worth opening the play for.",
  },
  258: {
    ko: "앤은 귀한 손님인 목사 부인에게 케이크를 구워 냈는데, 바닐라 대신 바르는 진통제를 넣고 말았다. 울다가 겨우 달래진 그날 밤, 마릴라에게 하는 말이다. 마릴라는 「너라면 내일도 실컷 저지를 게다」 하고 받아친다. 앤도 지지 않는다. 「그래도 하나는 기특하지 않아요? 저는 같은 실수를 두 번은 안 해요.」",
    en: "Anne has baked a cake for the minister's wife and flavored it with liniment instead of vanilla. After tears and much comforting, she says this to Marilla that night. \"I'll warrant you'll make plenty in it,\" says Marilla. Anne is not beaten: \"But have you ever noticed one encouraging thing about me, Marilla? I never make the same mistake twice.\"",
  },
  259: {
    ko: "그리펀이 앨리스에게 네 모험 이야기를 해 보라고 한다. 앨리스는 「오늘 아침부터의 모험이라면 말할 수 있어요」 하고 조심스레 이렇게 덧붙인다. 그날 하루 동안 키가 몇 번이나 커졌다 작아졌으니 우스개이면서 사실이기도 하다. 가짜 거북은 무슨 뜻인지 설명해 보라지만, 그리펀은 모험이 먼저라고 재촉한다.",
    en: "The Gryphon asks Alice to tell some of her adventures. She can tell them \"beginning from this morning,\" she says a little timidly, and adds this. After a day of growing and shrinking over and over, it is a joke that also happens to be true. The Mock Turtle wants it explained. \"No, no! The adventures first,\" says the Gryphon. \"Explanations take such a dreadful time.\"",
  },
  260: {
    ko: "카이사르의 군대가 다가오는 아프리카의 우티카, 카토의 아들 포르키우스가 병사들의 처진 기운을 북돋우러 가며 하는 말이다. 결과는 뜻대로 할 수 없어도 자격은 스스로 갖출 수 있다는 뜻이다. 정작 이 말을 들은 셈프로니우스는 혼자 남자마자 「제 아비 흉내나 내는 애송이」라고 욕한다. 그는 배신을 꾀하고 있었다.",
    en: "At Utica in Africa, with Caesar's army closing in, Cato's son Portius says this as he goes to rouse the drooping soldiers. The outcome is out of our hands; deserving it is not. The man he says it to, Sempronius, waits until he is alone and then curses the \"stripling\" for aping his father. He is plotting to betray them.",
  },
  261: {
    ko: "왕과 의회가 맞서던 때, 왕의 편에 선 젊은 시인이 감옥에 갇혀 쓴 노래다. 이어지는 줄은 「죄 없고 고요한 마음은 그곳을 은둔자의 거처로 삼는다」이다. 시는 「내 사랑에 자유가 있고 내 영혼이 자유롭다면」 하늘 높이 나는 천사들만이 그런 자유를 누린다고 맺는다. 갇힌 사람이 쓴 자유의 노래로 오래 불려 왔다.",
    en: "As king and Parliament faced off, a young poet on the king's side was put in prison, and wrote this song there. The next lines say that \"minds innocent and quiet take / That for an hermitage.\" If he has freedom in his love, and in his soul is free, the poem ends, then only the angels soaring above enjoy such liberty.",
  },
  262: {
    ko: "시는 「싸움이 헛되다고, 수고도 상처도 부질없다고 말하지 마라」로 시작한다. 이 줄 다음에는 싸움터가 나온다. 저 연기에 가려서 그렇지, 동료들이 지금 달아나는 적을 쫓고 있을지도 모른다. 해안에서 지친 물결은 한 치도 나아가지 못하는 듯하지만, 멀리 뒤쪽에서는 바다가 소리 없이 밀려들고 있다. 눈앞의 광경만 믿지 말라는 시다.",
    en: "The poem opens, \"Say not, the struggle nought availeth, / The labour and the wounds are vain.\" After this line comes a battlefield: behind that smoke, your comrades may even now be chasing the enemy. Tired waves seem to gain no inch on the shore, yet far back, through creeks and inlets, the sea is coming in without a sound. It is a poem against trusting only what is in front of you.",
  },
  263: {
    ko: "선승 운문이 제자들에게 물었다. 「보름 이전의 일은 묻지 않겠다. 보름 이후에 대해 한마디 해 보아라.」 아무도 답하지 못하자 스스로 답한 말이 이것이다. 운문은 젊은 날 스승의 집 문을 두드리다 닫히는 문에 다리를 찧었고, 아파서 소리치다 깨달았다고 전한다. 좋은 일만 있는 날이라는 뜻은 아닐 것이다.",
    en: "The Chan (Zen) master Yunmen said to his students, \"I do not ask about the days before the fifteenth. Say something about the days after.\" No one spoke, so he answered himself with these words. As a young man, the story goes, he knocked at a master's door, had his leg caught as it slammed shut, and awoke as he cried out in pain. He can hardly have meant a day when only good things happen.",
  },
  264: {
    ko: "시인은 한낮의 바닷가 묘지에 앉아 고요한 바다를 내려다보며 죽음과 영원을 오래 생각한다. 그러다 마지막 연에서 바람이 불어온다. 바람이 책장을 넘기고 파도가 바위에서 부서진다. 생각에 잠겨 있던 몸이 깨어나 외치는 말이 이것이다. 묘지는 그가 태어난 남프랑스 항구 도시 세트에 있고, 그도 지금 그곳에 묻혀 있다.",
    en: "The poet sits at noon in a graveyard above a still sea, thinking long about death and eternity. In the last stanza the wind comes up. It turns the pages of his book, and waves burst from the rocks. This is the cry of a body waking out of its thoughts. The graveyard is in Sète, the southern French port where Valéry was born, and he is buried there now.",
  },
  265: {
    ko: "시를 써야 할지 묻는 젊은이에게 릴케가 보낸 편지다. 그는 마음속에 풀리지 않은 것들을 「잠긴 방처럼, 아주 낯선 말로 쓰인 책처럼」 사랑해 보라고 한다. 지금 답을 찾지 말라고도 한다. 아직 살아 낼 수 없는 답은 주어지지도 않기 때문이다. 「그러다 보면 어느 먼 날, 자기도 모르게 답 속으로 걸어 들어가 살게 될지 모릅니다.」",
    en: "From a letter to a young man who had written to Rilke about his poems. Love what is unsolved in your heart, Rilke tells him, \"like locked rooms, and like books written in a very foreign tongue.\" Do not search for the answers yet; they cannot be given to you, because you could not live them. Then: \"Perhaps you will gradually, without noticing it, live your way some distant day into the answer.\"",
  },
  266: {
    ko: "지옥의 가장 깊은 바닥까지 내려간 단테와 베르길리우스가 숨은 길을 따라 쉬지 않고 위로 오른다. 둥근 구멍으로 하늘이 조금 보이고, 마침내 밖이다. 지옥편은 이 한 줄로 끝난다. 이어지는 연옥편과 천국편도 모두 「별」이라는 낱말로 끝난다. 가장 어두운 곳을 지나온 사람에게 별이 다시 보이는 장면이다.",
    en: "Dante and Virgil have gone down to the very bottom of Hell. They climb a hidden path without stopping to rest, see a little of the sky through a round opening, and then they are out. The *Inferno* ends on this line. The *Purgatorio* and the *Paradiso* end on the same word: stars.",
  },
  267: {
    ko: "하피즈는 14세기 페르시아 시라즈의 시인이다. 이 시는 줄마다 끝이 「슬퍼하지 마라(감 마호르)」로 맺힌다. 첫 줄은 「잃어버린 요셉은 가나안으로 돌아오리니 슬퍼하지 마라」이고, 다음은 「슬픔의 오두막도 언젠가 꽃밭이 되리니 슬퍼하지 마라」이다. 같은 말을 되풀이해 달래는 노래처럼 들린다.",
    en: "Hafez was a poet of Shiraz in fourteenth-century Persia. In this poem every couplet ends with the same words, *gham makhor*: do not grieve. It begins, \"Lost Joseph will come back to Canaan, do not grieve; the hut of sorrows will one day be a rose garden, do not grieve.\" The words come round again and again, like someone soothing a friend.",
  },
  268: {
    ko: "트롤럽은 우체국에서 일하며 소설을 마흔 편 넘게 썼다. 그는 글쓰기 일지에 날마다 쓴 쪽수를 적어 두고 스스로를 감시했다. 천재는 그런 방법을 우습게 안다는 말을 듣고는, 자기가 천재였더라도 이 굴레를 썼을 것이라고 대꾸한다. 바로 다음은 이렇다. 「언제나 토끼를 따라잡는 것은 거북이다. 토끼에게는 가망이 없다.」",
    en: "Trollope wrote more than forty novels while working for the Post Office. He kept a diary of the pages written each day, to keep watch on himself. Told that a man of genius would scorn such devices, he answers that even had he been one he might well have submitted to them. Next comes this: \"It is the tortoise which always catches the hare. The hare has no chance.\"",
  },
  269: {
    ko: "무인도에 홀로 남은 크루소가 시간이 흐른 뒤 자기 처지를 돌아보며 하는 말이다. 바로 앞에서 그는 「어두운 쪽보다 밝은 쪽을 보고, 모자란 것보다 누리는 것을 헤아리는 법」을 배웠다고 적는다. 그 버릇이 말로 다 할 수 없는 은밀한 위로를 주었다고 한다. 배도 이웃도 없는 사람의 말이라 가볍지 않다.",
    en: "Crusoe, alone on his island, says this as he looks back on his condition after years there. Just before it he writes that he had learned \"to look more upon the bright side of my condition, and less upon the dark side, and to consider what I enjoyed rather than what I wanted.\" It gave him secret comforts he could not express. It carries some weight, coming from a man with no ship and no neighbors.",
  },
  270: {
    ko: "뜻밖에도 예절을 다룬 글에 나온다. 베이컨은 지나치게 격식을 차리고 때와 기회를 재느라 일을 그르치는 사람을 나무란다. 바로 앞에 성서의 말을 끌어온다. 「바람을 살피는 이는 씨를 뿌리지 못하고, 구름을 쳐다보는 이는 거두지 못한다.」 알맞은 때를 기다리다 보면 아무것도 시작하지 못한다는 것이다.",
    en: "It turns up, unexpectedly, in an essay on manners. Bacon is scolding people who lose business by being too ceremonious, too careful \"in observing times and opportunities.\" Just before this he quotes Solomon: \"He that considereth the wind, shall not sow, and he that looketh to the clouds, shall not reap.\" Wait for the perfect moment and nothing gets started.",
  },
  271: {
    ko: "소설 『얼간이 윌슨』은 장마다 주인공 윌슨이 지었다는 달력의 격언으로 문을 연다. 이것은 6장의 것이다. 장의사는 사람이 죽어야 돈을 버는 직업이니, 그마저 섭섭해할 정도라면 꽤 잘 산 셈이다. 같은 자리에 나란히 놓인 격언도 재미있다. 「습관은 창밖으로 내던지는 것이 아니라, 한 계단씩 살살 달래 내려보내는 것이다.」",
    en: "Each chapter of *Pudd'nhead Wilson* opens with maxims from a calendar its hero is supposed to have written; this one heads chapter 6. An undertaker makes his living when people die, so to be missed even by him is to have lived rather well. Beside it stands another: \"Habit is habit, and not to be flung out of the window by any man, but coaxed down-stairs a step at a time.\"",
  },
  272: {
    ko: "일본에서 공부하던 스물네 살 윤동주가 밤비 내리는 하숙방에서 쓴 시다. 「육첩방은 남의 나라」, 다다미 여섯 장짜리 방도 제 나라가 아니다. 시가 쉽게 써지는 것이 부끄럽다던 그는 끝에 가서 등불을 켠다. 어둠을 다 몰아내지는 못하고 「조금」이다. 마지막 연에서 그는 스스로에게 손을 내밀어 「최초의 악수」를 한다.",
    en: "Yun Dong-ju was twenty-four and studying in Japan when he wrote this in a rented room, with rain falling in the night. \"This six-mat room is another's country.\" Ashamed that poems come to him so easily, he at last lights a lamp. It does not drive off the dark, only \"a little\" of it. In the final stanza he holds out a hand to himself for \"the first handshake.\"",
  },
  273: {
    ko: "구마모토에서 도쿄의 대학으로 가는 산시로가 기차에서 수염 난 남자를 만난다. 남자가 말한다. 「구마모토보다 도쿄가 넓고, 도쿄보다 일본이 넓고, 일본보다…」 잠깐 끊었다가 이 말을 한다. 그러고는 「얽매이면 안 돼」라고 덧붙인다. 산시로는 그제야 정말로 구마모토를 떠난 기분이 들었다.",
    en: "Sanshirō is on the train from Kumamoto to university in Tokyo when he meets a man with a mustache. \"Tokyo is bigger than Kumamoto,\" the man says. \"Japan is bigger than Tokyo. And bigger than Japan…\" He pauses, and then says this, adding, \"Don't let yourself be tied down.\" Only then does Sanshirō feel that he has truly left Kumamoto.",
  },
  274: {
    ko: "1917년 폐결핵 진단을 받은 카프카는 누이 오틀라가 농사를 짓던 보헤미아의 시골 마을 취라우로 갔다. 거기서 여덟 달을 지내며 짧은 생각들을 적고, 뒤에 번호를 매겨 종이에 옮겼다. 이것은 그 다섯째다. 돌아갈 수 없는 지점은 보통 피하라고들 하는 곳인데, 카프카는 거기까지 가야 한다고 적었다.",
    en: "Diagnosed with tuberculosis in 1917, Kafka went to stay in Zürau, a Bohemian village where his sister Ottla was running a farm. He spent eight months there, writing down short thoughts that he later numbered and copied onto slips of paper. This is the fifth. A point of no return is usually a place to avoid. Kafka writes that it is the place to get to.",
  },
  275: {
    ko: "튀니지가 프랑스의 보호령이던 1933년, 스물네 살의 앗샵비가 쓴 시다. 산골짜기와 나무 아래로 부는 바람이 시인에게 이렇게 말한다. 「나는 어떤 목표를 바라면 소망에 올라타고 조심은 잊는다.」 시의 첫 줄 「민중이 어느 날 삶을 원하면 운명은 응답할 수밖에 없다」는 더 널리 알려졌다. 시인은 이듬해 세상을 떠났다.",
    en: "Al-Shabbi was twenty-four when he wrote this poem in 1933, with Tunisia under French rule. It is the wind that speaks here, blowing between the ravines and under the trees: \"When I long for a goal, I ride upon my wish and forget caution.\" The poem's opening is better known still: \"If one day the people will to live, then fate must answer.\" He died the following year.",
  },
  276: {
    ko: "벤 아자이는 2세기의 유대 현자로, 공부에 유난히 부지런했다고 전한다. 이 문장은 앞말의 이유로 나온다. 「어떤 사람도 업신여기지 말고, 어떤 것도 하찮게 여기지 마라.」 누구에게나 때가 있고 무엇에나 자리가 있기 때문이다. 남을 함부로 보지 말라는 말이면서, 아직 때를 만나지 못한 사람에게는 위로가 되는 말이다.",
    en: "Ben Azzai was a Jewish sage of the second century, remembered as an unusually diligent student. The line gives the reason for what comes just before it: \"Despise not any man, and carp not at any thing.\" Everyone has an hour, and everything has a place. It is a warning against looking down on others, and a comfort to anyone whose hour has not yet come.",
  },
  277: {
    ko: "따돌림과 추위를 견딘 새끼 새가 백조들 앞에서 고개를 숙인다. 차라리 저 새들에게 죽으려던 참이다. 그런데 물에 비친 제 모습은 백조였다. 그때 이야기꾼이 끼어들어 하는 말이다. 이어서 「그는 겪은 모든 고생이 오히려 기뻤다. 이제야 제 행복을 알아볼 수 있었기 때문이다」라고 쓴다. 안데르센은 가난한 구두 수선공의 아들이었다.",
    en: "After being mocked and frozen through a winter, the young bird bows his head before the swans, expecting them to kill him, and sees his reflection: he is a swan himself. Here the storyteller breaks in with this line. He goes on to say that the bird was glad now of all the hardship he had been through, for it let him know his happiness. Andersen was the son of a poor shoemaker.",
  },
  278: {
    ko: "책의 첫머리에서 울프는 대학 잔디밭을 걷다가 관리인에게 쫓겨나고, 도서관에서는 여자라서 혼자 들어갈 수 없다는 말을 듣는다. 4장에서 그 일을 다시 불러내 이렇게 받아친다. 바로 앞은 이렇다. 「문학은 누구에게나 열려 있다. 당신이 관리인이라 해도, 나를 잔디밭에서 쫓아내게 두지 않겠다.」",
    en: "At the start of the book Woolf is waved off a college lawn by a beadle and turned away from a library because she is a woman on her own. In chapter 4 she calls that day back and gives her reply. Just before this she writes, \"Literature is open to everybody. I refuse to allow you, Beadle though you are, to turn me off the grass.\"",
  },
  279: {
    ko: "『로마제국 쇠망사』를 쓴 역사가의 회고다. 옥스퍼드에서 배운 것이 없다고 여긴 그는 열여섯에 스위스 로잔으로 보내졌고, 거기서 비로소 스스로 공부하는 법을 익혔다. 그는 정신이 제 모양과 크기로 자라난 그 시기를 잊을 수 없다고 쓴다. 제자가 앞서가자 물러설 줄 알았던 스승 이야기도 바로 뒤에 나온다.",
    en: "A memory from the historian of *The Decline and Fall of the Roman Empire*. He felt he had learned nothing at Oxford; at sixteen he was sent to Lausanne in Switzerland, and there he learned to study on his own. A man cannot forget, he writes, the time when \"his mind has expanded to its proper form and dimensions.\" Right after comes his tutor, who had the good sense to step back once the pupil had passed him.",
  },
  280: {
    ko: "근대 해부학을 연 베살리우스가 1564년 그리스의 섬 잔테에서 죽음을 앞두고 하는 독백 형식의 시다. 그는 자신이 하다 만 일을 뒷사람들이 이어 가리라 생각한다. 「나는 심지를 다 태웠다. 이제 남은 것은 남이 밝힌 불꽃에 비출 면을 내미는 일이다.」 앞서 빛을 낸 사람이 거울이 되는 일도 기꺼이 받아들인다.",
    en: "The poem is a monologue by Vesalius, the founder of modern anatomy, dying on the Greek island of Zante in 1564. He thinks of those who will carry on what he left undone. \"I let my wick burn out,\" he says; what remains is \"to spread an answering surface to the flame / That others kindle.\" A man who once gave light is content now to be the mirror.",
  },
  281: {
    ko: "「할 만한 일은 잘해야 한다」는 속담을 비튼 말이다. 체스터턴은 전문가에게만 맡기지 않고 그림도 노래도 서툰 대로 스스로 하는 사람들을 편든다. 이 대목에서 그가 떠올리는 것은 머리를 늘어뜨리고 수채화를 그리던 옛 아가씨다. 대충 하라는 말이 아니라, 잘하지 못한다고 손을 떼지는 말라는 말이다.",
    en: "It twists the old saying that whatever is worth doing is worth doing well. Chesterton is taking the side of amateurs, people who paint or sing for themselves, not well, rather than leave it to experts. The figure he has in mind here is the young lady of an earlier day bent over her watercolors. He is not praising carelessness. He is saying that not being good at a thing is no reason to give it up.",
  },
  282: {
    ko: "케네디 형제의 연설로 널리 퍼졌지만, 원래는 에덴동산의 뱀이 이브에게 하는 말이다. 쇼의 뱀은 허물을 벗고 새로 태어나는 비밀을 이브에게 들려주며, 아담과 네가 이야기할 때면 늘 「왜?」라는 말만 들린다고 한다. 「너희」는 바로 그 둘이다. 「죽다」와 「태어나다」라는 말도 이 장면에서 뱀이 지어낸다.",
    en: "The Kennedy brothers made it famous in their speeches, but in Shaw's play it is the Serpent in the Garden of Eden, talking to Eve. The Serpent is telling her the secret of casting off an old skin and being made new. When you and Adam talk, it says, I hear you say \"Why?\", always \"Why?\" In the same scene the Serpent makes up the words \"dead\" and \"born.\"",
  },
  283: {
    ko: "산에서 내려온 차라투스트라가 장터에 모인 사람들에게 하는 말이다. 바로 뒤에 「너희는 아직 너희 안에 혼돈을 지니고 있다」고 덧붙인다. 그가 두려워하는 것은 어수선한 마음이 아니라, 더는 아무 별도 낳지 못하는 때다. 편안함에 만족하는 「마지막 인간」 이야기가 이어지자, 군중은 오히려 그 마지막 인간을 달라고 외친다.",
    en: "Zarathustra, come down from his mountain, says this to a crowd in the market place, and adds, \"Ye have still chaos in you.\" What he fears is not a mind in disorder but a time when people can no longer give birth to any star. He goes on to describe \"the last man,\" content with his comforts. The crowd shouts for exactly that: give us this last man.",
  },
  284: {
    ko: "헝가리의 극시 『인간의 비극』에서 아담은 꿈속에서 이집트부터 먼 미래까지 역사를 두루 살아 본다. 이상은 번번이 무너진다. 꿈에서 깬 그는 「그 끝만은! 그것만 잊을 수 있다면!」 하고 탄식한다. 주님은 결말을 바꿔 주지도, 풀이해 주지도 않는다. 이 한마디로 작품이 끝난다. 헝가리 사람들이 즐겨 인용하는 구절이다.",
    en: "In this Hungarian verse drama Adam lives through history in a dream, from Egypt to the far future, and sees each ideal collapse. Awake again, he groans: \"Only that end! If only I could forget it!\" The Lord neither changes the ending nor explains it. The work closes on this single line, one that Hungarians love to quote.",
  },
  285: {
    ko: "카할은 신경세포가 저마다 떨어진 하나의 단위라는 것을 보여 1906년 노벨상을 받은 스페인의 의학자다. 뇌를 평생 들여다본 사람이 뇌를 조각에 빗댄 셈이다. 문장은 이렇게 이어진다. 「재능을 가장 적게 타고난 사람도, 메마르지만 잘 갈고 거름 준 땅처럼, 넉넉한 수확을 낼 수 있다.」",
    en: "Cajal was the Spanish physician who showed that nerve cells are separate units, and shared the Nobel Prize for it in 1906. So the comparison with sculpture comes from a man who spent his life looking at brains. The sentence goes on to say that even the least gifted can yield an abundant harvest, \"like poor soils that are well tilled and manured.\"",
  },
  286: {
    ko: "형 이반이 술집에서 동생 알료샤에게 털어놓는다. 세상의 이치를 믿지 못해도, 봄에 돋는 끈끈한 새잎과 푸른 하늘이 소중하다고. 알료샤가 기뻐하며 이렇게 답한다. 이반이 묻는다. 「삶을 삶의 의미보다 더 사랑하라고?」 「꼭 그래야 해. 논리보다 먼저 사랑해야 해. 그래야 비로소 의미도 알게 될 거야.」",
    en: "In a tavern Ivan confesses to his younger brother Alyosha that, though he may not believe in the order of things, the sticky little leaves of spring and the blue sky are dear to him. Alyosha is delighted, and says this. \"Love life more than the meaning of it?\" asks Ivan. \"Certainly,\" says Alyosha. It must come before logic, and \"it's only then one will understand the meaning of it.\"",
  },
  287: {
    ko: "스무 살의 카프카가 친구에게 쓴 편지의 한 대목이다. 바로 앞에서 그는 이렇게 묻는다. 우리가 읽는 책이 머리를 한 대 내리쳐 깨우지 않는다면, 무엇하러 그 책을 읽는가? 그가 바란 것은 마음을 편하게 해 주는 책이 아니라 굳은 데를 깨뜨리는 책이었다. 최근에 당신 안의 얼음에 금을 낸 책은 무엇이었나?",
    en: "Kafka was twenty when he wrote this to a friend. Just before it he asks: if the book we are reading does not wake us with a blow to the skull, why read it at all? He was not after books that soothe. He wanted the kind that break something open. Which book last put a crack in your ice?",
  },
  288: {
    ko: "롤랑은 베토벤, 미켈란젤로, 톨스토이의 전기를 차례로 썼다. 흠 없는 위인을 그리려던 것이 아니다. 괴로워하고 흔들린 사람들을 그대로 보여 주려 했다. 이 문장은 미켈란젤로의 전기에 있다. 있는 그대로 보기만 하면 차가워지기 쉽고, 사랑하기만 하면 눈을 감기 쉽다. 둘을 함께 하는 것이 어렵기에 그는 그것을 영웅주의라고 불렀다.",
    en: "Rolland wrote lives of Beethoven, Michelangelo and Tolstoy. He did not want flawless great men; he wanted to show people who suffered and wavered. This line is from the life of Michelangelo. Only seeing the world as it is can leave us cold, and only loving it can make us shut our eyes. Doing both at once is hard, and that is why he called it heroism.",
  },
  289: {
    ko: "공자의 말로 널리 돌아다니지만 『논어』에는 없다. 아일랜드 출신의 작가 골드스미스가 런던을 구경하는 중국인 철학자를 지어내고, 그 사람의 편지인 척 신문에 연재한 글에 나온다. 가짜 중국인의 입을 빌린 말이 세월이 흐르며 진짜 중국인의 말로 바뀐 듯하다. 임자는 달라졌어도 문장은 넘어질 때마다 다시 일어서며 여기까지 왔다.",
    en: "It circulates everywhere as a saying of Confucius, but it is not in the *Analects*. The Irish writer Goldsmith invented a Chinese philosopher visiting London and published his supposed letters in a newspaper; the line is from one of them. Words lent to a made-up Chinese sage seem to have drifted, over the years, to a real one.",
  },
  290: {
    ko: "서명을 청하는 사람에게 써 주는 시라는 제목이 붙어 있다. 이름 석 자 대신 시인은 한 줄의 충고를 적어 준 셈이다. 책망처럼 들리지만 뒤집어 보면 너그러운 말이다. 높이 겨누었다가 빗나간 것은 아무 잘못이 아니라는 뜻이기 때문이다. 부끄러워할 것은 떨어진 화살이 아니라, 처음부터 코앞에 세워 둔 과녁이다.",
    en: "The title says it is a poem for someone who has asked for an autograph. In place of a bare signature the poet hands over a line of advice. It sounds stern, but turn it around and it is generous: to aim high and miss is no fault at all. What should trouble us is not the arrow that fell short but the target set right in front of our nose.",
  },
  291: {
    ko: "「우리는 알지 못하며, 앞으로도 알지 못할 것이다」라는 당대의 격언에 맞선 수학자의 답이다. 고향에서 한 이 강연의 끝을 그는 이렇게 맺었다. 공교롭게도 바로 전날, 같은 도시에서 젊은 괴델이 증명할 수 없는 참이 있다는 발견을 알렸다. 그래도 이 두 문장은 살아남아 괴팅겐에 있는 힐베르트의 묘비에 새겨졌다.",
    en: "This was a mathematician's reply to a maxim of his age, \"We do not know and will not know.\" He closed an address in his home town with it. By a strange chance, only the day before, in the same city, the young Gödel had announced that some truths cannot be proved. The two sentences outlived the blow, and they are carved on Hilbert's gravestone in Göttingen.",
  },
  292: {
    ko: "여산을 둘러본 소식이 절의 벽에 써 놓은 시다. 앞의 두 구는 이렇다. 가로로 보면 고개요 옆에서 보면 봉우리, 멀고 가깝고 높고 낮음에 따라 모습이 저마다 다르다. 산이 숨은 것이 아니라 보는 사람이 그 안에 있었을 뿐이다. 지금 일이 도무지 풀리지 않는다면, 당신이 아직 산속에 있어서일지도 모른다.",
    en: "Su Shi wrote this on a temple wall after wandering around Mount Lu. The lines before it say: from the front a ridge, from the side a peak; far, near, high, low, never the same. The mountain was not hiding. The one looking was simply inside it. If you cannot make sense of your troubles today, it may only be that you are still in the mountain.",
  },
  293: {
    ko: "여성의 투표권을 위해 평생 싸운 앤서니가 여든여섯 번째 생일에 한 말이다. 그는 함께 싸운 이들을 떠올리며, 이런 여성들이 삶을 바치고 있으니 실패란 있을 수 없다고 했다. 한 달이 채 못 되어 그는 세상을 떠났다. 미국 헌법이 여성의 투표권을 보장한 것은 열네 해 뒤다. 자신은 보지 못할 승리를 두고 한 말이었다.",
    en: "Susan B. Anthony gave her life to winning women the vote. On her eighty-sixth birthday she recalled her fellow workers and said that with such women consecrating their lives, failure is impossible. She died less than a month later. The Constitution guaranteed women the vote fourteen years after that. She was speaking of a victory she knew she might not see.",
  },
  294: {
    ko: "13세기 페르시아어 시인 루미의 긴 이야기 시 『마스나비』에 있다. 바로 앞의 구절들이 까닭을 말해 준다. 아픔이 있는 곳으로 약이 가고, 가난이 있는 곳으로 먹을 것이 가고, 물음이 있는 곳으로 답이 간다. 그러니 답을 못 찾았다고 조급해할 일이 아니다. 먼저 제대로 목말라야 한다는 말이다.",
    en: "From the *Masnavi*, the long poem of stories by Rumi, the thirteenth-century Persian poet. The lines just before give the reason: wherever there is pain, the remedy goes there; wherever there is want, provision goes there; wherever there is a question, the answer goes there. So there is no need to fret that no answer has come. First, be truly thirsty.",
  },
  295: {
    ko: "나라를 잃고 떠돌던 아이네이아스가 앞날을 물으러 무녀를 찾아간다. 무녀가 본 것은 전쟁, 끔찍한 전쟁, 피로 거품이 이는 강이었다. 달래 주는 말은 한마디도 없다. 대신 이 말을 한다. 그리고 덧붙인다. 살길은 네가 가장 뜻밖이라 여길 곳, 그리스인의 도시에서 열릴 것이라고. 그리스는 그의 나라를 무너뜨린 적이었다.",
    en: "Aeneas, who has lost his city, comes to ask the Sibyl about his future. She sees wars, dreadful wars, and a river foaming with blood. She offers no comfort. She says this instead. Then she adds that the first way to safety will open where he least expects it, from a Greek city. It was the Greeks who had destroyed his home.",
  },
  296: {
    ko: "태풍 한가운데의 증기선, 말주변 없는 선장이 젊은 항해사에게 중얼거린다. 뱃머리를 파도 쪽으로 두라는 항해의 요령이다. 가장 무거운 파도는 바람과 함께 달려오니, 등을 보이면 뒤집힌다. 이어서 그는 말한다. 「맞서라. 그거면 누구에게나 충분하다. 머리는 차갑게 하고.」 콘래드 자신이 스무 해 가까이 배를 탄 선원이었다.",
    en: "A steamer is in the heart of a typhoon, and its tongue-tied captain mumbles to his young mate. It is plain seamanship: keep the bow to the waves, for the heaviest seas run with the wind. \"Face it,\" he goes on. \"That's enough for any man. Keep a cool head.\" Conrad knew what he was writing about. He had been a merchant seaman for close to twenty years.",
  },
  297: {
    ko: "디킨슨이 세상을 떠난 뒤 나온 시집에 「열망」이라는 제목으로 실렸다. 제목은 엮은이가 붙인 것이다. 앉아 있는 사람의 키는 아무도 모른다. 저 자신도 모른다. 다음 연은 이렇게 이어진다. 왕이 되기를 두려워해 우리 스스로 자를 굽히지만 않는다면, 우리가 읊는 영웅의 일은 날마다 있는 일이 되리라고.",
    en: "It appeared after Dickinson's death under the title \"Aspiration,\" which her editors supplied. No one can tell how tall a seated person is, not even that person. The next stanza goes on: the heroism we recite would be a daily thing, if we did not ourselves warp the measure, \"for fear to be a king.\"",
  },
  298: {
    ko: "「공중에 지은 성」은 흔히 헛된 꿈을 비웃는 말이다. 소로는 그 말을 뒤집는다. 성이 하늘에 있는 것은 잘못이 아니다. 잘못은 거기서 멈추는 것이다. 이 대목은 이 책에 실린 그의 다른 문장, 꿈을 향해 당당히 나아가라는 말 바로 뒤에 온다. 그도 월든 호숫가에 제 손으로 오두막을 짓는 일부터 시작했다.",
    en: "\"Castles in the air\" is usually a phrase for laughing at idle dreams. Thoreau turns it over. There is nothing wrong with a castle being in the sky; the mistake is to stop there. The passage comes right after another line of his in this book, about advancing confidently in the direction of one's dreams. He himself had begun by building a cabin with his own hands.",
  },
  299: {
    ko: "시는 이렇게 시작한다. 같은 바람을 받고도 한 배는 동쪽으로, 한 배는 서쪽으로 간다. 그 까닭이 이 문장이다. 이어서 시인은 바다의 바람을 운명의 바람에 견준다. 삶을 건너는 동안 목적지를 정하는 것은 잔잔함이나 다툼이 아니라, 우리가 마음을 놓은 방향이라고. 바람은 고를 수 없어도 돛은 고를 수 있다.",
    en: "The poem opens with two ships: the same wind blows, and one drives east while the other drives west. This is why. Then the poet turns from the winds of the sea to the winds of fate. As we voyage through life, what decides the goal is the set of the soul, \"and not the calm or the strife.\" We cannot choose the wind, but we can choose the sail.",
  },
  300: {
    ko: "한 여인이 고통에 대해 말해 달라고 청하자 예언자가 한 대답이다. 바로 다음에 그는 씨앗을 든다. 열매의 단단한 씨가 깨져야 그 속이 햇빛 아래 설 수 있듯이, 너도 고통을 알아야 한다고. 껍질은 우리를 지켜 주지만 가두기도 한다. 아플 때 무엇이 끝나는지만 보지 말고, 무엇이 나오려 하는지도 보라는 말이다.",
    en: "A woman asks the prophet to speak of pain, and this is his answer. He goes on to the image of a seed: as the stone of the fruit must break, that its heart may stand in the sun, so must you know pain. A shell protects us, but it also shuts us in. When something hurts, look not only at what is ending but at what is trying to come out.",
  },
  301: {
    ko: "캉디드는 전쟁과 지진과 난파를 겪고, 가진 것을 거의 다 잃은 채 작은 밭에 이른다. 곁에서는 스승 팡글로스가 이 모든 일이 가장 좋은 세상의 이치라며 여전히 떠든다. 캉디드의 대답은 이 한마디다. 「맞는 말씀입니다. 하지만 우리는 우리의 정원을 가꾸어야 합니다.」 세상을 설명하기를 그치고 손을 움직이자는 말이다.",
    en: "After war, earthquake and shipwreck, with almost everything lost, Candide comes to a small plot of land. Beside him his teacher Pangloss is still explaining that all of it was for the best. Candide's answer is just this: \"That is well said, but we must cultivate our garden.\" It is time to stop explaining the world and put our hands to work.",
  },
  302: {
    ko: "독일어로는 단 네 낱말이다. 「해야 한다」라는 말을 겹쳐 써서, 사람은 해야 함을 해야 하지 않는다고 한다. 상인 나탄이 오랜 벗인 탁발 수도승에게 하는 말이다. 억지로 벼슬을 맡았다고 둘러대는 벗에게 누가 너를 억지로 시킬 수 있느냐고 되묻는 것이다. 「어쩔 수 없었다」고 말하고 싶은 날, 이 네 낱말을 떠올려 보자.",
    en: "In German it is only four words, and it doubles the verb: no human being must \"must.\" The merchant Nathan says it to an old friend, a dervish who has let himself be drawn into a post at court and pleads that he had to. Who could make you, of all people? On a day when \"I had no choice\" is on the tip of the tongue, these four words are worth recalling.",
  },
  303: {
    ko: "비래봉 위의 높은 탑에 올라 지은 시다. 앞의 두 구는 닭이 울 때 여기서 해가 솟는 것을 본다더라고 말한다. 왕안석은 뒷날 거센 반대를 무릅쓰고 나라의 제도를 뜯어고친 재상이 된다. 이 책에 실린 소식의 여산 시와 견주어 읽으면 재미있다. 산속에 있어 산을 못 본다는 시와, 높이 올라 구름이 두렵지 않다는 시다.",
    en: "He wrote it after climbing a tall pagoda on Feilai Peak; the lines before say that from here, at cockcrow, you can see the sun come up. Wang Anshi later became the chief minister who pushed through sweeping reforms against fierce resistance. Read it beside Su Shi's poem on Mount Lu in this book: one cannot see the mountain from inside it, the other has climbed above the clouds.",
  },
  304: {
    ko: "앞의 두 구는 이렇다. 반 이랑 네모난 연못이 거울처럼 열리니, 하늘빛과 구름 그림자가 그 안을 함께 거닌다. 연못 이야기 같지만 제목은 「책을 보다가 느낀 바 있어」다. 맑은 연못은 마음이고, 흘러드는 물은 책이다. 고인 물은 흐려진다. 오늘 책을 한 쪽이라도 펼치면 그만큼 새 물이 들어온다.",
    en: "The two lines before it: a small square pond opens like a mirror, and the light of the sky and the shadows of clouds stroll in it together. It sounds like a poem about a pond, but the title is \"Thoughts While Reading.\" The clear pond is the mind, and the water flowing in is books. Still water clouds over. Open even one page today and a little fresh water comes in.",
  },
  305: {
    ko: "페소아는 이름과 성격과 문체가 다른 여러 시인을 지어내고, 그들의 이름으로 시를 썼다. 이 시의 시인은 차분한 의사 히카르두 헤이스다. 저를 여럿으로 나눈 사람이 온전하라고 말하는 셈이다. 시는 달의 그림으로 끝난다. 높은 데 살기에 달은 어느 호수에나 온전한 모습으로 빛난다고.",
    en: "Pessoa invented poets with their own names, characters and styles, and wrote under all of them. This one is by the calm physician Ricardo Reis. So the man who split himself into many tells us to be whole. The poem ends with the moon: in every lake it shines entire, because it lives on high.",
  },
  306: {
    ko: "뉴질랜드에서 태어난 단편 작가 맨스필드가 서른네 번째 생일에 제 일기에 쓴 말이다. 남에게 하는 충고가 아니라 저를 다그치는 소리다. 결핵이 깊어 의사들도 손을 쓰지 못하던 때였다. 며칠 뒤 그는 새로운 삶의 방식을 찾아 프랑스의 한 공동체로 들어갔고, 석 달이 못 되어 세상을 떠났다.",
    en: "The short-story writer Katherine Mansfield, born in New Zealand, wrote this in her journal on her thirty-fourth birthday. It is not advice to anyone else; she is urging herself on. Her tuberculosis was far advanced and the doctors could do little. A few days later she entered a community in France, looking for a new way to live. She died less than three months after.",
  },
  307: {
    ko: "차라투스트라의 가장 큰 적은 모든 것을 무겁게 짓누르는 「중력의 영」이다. 그 적을 이기려면 날아야 한다. 그런데 정작 그가 내놓는 가르침은 뜻밖에 소박하다. 서는 것부터 하라는 것이다. 이어서 그는 저도 줄사다리로 창문에 오르고 날랜 다리로 높은 돛대에 올랐다고 말한다. 가벼움에도 밟아야 할 단이 있다.",
    en: "Zarathustra's great enemy is the \"spirit of gravity,\" which weighs everything down, and the way to beat it is to fly. Yet the teaching he offers is surprisingly modest: begin by standing. He goes on to say how he himself climbed to many a window with rope ladders and up high masts with nimble legs. Even lightness has its rungs.",
  },
  308: {
    ko: "열아홉에 세상을 떠난 젊은 시인을 위해 쓴 긴 시의 마지막 줄이다. 두 사람은 만난 적이 없다. 릴케는 그가 조금만 더 머물렀더라면 하고 안타까워한 끝에, 살아 있는 이들에게 이 말을 남긴다. 이기지 못했다고 스스로를 나무라는 날이 있다. 그런 날에는 오늘을 건너온 것만으로 충분하다.",
    en: "This is the last line of a long poem for a young poet who died at nineteen. The two had never met. Rilke grieves that he did not stay a little longer, and at the end he leaves these words to those who are still here. There are days when we blame ourselves for not having won. On such a day, to have come through it is enough.",
  },
  309: {
    ko: "선장 에이해브가 흰 고래에게 복수하겠다고 선언하고, 선원들은 그 열기에 휩쓸려 잔을 든다. 그날 밤 돛대를 손보던 이등 항해사 스터브가 혼자 중얼거리는 말이다. 그는 무언가 잘못되어 간다는 것을 이미 알아챘다. 모르고 웃는 것이 아니라 알고도 웃는 것이다. 웃음은 그가 바다에서 배운 용기의 한 모양이다.",
    en: "Captain Ahab has sworn vengeance on the white whale, and the crew, swept up in it, have drunk to the hunt. That night Stubb, the second mate, mutters this to himself while mending a brace. He has already sensed that something is wrong. He is not laughing because he does not know; he laughs knowing. It is the form his courage takes at sea.",
  },
  310: {
    ko: "원문은 「성인과 죄인의 유일한 차이는」으로 시작한다. 연극에서 이 말을 하는 사람은 매력적이지만 무책임한 귀족이다. 제 허물을 재치로 덮으려는 말인 셈인데, 정작 말은 말한 사람보다 훨씬 좋다. 지금 훌륭한 사람도 부끄러운 날을 지나왔고, 지금 부끄러운 사람에게도 아직 쓰지 않은 날이 남아 있다.",
    en: "The full line begins, \"The only difference between the saint and the sinner is that...\" The man who says it on stage is a charming, irresponsible lord, using wit to cover his own faults. The words are a good deal better than their speaker. The admirable have shameful days behind them, and the ashamed still have days that no one has written yet.",
  },
  311: {
    ko: "하숙집의 아침 식탁에서 혼자 이야기를 도맡는 사내의 입을 빌려 쓴 수필이다. 쌍점 뒤에 뱃사람 같은 말이 이어진다. 하늘의 항구에 닿으려면 때로는 바람을 타고 때로는 거슬러 가야 하지만, 어쨌든 가야 한다. 떠다녀서도 안 되고 닻을 내리고 있어서도 안 된다. 홈스는 의사이면서 시인이었다.",
    en: "These essays are spoken by a man who does nearly all the talking at a boarding-house breakfast table. After the colon he goes on like a sailor: to reach the port of heaven we must sail sometimes with the wind and sometimes against it, \"but we must sail, and not drift, nor lie at anchor.\" Holmes was a physician as well as a poet.",
  },
  312: {
    ko: "뒷날 미국의 두 번째 대통령이 되는 애덤스가 스물아홉 살에 신문에 실은 글이다. 영국이 신문과 문서에 세금을 매기려 하던 때였다. 바로 앞 문장은 이렇다. 「그러니 앎의 수단을 다정하고 친절하게 아끼자.」 그가 꼽은 용기의 첫자리에 칼이 아니라 읽기가 있다. 읽는 데에도 용기가 필요하던 때가 있었고, 지금도 그런 곳이 있다.",
    en: "John Adams, later the second president of the United States, published this in a newspaper at twenty-nine, when Britain was about to tax newspapers and documents. The sentence before it reads, \"Let us tenderly and kindly cherish, therefore, the means of knowledge.\" First on his list of daring acts is not the sword but reading. There were times, and there are still places, where that took courage.",
  },
  313: {
    ko: "미국 의회 도서관이 전쟁으로 불타자, 일흔이 넘은 제퍼슨은 평생 모은 책 육천여 권을 나라에 넘겼다. 도서관은 그 책으로 다시 문을 열었다. 텅 빈 서가 앞에서 그는 오랜 맞수이자 친구인 애덤스에게 이렇게 털어놓고, 처음부터 다시 책을 모으기 시작했다. 나라에 책을 내주고도 책 없이는 못 사는 사람이었다.",
    en: "When war burned the library of Congress, Jefferson, past seventy, sold the nation the books he had spent his life collecting, more than six thousand volumes, and the library began again with them. Then, facing empty shelves, he confessed this to Adams, his old rival and friend, and started collecting all over again.",
  },
  314: {
    ko: "서른한 살의 아우구스티누스가 삶을 바꾸고 싶은데 바꾸지 못해 정원에서 울고 있었다. 그때 이웃집에서 노래하듯 되풀이하는 목소리가 들렸다. 사내아이인지 여자아이인지도 알 수 없었다. 그는 그 말대로 놓아둔 책을 집어 펼치고, 눈이 처음 닿은 데를 읽었다. 그날로 그의 삶이 바뀌었다. 책이 사람을 부르는 때가 있다.",
    en: "Augustine, aged thirty-one, was weeping in a garden because he wanted to change his life and could not. From a neighbouring house came a voice, a boy's or a girl's, he could not tell, chanting this over and over. He went back to the book he had left, opened it, and read where his eyes first fell. His life turned that day. There are times when a book calls us.",
  },
  315: {
    ko: "『법의 정신』을 쓴 몽테스키외가 책으로 내지 않고 공책에 적어 둔 말이다. 자신이 어떤 사람인지 스스로 그려 보는 대목이라, 남에게 보이려는 자랑이 아니라 제 몸에 듣는 약을 적어 둔 메모에 가깝다. 이 공책들은 그가 떠나고 백 년도 더 지난 뒤에야 세상에 나왔다. 당신의 한 시간짜리 약은 어느 책인가?",
    en: "Montesquieu, author of *The Spirit of the Laws*, wrote this in private notebooks, in a passage where he sketches his own character. It reads less like a boast than a note of which medicine works for him. The notebooks were not published until more than a hundred years after his death. Which book is your one-hour remedy?",
  },
  316: {
    ko: "삼십년 전쟁의 군대 막사에서 병사들이 한목소리로 부르는 노래의 끝이다. 정작 주인공인 장군은 이 연극에 나타나지 않는다. 병사들에게 이 말은 비유가 아니었다. 하지만 노래는 막사를 떠나 오래 불리며 뜻이 넓어졌다. 삶은 아껴 두기만 해서는 내 것이 되지 않는다. 무엇엔가 걸어 본 만큼 내 것이 된다.",
    en: "It closes a song the soldiers sing together in a camp of the Thirty Years' War; the general the plays are named for never appears in this one. For the soldiers it was no figure of speech. But the song left the camp, and as people went on singing it the meaning widened. A life only kept safe does not become ours. It is ours to the extent that we have staked it on something.",
  },
  317: {
    ko: "같은 것을 두고 세 사람이 있다. 아는 사람, 좋아하는 사람, 즐기는 사람. 공자는 무엇을 알고 무엇을 즐기는지 말하지 않았다. 레그는 그것을 「진리」로 읽어 옮겼지만, 우리는 저마다 제 일을 넣어 읽어도 좋다. 배우고 때때로 익히면 기쁘다는 그의 다른 말과 함께 읽어 보자.",
    en: "Three people stand before the same thing: one knows it, one loves it, one delights in it. Confucius does not say what the thing is. Legge read it as \"the truth,\" but we may each put our own work in its place. Read it with another line of his in this book, on the pleasure of learning and putting what we learn into practice.",
  },
  318: {
    ko: "여름에는 모든 나무가 푸르러 가려낼 수가 없다. 이천삼백 년 뒤, 제주로 귀양 간 김정희에게 옛 제자 이상적이 먼 길로 귀한 책을 거듭 보내 주었다. 권세를 잃은 스승 곁에 사람들이 떠난 뒤였다. 김정희는 고마움에 추운 날의 나무 몇 그루를 그리고 이 구절을 적었다. 그 그림이 「세한도」다.",
    en: "In summer every tree is green and none stands out. Some twenty-three centuries later the Korean scholar Kim Jeong-hui, exiled to Jeju Island and forgotten by most, kept receiving rare books from a former pupil, Yi Sang-jeok. In thanks he drew a few trees in the cold and wrote out this line beside them. That drawing, *Sehando*, is now a national treasure of Korea.",
  },
  319: {
    ko: "순은 중국 전설 속의 가장 훌륭한 임금이다. 안연은 공자가 가장 아낀 제자로, 가난한 골목에서 밥 한 그릇과 물 한 바가지로 살면서도 즐거움을 잃지 않았다. 그 가난한 제자가 임금과 저를 나란히 세우고 묻는다. 맹자는 자신 없어하는 이웃 나라의 태자를 북돋우려고 이 말을 들려주었다.",
    en: "Shun is the greatest of the legendary kings of China. Yan Hui, the pupil Confucius loved best, lived in a poor lane on a bowl of rice and a gourd of water and never lost his joy. That poor student sets himself beside a king and asks this. Mencius quoted it to encourage the crown prince of a small state, who doubted that he could live up to such examples.",
  },
  320: {
    ko: "흔히 「백 번 싸워 백 번 이긴다」로 알려졌지만 원문은 그렇게 말하지 않는다. 위태롭지 않다고 할 뿐이다. 뒤이어 손무는 나는 알되 적을 모르면 한 번 이기고 한 번 진다고, 둘 다 모르면 싸울 때마다 위태롭다고 한다. 이기는 법보다 먼저 지지 않는 법을 묻는 병법서다. 그리고 앎의 절반은 나 자신에 대한 것이다.",
    en: "It is often remembered in East Asia as \"a hundred battles, a hundred victories,\" but the text says only that you will not be in peril. Know yourself but not the enemy, it goes on, and you will win one and lose one; know neither, and every battle is dangerous. This is a book of war that asks first how not to be beaten. And half of the knowing is about ourselves.",
  },
  321: {
    ko: "내리던 비가 하루가 다 저물 때에야 그쳤다. 응달의 풀에도 빛이 들고, 새들은 젖었던 둥지로 가볍게 돌아간다. 이상은은 당나라 말의 당쟁에 끼여 벼슬길이 끝내 풀리지 않은 시인이다. 남들보다 늦게, 그늘에서 비를 맞던 사람의 눈에는 저녁에 갠 하늘이 더 귀하게 보였을 것이다. 늦은 볕도 볕이다.",
    en: "The rain stops only as the day is ending. Light reaches the grass in the shade, and birds fly lightly home to nests that have dried. Li Shangyin was a poet of the late Tang whose career, caught between rival factions, never opened out. To someone who had stood in the rain so long, a sky that clears at evening may have looked all the more precious. Late sunlight is still sunlight.",
  },
  322: {
    ko: "당나라의 선승 황벽의 말을 모은 책 끝에 실린 네 줄 게송의 뒷부분이다. 앞의 두 줄은 티끌 같은 괴로움을 벗어나는 것은 예삿일이 아니니 밧줄 끝을 단단히 잡고 한바탕 해 보라고 한다. 매화는 겨울 끝에 핀다. 향기가 추위 덕분이라는 말이 아니라, 추위를 건너온 향기라서 이토록 짙다는 말로 읽고 싶다.",
    en: "It closes a four-line verse at the end of the book that gathers the sayings of the Tang Chan master Huangbo. The first two lines say that shaking off the troubles of this dusty world is no ordinary matter, so grip the end of the rope and go at it with all you have. The plum blooms at the tail of winter. Its scent is so strong because it has come through the cold.",
  },
  323: {
    ko: "뒤의 두 줄은 이렇다. 「오늘 이 칼을 그대에게 보이니, 누구에게 억울한 일이 있는가?」 가도는 시구의 한 글자를 「민다(推)」로 할지 「두드린다(敲)」로 할지 고민하다 고관의 행차에 부딪혔다는 사람이다. 글을 다듬는다는 「퇴고」가 거기서 나왔다. 십 년 동안 간 칼은 그에게 시였는지도 모른다.",
    en: "The last two lines go: \"Today I hold it out to you: who has suffered an injustice?\" Jia Dao is the poet who, it is said, walked straight into an official's procession while wondering whether a monk in his poem should \"push\" or \"knock\" at a gate. The East Asian word for polishing one's writing, \"push-knock,\" comes from that story. Perhaps the sword he ground for ten years was poetry.",
  },
  324: {
    ko: "일흔이 된 임금이 배우고 싶지만 이미 저문 것 같다고 하자, 눈먼 악사 사광이 대답한다. 「어찌 촛불을 켜지 않으십니까?」 임금이 놀리느냐고 묻자 그가 이 말을 한다. 그리고 덧붙인다. 촛불을 켜고 가는 것과 어둠 속을 가는 것 가운데 어느 쪽이 낫겠습니까? 평생 빛을 보지 못한 사람의 대답이라 더 환하다.",
    en: "A duke of seventy says he would like to study but fears it is already dusk. \"Why not light a candle?\" answers Shi Kuang, his blind musician. Are you making fun of me, asks the duke, and Shi Kuang replies with these words. Then he adds: which is better, to walk by candlelight or to walk in the dark? The answer shines the more for coming from a man who could not see.",
  },
  325: {
    ko: "왕위에 오르고 세 해 동안 명령 한 번 내리지 않고 놀기만 하는 왕에게, 신하가 수수께끼를 낸다. 언덕에 앉아 세 해를 날지도 울지도 않는 새는 무슨 새입니까? 왕의 대답이 이것이다. 뒷날 그는 정말로 나랏일을 바로잡고 춘추 시대의 패자가 되었다. 조용한 시간이 모두 헛된 시간은 아니다. 다만 언젠가는 날아야 한다.",
    en: "For three years after taking the throne the king gave no orders and only amused himself. A minister brought him a riddle: what bird sits on a hill for three years and neither flies nor sings? This was the king's reply. In time he did put his state in order and became the leading lord of his age. Quiet years are not always wasted years. But one day the bird does have to fly.",
  },
  326: {
    ko: "비유로만 한 말이 아니다. 철학자 왕양명은 이때 정말로 군대를 이끌고 산속의 도적을 치러 가는 길이었다. 내일이면 적의 소굴로 들어간다고 제자들에게 알리는 편지에서, 그는 예전에 한 이 말을 다시 꺼낸다. 좀도둑을 쓸어 내는 일이 무슨 대단한 일이겠느냐, 너희가 마음의 도적을 쓸어 낸다면 그것이야말로 위업이라고.",
    en: "This was not only a figure of speech. The philosopher Wang Yangming really was leading troops against bandits in the mountains. In a letter telling his students that he would enter the enemy's lair the next day, he brings back this saying of his. What is so remarkable about sweeping away petty robbers? If you can clear out the bandits of the mind, he writes, that will be a truly great achievement.",
  },
  327: {
    ko: "우크라이나어로는 단 두 낱말이다. 「싸우다」와 「싸워 이기다」가 한 뿌리에서 나와, 싸움 속에 이미 이김이 들어 있는 것처럼 들린다. 시인은 제정 러시아의 군대에 맞선 캅카스 사람들에게 이 시를 바쳤다. 농노로 태어나 벗들이 몸값을 치러 자유를 얻은 그는, 이런 시들 때문에 열 해 동안 유형을 살았다.",
    en: "In Ukrainian it is only two words, and \"fight\" and \"prevail\" grow from the same root, so that the victory seems already to be inside the struggle. Shevchenko wrote the poem for the peoples of the Caucasus who were resisting the armies of imperial Russia. Born a serf and freed when friends bought him out, he paid for poems like this with ten years of exile.",
  },
  328: {
    ko: "라틴어로 된 제목은 「희망을 거슬러 희망한다」는 뜻이다. 우크라이나의 시인 레샤 우크라인카는 어릴 때 뼈에 결핵을 앓기 시작해 평생 아픈 몸으로 살았다. 이 시를 쓸 때 스무 살이 채 안 되었다. 그가 바란 것은 병이 나은 뒤의 삶이 아니다. 눈물이 있는 채로 웃고, 불행이 있는 채로 노래하는 지금의 삶이다.",
    en: "The Latin title means \"Against hope, I hope.\" The Ukrainian poet Lesya Ukrainka had tuberculosis of the bone from childhood and lived with illness all her life. She was not yet twenty when she wrote this. What she asks for is not a life after the illness is gone. It is to laugh with the tears still there, and to sing with the misfortune still there, now.",
  },
  329: {
    ko: "제목은 「들어 보세요!」다. 이어지는 시에서 누군가가 한낮의 먼지바람을 뚫고 신에게 달려가, 별이 꼭 하나는 있어야 한다고 울며 매달린다. 별 없는 고통은 견딜 수 없다고. 시인은 끝에서 이 물음을 다시 묻는다. 그러니 저녁마다 지붕 위에 별이 하나라도 켜져야 하는 것 아니냐고. 스무 살 무렵의 마야콥스키가 썼다.",
    en: "The poem is called \"Listen!\" In it someone fights through a storm of midday dust, bursts in on God and begs, weeping, that there must be at least one star, because he cannot bear the torment of a starless sky. At the end the poet asks this again: so it must be needed, that every evening over the roofs at least one star should light up? Mayakovsky was about twenty.",
  },
  330: {
    ko: "시골 의사 아스트로프가 늦은 밤에 하는 말이다. 그는 아름다운 한 여인을 두고 말을 잇는다. 그 사람은 물론 아름답다, 하지만 먹고 자고 거닐며 모두를 홀릴 뿐, 하는 일이 아무것도 없다. 그러니 이 말은 잘 꾸미라는 충고가 아니다. 얼굴과 옷에 들이는 정성을 영혼과 생각에도 들이라는 말이다.",
    en: "Astrov, a country doctor, says this late at night. He is speaking of a beautiful woman, and he goes on: she is lovely, no question, but she only eats, sleeps, walks about and charms us all with her beauty, and nothing more. So this is no advice on looking good. It asks us to give our soul and our thoughts the care we give our face and our clothes.",
  },
  331: {
    ko: "「아는 것이 힘이다」라면 다들 프랜시스 베이컨을 떠올린다. 그보다 육백 년쯤 앞서 페르시아의 시인 피르다우시가 이렇게 썼다. 그것도 뒷줄까지 붙여서. 이 시가 여는 『샤나메』는 신화와 역사 속 왕들의 이야기를 오만 짝 안팎의 시구로 엮은 책이다. 그는 여기에 서른 해 남짓을 바쳤다고 전한다.",
    en: "\"Knowledge is power\" makes most of us think of Francis Bacon. Some six hundred years before him the Persian poet Ferdowsi had written this, and he added the second half. It stands near the opening of the *Shahnameh*, which tells the stories of the kings of myth and history in some fifty thousand couplets. He is said to have given it more than thirty years of his life.",
  },
  332: {
    ko: "이집트의 시인 샤우키는 살아 있을 때 「시인들의 왕자」로 불렸다. 예언자의 탄생일을 기리는 이 긴 시는 뒷날 가수 움 쿨숨의 노래로 아랍 세계에 퍼졌다. 당시 잡지는 움 쿨숨이 이 구절에 이르면 청중이 떠나갈 듯 끓어올랐다고 전한다. 바라기만 하던 마음을 벌떡 일으켜 세우는 한 줄이다.",
    en: "The Egyptian poet Shawqi was known in his lifetime as the \"Prince of Poets.\" This long poem for the Prophet's birthday later spread through the Arab world in the voice of the singer Umm Kulthum. A magazine of the time reports how the audience boiled over with excitement when she reached this verse. It is a line that gets a wishful heart up on its feet.",
  },
  333: {
    ko: "「온 세상은 아주 좁은 다리」라는 노래로 널리 알려졌지만, 책에 적힌 말은 조금 다르다. 히브리어 동사의 모양은 두려움이 찾아오는 것보다 스스로 겁을 불러들이는 것에 가깝다. 다리는 정말로 좁다. 두려운 마음이 드는 것까지 막을 수는 없다. 다만 그 두려움을 스스로 키우지는 말라는 말이다.",
    en: "Many know it from a song, \"The whole world is a very narrow bridge,\" but the words in the book are a little different. The form of the Hebrew verb is closer to working oneself into fear than to simply being afraid. The bridge really is narrow, and we cannot stop fear from coming. What the rabbi asks is that we not feed it ourselves.",
  },
  334: {
    ko: "과거를 보러 가는 길에 읊은 시다. 첫 줄부터 배짱이 좋다. 가는데 빈손으로 돌아올 수야 있겠는가. 하지만 응우옌꽁쯔는 마흔이 넘어서야 급제했다. 그 뒤 장수로, 관리로 오르내리며 바닷가의 거친 땅을 논으로 일구어 많은 사람을 먹여 살렸다. 그가 정말로 산과 강 앞에 남긴 이름은 그 땅에 있다.",
    en: "He composed it on the road to the state examinations, and it opens boldly: having set out, how could I come back empty-handed? In fact Nguyễn Công Trứ was past forty before he passed. He went on to rise and fall as a general and official, and he turned wild coastland into rice fields that fed a great many people. The name he left before the mountains and rivers is there, in that land.",
  },
  335: {
    ko: "김천택은 입으로만 전하던 노래를 모아 『청구영언』을 엮은 사람이다. 포교를 지낸 가객으로, 사대부가 아니었다. 이 시조는 빠른 사람과 느린 사람을 함께 타이른다. 잘 간다고 내달리지 말고, 못 간다고 주저앉지 마라. 원문의 「촌음」은 한 치의 그늘, 해시계의 그림자가 한 치 움직이는 짧은 시간을 말한다.",
    en: "Kim Cheon-taek compiled *Cheonggu yeongeon*, the first great anthology of sijo, gathering songs that had lived mostly in people's mouths. He was a singer who had served as a police officer, not a nobleman. His own song counsels the quick and the slow together. \"Each brief moment\" is, in the original, \"an inch of shadow\": the time it takes the shade on a sundial to move an inch.",
  },
  336: {
    ko: "이 말만 떼어 평등의 선언으로 외곤 하지만, 책은 곧바로 묻는다. 그런데 어째서 세상에는 어진 이와 어리석은 이, 가난한 이와 넉넉한 이가 있는가? 그의 답은 배움이다. 책 제목이 『학문의 권장』인 까닭이다. 원문은 이 말끝에 「라고 한다」를 붙여 들은 말처럼 적었다. 신분제가 막 무너진 일본에서 이 책은 엄청나게 팔렸다.",
    en: "People quote it as a declaration of equality, but the book at once asks: then why are there wise and foolish, rich and poor? Its answer is learning, which is why it is called *An Encouragement of Learning*. In the original the sentence ends with \"so it is said,\" as if he were passing on something he had heard. In a Japan where the old class system had just fallen, the book sold in enormous numbers.",
  },
  337: {
    ko: "시는 이렇게 이어진다. 이렇게 말해도 사람들은 믿지 않으리라. 산은 잠시 잠들어 있었을 뿐, 그 옛날 그들은 모두 불타며 움직였다. 여성들이 스스로 펴낸 잡지 『세이토』의 창간호를 연 시다. 움직이지 않는 것처럼 보이는 것들이 있다. 요사노는 그것이 산의 본모습이 아니라 잠든 모습일 뿐이라고 말한다.",
    en: "The poem goes on: though I say this, no one will believe me; the mountains have only been asleep for a while; long ago they all moved, burning with fire. It opened the first issue of *Seitō*, a magazine that Japanese women founded and edited themselves. Some things look as if they will never move. Yosano says that is not what a mountain is. It is only a mountain asleep.",
  },
  338: {
    ko: "공부하라고 다그칠 때 자주 불려 나오는 구절이지만, 시의 자리는 뜻밖이다. 바로 앞줄은 이렇다. 즐거우면 마땅히 즐기고, 말술이 있으니 이웃을 불러 모아라. 인생은 길 위의 먼지처럼 흩날리니 형제가 꼭 핏줄이어야 하겠느냐고도 한다. 그가 힘쓰라고 한 것에는 오늘을 함께 기뻐하는 일도 들어 있었다.",
    en: "The lines are often brought out to push students to work, but the poem's setting is a surprise. Just before them it says: when there is joy, be joyful; there is a measure of wine, so call the neighbours in. Life blows about like dust on the road, it says; must brothers be of the same blood? The striving he had in mind also included being glad together today.",
  },
  339: {
    ko: "사람들은 자연이 인간에게 너무 짧은 삶을 주었다고 불평한다. 동물에게도 더 긴 목숨을 주면서 말이다. 세네카는 그 불평을 이 한 문장으로 받아넘긴다. 이어서 그는 말한다. 삶은 충분히 길고, 다 잘 쓰기만 하면 가장 큰 일을 이루기에도 넉넉하게 주어졌다고. 물은 모자라지 않았다. 새고 있었을 뿐이다.",
    en: "People complain that nature has given us too short a life, when even some animals are granted a longer one. Seneca turns the complaint aside with this sentence. Life is long enough, he goes on, and it has been given in generous measure for the very greatest things, if all of it is well invested. The jar was never too small. It was leaking.",
  },
  340: {
    ko: "전쟁 첫해에 목숨을 잃은 이들을 장사 지내며 아테네의 지도자 페리클레스가 한 연설이다. 그리스어는 군더더기 없이 세 낱말을 잇는다. 행복은 자유로움이고, 자유로움은 굳센 마음이다. 행복을 찾다가 막혔다면 거꾸로 따라가 보자. 행복하지 않은 것은 자유롭지 않아서이고, 자유롭지 않은 것은 겁이 나서일 때가 있다.",
    en: "Pericles, the leader of Athens, said this at the funeral of those who died in the first year of the war. The Greek joins three words with nothing to spare: the happy is the free, and the free is the brave. If you are stuck in the search for happiness, try following the chain backwards. Sometimes we are unhappy because we are not free, and not free because we are afraid.",
  },
  341: {
    ko: "어렵기로 이름난 책 『형이상학』은 이렇게 쉬운 문장으로 시작한다. 증거로 그는 우리가 감각을, 그중에서도 보는 일을 사랑한다는 점을 든다. 쓸 데가 없을 때도 우리는 그냥 보고 싶어 한다. 공부가 재미없던 사람도 창밖의 소란에는 고개를 돌린다. 알고 싶은 마음은 배워서 생긴 것이 아니라 처음부터 있던 것이다.",
    en: "The *Metaphysics*, famous for being hard, opens with a sentence as easy as this. As a sign of it Aristotle points to the delight we take in our senses, sight above all: we like simply to look, even when there is no use in it. Someone bored by lessons still turns to see what the noise outside is. The wish to know was not taught to us. It was there from the start.",
  },
  342: {
    ko: "에픽테토스는 노예였다가 자유를 얻어 철학을 가르친 사람이다. 책은 쓰지 않았고, 제자가 받아 적은 강의가 남았다. 그는 운동선수를 예로 든다. 선수들은 먼저 어떤 선수가 될지 정하고 그에 맞춰 훈련한다. 먼 거리를 달릴 사람과 짧은 거리를 달릴 사람은 먹는 것도 걷는 것도 다르다. 순서가 중요하다. 되고 싶은 사람이 먼저다.",
    en: "Epictetus had been a slave, won his freedom and taught philosophy. He wrote no books; what we have is what a pupil took down. His example is the athlete, who first decides what kind of athlete to be and then trains to suit. A long-distance runner eats one way and walks one way, a sprinter another. The order matters. Who you want to be comes first.",
  },
  343: {
    ko: "그리스어로 여덟 낱말이 채 안 되는, 한 항목 전부다. 로마 황제가 남에게 보일 생각 없이 저를 타이르려고 적은 공책이다. 그는 누구에게든 마음껏 복수할 힘이 있던 사람이다. 그런 사람이 복수의 가장 좋은 방법으로 고른 것이 닮지 않는 것이었다. 미운 사람을 오래 들여다볼수록 닮아 가기 쉽다는 것을 알았던 모양이다.",
    en: "This is the whole entry, fewer than ten words in the Greek. It is from the notebook a Roman emperor kept to counsel himself, not to show to anyone. He had the power to take any revenge he liked on almost anyone alive. And the best way he could find was not to become like them. He seems to have known how easily we grow to resemble the person we keep staring at in anger.",
  },
  344: {
    ko: "소를 치는 두 사람이 풀밭에서 이야기를 나눈다. 바토스가 세상을 떠난 여인을 그리며 제 운명이 모질다고 한탄하자, 벗 코리돈이 이렇게 말해 준다. 그리고 덧붙인다. 제우스도 어떤 날은 맑고 어떤 날은 비를 내린다고. 그러자 바토스는 「힘을 내겠네」 하고는 올리브를 뜯어 먹는 송아지를 쫓으러 간다. 삶은 그렇게 이어진다.",
    en: "Two herdsmen are talking in a pasture. When Battus grieves for a woman who has died and laments his hard fate, his friend Corydon tells him this. Zeus too, he adds, is sometimes clear and sometimes sends rain. \"I take heart,\" says Battus, and at once they have to chase the calves away from an olive tree. That is how life goes on.",
  },
  345: {
    ko: "지렛대의 원리를 설명하며 했다고 전하는 말이다. 그가 직접 쓴 책이 아니라 몇백 년 뒤의 수학자 파포스가 전한다. 지렛대만 충분히 길면 작은 힘으로도 아무리 무거운 것이든 들 수 있다. 다만 발 디딜 곳이 하나 있어야 한다. 큰일 앞에서 모자란 것은 힘이 아니라, 먼저 딛고 설 작은 자리일 때가 있다.",
    en: "He is said to have spoken these words to explain the lever. They come not from a book of his own but from Pappus, a mathematician who lived centuries later. With a long enough lever a small force can lift any weight at all; you only need one place to plant your feet. When a task looks too great, what is missing may be not strength but that one small spot to stand on.",
  },
  346: {
    ko: "헤라클레이토스의 책은 사라지고 남의 글에 인용된 토막들만 남았다. 이 토막은 뒤가 이렇게 이어진다. 그것은 찾아낼 길도 다가갈 길도 없는 것이기 때문이다. 길이 없다면 찾지 말라는 말이 나올 법한데 그는 거꾸로 말한다. 길이 없으니 더욱 바라야 한다고. 옛사람들도 그의 말이 어렵다며 「어두운 사람」이라고 불렀다.",
    en: "The book of Heraclitus is lost; only pieces quoted by others remain. This one goes on: \"for it cannot be searched out and there is no way to it.\" We might expect him to say, then, that there is no use looking. He says the reverse: because there is no path, you have to hope. Even the ancients found him hard and called him \"the Obscure.\"",
  },
  347: {
    ko: "로마의 정치가 키케로가 벗이자 이름난 학자인 바로에게 쓴 짧은 편지의 끝이다. 바로 앞은 이렇다. 네가 오지 않으면 우리가 달려가겠다. 곧 놀러 갈 테니 책과 뜰만 있으면 된다는 말이다. 나라가 내전으로 뒤집히고 그의 정치 생명도 저물어 가던 해였다. 바깥이 어지러울수록 그가 바란 것은 단출해졌다.",
    en: "This closes a short letter from the Roman statesman Cicero to his friend Varro, a famous scholar. Just before it he writes: if you do not come to us, we will run to you. We are coming to visit, he means, and books and a garden will be enough. Civil war had turned the state upside down that year and his own career was fading. The more troubled the world outside, the simpler his wishes became.",
  },
  348: {
    ko: "이어지는 말은 이렇다. 좋은 때에도 지나친 기쁨을 다스린 마음을 지켜라, 언젠가는 떠날 델리우스여. 라틴어의 「어려운」은 본디 「가파른」이라는 뜻이고, 「평정한」은 「평평한」이라는 뜻이다. 비탈에 섰을 때 마음만은 평평하게 두라는 그림이 말 속에 숨어 있다. 그러고서 시인은 소나무 그늘로 술을 내오라고 한다.",
    en: "It goes on: and in good times too, keep a mind that has tempered its excess of joy, Dellius, for you will one day die. In Latin the word for \"hard\" first meant \"steep,\" and the word for \"calm\" first meant \"level.\" A picture is hidden in the words: when you stand on a slope, keep your mind on the flat. Then the poet calls for wine to be brought out into the shade of a pine.",
  },
  349: {
    ko: "천국을 노래하기에 앞서 단테는 시의 신에게 힘을 빌려 달라고 청한다. 제가 다 해내겠다고는 하지 않는다. 바로 뒤에 그는 말한다. 어쩌면 내 뒤에 더 나은 목소리들이 나올지도 모른다고. 『신곡』이라는 거대한 불길을 다 피워 갈 무렵에도 그는 제 시를 작은 불씨로 여겼다. 나머지는 뒤에 올 사람들의 몫으로 두었다.",
    en: "Before he sings of heaven, Dante asks the god of poetry to lend him strength. He does not claim that he will manage it all. Right after this line he says: perhaps, following me, better voices will pray. Even as he was bringing the great blaze of the *Divine Comedy* to its last part, he called his poem a little spark, and left the rest to those who would come after.",
  },
  350: {
    ko: "레오나르도가 늘 지니고 다니던 작은 공책에 적은 말이다. 그에게도 스승이 있었다. 전기 작가 바사리는 이런 일화를 전한다. 스승 베로키오의 그림에 어린 레오나르도가 천사 하나를 그려 넣었는데, 그 천사가 너무 뛰어나서 스승이 다시는 붓을 들지 않았다고. 제자가 넘어서는 것이야말로 스승에게는 가장 큰 보답이다.",
    en: "Leonardo wrote this in one of the small notebooks he carried with him. He too had a master. The biographer Vasari tells how the young Leonardo painted a single angel in a picture by his teacher Verrocchio, and how the angel was so much the finest thing in it that Verrocchio never touched colours again. To be surpassed by a pupil may be the best thanks a teacher can get.",
  },
  351: {
    ko: "점치는 원숭이를 보고 감탄한 돈키호테가 하는 말이다. 많이 읽고 다닌 덕에 이런 신기한 것도 제 눈으로 본다는 것이다. 사실 그 원숭이는 속임수였고, 그는 보기 좋게 속았다. 세르반테스다운 장난이다. 그래도 말은 틀리지 않았다. 방 안에서 책만 읽던 사람이 길에 나서지 않았다면, 이 이야기도 없었을 테니까.",
    en: "Don Quixote says this in wonder at a fortune-telling ape: thanks to his reading and his travels, he can see even such marvels with his own eyes. The ape, in fact, is a trick, and he has been neatly fooled. It is a joke very like Cervantes. The words are none the less true. If the man who sat in his room reading had never taken to the road, there would be no story at all.",
  },
  352: {
    ko: "스페인어로 네 낱말뿐인 시 한 편이다. 마지막 낱말 「토다비아」는 「여전히」이면서 「아직」이다. 오늘은 여전히 여기 있고, 오늘은 아직 끝나지 않았다. 마차도는 학교에서 말을 가르치며 이런 짧은 노래를 많이 지었다. 늦었다는 생각이 들 때 이 네 낱말을 외워 두면 좋다. 오늘 안에 있는 한, 아직이다.",
    en: "In Spanish the whole poem is four words. The last, *todavía*, means both \"still\" and \"yet\": today is still here, and today is not yet over. Machado taught languages in schools and wrote many tiny songs like this. The four words are worth learning by heart for the days when you think it is too late. As long as you are inside today, there is still time.",
  },
  353: {
    ko: "성탄절에 옛 친구에게 보낸 편지에서 플로베르는 「예술가를 위한 규칙」이라며 이 말을 적었다. 『보바리 부인』의 작가는 시골집에서 날마다 같은 시간에 책상에 앉아, 한 문장을 붙들고 며칠을 보내기도 했다. 멋진 작품은 멋대로 사는 데서 나온다고들 한다. 그는 거꾸로 말한다. 거센 것은 글에 쓰도록 아껴 두라고.",
    en: "In a Christmas letter to an old friend, Flaubert set this down as \"a rule for artists.\" The author of *Madame Bovary* sat at his desk in a country house at the same hours every day and could spend days on a single sentence. People like to think that wild work comes from wild living. He says the opposite: save the wildness for the page.",
  },
  354: {
    ko: "왜 그렇게 자기 이야기만 쓰느냐는 비난에 대한 대답이다. 건축가가 건축을 말하듯, 나는 내가 가장 잘 아는 일인 사는 일을 말한다는 것이다. 이 글에서 그는 말에서 떨어져 죽을 뻔했던 날을 자세히 들려준다. 명함에 무어라 적혀 있든 우리도 모두 같은 일을 하고 있다. 그리고 그 기술은 날마다 조금씩 는다.",
    en: "This is his answer to those who complained that he wrote only about himself. Let the architect speak of building; I speak of the work I know best, which is living. In the same essay he tells in detail of the day he was thrown from his horse and nearly died. Whatever it says on our business cards, we are all in the same trade. And it is a craft in which we can get a little better every day.",
  },
  355: {
    ko: "사랑 이야기에 자주 인용되지만, 파스칼은 믿음을 두고 말했다. 신을 느끼는 것은 마음이지 이성이 아니라는 것이다. 그렇다고 이성을 얕본 사람은 아니다. 그는 열아홉 살 무렵 계산기를 만든 수학자이고, 사람을 「생각하는 갈대」라고 불렀다. 이성을 끝까지 써 본 사람이 그 바깥에도 까닭이 있다고 말하기에 더 귀 기울이게 된다.",
    en: "It is often quoted about love, but Pascal was speaking of faith: it is the heart that feels God, he says, and not reason. Not that he thought little of reason. He was a mathematician who built a calculating machine at about nineteen, and he called man \"a thinking reed.\" It is because he had used reason to its limits that we listen when he says there are reasons beyond it.",
  },
  356: {
    ko: "모르겐슈테른은 우스꽝스러운 말놀이 시로 독일 사람들을 웃긴 시인이다. 하지만 이 시는 그가 오래 앓던 결핵으로 세상을 떠난 해에 나온 마지막 시집에 있다. 시집 제목이 『우리는 길을 찾았다』다. 열심히 걷는데도 자꾸 같은 자리로 돌아온다면, 더 빨리 걸을 일이 아니다. 잠깐 멈춰서 어디로 가려는지 물을 일이다.",
    en: "Morgenstern made Germany laugh with his nonsense verse. This poem, though, is from his last collection, published in the year he died of the tuberculosis he had long carried. The book is called *We Found a Path*. If you walk hard and keep coming back to the same spot, the answer is not to walk faster. It is to stop for a moment and ask where you mean to go.",
  },
  357: {
    ko: "시는 가벼운 걸음으로 시작한다. 두 발로, 홀가분한 마음으로 나는 열린 길에 나선다. 건강하고 자유롭고 세상은 내 앞에 있다. 그러고는 이 말이다. 다음 줄에서 그는 더는 징징대지도 미루지도 않겠다고, 아무것도 모자라지 않다고 한다. 길에 나서기도 전에 다 가진 사람처럼 말한다. 행운을 기다리는 동안 우리는 문 안에 서 있다.",
    en: "The poem sets out with a light step: afoot and light-hearted I take to the open road, healthy, free, the world before me. Then comes this. In the next line he says he will whimper no more, postpone no more, and needs nothing. He talks like someone who has everything before the journey has even begun. While we wait for good fortune, we are still standing indoors.",
  },
  358: {
    ko: "어려운 책의 마지막에 이르러 칸트는 고개를 든다. 이어서 그는 말한다. 셀 수 없는 별들 앞에서 나는 한 점에 지나지 않는 하찮은 존재다. 그러나 내 안의 법칙은 나를 한없이 드높인다. 작아지는 느낌과 커지는 느낌이 한 사람 안에 함께 있다. 오늘 밤 하늘을 한 번 올려다보자. 둘 다 아직 거기 있다.",
    en: "At the end of a difficult book Kant lifts his eyes. The countless stars, he goes on, make me feel as nothing, a creature on a speck in the universe; the law within me raises my worth without limit. Feeling small and feeling great live together in the same person. Look up at the sky tonight. Both are still there.",
  },
  359: {
    ko: "바로 앞은 「덕의 유일한 보상은 덕이다」다. 이어서 에머슨은 말한다. 남의 집에 들어간다고 그 사람에게 가까워지는 것은 아니라고. 소개를 받고 예의를 차리는 것으로는 닿지 못하는 데가 있다는 것이다. 곁에 아무도 없는 것 같은 날에는 기다리기 쉽다. 이 문장은 차례를 바꾼다. 먼저 되어 주어라.",
    en: "Just before this comes \"The only reward of virtue is virtue.\" Emerson goes on: you do not come nearer to a man by getting into his house. There is a place that introductions and good manners do not reach. On days when it seems no one is beside us, it is easy to wait. This sentence turns the order round. Be one first.",
  },
  360: {
    ko: "오스트리아의 작가 에브너에셴바흐는 오랫동안 희곡을 썼지만 무대에서 번번이 혹평을 받았다. 소설과 짧은 경구로 이름을 얻은 것은 쉰 살 무렵이다. 그사이에 시계 만드는 기술까지 배운 사람이다. 재능이 있는지 없는지는 앉아서 따져 봐야 끝이 없다. 서툴더라도 한번 해 보면, 그것이 증거의 첫 줄이 된다.",
    en: "The Austrian writer Ebner-Eschenbach spent long years writing plays that the critics tore apart. She made her name with stories and short sayings only at around fifty, and along the way she had even trained as a watchmaker. Whether we have talent is a question with no end if we argue it sitting down. Do the thing once, however clumsily, and you have the first line of the proof.",
  },
  361: {
    ko: "시인이자 농부였던 헤시오도스가 유산 문제로 다툰 동생 페르세스를 타이르는 시다. 바로 앞에서 그는 나쁜 것은 떼로 얻을 수 있다고 말한다. 길이 평탄하고 아주 가까이 살기 때문이다. 좋은 것으로 가는 길이 거칠다는 말은 누구나 한다. 그가 보탠 것은 「처음에는」이라는 한마디다. 거친 것은 처음이다.",
    en: "Hesiod, a poet and a farmer, wrote this to admonish his brother Perses, with whom he had quarrelled over their inheritance. Badness, he says just before, can be had in heaps: the road to her is smooth and she lives very near. Anyone can tell you that the way to something good is rough. What he adds is \"at the first.\" The rough part is the beginning.",
  },
  362: {
    ko: "결혼식 날, 사랑하는 사람에게 이미 아내가 있다는 것이 드러난다. 그는 함께 떠나자고 매달리고, 제인의 마음속에서도 감정이 소리친다. 세상에 누가 너를 아끼느냐, 네가 무엇을 하든 누가 다치느냐고. 이 말은 그에 대한 대답이다. 제인은 새벽에 거의 빈손으로 그 집을 나선다. 갈 곳이 없었지만, 자신은 잃지 않았다.",
    en: "On what was to be her wedding day, Jane has learned that the man she loves already has a wife. He begs her to go away with him, and inside her Feeling cries out too: who in the world cares for you, and who will be hurt by what you do? This is her answer. At dawn she leaves the house with almost nothing. She has nowhere to go, but she has not lost herself.",
  },
  363: {
    ko: "프로이트는 사람이 얼마나 충동에 끌려다니는지를 누구보다 많이 본 의사다. 바로 앞에서도 그는 지성이 충동에 견주면 힘이 없다고 인정한다. 그러나 이 약함에는 무언가 특별한 데가 있다며 이 말을 한다. 셀 수 없이 거절당한 끝에, 결국은 귀 기울이는 사람을 얻는다는 것이다. 큰 소리가 늘 오래가는 것은 아니다.",
    en: "Freud was a doctor who had seen better than most how impulse drags people about. Just before this he grants that the intellect is powerless beside our drives. But there is something special about this weakness, he says, and then writes these words. After countless rejections, it does in the end find someone to listen. The loudest voice is not always the one that lasts.",
  },
  364: {
    ko: "워싱턴은 노예로 태어나 자유를 얻고, 흑인 학생들을 위한 학교를 세웠다. 원문에는 「피부색이 어떠하든」이라는 말이 더 있다. 그는 미움이 약한 사람을 짓누르는 쪽도 약하게 만든다는 것을 스승에게서 배웠다고 한다. 미워할 까닭이 없어서 한 말이 아니다. 까닭이 넘치는 사람이, 제 영혼의 크기만은 남이 정하지 못하게 했다.",
    en: "Washington was born into slavery, won his freedom and founded a school for Black students. From his own teacher, he says, he learned that great men cultivate love, and that to oppress the unfortunate makes the oppressor weak. He did not say this because he had no reason to hate. He had reasons enough. He would not let anyone else decide the size of his soul.",
  },
  365: {
    ko: "어릴 때는 풀밭도 시냇물도 천상의 빛을 두른 것처럼 보였다. 어른이 된 시인은 그 빛이 사라졌음을 안다. 시는 그것이 돌아온다고 약속하지 않는다. 대신 남은 것들을 꼽는다. 함께 느끼는 마음, 괴로움에서 솟아난 위로가 되는 생각, 세월이 가져다주는 지혜. 영화 「초원의 빛」의 제목이 여기서 나왔다.",
    en: "As a child he saw meadow and stream dressed in a heavenly light. Now a grown man, the poet knows that the light has gone, and the poem does not promise that it will come back. Instead he counts what is left: the sympathy we were born with, the soothing thoughts that spring out of human suffering, the years that bring wisdom. The film *Splendor in the Grass* takes its title from here.",
  },
  366: {
    ko: "사냥에서 돌아오던 길, 개가 둥지에서 떨어진 새끼 참새에게 다가간다. 그때 어미 새가 나무에서 돌멩이처럼 개의 코앞으로 떨어진다. 온몸을 떨면서도 제 몸으로 새끼를 가린다. 개가 멈칫하고 물러선다. 시인은 개를 불러 자리를 뜨며, 사랑은 죽음보다도 죽음의 두려움보다도 강하다고 생각한다. 이 말이 그 끝이다.",
    en: "On the way home from hunting, his dog creeps up to a young sparrow fallen from its nest. Suddenly an old bird drops like a stone from a tree, right in front of the dog's jaws, and shields the little one with its own trembling body. The dog stops and backs away. The poet calls it off and leaves, thinking that love is stronger than death and the fear of death. This is the last line.",
  },
  367: {
    ko: "바로 앞에 그는 이렇게 적었다. 「이 모든 것은 꿈이다. 그래도 몇 가지 실험으로 살펴보자.」 그리고 이 말에 이어, 이런 일에는 실험이 가장 좋은 시험이라고 덧붙인다. 패러데이는 제본소에서 일하며 손님들의 책으로 과학을 익힌 사람이다. 마음껏 꿈꾸고, 꼼꼼히 확인한다. 과학은 이 두 가지로 되어 있다.",
    en: "Just before this he wrote in capitals: \"ALL THIS IS A DREAM. Still examine it by a few experiments.\" And after it he adds that in such things experiment is the best test. Faraday had learned his first science from the books he bound as a bookbinder's apprentice. Dream as widely as you like, then check with care. Science is made of these two things.",
  },
  368: {
    ko: "궁정 시인 타소를 두고 하는 말이다. 뛰어난 시인이지만 혼자 틀어박혀 지내다 보니 사람들을 의심하고 쉽게 상처받는다. 그를 아끼는 여인이 걱정하며 이 말을 한다. 혼자 있는 시간은 솜씨를 길러 주지만, 사람 사이의 일은 사람 사이에서만 배울 수 있다. 지금 당신에게 모자란 것은 고요인가, 물결인가?",
    en: "They are speaking of Tasso, the court poet. He is a brilliant writer, but he shuts himself away, and so he has grown suspicious and is easily hurt. A lady who cares for him says this in worry. Time alone trains our skill, but how to live among people can only be learned among people. Which are you short of just now, the stillness or the stream?",
  },
  369: {
    ko: "『보물섬』의 작가가 『월든』의 소로를 두고 쓴 글에 나온다. 그는 소로의 고집을 짓궂게 꼬집기도 하지만, 그 삶의 뜻을 이 한 문장으로 간추렸다. 앞의 말과 뒤의 말은 다투는 것처럼 들린다. 지금의 나로 있으라면서 달라지라고 한다. 하지만 도토리가 참나무가 되는 것은 다른 것이 되는 일이 아니다.",
    en: "It comes from an essay on Thoreau by the author of *Treasure Island*. He teases Thoreau for his stubbornness, but he sums up the meaning of that life in this one sentence. The two halves seem to quarrel: be what you are, and yet become something more. But when an acorn turns into an oak, it is not turning into something else.",
  },
  370: {
    ko: "그리스어로는 단 두 낱말, 소리까지 닮은 말이다. 파테이 마토스. 겪음으로 배움. 트로이 전쟁이 끝나기를 기다리는 늙은이들이 부르는 노래에 나온다. 이어지는 줄은 이렇다. 잠 속에서도 아픈 기억이 가슴 앞에 방울져 떨어지고, 바라지 않던 이에게도 지혜는 온다. 고난이 좋다는 말은 아니다. 그냥 지나가지는 않는다는 말이다.",
    en: "In Greek it is just two words that sound alike: *pathei mathos*, by suffering, learning. Old men waiting for the Trojan War to end sing it. The lines go on: even in sleep the pain that remembers drips before the heart, and wisdom comes to us against our will. This does not say that suffering is good. It says that suffering does not pass through us and leave nothing.",
  },
  371: {
    ko: "앞에는 이런 말이 있다. 병과 슬픔이 옮는 세상에서 웃음도 옮는다는 것은 공평하고 고귀한 섭리라고. 구두쇠 스크루지의 조카가 옆구리를 붙들고 웃기 시작하자 아내가 따라 웃고, 모인 친구들이 다 함께 웃음을 터뜨린다. 유령과 함께 숨어 지켜보던 스크루지의 마음도 어느새 가벼워진다. 오늘 누군가 먼저 웃으면 된다.",
    en: "Before it Dickens says that it is a fair and noble adjustment of things that, while disease and sorrow are infectious, laughter is too. Scrooge's nephew starts to laugh, holding his sides; his wife laughs with him, and then all their friends roar. The old miser, watching unseen with a ghost beside him, feels his own heart grow light. It only takes one person to start.",
  },
  372: {
    ko: "성경에서 모세는 불붙었는데도 타지 않는 떨기나무를 보고, 거룩한 땅이라는 말에 신발을 벗는다. 시인은 그런 나무가 어디에나 있다고 한다. 다음 줄은 짓궂다. 나머지는 둘러앉아 블랙베리를 딴다. 바로 앞에서도 그는 작은 것은 없다며 벌의 날갯소리와 발밑의 조약돌을 노래했다. 오늘 지나친 나무 한 그루를 떠올려 보자.",
    en: "In the Bible Moses sees a bush that burns and is not consumed, hears that the ground is holy, and takes off his shoes. The poet says such bushes are everywhere. Her next line is mischievous: the rest sit round it and pluck blackberries. Just before, she has said that nothing is small, not the hum of a bee, not the pebble at your foot. Think of one tree you walked past today.",
  },
  373: {
    ko: "시인 핀다로스가 시라쿠사의 왕 히에론에게 바친 노래에 나온다. 바로 뒤에서 그는 아첨꾼을 조심시킨다. 아이들 눈에는 원숭이도 늘 예쁘다고. 남들의 칭찬에 비친 모습 말고, 진짜 너를 배워 알라는 뜻이다. 뒷날 니체가 이 구절을 아껴 「너는 너 자신이 되어야 한다」고 되살렸다. 이천사백 년을 건너온 말이다.",
    en: "It comes from a song the poet Pindar made for Hieron, king of Syracuse. Right after it he warns the king about flatterers: to children, he says, an ape is always pretty. Learn who you really are, he means, and not what you look like in other people's praise. Nietzsche loved this line and brought it to life again as \"You shall become the person you are.\"",
  },
  374: {
    ko: "그때 미국에서는 필리핀을 차지하는 것이 나라의 「운명」이라는 말이 유행했다. 브라이언은 그 말에 맞서 연설했다. 남의 나라를 빼앗는 일을 운명 탓으로 돌리지 말라는 것이다. 그는 대통령 선거에 세 번 나가 세 번 모두 졌다. 어쩔 수 없다는 말이 들릴 때, 정말 그런지 되묻게 하는 문장이다.",
    en: "In America at the time it was fashionable to say that taking the Philippines was the nation's \"destiny.\" Bryan was speaking against that: do not blame fate for the seizing of another people's country. He ran for president three times and lost all three. When someone tells you that there is no choice, this is a sentence for asking whether that is so.",
  },
  375: {
    ko: "작곡가 슈만이 음악을 배우는 어린이들을 위해 쓴 짧은 규칙들 가운데 하나다. 다른 규칙들은 자상하고도 매섭다. 박자를 지켜서 쳐라. 아무렇게나 뚱땅거리지 마라. 언제나 산뜻하게 치고, 곡을 치다 말지 마라. 날마다 몇 시간씩 기계처럼 손가락만 놀리는 것도 꾸짖는다. 끝이 없다는 말은 겁주는 말이 아니다. 늘 다음 곡이 있다는 말이다.",
    en: "This is one of the short rules that the composer Schumann wrote for children learning music. The others are kind and stern at once: play in time; never strum; always play freshly, and never leave a piece half finished. He also scolds those who drill their fingers like machines for hours every day. \"No end\" is not meant to frighten. It means that there is always another piece to play.",
  },
  376: {
    ko: "해군 대령이 배에 여자를 태우면 편히 모실 수가 없어 싫다고 하자, 제독의 아내인 크로프트 부인이 나무란다. 여자들이 이성을 지닌 사람이 아니라 다 고운 마님인 것처럼 말하지 말라고. 그러고서 이 말을 한다. 부인은 남편과 함께 여러 바다를 건넌 사람이다. 물결을 바라지는 않아도, 물결이 있으리라는 것은 안다.",
    en: "A navy captain says that he hates to have women on board, since a ship can never be made comfortable enough for them. Mrs. Croft, an admiral's wife, scolds him for talking as if women were all fine ladies instead of rational creatures. Then she says this. She has crossed many seas beside her husband. She does not wish for waves, but she knows that they will come.",
  },
  377: {
    ko: "바로 앞에서 소로는 그림을 그리고 조각을 새기는 것도 대단하지만, 우리가 바라보는 공기 자체를 새기고 그리는 것이 훨씬 영광스럽다고 말한다. 숲으로 간 까닭을 밝히는 유명한 대목 바로 앞이다. 붓을 못 잡아도 된다. 아침의 첫 십 분을 어떻게 쓰는지, 누구에게 어떤 얼굴로 인사하는지가 이미 작품이다.",
    en: "Just before this Thoreau says that it is something to paint a picture or carve a statue, but far more glorious to carve and paint the very atmosphere through which we look. It stands right before the famous passage on why he went to the woods. You need not be able to hold a brush. How you spend the first ten minutes of the morning, and the face with which you greet someone, are already the work.",
  },
  378: {
    ko: "적은 몇 배나 많고 아군은 지치고 병들었다. 신하가 적이 곧 쳐들어온다고 알리자, 왕은 이렇게 대답한다. 조금 전까지만 해도 군사가 더 있었으면 하고 바라던 신하는 이제 둘이서라도 싸우겠다고 말한다. 갖춰지지 않은 것을 세기 시작하면 끝이 없다. 하나만 갖추어지면 되는 때가 있다.",
    en: "The enemy are many times their number, and their own men are tired and sick. When a lord brings word that the French are about to charge, this is the king's reply. The cousin who a moment ago was wishing for more men now says he would fight the battle with the king alone. If we start counting what is not ready, there is no end to it. Sometimes only one thing has to be.",
  },
  379: {
    ko: "대서양을 홀로 날아 건넌 첫 여성 비행사 이어하트는 시도 썼다. 이어지는 줄은 이렇다. 용기를 모르는 영혼은 작은 것들에서 놓여나지 못하고, 쓰라린 기쁨이 날개 소리를 듣는 산꼭대기도 알지 못한다. 1937년 그는 세계를 한 바퀴 도는 비행 중에 태평양에서 사라졌다. 마음의 평화는 피해서 얻는 것이 아니라고 그는 썼다.",
    en: "Earhart, the first woman to fly the Atlantic alone, also wrote poems. The lines go on: the soul that does not know courage knows no release from little things, nor the mountain heights where bitter joy can hear the sound of wings. In 1937 she vanished over the Pacific while flying around the world. Peace of mind, she wrote, is not something you get by keeping away.",
  },
  380: {
    ko: "어린 노예였던 더글러스는 여러 아이 가운데 뽑혀 농장에서 볼티모어로 보내졌다. 그 도시에서 그는 글자를 만났고, 그것이 자유로 가는 길이 되었다. 그는 그 일을 하늘의 도움이라고 믿었다. 남들이 미신이라고 웃을 줄 알면서도 그대로 적으며 이 말을 붙였다. 비웃음은 지나가지만, 나 자신과는 평생 함께 살아야 한다.",
    en: "As a child in slavery, Douglass was picked from many others and sent from the plantation to Baltimore. There he met the alphabet, and it became his road to freedom. He believed that heaven had helped him. He knew that people might laugh at this as superstition, and he set it down anyway with these words. Ridicule passes. We have to live with ourselves all our lives.",
  },
  381: {
    ko: "토요일 아침, 앤이 단풍 든 가지를 한 아름 안고 춤추듯 뛰어 들어온다. 구월에서 십일월로 바로 건너뛰면 끔찍하지 않겠느냐고도 한다. 마릴라 아주머니의 대답은 「지저분한 것들」이다. 고아원을 거쳐 온 앤에게는 당연한 것이 하나도 없었다. 그래서 시월도 선물이 된다. 이번 달에도 기뻐할 까닭이 하나쯤 있을 것이다.",
    en: "One Saturday morning Anne comes dancing in with her arms full of red maple branches. It would be terrible, she says, if we just skipped from September to November. Marilla's reply is \"Messy things.\" Anne had come to her from an orphanage, and she took nothing for granted, so even October is a present. There must be at least one reason to be glad of this month too.",
  },
  382: {
    ko: "영어의 말장난이다. 「스스로를 가볍게 여긴다」는 말은 자신을 너무 심각하게 받아들이지 않는다는 뜻인데, 천사는 그래서 정말로 가볍다는 것이다. 체스터턴은 덩치가 아주 큰 사람이었고, 그것을 두고 스스로 농담하기를 즐겼다. 실수한 날, 자신을 한번 웃어넘길 수 있다면 몸이 조금은 떠오를 것이다.",
    en: "It is a play on words: to take yourself lightly is not to take yourself too seriously, and that, he says, is why angels really are light. Chesterton was a very large man who enjoyed joking about it. On a day when you have made a mistake, if you can manage to laugh at yourself once, you may feel your feet lift a little off the ground.",
  },
  383: {
    ko: "「삶에는 팔 아름다움이 있다」로 시작하는 시다. 삶이 파는 물건은 이렇다. 절벽에 하얗게 부서지는 푸른 파도, 비 맞은 소나무 냄새, 너를 사랑하는 눈. 돈으로 살 수 있는 것은 하나도 없다. 그러니 값은 다른 것으로 치른다. 멈춰 서는 시간과 기울이는 마음이다. 시인은 그 값을 아끼지 말라고 한다.",
    en: "The poem opens \"Life has loveliness to sell.\" Here are the goods: blue waves whitened on a cliff, the scent of pine trees in the rain, eyes that love you. None of them can be bought with money, so the price is paid in something else: the time it takes to stop, and the attention we give. The poet tells us not to be sparing with it.",
  },
  384: {
    ko: "남북 전쟁이 한창이던 겨울, 링컨이 의회에 보낸 글이다. 바로 앞에서 그는 말한다. 고요한 과거의 신조는 폭풍 치는 현재에 맞지 않는다고. 한 달 뒤 그는 노예 해방 선언에 서명했다. 예전에 통하던 방법이 듣지 않을 때, 우리는 같은 방법을 더 세게 써 보려 한다. 그는 상황이 새롭다는 것부터 인정하자고 한다.",
    en: "Lincoln sent this to Congress in the winter of the Civil War. Just before it he writes that the dogmas of the quiet past are inadequate to the stormy present. One month later he signed the Emancipation Proclamation. When the old method stops working, we tend to try the same method harder. He asks us to begin by admitting that the situation is new.",
  },
  385: {
    ko: "미국의 산과 숲을 지키는 데 평생을 바친 뮤어가 유타의 산을 오르며 쓴 글이다. 그날 그가 찾던 것은 바위와 눈뿐이었고, 꽃은 바라지도 않았다. 그런데 얼마 가지 않아 길이 온통 꽃과 나비로 덮여 있었다. 무엇을 얻으려고 나선 산책이 아니어도 좋다. 집에서 십 분 거리의 나무 밑에서도 통하는 말이다.",
    en: "Muir, who gave his life to protecting America's mountains and forests, wrote this about a climb in Utah. That day he was after rocks and snow and was hardly hoping for flowers. He had not gone far before he found the way covered in blossoms, with moths and butterflies above them. You need not set out to find anything. It works just as well under a tree ten minutes from home.",
  },
  386: {
    ko: "넉넉한 점심을 먹은 뒤의 느긋함을 그린 대목이다. 좋은 음식과 이야기 사이에서 마음속 등불이 켜진다. 울프는 이어서 여자 대학의 초라한 저녁상을 보여 주며 묻는다. 왜 누구는 이런 여유를 누리고 누구는 누리지 못하는가. 자기 자신으로 있을 여유는 저절로 오지 않는다. 그래서 더 많은 사람이 누려야 한다.",
    en: "She is describing the ease that follows a generous lunch: among good food and good talk, a lamp is lit inside. Then Woolf shows us the thin dinner at a women's college and asks why some people are given such ease and others are not. The room to be oneself does not come by itself. That is why it ought to belong to many more people.",
  },
};
