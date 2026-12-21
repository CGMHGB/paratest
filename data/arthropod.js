window.registerQuizUnit(
  {
    id: "arthropod",
    name: "節肢動物（病媒）",
    en: "Arthropods & Vectors",
    icon: "🦟",
    color: "#475569",
    subs: [
      { id: "insect", name: "昆蟲綱（蚊蠅蚤蝨等）", color: "#475569" },
      { id: "arachnid", name: "蛛形綱（蜱與蟎）", color: "#334155" }
    ]
  },
  [
    // ==================== 昆蟲綱 ====================
    {
      id: "qz-a-1", sub: "insect", qtype: "key",
      question: "• 台灣與全球重要病媒蚊考點配對：<br>① 哪一屬的蚊子<strong>卵「抗旱」</strong>（產於水邊、遇水孵化），分別傳播<strong>登革熱、黃熱病</strong>？<br>② 哪兩種家蚊傳播<strong>日本腦炎</strong>（夏天傍晚、&lt;10 歲兒童）？哪一種家蚊傳播<strong>班氏絲蟲</strong>？<br>③ 台灣傳播瘧疾的是哪一種瘧蚊？",
      ask: "請完整答出 ①～③ 對應的蚊種與特性！",
      answer: "昆蟲綱 — 蚊（斑蚊 / 家蚊 / 瘧蚊）",
      sci: "Aedes / Culex / Anopheles",
      fields: [
        { l: "病媒蚊配對", v: "• ① <strong>斑蚊（白線 ＆ 埃及）</strong>：卵<span class='hi'>抗旱(產水邊)</span>；埃及傳登革熱(多)與黃熱病(乾淨靜水)；白線傳登革熱(少，居家附近，蘇力菌/安邦巨蚊防治)<br>• ② <strong>家蚊</strong>（卵不抗旱）：<strong>三斑 / 環紋家蚊</strong> → <span class='hi'>日本腦炎</span>；<strong>熱帶家蚊</strong> → <span class='hi'>班氏絲蟲</span><br>• ③ <strong>瘧蚊</strong>（卵不抗旱）：台灣為<strong>矮小瘧蚊</strong>（甘比亞瘧蚊傳播力最強）" }
      ]
    },
    {
      id: "qz-a-2", sub: "insect", qtype: "key",
      question: "• 五種「蠅類」病媒快速配對：<br>① 卵呈<strong>三角形、產於流水</strong>，傳播蟠尾絲蟲（河盲病）<br>② 傳播羅阿絲蟲（非洲眼蟲）<br>③ <strong>夜間吸血</strong>、口器短、飛行能力差、台灣有，傳播黑熱病<br>④ <strong>日間吸血</strong>、受深色移動物體吸引、一次只產一卵（L3 孵出），傳播睡眠症<br>⑤ 台灣俗稱「小黑蚊」，傳播奧氏絲蟲",
      ask: "請依序說出 ①～⑤ 五種蠅類病媒名稱！",
      answer: "昆蟲綱 — 蠅（蚋 / 虻 / 白蛉 / 嗤嗤蠅 / 蠓）",
      sci: "Blackfly / Deerfly / Sandfly / Tsetse / Midge",
      fields: [
        { l: "五種蠅類配對", v: "• ① <strong>蚋（黑蠅）</strong>：<span class='hi'>卵三角形產流水</span> → 蟠尾絲蟲<br>• ② <strong>虻（鹿蠅）</strong>：卵紡錘形 → 羅阿絲蟲<br>• ③ <strong>白蛉</strong>：夜間、口器短、<span class='hi'>飛行差、台灣有</span> → 黑熱病/杜氏利什曼<br>• ④ <strong>嗤嗤蠅</strong>：<span class='hi'>日間吸血</span>、一產一卵 → 睡眠症/非洲錐蟲<br>• ⑤ <strong>蠓（小黑蚊）</strong>：卵紡錘形 → 奧氏絲蟲（ps. 蠅蛆症＝幼蟲寄生組織）" }
      ]
    },
    {
      id: "qz-a-3", sub: "insect", qtype: "guess",
      question: "• 雌蟲產卵時會離開宿主（產在灰塵），幼蟲不吸血吃灰塵。<br>• 其中一種因<strong>細菌塞住前胃</strong>導致飢餓拼命吸血、讓菌倒流入宿主而傳播<strong>黑死病（鼠疫）</strong>，亦傳播<strong>地方／鼠斑疹傷寒</strong>；另一種吃狗肛處卵，被人誤食後傳播<strong>犬複殖器絛蟲</strong>。",
      ask: "請問這是哪兩種跳蚤？背出記憶口訣！",
      answer: "昆蟲綱 — 蚤（印度鼠蚤 / 犬貓蚤）",
      sci: "Xenopsylla cheopis & Dog/Cat Flea",
      fields: [
        { l: "破題關鍵", v: "• <strong>印度鼠蚤</strong>：(1) <span class='hi'>鼠疫桿菌/黑死病</span>（前胃堵塞倒流）(2) <span class='hi'>地方/鼠斑疹傷寒</span><br>• <strong>犬/貓蚤</strong>：傳播犬複殖器絛蟲（吃蚤擬囊）" },
        { l: "必背口訣", v: "［地方小卒班(斑)門弄斧(Flea 蚤)］", mn: true }
      ]
    },
    {
      id: "qz-a-4", sub: "insect", qtype: "key",
      question: "• 人類三種蝨子：<br>① 哪一種對<strong>溫度極敏感</strong>（宿主發燒或死亡立刻離開），透過共用毛巾床單傳染，並傳播<strong>三大經典疾病</strong>？<br>② 哪一種一根頭髮只產一顆卵（耳後／脖子後），共用帽子梳子反而<strong>不傳染</strong>？<br>③ 哪一種主要靠性交傳染？",
      ask: "請答出三種蝨子，以及體蝨傳播的「三大疾病」與口訣！",
      answer: "昆蟲綱 — 蝨（體蝨 / 頭蝨 / 陰蝨）",
      sci: "Body / Head / Pubic Louse",
      fields: [
        { l: "體蝨三大疾病（必考！）", v: "(1) <span class='hi'>流行斑疹傷寒</span>（普氏立克次體）<br>(2) <span class='hi'>戰壕熱</span> (<em>Bartonella quintana</em>)<br>(3) <span class='hi'>回歸熱 LBRF</span> (<em>Borrelia recurrentis</em>)" },
        { l: "頭蝨 ＆ 陰蝨 ＆ 口訣", v: "頭蝨：耳後/一根髮一卵、接觸傳染(女&gt;男/小孩)｜陰蝨：性交傳染<br>口訣：［普(普氏)羅(Louse)大眾很流行回(歸熱)戰(壕熱)大陸］", mn: true }
      ]
    },
    {
      id: "qz-a-5", sub: "insect", qtype: "guess",
      question: "• 三種常見居家／戶外叮咬或接觸昆蟲：<br>① <strong>無翅</strong>、傳播力差，常隨<strong>二手家具或床</strong>搬入新家<br>② 俗稱「親吻蟲」，夜間吸血傳播 Chagas disease<br>③ 台灣常見「青螞蟻」，<strong>不蜇人</strong>，壓破後體液含 <strong>pederin（抑制蛋白質與 DNA）</strong>，10–15 秒劇烈灼痛起泡潰爛、<strong>不復發</strong>",
      ask: "請依序說出 ①～③ 三種昆蟲的名稱！",
      answer: "臭蟲・錐鼻蟲・隱翅蟲",
      sci: "Bedbug / Kissing Bug / Rove Beetle",
      fields: [
        { l: "三蟲重點", v: "• ① <strong>臭蟲</strong>：無翅、二手家具/床<br>• ② <strong>錐鼻蟲（親吻蟲）</strong>：夜間吸血、傳南美克氏錐蟲<br>• ③ <strong>隱翅蟲（台灣：褐毒隱翅蟲）</strong>：<span class='hi'>不蜇人</span>、體液<span class='hi'>隱翅毒素 pederin (⊖蛋 &amp; DNA)</span>、10–15 秒灼痛潰爛、<span class='hi'>不復發</span>" }
      ]
    },

    // ==================== 蛛形綱 ====================
    {
      id: "qz-a-6", sub: "arachnid", qtype: "key",
      question: "• 壁蝨分成「硬蜱」與「軟蜱」（幼蟲 6 腳、成蟲 8 腳；雌蜱唾腺神經毒素可致<strong>蜱癱瘓</strong>）：<br>① 哪一種<strong>有背板、口器背可見、稚蟲 1 期、一生只吸血與產卵 1 次（數千顆）</strong>，傳播<strong>萊姆病、洛磯山斑疹熱、艾立克次體、巴貝氏原蟲</strong>？<br>② 哪一種<strong>無背板、口器腹面、一生多次吸血產卵</strong>，傳播<strong>Q 熱與回歸熱 (TBRF)</strong>？",
      ask: "請精準對照硬蜱 vs 軟蜱，並說出巴貝氏原蟲症狀與兩句口訣！",
      answer: "蛛形綱 — 硬蜱 vs 軟蜱（壁蝨）",
      sci: "Hard Ticks vs Soft Ticks",
      fields: [
        { l: "硬蜱 vs 軟蜱", v: "• <strong>硬蜱</strong>：背板 O、口器前/背可見、稚蟲 <span class='hi'>1 期</span>、吸血/產卵 <span class='hi'>1 次/一生(數千)</span> → 艾立克次體、巴貝氏、萊姆病、洛磯山斑疹熱<br>• <strong>軟蜱</strong>：背板 X、口器腹/背不可見、稚蟲多期、吸血/產卵多次(數百) → Q 熱、回歸熱 TBRF<br>• <strong>巴貝氏原蟲</strong>：常與萊姆病共病，似瘧疾（<span class='hi'>發燒溶血＋血小板低下</span>）" },
        { l: "必背口訣", v: "硬：［Eric(艾立克) baby(巴貝氏)硬踢(tick)檸檬(萊姆病)和石頭(洛磯山斑疹熱)］<br>軟：［軟Q回彈］［QT Cow Bay (Coxiella burnetii)難］", mn: true }
      ]
    },
    {
      id: "qz-a-7", sub: "arachnid", qtype: "guess",
      question: "• 三種重要蟎類：<br>① 台灣為<strong>地里恙蟎</strong> (<em>Leptotrombidium deliense</em>)，RH 為鼠，幼蟲傳播叢林斑疹傷寒<br>② 常見<strong>小兒過敏原</strong><br>③ 寄生於<strong>皮膚皺摺處</strong>，接觸傳染且常<strong>全家感染</strong>",
      ask: "請依序說出 ①～③ 三種蟎類名稱與記憶口訣！",
      answer: "蛛形綱 — 蟎（恙蟎 / 塵蟎 / 疥蟎）",
      sci: "Chigger / Dust Mite / Scabies",
      fields: [
        { l: "三種蟎類配對", v: "• ① <strong>恙蟎</strong>：台灣<span class='hi'>地里恙蟎</span>、RH 鼠<br>• ② <strong>塵蟎</strong>：常見小兒過敏原<br>• ③ <strong>疥蟎</strong>：皮膚皺摺、疥瘡、接觸傳染、全家感染" },
        { l: "必背口訣", v: "［恙蟎幼蟲(恙蟲立克次體) 在亞洲叢林(斑疹傷寒)］", mn: true }
      ]
    }
  ]
);
