window.registerQuizUnit(
  {
    id: "trematode",
    name: "吸蟲類",
    en: "Trematodes (Flukes)",
    icon: "🍃",
    color: "#059669",
    subs: [
      { id: "organ", name: "肺・肝・腸吸蟲", color: "#059669" },
      { id: "blood", name: "血吸蟲", color: "#0D9488" }
    ]
  },
  [
    // ==================== 肺・肝・腸吸蟲 ====================
    {
      id: "qz-t-1", sub: "organ", qtype: "guess",
      question: "• <strong>台灣發現全世界第一個人體病例</strong>的吸蟲之一！<br>• 因生食 <strong>IH2（淡水蝦蟹、蝲蛄）</strong>吃入囊狀幼而感染（RH 貓狗）。<br>• 成蟲寄生於<strong>肺部</strong>（異所可到腹腔、腦、皮），引起咳血痰、肺纖維化，常被<strong>誤診為肺結核</strong>，亦會造成腦膿瘍／鈣化。<br>• 診斷除了糞便外，最經典的是找<strong>「痰中蟲卵」</strong>。",
      ask: "請問這是哪一種吸蟲？首選治療為何？",
      answer: "衛氏肺吸蟲",
      sci: "Paragonimus westermani",
      fields: [
        { l: "破題關鍵", v: "吃<span class='hi'>蝦蟹、蝲蛄</span>、RH 貓狗、成蟲在肺（異：腹腔/腦/皮）、<span class='hi'>誤診為肺結核</span>、<span class='hi'>*痰中卵</span>" },
        { l: "治療", v: "<span class='hi'>PZQ</span>（其他肺吸 &gt;8 種會感染人）", tx: true }
      ]
    },
    {
      id: "qz-t-2", sub: "organ", qtype: "guess",
      question: "• 因生食含囊狀幼的<strong>淡水魚</strong>感染（RH 為貓），台灣特別流行於<strong>桃竹苗、屏東及客家人</strong>族群。<br>• 成蟲寄生於<strong>膽管</strong>，慢性感染可導致<strong>膽管阻塞、膽管癌</strong>、黃疸與肝硬化。<br>• 診斷可檢查糞便或<strong>腸液（十二指腸液）中的蟲卵</strong>。",
      ask: "請問這是哪一種吸蟲？首選治療為何？",
      answer: "*中華肝吸蟲",
      sci: "Clonorchis sinensis",
      fields: [
        { l: "破題關鍵", v: "吃<span class='hi'>淡水魚</span>、RH <span class='hi'>貓</span>、寄生膽管（膽管癌/硬化）、<span class='hi'>台灣桃竹苗/屏/客家人</span>、糞/<span class='hi'>腸液中卵</span>" },
        { l: "治療", v: "<span class='hi'>PZQ</span>（類似：泰國/香貓肝吸蟲）", tx: true }
      ]
    },
    {
      id: "qz-t-3", sub: "organ", qtype: "guess",
      question: "• 兩種以<strong>牛羊</strong>為保蟲宿主的肝吸蟲：<br>① <strong>甲蟲</strong>：吃<strong>水生植物（載體）</strong>感染，頭端具<strong>頭錐 (cephalic cone)</strong>，可異所寄生腹腔；若生吃牛羊肝會致成蟲吸附咽喉造成呼吸困難（<strong>Halzoun 症候群</strong>），且是<strong>唯一首選藥物不是 PZQ 的吸蟲</strong>！<br>② <strong>乙蟲</strong>：因誤食<strong>螞蟻</strong>而感染。",
      ask: "甲、乙分別是哪兩種肝吸蟲？甲蟲的首選藥物是哪一個？",
      answer: "*牛羊肝吸蟲 ＆ 槍型肝吸蟲",
      sci: "Fasciola hepatica & Dicrocoelium dendriticum",
      fields: [
        { l: "兩蟲鑑別", v: "• <strong>*牛羊肝吸蟲</strong>：吃<span class='hi'>水植(載體)</span>、頭錐、<span class='hi'>*異：腹腔</span>、<strong>Halzoun</strong>（吃生肝吸咽喉）<br>• <strong>槍型肝吸蟲</strong>：吃<span class='hi'>螞蟻</span>（RH 牛羊、膽管）" },
        { l: "診斷與治療", v: "糞/腸液中卵｜牛羊肝首選：<span class='hi'>*TCB (triclabendazole)</span>；槍型肝：PZQ", tx: true }
      ]
    },
    {
      id: "qz-t-4", sub: "organ", qtype: "key",
      question: "• 四種寄生於小腸的腸吸蟲線索，請逐一對號入座：<br>① 吃<strong>荸薺、菱角</strong>，台灣台南流行<br>② 吃淡水魚，具 <strong>3 個吸盤（口、腹、生殖）</strong>，卵可跑至<strong>腦、心</strong>致肉芽腫<br>③ 吃淡水魚，卵可跑至<strong>腦、心</strong>，<strong>卵長得像中華肝吸蟲</strong>，且為<strong>台灣首例三大寄生蟲之一</strong><br>④ 吃螺、蛙、淡水魚（RH 鳥鼠）",
      ask: "請依序說出 ①～④ 四種腸吸蟲的名稱，以及共通治療藥物！",
      answer: "腸吸蟲四大家族（薑片 / 異型 / 橫川 / 棘口）",
      sci: "Fasciolopsis / Heterophyes / Metagonimus / Echinostomes",
      fields: [
        { l: "四種腸吸蟲配對", v: "• ① <strong>薑片吸蟲</strong>：吃<span class='hi'>荸薺、菱角</span>、RH 豬狗、台南流行（原表備註：*最小吸蟲；學理上為最大腸吸蟲）<br>• ② <strong>異型吸蟲</strong>：吃淡水魚、<span class='hi'>3 吸盤（口/腹/生殖）</span>、<span class='hi'>*卵跑腦/心肉芽腫</span><br>• ③ <strong>橫川吸蟲</strong>：吃淡水魚、<span class='hi'>卵似中華肝吸蟲</span>、<span class='hi'>*卵跑腦/心肉芽腫</span>（台灣首例）<br>• ④ <strong>棘口吸蟲</strong>：吃螺/蛙/淡水魚、RH 鳥鼠" },
        { l: "共通部位・診斷・治療", v: "成蟲：小腸｜診斷：糞中卵｜治療：<span class='hi'>PZQ</span>", tx: true }
      ]
    },

    // ==================== 血吸蟲 ====================
    {
      id: "qz-t-5", sub: "blood", qtype: "key",
      question: "• 皆靠螺中<strong>分叉尾動幼鑽入皮膚（後丟尾巴）</strong>感染，以<strong>蟲卵</strong>為主致病期：<br>① <strong>甲種</strong>：蟲卵最小，IH 為台灣釘螺，寄生<strong>上腸係膜靜脈 (SMV)</strong>，引起<strong>腦炎、片山熱</strong>。<br>② <strong>乙種</strong>：成蟲最小，寄生<strong>下腸係膜靜脈 (IMV)</strong>，肝脾腫大。<br>③ <strong>丙種</strong>：寄生<strong>膀胱／前列腺靜脈叢</strong>，引起<strong>血尿、膀胱癌</strong>，檢驗找<strong>尿中卵</strong>。<br>④ 另有鳥類尾幼鑽人皮引起之<strong>「泳者之癢」</strong>。",
      ask: "甲、乙、丙分別是哪三種血吸蟲？片山熱、泳者之癢與血吸蟲共通首選藥物各為何？",
      answer: "血吸蟲三大種（日本 / 曼氏 / 埃及）＆ 泳者之癢",
      sci: "Schistosoma japonicum / mansoni / haematobium",
      fields: [
        { l: "三大血吸蟲配對", v: "• <strong>*日本 S. japonicum</strong>：卵最小、台灣釘螺、<span class='hi'>SMV</span>、肝脾腫大、<span class='hi'>*腦炎、*片山熱</span>（原表註：Eflornithine）<br>• <strong>曼氏 S. mansoni</strong>：成蟲最小、<span class='hi'>IMV</span>、肝脾腫大<br>• <strong>*埃及 S. haematobium</strong>：<span class='hi'>膀胱/前列腺</span>、<span class='hi'>*血尿、*膀胱癌</span>、<span class='hi'>尿中卵</span>" },
        { l: "泳者之癢 ＆ 共通治療", v: "• <strong>*泳者之癢</strong>：鳥類血吸蟲尾幼不入血，增對人類血吸蟲抵抗性，治：抗組織胺<br>• <strong>血吸蟲共通首選</strong>：<span class='hi'>PZQ</span>", tx: true }
      ]
    }
  ]
);
