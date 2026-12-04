/* ==========================================================
   サイトの内容（テキスト・作品情報）はここでまとめて編集できます。
   出典：素材/ポートフォリオ pdf 1117.pdf
   「（仮）」と書いてある箇所は未確定です
   ========================================================== */

const SITE = {
  name: "Yunosuke Hara",
  nameJa: "原 優ノ介",
  born: "2003年埼玉生まれ　駒沢育ち",
  tagline: "Artist / Designer", // （仮）肩書き
  // トップ中央のコピー（ステートメント末尾の一文から）
  statement: "Continually Encountering<br>Unknown Possibilities.",
  // トップのAbout欄に出す短い紹介
  about:
    "日常で見慣れた物事を、技術によって複製・変形することで生まれる新たな形態や、複製の過程で失われる性質をテーマに制作している。<br><br>複製技術によって再現できる性質とできない性質の差異に着目し、普段は意識されない対象の性質を、視覚や触覚を通して感覚的に捉えることのできる芸術表現を探求している。",
  email: "yunosuke.hara.0709@gmail.com",
  instagram: "https://www.instagram.com/hara.yunosuke/",
  location: "Tokyo, Japan",
};

/* ステートメント全文（Aboutページ） */
const STATEMENT = {
  ja: [
    "日常の経験から生まれる疑問を出発点に、デジタル技術を用いて身近な物事を複製・変形する作品を制作してきた。複製技術によって再現される性質と失われる性質の差異に着目し、複製の過程で生まれる新たな形態や、元の対象との関係性を探っている。日常の物事と複製技術を結びつけることで、普段は意識されない対象の性質や、物事に対する認識の変化を提示している。",
  ],
  en: [
    "Taking questions that arise from everyday experience as a starting point, I have created works that replicate and transform familiar things using digital technology. Focusing on the difference between the qualities that replication technologies can reproduce and those that are lost, I explore the new forms that emerge through the process of replication and their relationship to the original subject. By connecting everyday things with replication technologies, I reveal qualities of the subject that usually go unnoticed, and present shifts in the way we perceive things.",
  ],
};

/* 経歴（Aboutページ） */
const CV = [
  {
    title: "Education",
    items: [
      ["2023", "武蔵野美術大学 空間演出デザイン学科 入学"],
      ["2025", "環境メディアデザインコース ando lab"],
    ],
  },
  {
    title: "Exhibition",
    items: [
      ["2026", "「SICF27」（EXHIBITION部門 / スパイラルホール）"],
      ["2026", "「ぴすとる」（グループ展 / studio sola）"],
      ["2026", "「Work in Progress」（武蔵野美術大学 / ando lab）"],
      ["2025", "「設計図」（Keio Fashion Creator / テレコムセンター）"],
      ["2025", "「TANGENT」（武蔵野美術大学 / ando lab）"],
      ["2024", "「How to Dress Love？ Fashion Show」（Keio Fashion Creator / Studio Earth）"],
      ["2023", "「来夢」（グループ展 / Rukki Art&Croft Gallery）"],
    ],
  },
  {
    title: "Award",
    items: [
      ["2026", "「bud brand AWARD 2026」入選（ミラノデザインウィーク展示）"],
      ["2025", "「bud brand AWARD 2025」奨励賞（ミラノデザインウィーク展示）"],
      ["2024", "「JIDAWARD 2024 NEXTAGE部門」銀賞（リビングデザインセンター展示）"],
      ["2024", "「グッドデザイン・ニューホープアワード」入選（六本木ミッドタウン パネル展示）"],
      ["2024", "「木材を使った家具のデザインコンペ 2024」銀賞（LIVING&DESIGN / 東京ビッグサイト展示）"],
    ],
  },
  {
    title: "Selected",
    items: [
      ["2026", "東京大学カオスキャンプ 第2期 採択"],
      ["2026", "ギオン芸術スポーツ振興奨学金 採択"],
      ["2025", "武蔵野美術大学 杉村奨学金（研究室推薦）採択"],
    ],
  },
];

/* お知らせ（トップのUpcoming / News） */
const NEWS = [
  { date: "2026", text: "「SICF27」EXHIBITION部門に出展", place: "スパイラルホール" },
  { date: "2026", text: "「bud brand AWARD 2026」入選", place: "ミラノデザインウィーク" },
  { date: "2026", text: "グループ展「ぴすとる」に参加", place: "studio sola" },
];

/* トップのスライドショーに出す作品（この順番で表示）
   各作品の heroImage があればそれを、なければ images の1枚目を使います */
const HERO = [
  "from-sunflower",
  "wind-light",
  "shibuya",
  "sensory-observation-device-001",
  "slits-stool",
];

/* 感覚的観察装置シリーズ共通のコンセプト文（001・002・003 の作品ページに表示） */
const STONE_CONCEPT = {
  ja: [
    "本作品は、石という素材に対する認識の偏見を3Dスキャンと3Dプリントによって再編している。私が石に対して持っていた偏見は石の外側の形しか意識していなかった事である。石を3Dスキャンし、3Dプリントすることで、形状だけが抽出される。そして、それを透明樹脂で出力した。その時、石には内側が存在している事に気づいた。ごく当たり前の事ではあるが、私は石を見るときに内側の存在について考えることがなかった。視覚的に見える外側の情報のみで石を捉えていた。そして、石について考えていく中で、外側の形も元々は内側であることにも気づく。内側を見るために割ったとき、元々内側であった場所は新しい外側になる。この経験を元に、3Dプリントにより複製された石の外側にレーザーの光をあて、内側の存在に現象を起こしている。プリントする材料を透明にすることで、石の表面的な形状に光を当てた時、石の内側の空間に光の現象が現れる。この表現は、石の外側は内側であった事、複製された石には外側の情報しかなく、内側は全くの別物であることを表現している。",
    "2025年8月に宮城県南部の阿武隈山系北端に位置する標高300mほどにある【大蔵山スタジオ株式会社】を訪問し、フィールドワークを行った。",
    "伊達冠石はイサム・ノグチの彫刻に使用されている。イサム・ノグチは石を単なる素材としてではなく、自然が生み出した形そのものに彫刻的な価値を持つ存在として捉えていた。",
    "実際に大蔵山の伊達冠石を目の当たりにしたとき、イサム・ノグチに共感した。こうした経験が、伊達冠石の形そのものを維持したまま作品を作ることになった。",
  ],
  en: [
    "This work uses 3D scanning and 3D printing to reorganize a biased perception of the material of stone. The preconception I held about stone was that I had only ever been aware of its outer form. By 3D scanning a stone and 3D printing it, only its form is extracted. I then printed it in transparent resin. At that moment, I realized that a stone has an inside. It is an obvious fact, yet when looking at stone I had never thought about the existence of its interior. I had grasped stone only through the visible information of its exterior. As I continued to think about stone, I also came to realize that the outer form was itself originally an inside. When a stone is split open to see its interior, what was once inside becomes a new outside. Based on this experience, I shine laser light onto the exterior of a stone replicated by 3D printing, causing a phenomenon to occur within its interior. Because the printing material is transparent, when light strikes the stone's surface form, a phenomenon of light appears in the space inside the stone. This expression conveys that the outside of a stone was once its inside, and that a replicated stone holds only the information of its exterior, while its interior is something entirely different.",
    "In August 2025, I conducted fieldwork at Okurayama Studio Co., Ltd., located at an elevation of about 300 m at the northern end of the Abukuma Mountains in southern Miyagi Prefecture.",
    "Date Kanmuri stone has been used in the sculptures of Isamu Noguchi. Noguchi regarded stone not merely as a material, but as something whose naturally formed shape itself holds sculptural value.",
    "When I actually saw the Date Kanmuri stone at Mount Okurayama with my own eyes, I felt a deep affinity with Noguchi. This experience led me to create works that preserve the form of the Date Kanmuri stone itself.",
  ],
};

/* 作品一覧（新しい順）
   images の1枚目がサムネイル（作品ページの最初の写真）になります */
const WORKS = [
  {
    id: "shibuya",
    title: "視覚の死角による四角",
    sub: "現在の渋谷の形状に、過去の渋谷のテクスチャーを重ねる",
    date: "2026",
    year: "2026",
    material: "ミクストメディア",
    category: "Installation",
    exhibitions: [["2026", "「Work in Progress」", "武蔵野美術大学 / ando lab"]],
    heroImage: "assets/img/shibuya-hero.jpg", // スライドショー用（高画質 3200px）
    images: ["assets/img/shibuya-1.jpg", "assets/img/shibuya-2.jpg", "assets/img/shibuya-3.jpg"],
    // 作品ページでトップ写真の次に表示する動画
    clip: { src: "assets/video/shibuya.mp4", poster: "assets/video/shibuya-poster.jpg" },
    text: [
      "私は普段、大学やアルバイトに向かう時、渋谷駅を利用する。私が利用し始めてから、渋谷駅はずっと工事をしている。ある日を境に外国人も急増した。渋谷のビルに映し出されている広告も日々変わっているように感じる。現在の渋谷の姿も1年後には大きく変わっていくだろう。変化する渋谷に対して哀愁を感じ、現在の渋谷の姿を作品としてアーカイブする事にした。",
      "本作品は、2026年10月時点の渋谷駅周辺の航空写真を、Blenderのディスプレイス機能によって画像の明暗に応じた起伏へと変換し、3Dプリントで立体物として出力した。さらに、データ上で立体化された時に貼られていたテクスチャーを物理的な空間でも表現したいと考え、出力した立体物の表面に航空写真をプロジェクターで投影し、テクスチャーを重ねた。",
      "投影する映像には、1985年まで遡る航空写真も使用している。",
    ],
    textEn: [
      "I usually use Shibuya Station on my way to university and my part-time job. Ever since I started using it, Shibuya Station has been under constant construction. From a certain day onward, the number of foreign visitors also surged. The advertisements displayed on Shibuya's buildings seem to change day by day. The Shibuya of today will likely have changed greatly a year from now. Feeling a sense of nostalgia toward this changing Shibuya, I decided to archive its present form as an artwork.",
      "In this work, aerial photographs of the area around Shibuya Station as of October 2026 were converted into relief according to the light and dark values of the image using Blender's displace function, and output as a three-dimensional object with a 3D printer. Wanting to express in physical space the texture that had been applied when the image was made three-dimensional as data, I projected aerial photographs onto the surface of the printed object, layering texture over it.",
      "The projected images also include aerial photographs going back as far as 1985.",
    ],
  },
  {
    id: "seven-eleven-texture",
    title: "セブンイレブン中野六丁目店のテクスチャ",
    sub: "「商品」というテクスチャを「コンビニ」という場所に貼っていく",
    date: "2026.10.26",
    year: "2026",
    material: "セブンイレブン",
    category: "Photo",
    images: ["assets/img/seven-1.jpg", "assets/img/seven-2.jpg", "assets/img/seven-3.jpg"],
    text: [
      "4年ほどセブンイレブン中野六丁目店で働いている。17時から18時の間に「商品」の詰まった段ボールが送られてくる。それから、私は中身をわからないものをひたすらに並べる作業をする。中身はわからないが、パッケージやラベルをみて、そのものが置かれるべき場所に配置していく。",
      "左の画像はセブンイレブン中野六丁目店の「テクスチャ」である。3Dスキャンというのは、物体の外側を写真で記録し、画像演算を行い、3Dデータになる。その際に、立体データとは別に「テクスチャー」が作られる。テクスチャを立体に貼ることで色や光の加減が表現される。店員の私は「セブンイレブン中野六丁目店」のテクスチャを重視しており、中身についてはあまり考えない。「商品」というテクスチャを「コンビニ」という場所に貼っていくのである。",
    ],
    textEn: [
      "I’ve been working at the 7-Eleven Nakano 6-chome store for about four years. Between 5:00 p.m. and 6:00 p.m., cardboard boxes filled with “merchandise” are delivered. From then on, I spend my time simply stocking the shelves with items whose contents I don’t know. Although I don’t know what’s inside, I look at the packaging and labels to place each item where it belongs.",
      "The image shows the “texture” at the 7-Eleven Nakano 6-chome store. A 3D scan involves photographing the exterior of an object, performing image processing, and converting it into 3D data. During this process, a “texture” is created separately from the 3D data. Applying the texture to the 3D model expresses color and lighting effects. As a store clerk, I place great importance on the “7-Eleven Nakano 6-chome” texture and don’t think much about the contents. I’m essentially applying the “product” texture to the “convenience store” space.",
    ],
  },
  {
    id: "from-sunflower",
    title: "From Sunflower to ●●●",
    sub: "成長しない「ひまわり」と、成長する「ひまわり」",
    date: "2026.05.24",
    year: "2026",
    material: "透明樹脂、ひまわり",
    category: "Sculpture",
    heroPosition: "left top", // スライドショーで花が切れないよう左上基準に（スマホの正方形でも花が入る）
    images: ["assets/img/sunflower-1.jpg", "assets/img/sunflower-2.jpg", "assets/img/sunflower-3.jpg", "assets/img/sunflower-blender.jpg"],
    text: [
      "3Dスキャンによってデータ化されたひまわりを設計ソフトを用いて、加工をしたものを3Dプリンターで出力している。その際、私が「ひまわり」に対して感じた成長に対する違和感を表現している。例えば、花の部分が葉のように生える。茎ではなく、筒状花が伸びていく。花の部分が、茎と同じくらいのサイズで咲いたとしたら。これらの状況を想定しながら、加工を行なっている。",
      "私が観察において大事にしている事は、対象を目に見えたままを捉えることである。自身の思い込みや偏見によって、見えている状態とは異なるインプットしてしまう事があるからである。この作品は、そうならない為の鍛錬手法の一部である。",
      "CADなどをはじめとする仮想空間での造形作業は、空間や時間の概念が物質的な現実空間での制作とは大きく異なる。一般的にCAD上に置いたオブジェクトが時間経過や環境変化によって、劣化したり、成長することはない。存在する世界の違いが、私がひまわりに対して持っている偏見を再編する。",
    ],
    textEn: [
      "A sunflower digitized through 3D scanning is modified using design software and then output with a 3D printer. In doing so, the work expresses the sense of dissonance I felt about the growth of the sunflower. For example, the flower grows out like a leaf. Instead of the stem, the disc florets extend. What if the flower bloomed at about the same size as the stem? I carry out the modifications while imagining situations such as these.",
      "What I value in observation is grasping the subject exactly as it appears to the eye, because my own assumptions and biases can lead me to take in something different from what is actually visible. This work is part of a method of training to keep that from happening.",
      "Modeling work in virtual spaces such as CAD differs greatly from making things in physical, real space in its concepts of space and time. Generally, an object placed in CAD does not deteriorate or grow over time or with changes in its environment. This difference between the worlds in which things exist reorganizes the preconceptions I hold about the sunflower.",
    ],
  },
  {
    id: "wind-light",
    title: "Wind Light",
    sub: "「風」そのものを素材として扱う",
    date: "2026.04.14",
    year: "2026",
    material: "風",
    category: "Light",
    // 作品ページに表示する受賞・入選歴 [年, 賞, 展示]
    awards: [
      ["2026", "「bud brand AWARD 2026」入選", "ミラノデザインウィーク展示"],
    ],
    heroPosition: "right center", // ランプが右側にあるので右基準（スマホの正方形で切れないように）
    images: ["assets/img/wind-1.jpg", "assets/img/wind-2.jpg", "assets/img/wind-3.jpg", "assets/img/wind-4.jpg"],
    text: [
      "コロナウイルスを経てからなのか、デジタルツールを用いて制作や会話が多くなり、部屋という空間に閉じこもって作業する時間が増えた。ふと、風に吹かれたくなる。長い時間、部屋にいるとそう思うことすらなくなってしまう。家具にすることで、閉ざされた空間であっても、「風」に思いを馳せることができるのではないか。",
      "デジタル環境が抱える問題として、単体では完全な乱数の生成は理論上不可能であり、アルゴリズムは常に決定論的構造に依存していることが挙げられる。そのような背景において、「風」は予測困難かつ制御不能な自然現象として、「偶然性」を持つ貴重な存在になり得る。本作では、「風」をセンサーを用いて数値化し、プログラムによる造形プロセスに取り込むことで、「風」を素材として再構成している。",
      "「風」によってできた揺らぎや偶然性のある形が、暮らしの中に存在している。",
    ],
    textEn: [
      "Perhaps since the coronavirus pandemic, more of my making and conversations have come to rely on digital tools, and I spend more time working shut away in the space of a room. Suddenly, I want to feel the wind. After long hours in a room, even that thought stops coming. By making it into furniture, might we be able to think of the “wind” even within a closed space?",
      "One problem of the digital environment is that generating truly random numbers on its own is theoretically impossible, and algorithms always depend on deterministic structures. Against this background, “wind,” as an unpredictable and uncontrollable natural phenomenon, can become a valuable source of “chance.” In this work, the wind is quantified using sensors and incorporated into a programmed form-making process, reconstructing “wind” as a material.",
      "Forms carrying the fluctuations and chance created by the “wind” come to exist within everyday life.",
    ],
  },
  {
    id: "sensory-observation-device-004",
    title: "感覚的観察装置 004",
    sub: "3Dプリンターの軌道そのものを鑑賞の対象にする",
    date: "2026.03",
    year: "2026",
    material: "ミクストメディア",
    category: "Installation",
    thumb: "assets/img/device004-3.jpg",
    images: ["assets/img/device-stone.jpg", "assets/img/device004-3.jpg", "assets/img/device004-1.jpg", "assets/img/device004-2.jpg"],
    // 作品ページのトップに表示する動画（自動再生・ループ・無音）
    video: "assets/video/device004.mp4",
    poster: "assets/video/device004-poster.jpg",
    text: [
      "この装置はデルタ型の3Dプリンターの機構にフィラメントを出力するノズル部分にレーザーを組み込み、3Dプリンターによる複製物が造形されるプログラムで照射が行われる。3Dプリンターは、精度、速度、再現性などを高める方向で発展してきた。従来は造形のための手段にすぎなかった機械の軌道や動きそのものを、鑑賞の対象にする試みである。",
    ],
    textEn: [
      "This device incorporates a laser into the filament-extruding nozzle of a delta-type 3D printer, and the laser is activated by the program that directs the 3D printer to create the object. 3D printers have evolved to improve precision, speed, and reproducibility. This project is an attempt to transform the machine’s trajectories and movements—which were previously merely a means of fabrication—into objects of artistic appreciation.",
    ],
  },
  {
    id: "sensory-observation-device-003",
    title: "感覚的観察装置 003",
    sub: "回転する複製物を直線的な光がなぞる",
    date: "2026.03",
    year: "2026",
    material: "ミクストメディア",
    category: "Installation",
    exhibitions: [["2026", "「SICF27」", "EXHIBITION部門 / スパイラルホール"]],
    images: ["assets/img/device003-2.jpg", "assets/img/device-stone.jpg", "assets/img/device003-1.jpg", "assets/img/device003-3.jpg"],
    // 作品ページでトップ写真の次に表示する動画
    clip: { src: "assets/video/device003-max.mp4", poster: "assets/video/device003-poster.jpg" },
    text: [
      ...STONE_CONCEPT.ja,
    ],
    textEn: [
      ...STONE_CONCEPT.en,
    ],
  },
  {
    id: "sensory-observation-device-002",
    title: "感覚的観察装置 002",
    sub: "氷塊のような造形が、屈折によって繊細な表情を生む",
    date: "2026.01",
    year: "2026",
    material: "ミクストメディア",
    category: "Installation",
    images: ["assets/img/device002-3.jpg", "assets/img/device-stone.jpg", "assets/img/device002-1.jpg", "assets/img/device002-2.jpg"],
    text: [
      ...STONE_CONCEPT.ja,
    ],
    textEn: [
      ...STONE_CONCEPT.en,
    ],
  },
  {
    id: "kimama-no-mamani",
    title: "きままのままに",
    sub: "歩く動作に合わせて木材が揺蕩う",
    date: "2025.12.24",
    year: "2025",
    material: "赤松、ボルトナット、綿布（生成り）",
    category: "Fashion",
    collab: "廣藤拓海",
    exhibitions: [["2025", "「設計図」", "Keio Fashion Creator / テレコムセンター"]],
    heroImage: "assets/img/kimama-3.jpg",
    images: ["assets/img/kimama-0.jpg", "assets/img/kimama-2.jpg", "assets/img/kimama-3.jpg"],
    text: [
      "この作品の歩く動作に合わせて木材が揺蕩う姿は、普段私たちが認識している木材の硬く静的な印象とは異なる表情を見せる。身体の動きに追従しながらも、木材はその重さや柔軟性によって独自の動きを生み出し、まるで木材そのものが意思を持って動いているかのようにも感じられる。",
      "木材は硬く、形を保つための素材であるという認識が、身体との関係によって変化する。人間が木材を動かしているはずなのに、その動きは必ずしも人間の意図どおりにはならない。身体の動きによって生じた揺れが、木材自身の性質によって変化していく様子から、素材は単に人間の意図を実現するための受動的な存在ではないのではないかと考えた。",
      "私にとって重要なのは、木材の新しい用途を提案することではない。木材が揺蕩うという、普段の用途からは想像しにくい振る舞いを通して、それまで当然だと思っていた素材の姿に疑問を持つことである。素材に与えられた役割から離れ、その性質を異なる関係の中で観察することが、私たちの素材に対する認識や、ものとの関わり方を変えていくのではないかと考えている。",
    ],
    textEn: [
      "The way the wood sways in sync with the act of walking reveals a different side to it than the hard, static impression we usually associate with wood. While following the body’s movements, the wood generates its own unique motion through its weight and flexibility, creating the sensation that the wood itself is moving of its own accord.",
      "The perception of wood as a hard material designed to retain its shape is transformed through its relationship with the body. Although humans are the ones moving the wood, its movements do not necessarily follow human intent. Observing how the swaying caused by bodily movement evolves based on the wood’s inherent properties led me to wonder whether the material is not merely a passive entity meant to fulfill human intentions.",
      "For me, the important thing is not to propose new uses for wood. Rather, it is to question our assumptions about the material—assumptions we had taken for granted—through the behavior of wood as it sways, a behavior that is difficult to imagine based on its usual uses. I believe that stepping away from the roles assigned to a material and observing its properties within different contexts can transform our perception of materials and the way we interact with them.",
    ],
  },
  {
    id: "sensory-observation-device-001",
    title: "感覚的観察装置 001",
    sub: "複製された石の内側を感覚的に想像する",
    date: "2025.09",
    year: "2025",
    material: "ミクストメディア",
    category: "Installation",
    heroImage: "assets/img/device001-2.jpg",
    images: [
      "assets/img/device001-2.jpg",
      "assets/img/device-stone.jpg",
      "assets/img/device001-1.jpg",
      "assets/img/device001-3.jpg",
      "assets/img/device001-4.jpg",
      "assets/img/device001-5.jpg",
    ],
    text: [
      ...STONE_CONCEPT.ja,
    ],
    textEn: [
      ...STONE_CONCEPT.en,
    ],
  },
  {
    id: "structure",
    title: "Structure",
    sub: "工業的部材を装飾的要素として再構築する",
    date: "2024.12",
    year: "2024",
    material: "アクリル、ボルトナット",
    category: "Fashion",
    heroImage: "assets/img/structure-3.jpg",
    images: ["assets/img/structure-1.jpg", "assets/img/structure-2.jpg", "assets/img/structure-3.jpg"],
    text: [
      "モダニズムの系譜でいえば、構造体は建築やプロダクトにおいて、物理的安定性や合理性といった目的に従属する形で設計されてきた。ボルトやナットといった機能的な工業的部材に注目し、それらを接合の機能を超えた装飾的要素として再構築した。この行為は、構造的必然性がもたらす幾何学性や反復性を、視覚表現として扱うためである。",
      "本作における「構造」とは、単なる物理的安定性を担保するための手段ではなく、リズム・反復性・透過性といった造形言語として再解釈される対象である。工業製品に内在する精密性や均質性という特質を、身体に近接するファッションという領域へと拡張することにより、機能美と装飾美の境界の曖昧化を試みた。",
    ],
    textEn: [
      "Within the lineage of Modernism, structural elements in architecture and product design have traditionally been designed to serve purposes such as physical stability and rationality. By focusing on functional industrial components—such as bolts and nuts—and reconstructing them as decorative elements that transcend their role as fasteners, this approach treats the geometry and repetitiveness inherent in structural necessity as a form of visual expression.",
      "In this work, “structure” is not merely a means of ensuring physical stability, but rather an object reinterpreted as a formal language comprising rhythm, repetition, and transparency. By extending the precision and homogeneity inherent in industrial products into the realm of fashion—which is closely tied to the body—I sought to blur the boundaries between functional beauty and decorative beauty.",
    ],
  },
  {
    id: "slits-stool",
    title: "Slits Stool",
    sub: "カーフベンディングで「木の椅子は硬い」を変容させる",
    date: "2024.06",
    year: "2024",
    material: "赤松",
    category: "Furniture",
    // 作品ページに表示する受賞・入選歴 [年, 賞, 展示]
    awards: [
      ["2025", "「bud brand AWARD 2025」奨励賞", "ミラノデザインウィーク展示"],
      ["2024", "「JIDAWARD 2024 NEXTAGE部門」銀賞", "リビングデザインセンター展示"],
      ["2024", "「グッドデザイン・ニューホープアワード」入選", "六本木ミッドタウン パネル展示"],
      ["2024", "「木材を使った家具のデザインコンペ 2024」銀賞", "LIVING&DESIGN / 東京ビッグサイト展示"],
    ],
    heroImage: "assets/img/slits-hero.jpg", // スライドショー用（高画質 3200px）
    images: ["assets/img/slits-3.jpg", "assets/img/slits-1.jpg", "assets/img/slits-2.jpg"],
    // 作品ページでトップ写真の次に表示する動画（自動再生・ループ・無音で開始）
    clip: { src: "assets/video/slits-stool-ambient.mp4", poster: "assets/video/slits-stool-ambient-poster.jpg" },
    text: [
      "家具デザインの領域においては、針葉樹は、家具に向いていないとされてきた。その原因は柔らかさである。硬い広葉樹と比べて強度はない。柔らかいため、傷がつきやすいなどの問題がある。その問題に対して私は、「木は硬くないと家具に向いていない」という常識が針葉樹の可能性を隔てていると感じた。",
      "カーフベンディング（Kerf Bending）という技術は、切り込みを入れることで、木材が柔らかくなる技術である。しかし、この技術は曲げるための技術として扱われ、最終的には木材の柔らかさを身体で感じることを重視されてこなかった。私は、柔らかい座り心地を求め、ピッチやスリットの長さの研究を行い、アカマツの加工性の高さと柔らかさを共存させた椅子を制作した。",
      "私が角材に感じていた硬さが失われ、硬い木という素材のイメージが更新される。座った時の感触は角材とは思えないような、まるでゴムに座っているかの様な感触の椅子が生まれた。カーフベンディングという技術が「木の椅子は硬い」という普遍的な性質を変容させている。",
    ],
    textEn: [
      "In the field of furniture making, coniferous woods have traditionally been considered unsuitable for furniture. The reason for this is their softness. Compared to hard broadleaf woods, they lack strength. Because they are soft, they are prone to scratches and other issues. In response to these problems, I felt that the conventional wisdom—that “wood must be hard to be suitable for furniture”—was limiting the potential of coniferous woods.",
      "Kerf bending is a technique that softens wood by cutting grooves into it. Seeking a soft seating experience, I conducted research on the pitch and length of the slits and created a chair that successfully combines the high workability of Japanese red pine with its softness.",
      "The hardness I had associated with square lumber has disappeared, and my perception of this material as “hard wood” has been transformed. The result is a chair that feels nothing like square lumber when you sit on it—it feels almost as if you’re sitting on rubber. The technique of kerf bending is transforming the perception that “wooden chairs are hard.”",
    ],
  },
];
