window.registerQuizUnit(
  {
    id: "nematode",
    name: "線蟲類",
    en: "Nematodes (Roundworms)",
    icon: "🪱",
    color: "#DC2626",
    subs: [
      { id: "intestinal", name: "腸道線蟲與鉤蟲", color: "#DC2626" },
      { id: "tissue", name: "組織與移行線蟲", color: "#EA580C" },
      { id: "filaria", name: "絲蟲類", color: "#B91C1C" }
    ]
  },
  [
    // ==================== 腸道線蟲與鉤蟲 ====================
    {
      id: "qz-n-1", sub: "intestinal", qtype: "guess",
      question: "• 僅感染人類，特別好發於 <strong>5–9 歲</strong>孩童，經口吃入蟲卵感染。<br>• 幼蟲經由「小腸 → 肝 → 心 → <strong>肺</strong> → 食道」移行回小腸發育為成蟲。<br>• 臨床可引起<strong>出血性肺炎</strong>、大量蟲體糾結造成<strong>腸阻塞</strong>、甚至鑽入膽管／闌尾（異所寄生）與異嗜症。",
      ask: "請問這是哪一種腸道線蟲？診斷與首選藥物為何？",
      answer: "蛔蟲",
      sci: "Ascaris lumbricoides",
      fields: [
        { l: "破題關鍵", v: "僅感染人、<span class='hi'>5–9 歲</span>、經<span class='hi'>肺移行</span>（出血性肺炎）、<span class='hi'>腸阻塞</span>與異所寄生（咽/膽/闌尾）" },
        { l: "診斷與治療", v: "診斷：糞便鏡檢蟲卵｜治療：<span class='hi'>MBZ / ABZ</span>", tx: true }
      ]
    },
    {
      id: "qz-n-2", sub: "intestinal", qtype: "guess",
      question: "• 人類經口誤食受污染土壤中的蟲卵，但<strong>人類無法發育為成蟲</strong>（終宿主為貓狗）。<br>• 幼蟲在體內移行至肝、肺甚至 CNS，引起 <strong>VLM（最典型：肝腫大、咳嗽）</strong> 與 <strong>OLM（視網膜剝離）</strong>。<br>• 形態上具有明顯的<strong>頸翼 (cervical alae)</strong>。",
      ask: "請問這是哪一種線蟲？如何診斷與治療？",
      answer: "犬 / 貓蛔蟲",
      sci: "Toxocara canis / cati",
      fields: [
        { l: "破題關鍵", v: "成蟲<span class='hi'>不在人（貓狗）</span>、VLM 致<span class='hi'>*肝腫大</span>、OLM 致視網膜剝離、具<span class='hi'>頸翼 cervical alae</span>" },
        { l: "診斷與治療", v: "診斷：組織切片、血清學檢查｜治療：<span class='hi'>MBZ / ABZ</span>", tx: true }
      ]
    },
    {
      id: "qz-n-3", sub: "intestinal", qtype: "guess",
      question: "• 鄉村地區常見，經口吃入蟲卵感染，幼蟲不經心肺移行，直接定居於<strong>大腸</strong>。<br>• 重度感染兒童出現腹痛、貧血，以及極具代表性的<strong>「脫肛 (rectal prolapse)」</strong>。",
      ask: "請問這是哪一種線蟲？診斷與治療為何？",
      answer: "鞭蟲",
      sci: "Trichuris trichiura",
      fields: [
        { l: "破題關鍵", v: "成蟲寄生<span class='hi'>大腸</span>、鄉村常見、重度感染典型併發<span class='hi'>*脫肛</span>" },
        { l: "診斷與治療", v: "診斷：糞中蟲卵｜治療：<span class='hi'>MBZ / ABZ</span>", tx: true }
      ]
    },
    {
      id: "qz-n-4", sub: "intestinal", qtype: "guess",
      question: "• 僅感染人、<strong>都市常見</strong>，屬三大<strong>胎生線蟲</strong>之一；頭端有<strong>頭翼 (cephalic alae)</strong>。<br>• 成蟲寄生於<strong>盲腸</strong>，夜間爬出產卵致<strong>肛門搔癢</strong>，嚴重可致盲腸炎或女性<strong>慢性骨盆腔腹膜炎</strong>。<br>• 糞便常找不到卵，須靠<strong>肛圍擦拭法</strong>診斷，且強調<strong>全家一起治療</strong>。",
      ask: "請問這是哪一種線蟲？首選藥物為何？",
      answer: "蟯蟲",
      sci: "Enterobius vermicularis",
      fields: [
        { l: "破題關鍵", v: "成蟲在盲腸、肛門搔癢、<span class='hi'>*慢性骨盆腔腹膜炎</span>、<span class='hi'>肛圍擦拭</span>、頭翼、胎生" },
        { l: "治療重點", v: "<span class='hi'>MBZ / ABZ（全家治療）</span>（感染途徑含吃/吸/觸/自體/逆行）", tx: true }
      ]
    },
    {
      id: "qz-n-5", sub: "intestinal", qtype: "guess",
      question: "• 屬於鉤蟲，主要靠 <strong>L3 絲狀幼蟲經皮膚鑽入</strong>，造成明顯的<strong>「著地癢 (ground itch)」</strong>。<br>• 形態特徵：口囊具 <strong>1 對腹齒板</strong>、交尾刺 1 對呈<strong>倒鉤狀</strong>、<strong>無尾刺</strong>。<br>• 糞便採<strong>浮游法</strong>檢出蟲卵。",
      ask: "請問這是哪一種鉤蟲？與另一種人類鉤蟲如何口訣區分？",
      answer: "美洲鉤蟲",
      sci: "Necator americanus",
      fields: [
        { l: "破題關鍵", v: "口囊 <span class='hi'>1 對腹齒板</span>、交尾刺倒鉤、無尾刺、經皮鑽入致<span class='hi'>著地癢 ground itch</span>" },
        { l: "診斷與治療", v: "<span class='hi'>浮游法</span>糞中卵、試管濾紙培養｜治療：MBZ / ABZ", tx: true },
        { l: "必背口訣", v: "*［美麗的皮膚會癢］", mn: true }
      ]
    },
    {
      id: "qz-n-6", sub: "intestinal", qtype: "guess",
      question: "• 屬於鉤蟲，除了經皮外更常<strong>經口（或胎盤/母乳）</strong>食入 L3 感染，引起<strong>「嫩菜病 (Wakana disease)」</strong>。<br>• 因吸血量大，典型造成<strong>缺鐵性貧血（小球性）</strong>。<br>• 形態特徵：口囊有 <strong>2 對腹齒 + 1 對附齒</strong>、交尾刺 1 對呈<strong>分叉</strong>、<strong>有尾刺</strong>。",
      ask: "請問這是哪一種鉤蟲？診斷與治療為何？",
      answer: "十二指腸鉤蟲",
      sci: "Ancylostoma duodenale",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>2 對腹齒 + 1 對附齒</span>、分叉交尾刺、有尾刺、<span class='hi'>經口→嫩菜病</span>、吸血量大→<span class='hi'>*缺鐵性貧血</span>" },
        { l: "診斷與治療", v: "<span class='hi'>浮游法</span>糞中卵、試管濾紙培養｜治療：MBZ / ABZ", tx: true },
        { l: "必背口訣", v: "［十二指 - 2 對 - 分叉 - 口 - 嫩菜 - 吸血：缺鐵性貧血］", mn: true }
      ]
    },
    {
      id: "qz-n-7", sub: "intestinal", qtype: "guess",
      question: "• 這組動物鉤蟲中，有兩種在人體<strong>無法發育為成蟲</strong>（終宿主為狗貓/狗），幼蟲鑽入人類皮膚後四處亂爬，造成典型 <strong>CLM「爬行疹 (creeping eruption)」</strong>。<br>• 口囊腹齒分別為 2 對、2 對、3 對。",
      ask: "請問這三種動物鉤蟲分別是誰？哪兩種會造成爬行疹？",
      answer: "錫蘭 / 巴西 / 犬鉤蟲",
      sci: "Ancylostoma ceylanicum / braziliense / caninum",
      fields: [
        { l: "腹齒與宿主", v: "• 錫蘭 (2 對)：人畜共通｜• <span class='hi'>巴西 (2 對)</span>：狗貓｜• <span class='hi'>犬 (3 對)</span>：狗<br>• 巴西/犬鉤蟲於人體無成蟲，致 <span class='hi'>CLM 爬行疹</span>（切片診斷）" },
        { l: "必背口訣", v: "［巴西犬在皮上爬行］", mn: true }
      ]
    },
    {
      id: "qz-n-8", sub: "intestinal", qtype: "guess",
      question: "• <strong>體型最小的線蟲（僅 2 mm）</strong>，可經皮及<strong>自體感染</strong>；在小腸行<strong>孤雌生殖</strong>，在環境可行有性生殖。<br>• 免疫力低下病人會引發致命的<strong>瀰漫性感染 (hyperinfection)</strong>。<br>• 檢驗須用<strong>沈澱法</strong>找糞便中具<strong>分叉尾 (notched tail) 的 L1/R 桿狀幼蟲</strong>，或用 <strong>string test</strong> 抽十二指腸液。",
      ask: "請問這是哪一種線蟲？首選治療為何？",
      answer: "糞小桿線蟲",
      sci: "Strongyloides stercoralis",
      fields: [
        { l: "破題關鍵", v: "最小線蟲 (2 mm)、小腸<span class='hi'>孤雌生殖</span>、免疫低下致<span class='hi'>瀰漫性感染</span>、<span class='hi'>沈澱法</span>找 <span class='hi'>L1/R 桿狀幼蟲 (notched tail)</span>、string test" },
        { l: "治療", v: "MBZ / ABZ（臨床亦常用 Ivermectin）", tx: true }
      ]
    },

    // ==================== 組織與移行線蟲 ====================
    {
      id: "qz-n-9", sub: "tissue", qtype: "guess",
      question: "• 病人愛吃生魚片（<strong>生食海水魚</strong>），出現劇烈上腹痛、胃潰瘍與胃/小腸肉芽腫，常被<strong>誤診為胃癌</strong>。<br>• 人類非終宿主（終宿主為海洋哺乳類），需靠<strong>內視鏡</strong>直接看到鑽入胃壁的幼蟲並取出。",
      ask: "請問這是哪一種線蟲？治療方式為何？",
      answer: "海獸胃線蟲",
      sci: "Anisakis",
      fields: [
        { l: "破題關鍵", v: "吃<span class='hi'>海水魚</span>、成蟲在海哺、胃/小腸肉芽腫<span class='hi'>誤診為胃癌</span>、內視鏡見<span class='hi'>*鑽入胃腸壁幼蟲</span>" },
        { l: "治療", v: "<span class='hi'>外科／內視鏡夾除</span>", tx: true }
      ]
    },
    {
      id: "qz-n-10", sub: "tissue", qtype: "guess",
      question: "• 因<strong>生食淡水魚</strong>而感染，成蟲寄生於小腸。<br>• 典型造成嚴重慢性腹瀉、電解質失衡，以及國考最常考的紅字表現：<strong>「低蛋白血症」</strong>。",
      ask: "請問這是哪一種線蟲？診斷與治療為何？",
      answer: "菲律賓毛線蟲",
      sci: "Capillaria philippinensis",
      fields: [
        { l: "破題關鍵", v: "吃<span class='hi'>淡水魚</span>、成蟲寄生小腸、腹瀉＋電解質失衡＋<span class='hi'>*低蛋白血症</span>" },
        { l: "診斷與治療", v: "診斷：糞中卵或蟲體｜治療：<span class='hi'>MBZ / ABZ</span>", tx: true }
      ]
    },
    {
      id: "qz-n-11", sub: "tissue", qtype: "guess",
      question: "• 有三種感染途徑：<strong>(1) 喝水蚤水 (IH1)　(2) 吃淡水魚 (IH2)　(3) 用蛙肉敷傷口 (IH2)</strong>，成蟲在貓狗胃內。<br>• 可同時引起三種移行症：CLM 爬行疹、VLM <strong>腦脊髓炎</strong>，以及 OLM 經典症狀<strong>「長江浮腫（眼周浮腫）」</strong>。",
      ask: "請問這是哪一種線蟲？診斷與治療為何？",
      answer: "棘顎口線蟲",
      sci: "Gnathostoma spinigerum",
      fields: [
        { l: "破題關鍵", v: "喝水蚤水／吃淡水魚／蛙敷傷口；成蟲在貓狗胃；<span class='hi'>腦脊髓炎</span>＋<span class='hi'>*長江浮腫</span>" },
        { l: "診斷與治療", v: "診斷：病史｜治療：<span class='hi'>MBZ / ABZ</span>", tx: true }
      ]
    },
    {
      id: "qz-n-12", sub: "tissue", qtype: "guess",
      question: "• <strong>體型最大的線蟲（&gt; 1 公尺）</strong>，因飲用含<strong>水蚤</strong>的生水而感染。<br>• 成蟲移行至<strong>下肢皮下組織</strong>，引起典型的<strong>「腳背水泡」</strong>（遇水破出產幼蟲）。",
      ask: "請問這是哪一種線蟲？原表記載的治療為何？",
      answer: "麥地那線蟲",
      sci: "Dracunculus medinensis",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>最大線蟲 (&gt;1 m)</span>、喝水蚤水、成蟲在<span class='hi'>下肢皮下</span>、腳背水泡" },
        { l: "診斷與治療", v: "診斷：臨床表現｜原表治療：MBZ / ABZ（傳統亦會慢慢捲出蟲體）", tx: true }
      ]
    },
    {
      id: "qz-n-13", sub: "tissue", qtype: "guess",
      question: "• 屬三大<strong>胎生線蟲</strong>之一，因<strong>吃生豬肉</strong>感染；<strong>豬同時是 FH 與 IH（需 2 隻完成生活史）</strong>。<br>• 成蟲在小腸，幼蟲移行至<strong>橫紋肌形成囊胞化幼蟲</strong>，引起肌肉痛、心肌炎、呼吸無力甚至腦炎。<br>• 靠<strong>肌肉切片</strong>確診。",
      ask: "請問這是哪一種線蟲？原表記載的治療為何？",
      answer: "旋毛蟲",
      sci: "Trichinella spiralis",
      fields: [
        { l: "破題關鍵", v: "吃生豬肉、幼蟲在<span class='hi'>橫紋肌囊胞化</span>、<span class='hi'>肌肉切片</span>確診、<span class='hi'>豬同時為 FH/IH 需 2 隻</span>、胎生" },
        { l: "治療（原表）", v: "外科（急性期臨床亦輔助類固醇/ABZ）", tx: true }
      ]
    },
    {
      id: "qz-n-14", sub: "tissue", qtype: "guess",
      question: "• 原表列為吃生豬肉食入蟲卵感染，幼蟲寄生於人類<strong>肝臟</strong>引起<strong>肝腫大</strong>。<br>• 人類無法發育為成蟲，真正的終宿主為<strong>鼠類</strong>。",
      ask: "請問這是哪一種線蟲？",
      answer: "肝毛線蟲",
      sci: "Capillaria hepatica",
      fields: [
        { l: "破題關鍵", v: "幼蟲在<span class='hi'>肝臟</span>引起肝腫大、終宿主為<span class='hi'>鼠</span>（原表治療：外科）" }
      ]
    },
    {
      id: "qz-n-15", sub: "tissue", qtype: "guess",
      question: "• <strong>台灣發現全世界第一個人體病例</strong>！因吃未熟的<strong>蝸牛／螺／蛞蝓 (IH1)</strong>、其污染的生菜，或蝦蟹／蛙 (IH2) 而感染。<br>• 終宿主為<strong>鼠肺動脈</strong>；在人體引發嗜酸性球性<strong>腦炎／腦膜炎</strong>與頸部僵硬，<strong>CSF 可找到 L5 幼蟲</strong>。<br>• 治療<strong>不建議殺蟲</strong>，首選為<strong>類固醇</strong>。",
      ask: "請問這是哪一種線蟲？",
      answer: "廣東住血線蟲",
      sci: "Angiostrongylus cantonensis",
      fields: [
        { l: "破題關鍵", v: "台灣首例、吃蝸螺蛞蝓/生菜/蝦蟹蛙、終宿主<span class='hi'>鼠肺動脈</span>、<span class='hi'>*腦炎/腦膜炎</span>、<span class='hi'>CSF 見 L5</span>" },
        { l: "治療", v: "<span class='hi'>類固醇</span>（降腦部發炎反應）", tx: true }
      ]
    },

    // ==================== 絲蟲類 ====================
    {
      id: "qz-n-16", sub: "filaria", qtype: "guess",
      question: "• 兩種由<strong>蚊子</strong>傳播、<strong>夜間</strong>出現於周邊血的淋巴絲蟲（成蟲在淋巴，症狀來自免疫反應）。<br>• 兩者微絲蟲皆<strong>有外鞘</strong>，但<strong>甲種無尾核</strong>（造成象皮病、陰囊水腫、乳糜尿、<strong>熱帶嗜酸性球增生症</strong>，曾流行金門澎湖），<strong>乙種有 2 顆尾核</strong>（象皮病多在膝蓋以下）。",
      ask: "請問甲、乙分別是哪兩種絲蟲？診斷與首選藥物為何？",
      answer: "*斑氏絲蟲 ＆ 馬來絲蟲",
      sci: "Wuchereria bancrofti & Brugia malayi",
      fields: [
        { l: "鑑別重點", v: "• <strong>斑氏</strong>：外鞘 O、尾核 X；熱帶家/瘧/斑蚊；象皮病、陰囊水腫、乳糜尿、<span class='hi'>*熱帶嗜酸性球增生症</span><br>• <strong>馬來</strong>：外鞘 O、尾核 <span class='hi'>2</span>；瘧/斑/曼蚊；膝蓋以下象皮病" },
        { l: "診斷與治療", v: "診斷：夜間抽血抹片、<span class='hi'>膜濾法</span>｜治療：<span class='hi'>*DEC</span>", tx: true },
        { l: "必背口訣", v: "［斑馬紋(斑氏/馬來蚊) 大象腿］", mn: true }
      ]
    },
    {
      id: "qz-n-17", sub: "filaria", qtype: "guess",
      question: "• 由<strong>虻（鹿蠅）</strong>傳播的皮下絲蟲，微絲蟲<strong>有外鞘、尾核不規則</strong>，呈現特殊的<strong>「日間週期性」</strong>。<br>• 典型症狀為皮膚暫時性水腫<strong>「卡拉巴腫 (Calabar swelling)」</strong>，成蟲偶會爬過結膜但<strong>不會失明</strong>。",
      ask: "請問這是哪一種絲蟲？首選治療為何？",
      answer: "羅阿 / 非洲眼蟲",
      sci: "Loa loa",
      fields: [
        { l: "破題關鍵", v: "IH <span class='hi'>虻</span>、外鞘 O、尾核不規則、<span class='hi'>日間</span>出沒血液、<span class='hi'>卡拉巴腫</span>、眼蟲病<span class='hi'>不會失明</span>" },
        { l: "診斷與治療", v: "抽血抹片、膜濾法｜治療：<span class='hi'>*DEC</span>", tx: true },
        { l: "必背口訣", v: "［羅敏(羅虻) 唱卡拉 OK 唱到眼睛有蟲］", mn: true }
      ]
    },
    {
      id: "qz-n-18", sub: "filaria", qtype: "guess",
      question: "• 由<strong>蚋（黑蠅）</strong>傳播，微絲蟲<strong>無外鞘、無尾核</strong>，存在於<strong>皮膚（非血液）</strong>且無週期性。<br>• 引起會導致失明的<strong>「河盲病 (river blindness)」</strong>與皮膚<strong>「豹皮花紋」</strong>。<br>• 診斷可用裂隙燈 <strong>Slit-lamp</strong> 看幼蟲，或做 <strong>Mazzotti test</strong>。",
      ask: "請問這是哪一種絲蟲？原表首選藥物為何？",
      answer: "*蟠尾絲蟲",
      sci: "Onchocerca volvulus",
      fields: [
        { l: "破題關鍵", v: "IH <span class='hi'>蚋</span>、外鞘 X、尾核 X、幼蟲在皮膚、<span class='hi'>河盲病（會失明）</span>、<span class='hi'>豹皮花紋</span>、<span class='hi'>Slit-lamp / Mazzotti test</span>" },
        { l: "治療", v: "原表：<span class='hi'>*DEC</span>（臨床亦常用 Ivermectin）", tx: true },
        { l: "必背口訣", v: "［瑞璠(蚋蟠) 披豹皮，掉進河裡失明］", mn: true }
      ]
    },
    {
      id: "qz-n-19", sub: "filaria", qtype: "guess",
      question: "• 由<strong>蚊子</strong>傳播，終宿主為<strong>狗的心臟</strong>（人體無成蟲），微絲蟲無外鞘、無尾核。<br>• 人類被叮後幼蟲停留在肺血管死亡，X 光呈現極具代表性的<strong>「錢幣狀肺結節 (coin lesion)」</strong>（常被誤認肺癌）。",
      ask: "請問這是哪一種絲蟲？診斷與口訣為何？",
      answer: "犬心絲蟲",
      sci: "Dirofilaria immitis",
      fields: [
        { l: "破題關鍵", v: "IH 蚊、終宿主<span class='hi'>狗心</span>、<span class='hi'>*錢幣狀肺結節</span>、結節切片診斷（原表治療：*DEC）" },
        { l: "必背口訣", v: "［欣韋(心蚊) 賺錢卻得肺結節］", mn: true }
      ]
    }
  ]
);
