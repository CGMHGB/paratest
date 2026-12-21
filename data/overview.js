window.registerQuizUnit(
  {
    id: "overview",
    name: "總論與必考觀念",
    en: "General Parasitology & High-Yield Comparisons",
    icon: "🧭",
    color: "#0F766E",
    subs: [
      { id: "basics", name: "宿主・分類與藥物總論", color: "#0F766E" },
      { id: "compare", name: "跨蟲必考鑑別比較", color: "#0284C7" }
    ]
  },
  [
    {
      id: "qz-ov-1", sub: "basics", qtype: "key",
      question: "• 寄生蟲宿主分為 <strong>FH (終宿主)</strong>、<strong>IH (中間宿主)</strong>、<strong>RH (保蟲宿主)</strong>。<br>• 台灣在醫學史上曾「發現全世界第一個人體病例」的寄生蟲共有<strong>三種</strong>（1 種線蟲＋2 種吸蟲）。",
      ask: "請說出 FH / IH / RH 的定義，以及「台灣發現首個人體病例」的三大寄生蟲！",
      answer: "宿主定義 ＆ 台灣首例三大寄生蟲",
      sci: "Host Definitions & Taiwan First Human Cases",
      fields: [
        { l: "宿主定義", v: "• <strong>終宿主 Final (FH)</strong>：<span class='hi'>成蟲／有性生殖</span><br>• <strong>中間 (IH) / 保幼 Paratenic</strong>：<span class='hi'>幼蟲／無性生殖</span><br>• <strong>保蟲 Reservoir (RH)</strong>：<span class='hi'>非人終宿主</span>" },
        { l: "台灣發現第一個人體病例（三大必背）", v: "<span class='hi'>(1) 廣東住血線蟲　(2) 衛氏肺吸蟲　(3) 橫川吸蟲</span>" },
        { l: "十大重要寄生蟲", v: "1. 蛔蟲　2. 鉤蟲　3. 鞭蟲　4. 阿米巴　5. 瘧原蟲<br>6. 梨形鞭毛蟲　7. 血吸蟲　8. 血絲蟲　9. 錐蟲　10. 利什曼原蟲" }
      ]
    },
    {
      id: "qz-ov-2", sub: "basics", qtype: "key",
      question: "• 某類線蟲成蟲長達 <strong>&gt; 1 公尺</strong>（最大），另一種最小僅 <strong>2 mm</strong>。<br>• 大多數線蟲為卵生，但有<strong>三大必考「胎生線蟲」</strong>（直接產幼蟲）。<br>• 幼蟲移行症分為 VLM（內臟）、OLM（眼）、CLM（皮膚）。",
      ask: "最大與最小線蟲各是誰？三大胎生線蟲是哪三種？",
      answer: "線蟲極值・三大胎生線蟲・移行症口訣",
      sci: "Nematoda General Features & VLM / OLM / CLM",
      fields: [
        { l: "最大 vs 最小線蟲", v: "• 最大：<span class='hi'>麥地那線蟲 (&gt;1 m)</span><br>• 最小：<span class='hi'>糞小桿線蟲 (2 mm)</span>（母 &gt; 公；體壁 3 層；公具交尾刺 spicule、交尾囊 bursa）" },
        { l: "三大胎生線蟲（必考！）", v: "<span class='hi'>(1) 蟯蟲　(2) 旋毛蟲　(3) 血絲蟲</span>" },
        { l: "移行症口訣 ＆ 常用藥物", v: "**［廣東、海獸、迴盪在內臟 ／ 小桿子鉤、回、心肺 ／ 犬、貓眼 ／ 小桿子鉤在皮膚上］<br>藥物：M/A/TBZ (me/al/thiabendazole)；DEC (diethylcarbamazine)", mn: true }
      ]
    },
    {
      id: "qz-ov-3", sub: "compare", qtype: "key",
      question: "• 兩組國考超級陷阱比較：<br>① 哪種寄生蟲造成<strong>缺鐵性貧血（小球性）</strong>？哪種造成<strong>Vit B12 缺乏惡性貧血（大球性）</strong>？<br>② 糞便檢查中，<strong>浮游法</strong>看哪種蟲的什麼期？<strong>沈澱法</strong>看哪種蟲的什麼期？",
      ask: "請精準配對這兩組「貧血」與「檢驗方法」比較！",
      answer: "貧血種類 ＆ 浮游法 vs 沈澱法比較",
      sci: "Anemia Types & Flotation vs Sedimentation",
      fields: [
        { l: "貧血必考比較 cp.", v: "• 缺鐵性貧血（小球性）＝ <span class='hi'>十二指腸鉤蟲</span><br>• 惡性貧血／Vit B12 缺乏（大球性）＝ <span class='hi'>廣節裂頭絛蟲</span>" },
        { l: "檢驗必考比較 cp.", v: "• <strong>浮游法</strong> ＝ <span class='hi'>鉤蟲卵</span><br>• <strong>沈澱法</strong> ＝ <span class='hi'>糞小桿線蟲 L1/R 桿狀幼蟲</span>" },
        { l: "共通生活史", v: "卵 → L1 桿狀幼蟲 (R form) → L2 → <span class='hi'>L3 絲狀幼蟲 (F form，感染型)</span> → L4 → 成蟲" }
      ]
    },
    {
      id: "qz-ov-4", sub: "compare", qtype: "key",
      question: "• 絛蟲綱分成兩大目：<br>— <strong>甲目</strong>：頭節有 <strong>2 個吸溝</strong>、卵<strong>有卵蓋</strong>、需 <strong>2 個中間宿主</strong>（原尾幼 → 長尾幼）。<br>— <strong>乙目</strong>：頭節有 <strong>4 個吸盤或額嘴</strong>、卵<strong>無卵蓋</strong>、僅需 <strong>1 個中間宿主</strong>（囊尾/擬囊尾）。",
      ask: "甲目與乙目分別叫什麼？代表蟲是誰？絛蟲首選藥物為何？",
      answer: "擬葉目 vs 圓葉目（絛蟲總論）",
      sci: "Pseudophyllidea vs Cyclophyllidea",
      fields: [
        { l: "甲目：擬葉目（IH×2）", v: "代表：<span class='hi'>廣節裂頭絛蟲、曼森裂頭絛蟲</span><br>頭節 2 吸溝；生殖室在腹面中線；卵<span class='hi'>有卵蓋</span> → 鉤球幼 → <span class='hi'>原尾幼 (IH1)</span> → <span class='hi'>長尾幼 (IH2)</span> → 成蟲" },
        { l: "乙目：圓葉目（IH×1）", v: "代表：其餘絛蟲（牛肉/豬肉/包蟲/犬複殖器/微小/縮小）<br>頭節 4 吸盤或額嘴；生殖室在側緣；卵<span class='hi'>無卵蓋</span> → <span class='hi'>囊尾/擬囊尾 (IH)</span> → 成蟲" },
        { l: "共通特徵與治療", v: "無消化道、微毛吸收、幼蟲具<span class='hi'>石灰小體</span>、焰細胞排泄｜首選治療：<span class='hi'>PZQ (praziquantel)</span>", tx: true }
      ]
    },
    {
      id: "qz-ov-5", sub: "compare", qtype: "key",
      question: "• 吸蟲分成「一般吸蟲」與「血吸蟲」：<br>請從<strong>外型、卵蓋、雌雄、幼蟲尾巴、IH 數目、有無雷氏幼、感染方式、主致病期</strong>等面向，逐一對照兩者的核心差異！",
      ask: "請完整答出一般吸蟲 vs 血吸蟲的差異，以及哪一種肝吸蟲不用 PZQ？",
      answer: "一般吸蟲 vs 血吸蟲 核心比較",
      sci: "General Trematodes vs Schistosoma",
      fields: [
        { l: "一般吸蟲", v: "橢圓扁型｜卵蓋 O｜雌雄同體｜幼尾無分叉｜IH ×2｜雷氏幼 O<br><span class='hi'>吃囊狀幼</span>感染｜<span class='hi'>成蟲</span>主致病（肺/肝/腸）" },
        { l: "血吸蟲", v: "圓柱型｜卵蓋 X｜雌雄異體（雄具抱雌溝）｜幼尾<span class='hi'>分叉</span>｜IH ×1｜雷氏幼 X<br><span class='hi'>尾動幼鑽入皮膚</span>感染｜<span class='hi'>卵</span>主致病（靜脈、皮/肺）" },
        { l: "吸蟲首選藥物", v: "多數用 <span class='hi'>PZQ (praziquantel)</span>；唯獨<span class='hi'>牛羊肝吸蟲用 *TCB (triclabendazole)</span>", tx: true }
      ]
    },
    {
      id: "qz-ov-6", sub: "basics", qtype: "key",
      question: "• 看到以下講義常見藥物縮寫，能立刻反射出全名與對應寄生蟲嗎？<br><strong>DEC / TCB / TC / MNZ / ATB / SSG / MF / SM &amp; MLS / NFT / NZX</strong>",
      ask: "請依序念出這些縮寫的全名與對應治療的寄生蟲！",
      answer: "全講義抗寄生蟲藥物縮寫速查",
      sci: "Antiparasitic Drug Abbreviations",
      fields: [
        { l: "蠕蟲類", v: "• <strong>MBZ/ABZ/TBZ</strong>：me/al/thiabendazole<br>• <strong>DEC</strong>：diethylcarbamazine（<span class='hi'>絲蟲</span>）<br>• <strong>PZQ</strong>：praziquantel（絛蟲、吸蟲）<br>• <strong>TCB</strong>：triclabendazole（<span class='hi'>牛羊肝吸蟲</span>）", tx: true },
        { l: "原蟲類（必考縮寫）", v: "• <strong>TC</strong>：tetracycline（<span class='hi'>大腸纖毛蟲</span>）｜<strong>MNZ</strong>：metronidazole（痢疾阿米巴/梨形鞭毛/陰道滴蟲）<br>• <strong>ATB</strong>：amphotericin B（<span class='hi'>福氏內格里/棘阿米巴</span>）<br>• <strong>SSG / MF</strong>：葡萄糖酸鈉銻 / Miltefosine 口服（<span class='hi'>利什曼</span>）<br>• <strong>SM / MLS</strong>：suramin / melarsoprol（<span class='hi'>非洲錐蟲</span>）｜<strong>NFT</strong>：nifurtimox（<span class='hi'>南美克氏錐蟲</span>）<br>• <strong>NZX</strong>：nitazoxanide（<span class='hi'>隱胞子蟲</span>）", tx: true }
      ]
    },
    {
      id: "qz-ov-7", sub: "compare", qtype: "key",
      question: "• 節肢動物病媒依吸血習性可分為「<strong>只雌吸血</strong>」、「<strong>雌雄皆吸血</strong>」、「<strong>不吸血</strong>」。<br>• 甲殼綱中的<strong>水蚤</strong>與<strong>蟹</strong>，分別是哪些寄生蟲的中間宿主 (IH)？",
      ask: "請分類出三種吸血習性，並列出以「水蚤」與「蟹」為 IH 的寄生蟲！",
      answer: "節肢動物吸血習性 ＆ 水蚤／蟹對應蟲種",
      sci: "Arthropod Feeding Habits & Crustacean Hosts",
      fields: [
        { l: "成蟲吸血習性", v: "• <strong>只雌吸血</strong>：<span class='hi'>蚊、蚋、虻、蠓、白蛉(夜)</span><br>• <strong>雌雄皆吸血</strong>：<span class='hi'>體蝨(日夜)、蚤、蜱(+幼)、臭蟲(夜)、嗤嗤蠅(日)、錐鼻蟲(夜)</span><br>• <strong>不吸血</strong>：家蠅（<span class='hi'>機械式傳播</span>）、蟎（吃皮屑/昆蟲屍體）" },
        { l: "甲殼綱中間宿主", v: "• <strong>水蚤 (IH/IH1)</strong>：(1) <span class='hi'>廣節裂頭 / 曼森裂頭絛蟲</span> (2) <span class='hi'>麥地那線蟲</span> (3) <span class='hi'>棘顎口線蟲</span><br>• <strong>蟹 (IH2)</strong>：(1) <span class='hi'>衛氏肺吸蟲</span> (2) <span class='hi'>廣東住血線蟲</span>" }
      ]
    }
  ]
);
