window.registerQuizUnit(
  {
    id: "cestode",
    name: "絛蟲類",
    en: "Cestodes (Tapeworms)",
    icon: "🎗️",
    color: "#D97706",
    subs: [
      { id: "pseudo", name: "擬葉目（裂頭絛蟲）", color: "#D97706" },
      { id: "cyclo", name: "圓葉目絛蟲", color: "#B45309" }
    ]
  },
  [
    // ==================== 擬葉目 ====================
    {
      id: "qz-c-1", sub: "pseudo", qtype: "guess",
      question: "• <strong>體型最大的絛蟲</strong>（擬葉目），需兩個中間宿主：<strong>IH1 水蚤 → IH2 淡水(鮭)魚</strong>。<br>• 人類生食淡水鮭魚吃入<strong>長尾幼 (plerocercoid)</strong> 而感染。<br>• 蟲體大量搶奪營養，典型造成<strong>惡性貧血（Vit B12 缺乏，大球性貧血）</strong>。",
      ask: "請問這是哪一種絛蟲？預防與首選治療為何？",
      answer: "魚肉 / 廣節裂頭絛蟲",
      sci: "Diphyllobothrium latum",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>最大絛蟲</span>、吃生淡水鮭魚（<span class='hi'>長尾幼</span>）、<span class='hi'>惡性貧血 (Vit B12 缺乏)</span>" },
        { l: "診斷・預防・治療", v: "糞中卵/體節｜預防：魚肉冷凍｜治療：<span class='hi'>PZQ</span>", tx: true }
      ]
    },
    {
      id: "qz-c-2", sub: "pseudo", qtype: "guess",
      question: "• 屬擬葉目，人類非終宿主（終宿主為貓狗），有兩種經典感染方式：<br>① <strong>喝水蚤水</strong>吃入原尾幼 (IH1)<br>② 用生<strong>蛙肉敷眼</strong>或貼傷口，讓<strong>長尾幼 (IH2)</strong> 鑽入組織。<br>• 引起<strong>眼周浮腫、皮下結節</strong>，靠切片診斷。",
      ask: "請問這是哪一種絛蟲？治療方式為何？",
      answer: "曼森裂頭絛蟲（孤 / 幼裂頭）",
      sci: "Spirometra mansoni / Spargana",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>喝水蚤水 (原尾幼)</span> 或 <span class='hi'>*蛙肉敷眼 (長尾幼)</span>；IH2 為蛙/蛇/鼠；眼周浮腫、皮下結節" },
        { l: "診斷與治療", v: "診斷：切片｜治療：<span class='hi'>外科切除</span>", tx: true }
      ]
    },

    // ==================== 圓葉目 ====================
    {
      id: "qz-c-3", sub: "cyclo", qtype: "guess",
      question: "• <strong>體型最小的絛蟲</strong>，人類誤食狗糞中的<strong>蟲卵</strong>（終宿主為狗，IH 為羊或鼠）。<br>• 在人類<strong>肝臟</strong>（常誤診肝腫瘤）、肺、腦形成巨大包囊，影像可見 <strong>hydatid cyst / water lily sign</strong>；若囊腫<strong>破裂會引發致命全身性過敏休克</strong>。",
      ask: "請問這是哪兩種絛蟲？如何診斷與治療？",
      answer: "單包絛蟲 ＆ 多包絛蟲",
      sci: "Echinococcus granulosus & E. multilocularis",
      fields: [
        { l: "破題關鍵", v: "吃蟲卵、FH 狗；單包 (<span class='hi'>*最小絛蟲</span>，IH 羊) 致 <span class='hi'>hydatid cyst / water lily sign</span>（<span class='hi'>*肝</span>、破裂過敏致死）；多包 (IH 鼠) 致較薄 alveolar cyst" },
        { l: "診斷與治療", v: "診斷：影像學｜治療：<span class='hi'>外科</span>", tx: true }
      ]
    },
    {
      id: "qz-c-4", sub: "cyclo", qtype: "guess",
      question: "• 人類（多為愛玩貓狗的小孩）不小心<strong>誤食跳蚤（內含擬囊尾幼）</strong>而感染（跳蚤吃狗肛門處蟲卵）。<br>• 蟲體每個體節極具特色：擁有<strong>「兩套生殖器與兩個生殖孔」</strong>。<br>• 臨床引起腸胃不適與<strong>肛門搔癢</strong>。",
      ask: "請問這是哪一種絛蟲？首選治療為何？",
      answer: "犬複殖器絛蟲",
      sci: "Dipylidium caninum",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>吃蚤 (擬囊)</span>、<span class='hi'>兩套生殖器 / 生殖孔</span>、<span class='hi'>*肛門搔癢</span>" },
        { l: "診斷與治療", v: "糞中卵/體節｜治療：<span class='hi'>PZQ</span>", tx: true }
      ]
    },
    {
      id: "qz-c-5", sub: "cyclo", qtype: "guess",
      question: "• 終宿主為狗、中間宿主為羊等草食動物，人類誤食蟲卵後在中樞神經系統形成病變，稱為<strong>「共尾蟲症 (coenurosis)」</strong>。",
      ask: "請問這是哪一種絛蟲？",
      answer: "多頭絛蟲",
      sci: "Taenia multiceps",
      fields: [
        { l: "破題關鍵", v: "吃蟲卵、IH 羊 / FH 狗、神經系統<span class='hi'>共尾蟲症 coenurosis</span>" }
      ]
    },
    {
      id: "qz-c-6", sub: "cyclo", qtype: "key",
      question: "• 三種以人為唯一終宿主的大型帶絛蟲比較：<br>① <strong>甲蟲</strong>：吃生牛肉，受孕體節<strong>長、分支多</strong>，不會引起囊尾蟲症。<br>② <strong>乙蟲</strong>：吃生豬肉或自體感染，受孕體節<strong>短、分支少</strong>，可致<strong>腦／眼囊尾蟲症（CSF 嗜酸性球↑但血中不↑）</strong>。<br>③ <strong>丙蟲</strong>：吃生野豬肉／內臟，台灣原住民常見，形態似甲蟲。",
      ask: "甲、乙、丙分別是哪三種絛蟲？背出牛豬鑑別口訣與治療！",
      answer: "牛肉/無鉤 vs 豬肉/有鉤 vs 亞洲絛蟲",
      sci: "Taenia saginata / T. solium / T. asiatica",
      fields: [
        { l: "三蟲鑑別", v: "• <strong>甲 — 牛肉/無鉤</strong>：受孕體節<span class='hi'>長、分支多</span>、無囊尾蟲症<br>• <strong>乙 — 豬肉/有鉤</strong>：受孕體節<span class='hi'>短、分支少</span>、<span class='hi'>*自體感染</span>、<span class='hi'>囊尾蟲症 (*腦、眼；CSF 嗜酸↑)</span><br>• <strong>丙 — 亞洲絛蟲</strong>：生野豬肉/內臟、形態似牛肉、台灣原住民" },
        { l: "診斷與治療", v: "糞中卵/體節；肉類冷凍預防｜治療：<span class='hi'>PZQ</span>", tx: true },
        { l: "必背口訣", v: "［牛肉比較好吃：無牽掛(無鉤)，吃了沒事(無囊尾蟲症)，越多(多分支)越長(體節長)越好］", mn: true }
      ]
    },
    {
      id: "qz-c-7", sub: "cyclo", qtype: "key",
      question: "• 兩兄弟皆以鼠為保蟲宿主、具 3 顆睪丸與同側生殖孔：<br>— <strong>哥哥</strong>名字聽起來很小，但其實<strong>體型較大</strong>，只能靠吃甲蟲（擬囊）感染。<br>— <strong>弟弟</strong>體型真的<strong>較小</strong>，好發<strong>小孩</strong>，頭節有額嘴/鉤/極絲，<strong>吃卵或吃甲蟲都會感染</strong>，且能發生<strong>自體／過度感染</strong>！",
      ask: "哥哥與弟弟分別是哪兩種絛蟲？首選藥物為何？",
      answer: "縮小絛蟲 (較大) vs 微(短)小絛蟲 (較小)",
      sci: "Hymenolepis diminuta & H. nana",
      fields: [
        { l: "兩蟲對照", v: "• <strong>縮小絛蟲 (較大)</strong>：僅吃甲蟲(擬囊)（口訣：縮小正在縮故較大）<br>• <strong>微(短)小絛蟲 (較小)</strong>：吃<span class='hi'>卵</span>或<span class='hi'>甲蟲</span>皆可、<span class='hi'>*自體/*過度感染</span>、有額嘴/鉤/極絲、<span class='hi'>小孩</span>常見；重度感染致腸胃症狀" },
        { l: "診斷與治療", v: "糞中卵｜治療：<span class='hi'>PZQ</span>", tx: true },
        { l: "必背口訣", v: "［小孩較小(微小)免疫力差：吃卵和幼都會感染，還會自體／過度感染，重度感染才有症狀］", mn: true }
      ]
    }
  ]
);
