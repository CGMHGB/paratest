window.registerQuizUnit(
  {
    id: "protozoa",
    name: "原蟲類",
    en: "Protozoa",
    icon: "🦠",
    color: "#7C3AED",
    subs: [
      { id: "amoeba", name: "纖毛蟲與阿米巴", color: "#7C3AED" },
      { id: "flagellate", name: "鞭毛蟲與錐蟲", color: "#9333EA" },
      { id: "malaria", name: "瘧原蟲", color: "#C026D3" },
      { id: "sporozoa", name: "弓型蟲與腸道胞子蟲", color: "#6D28D9" }
    ]
  },
  [
    // ==================== 纖毛蟲與阿米巴 ====================
    {
      id: "qz-p-1", sub: "amoeba", qtype: "guess",
      question: "• <strong>腸道體型最大的原蟲</strong>，也是唯一會感染人類的纖毛蟲。<br>• 食入囊體後在大腸變成具 <strong>2 核（大核＋小核）</strong>的營養體。<br>• 入侵大腸黏膜引起類似痢疾阿米巴的<strong>下痢、赤痢</strong>，但治療<strong>不用 Metronidazole</strong>，而是用某類廣效抗生素！",
      ask: "請問這是哪一種原蟲？首選治療藥物為何？",
      answer: "大腸纖毛蟲",
      sci: "Balantidium coli",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>腸道最大原蟲</span>、食入囊體 → 大腸營養體 (<span class='hi'>2 核</span>)、下痢/赤痢、糞便找營養體" },
        { l: "治療", v: "<span class='hi'>TC (tetracycline)</span>", tx: true }
      ]
    },
    {
      id: "qz-p-2", sub: "amoeba", qtype: "guess",
      question: "• 食入 <strong>4 核囊體（&gt;100 個）</strong>感染，類染色體 (RNA) 呈<strong>香腸型</strong>；大腸內營養體 1 核且會<strong>「吞噬 RBC」</strong>。<br>• 腸道造成<strong>燒杯狀潰瘍 (flask-shaped ulcer)</strong> 與誤認惡性腫瘤的腫塊；腸外最常造成<strong>右葉肝膿瘍</strong>。",
      ask: "請問這是哪一種原蟲？首選治療與阿米巴分類三大依據為何？",
      answer: "*痢疾阿米巴",
      sci: "Entamoeba histolytica",
      fields: [
        { l: "破題關鍵", v: "囊體 <span class='hi'>4 核</span>、類染色體<span class='hi'>香腸型</span>、營養體<span class='hi'>吞 RBC</span>、<span class='hi'>燒杯狀潰瘍</span>、阿米巴瘤、(右)肝膿瘍" },
        { l: "分類依據與治療", v: "分類三依據：(1) 大小 (2) 核形態 (3) 類染色體有無及型態｜治療：<span class='hi'>MNZ (metronidazole)</span>", tx: true }
      ]
    },
    {
      id: "qz-p-3", sub: "amoeba", qtype: "key",
      question: "• 無致病性阿米巴考點全靠「<strong>囊體核數</strong>」區分：<br>① 哪三種<strong>沒有囊體</strong>（含口腔親吻傳染那種）？<br>② 哪一種<strong>囊體 1 核</strong>且有大型肝醣泡？<br>③ 哪三種<strong>囊體 4 核</strong>（與痢疾阿米巴一樣，但不吞 RBC）？<br>④ 哪一種<strong>囊體 8 核</strong>？",
      ask: "請逐一回答 0 / 1 / 4 / 8 核代表蟲名，並背出三句必背口訣！",
      answer: "無致病性阿米巴類群（0 / 1 / 4 / 8 核總整理）",
      sci: "Non-pathogenic Amoebas",
      fields: [
        { l: "核數配對", v: "• <strong>無囊體</strong>：人芽囊原蟲、雙核阿米巴、齒齦阿米巴（親吻/共用餐具→口腔）<br>• <strong>1 核</strong>：<span class='hi'>嗜碘阿米巴</span>（大型肝醣泡）、波列基阿米巴<br>• <strong>4 核（不吞 RBC）</strong>：<span class='hi'>相異 E. dispar、哈氏 E. hartmanni、微小 Endolimax nana</span><br>• <strong>8 核</strong>：<span class='hi'>大腸阿米巴 E. coli</span>（類染色體兩端不規則）" },
        { l: "必背三大口訣", v: "［兩顆(雙核)牙齒(齒齦)都沒有(囊體)；口腔/陰道/腸道(滴蟲)也都沒有(囊體)］<br>［相看一眼(相異)立即(痢疾)哈哈(哈氏)笑(微小)就 4(核)我們］<br>［一(核)點(碘)在八(核)大(腸)綜合台］", mn: true }
      ]
    },
    {
      id: "qz-p-4", sub: "amoeba", qtype: "guess",
      question: "• 健康的<strong>年輕人</strong>去溫暖淡水<strong>游泳</strong>時，從鼻腔吸入營養體（阿米巴期或鞭毛期皆具感染性）。<br>• 蟲體沿著<strong>嗅神經</strong>直衝腦部（初期有<strong>嗅覺障礙</strong>），引發急性化膿性 <strong>PAM（初級阿米巴腦膜腦炎）</strong>，一週內發病、未治療 3–6 天死亡。",
      ask: "請問這是哪一種自營阿米巴？診斷與首選藥物為何？",
      answer: "*福氏內格里阿米巴",
      sci: "Naegleria fowleri",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>年輕人、游泳吸入營養體</span>、沿嗅神經 (<span class='hi'>嗅覺障礙</span>)、急性化膿性 <span class='hi'>PAM</span>、CSF 診斷" },
        { l: "治療與口訣", v: "治療：<span class='hi'>ATB (amphotericin B)</span>｜口訣：［年輕人浮(福)在水上游泳會得腦膜炎］", tx: true }
      ]
    },
    {
      id: "qz-p-5", sub: "amoeba", qtype: "guess",
      question: "• 好發於<strong>抵抗力弱者</strong>或配戴<strong>隱形眼鏡</strong>不當者（可經眼睛、吸入或皮膚傷口進入營養體或囊體）。<br>• 典型造成三大病變：<strong>(1) 角膜炎　(2) 慢性次級肉芽腫性腦炎 (GAE)　(3) 皮膚潰爛</strong>。",
      ask: "請問這是哪一種自營阿米巴？診斷與藥物為何？",
      answer: "*棘阿米巴",
      sci: "Acanthamoeba",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>隱形眼鏡</span>、抵抗力弱、角膜炎 ＋ 慢性 <span class='hi'>GAE</span> ＋ <span class='hi'>皮膚潰爛</span>" },
        { l: "診斷・治療・口訣", v: "角膜刮除/CSF/切片｜治療：<span class='hi'>ATB</span>｜口訣：［急(棘)著帶隱形眼鏡會得角膜炎、腦炎、皮膚潰爛］", tx: true }
      ]
    },

    // ==================== 鞭毛蟲與錐蟲 ====================
    {
      id: "qz-p-6", sub: "flagellate", qtype: "guess",
      question: "• 由夜間吸血的<strong>白蛉 (Sandfly)</strong> 叮咬注入<strong>前鞭毛體</strong>，進入人體<strong>巨噬細胞</strong>內變成<strong>無鞭毛體</strong>分裂生殖。<br>• 分四大臨床型：① 內臟型<strong>黑熱病 (Kalar-azar)</strong>＋肝脾腫大＋皮膚變深＋PKDL ② 舊世界皮膚型<strong>東方癤</strong> ③ 黏膜型 <strong>Espundia</strong> ④ 侵蝕耳軟骨的<strong>採膠工瘍 (Chiclero ulcer)</strong>。",
      ask: "請問這是哪一類原蟲？①～④ 對應哪四種？診斷與首選藥物為何？",
      answer: "利什曼原蟲（杜氏 / 熱帶 / 巴西 / 墨西哥）",
      sci: "Leishmania donovani / tropica / braziliensis / mexicana",
      fields: [
        { l: "四種配對", v: "• ① <strong>*杜氏 donovani</strong>：<span class='hi'>*黑熱病</span>（骨髓/脾穿刺）<br>• ② <strong>熱帶 tropica</strong>：<span class='hi'>東方癤</span>（wet: major / dry: tropica）<br>• ③ <strong>巴西 braziliensis</strong>：黏膜型 <span class='hi'>Espundia</span><br>• ④ <strong>墨西哥 mexicana</strong>：<span class='hi'>採膠工瘍</span>（侵蝕耳軟骨）（皮膚/黏膜型：Montenegro's test、切片）" },
        { l: "共通治療", v: "<span class='hi'>SSG (葡萄糖酸鈉銻)、MF (Miltefosine 口服)</span>", tx: true },
        { l: "必背口訣", v: "［利百代是前無古人的巨擘］｜［黑人肚裡有內臟，泥巴，木耳］", mn: true }
      ]
    },
    {
      id: "qz-p-7", sub: "flagellate", qtype: "guess",
      question: "• 由白天吸血的<strong>嗤嗤蠅 (Tsetse fly)</strong> 叮咬，於血液淋巴中行<strong>胞外寄生</strong>（靠<strong>變異性表面醣蛋白</strong>逃避免疫）。<br>• 典型進程：叮咬處下疳 → <strong>後頸淋巴腫 (Winterbottom sign)</strong> → 感覺遲鈍 (<strong>Kerandel sign</strong>) → <strong>睡眠症</strong>致死。<br>• 分為<strong>慢性（數年）</strong>與<strong>急性（3–9 個月死亡）</strong>兩種亞種。",
      ask: "請問這是哪一種錐蟲？西非與東非亞種各叫什麼？治療藥物為何？",
      answer: "非洲錐蟲（西非甘比亞 ＆ 東非羅德西亞）",
      sci: "Trypanosoma brucei gambiense & rhodesiense",
      fields: [
        { l: "破題關鍵", v: "嗤嗤蠅(日)、胞外錐鞭毛體、<span class='hi'>Winterbottom sign</span>、<span class='hi'>Kerandel sign</span>、睡眠症；西非甘比亞(慢) vs 東非羅德西亞(急)" },
        { l: "診斷・治療・口訣", v: "血/淋巴/CSF｜治療：<span class='hi'>SM (suramin)、MLS (melarsoprol)</span>｜口訣：［康熙冬天頸部腫、愛睡覺，住羅東是個吃貨］", tx: true }
      ]
    },
    {
      id: "qz-p-8", sub: "flagellate", qtype: "guess",
      question: "• 由夜間吸血的<strong>錐鼻蟲 (Kissing bug)</strong> 傳播，於人體細胞內以<strong>無鞭毛體行胞內寄生</strong>。<br>• 急性期出現 chagoma 與單側眼瞼水腫 <strong>Romana's sign</strong>；慢性期造成致命的<strong>心肌病變（心臟病）</strong>與<strong>巨結腸症</strong>。<br>• 特殊診斷法為<strong>動物異體接種 (Xenodiagnosis)</strong>。",
      ask: "請問這是哪一種錐蟲？所引起的疾病名與首選藥物為何？",
      answer: "*南美 / 克氏錐蟲（Chagas disease）",
      sci: "Trypanosoma cruzi",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>錐鼻蟲</span>、胞內寄生、急性 <span class='hi'>Romana's sign</span>、慢性<span class='hi'>*心臟病、巨結腸症</span>、<span class='hi'>Xenodiagnosis</span>" },
        { l: "治療與口訣", v: "治療：<span class='hi'>NFT (Nifurtimox)</span>｜口訣：［查克是古錐的美男，不幸揉了眼腫，得了心臟病/腸胃不適］", tx: true }
      ]
    },
    {
      id: "qz-p-9", sub: "flagellate", qtype: "guess",
      question: "• 食入 <strong>4 核囊體</strong>感染，在小腸變成具有 <strong>2 核、4 對鞭毛</strong>且呈經典<strong>「落葉運動」</strong>的營養體。<br>• 臨床最典型症狀為<strong>脂肪便 (steatorrhea)</strong>、低蛋白血症與膽囊炎。<br>• 水質消毒考點：<strong>煮沸與碘液有效，但過濾與加氯無效</strong>！",
      ask: "請問這是哪一種原蟲？首選治療藥物為何？",
      answer: "*梨形鞭毛蟲",
      sci: "Giardia lamblia",
      fields: [
        { l: "破題關鍵", v: "4 核囊體、2 核 4 對鞭毛、落葉運動、<span class='hi'>脂肪便</span>、<span class='hi'>過濾 &amp; 氯無效</span>" },
        { l: "治療", v: "<span class='hi'>MNZ (metronidazole)</span>", tx: true }
      ]
    },
    {
      id: "qz-p-10", sub: "flagellate", qtype: "guess",
      question: "• 人類為唯一宿主，<strong>沒有囊體期</strong>，靠性接觸直接傳播具波動膜的營養體。<br>• 女性出現搔癢及<strong>黃綠色、惡臭、泡沫狀分泌物</strong>，並會增加感染 HIV 的機率。",
      ask: "請問這是哪一種原蟲？首選治療為何？哪三種滴蟲皆無囊體？",
      answer: "陰道毛滴蟲",
      sci: "Trichomonas vaginalis",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>無囊體</span>、性接觸、黃綠色惡臭泡沫狀分泌物；口腔 tenax / 腸道 hominis / 陰道滴蟲皆無囊體（麥氏唇鞭毛蟲有囊體）" },
        { l: "治療", v: "<span class='hi'>MNZ (metronidazole)</span>", tx: true }
      ]
    },

    // ==================== 瘧原蟲 ====================
    {
      id: "qz-p-11", sub: "malaria", qtype: "key",
      question: "• 每年造成全球最多人死亡的寄生蟲病，WHO 於 <strong>1965 年</strong>宣布台灣非疫區，屬<strong>週期繁殖型傳播</strong>。<br>• 瘧蚊叮人注入<strong>什麼期（感染型）</strong>？哪兩種瘧原蟲會在肝臟形成<strong>隱眠小體 (hypnozoites)</strong> 導致復發？瘧蚊胃內受精形成什麼？巨脾病是哪種免疫球蛋白上升？",
      ask: "請完整答出上述瘧原蟲總論四個核心考點！",
      answer: "*瘧原蟲總論（感染型・隱眠小體・動合子・IgM）",
      sci: "Plasmodium General Life Cycle & Pathogenesis",
      fields: [
        { l: "四大必考解答", v: "• 感染型：<span class='hi'>胞子體 (sporozoite)</span>（人類為 IH、瘧蚊為 RH/FH）<br>• 肝臟<span class='hi'>隱眠小體 (hypnozoites)</span>：僅<span class='hi'>間日瘧 ＆ 卵形瘧</span>會復發<br>• 蚊胃內受精形成：<span class='hi'>動合子 (ookinete)</span> → 卵囊體 → 胞子體<br>• 熱帶巨脾病：<span class='hi'>IgM↑</span>（發作三部曲：惡寒→發燒→發汗）" }
      ]
    },
    {
      id: "qz-p-12", sub: "malaria", qtype: "guess",
      question: "• 分佈於熱帶、致死率最高的瘧原蟲，對 RBC <strong>老少通吃</strong>。<br>• 血片可見細環型、<strong>雙／三重感染</strong>、偶見<strong>茂氏小點 (Maurer's dots)</strong>，以及極具鑑別力的<strong>「新月型配子體」</strong>。<br>• 併發症包括大量溶血致<strong>黑水熱 (blackwater fever)</strong> 與<strong>腦性瘧</strong>；鐮刀型貧血與 G6PD 缺乏者具抗性。",
      ask: "請問這是哪一種瘧原蟲？抗氯奎因時的治療組合為何？",
      answer: "*惡性瘧",
      sci: "Plasmodium falciparum",
      fields: [
        { l: "破題關鍵", v: "老少通吃、雙三重感染、茂氏小點、<span class='hi'>新月型配子</span>、<span class='hi'>黑水熱</span>、<span class='hi'>腦性瘧</span>、抗性：<span class='hi'>鐮刀型貧血/G6PD</span>" },
        { l: "治療（預防：前1週~離後6週）", v: "感性：氯奎因（副作用<span class='hi'>低血糖</span>）<br>抗性：quinine + doxycycline；mefloquine + 青蒿素 artemisinin；malarone (atovaquone + proguanil)", tx: true }
      ]
    },
    {
      id: "qz-p-13", sub: "malaria", qtype: "key",
      question: "• 請區分其餘三種瘧原蟲與孕婦用藥：<br>① 哪兩種愛感染<strong>年輕大 RBC</strong>、具<strong>薛氏小點 (Shüffner's dots)</strong>、會<strong>復發</strong>（西非人無 <strong>Duffy 抗原</strong>對其中一種有抗性）？清除肝臟隱眠小體要加什麼藥？<br>② 哪一種為<strong>四日瘧（燒 1 休 3）</strong>、愛老小 RBC、呈<strong>帶狀</strong>、具<strong>齊氏小點</strong>且會引發<strong>腎病症候群</strong>？<br>③ 孕婦<strong>安全 vs 禁用</strong>的抗瘧藥各是誰？",
      ask: "請完整答出 ①～③ 的瘧原蟲分類與孕婦用藥安全表！",
      answer: "間日瘧・卵形瘧・三日瘧 ＆ 孕婦抗瘧用藥",
      sci: "P. vivax / P. ovale / P. malariae & Pregnancy Safety",
      fields: [
        { l: "三種瘧原蟲對照", v: "• <strong>間日 vivax ＆ 卵形 ovale</strong>：年輕大 RBC、薛氏小點、<span class='hi'>會再發(隱眠小體)</span>；間日(粗環→阿米巴，西非無 Duffy 抗性)；卵形(卵圓鋸齒)；治療：氯奎因 ＋ <span class='hi'>Primaquine</span>(殺肝隱眠小體/配子)<br>• <strong>三日 malariae</strong>：四日瘧、<span class='hi'>腎病症候群</span>、老小 RBC、齊氏小點、粗環→帶狀、無氯奎因抗藥" },
        { l: "孕婦安全 vs 禁用（必考！）", v: "• <strong>安全</strong>：<span class='hi'>氯奎因/奎寧/美爾奎寧、Fansidar (SDX+PMT)、Proguanil</span><br>• <strong>禁用</strong>：<span class='hi'>Doxycycline、青蒿素 artemisinin</span>（青蒿素殺血裂殖體優於奎寧、抗腦性瘧，但高再發且胎兒毒性）", tx: true }
      ]
    },

    // ==================== 弓型蟲與腸道胞子蟲 ====================
    {
      id: "qz-p-14", sub: "sporozoa", qtype: "guess",
      question: "• <strong>貓是唯一保蟲宿主 (RH)</strong>，人類食入貓糞卵囊或未熟豬肉假囊後在<strong>巨噬細胞內增生</strong>。<br>• 正常人多無症狀或似傳染性單核球增生；<strong>AIDS 病人</strong>致壞死性腦炎；<strong>懷孕第 1 孕期 (1–3 週)</strong> 感染胎兒最嚴重，致<strong>水腦症、腦脊髓炎、視網膜脈絡膜炎</strong>。",
      ask: "請問這是哪一種胞子蟲？首選治療藥物為何？（另附：AIDS 肺炎那種原被歸原蟲的真菌是誰？）",
      answer: "剛地弓型蟲（附：卡式肺囊蟲）",
      sci: "Toxoplasma gondii (& Pneumocystis jirovecii)",
      fields: [
        { l: "破題關鍵", v: "<span class='hi'>*貓為唯一 RH</span>、巨噬細胞增生、AIDS 壞死性腦炎、孕期 1–3 週<span class='hi'>水腦症</span>、視網膜脈絡膜炎" },
        { l: "治療與補充", v: "組織切片診斷｜治療：<span class='hi'>磺胺類</span> (SMX-TMP、SDX-PMT)、Clindamycin、Spiramycin<br>ps. ［真菌］<strong>卡式肺囊蟲</strong> <em>P. jirovecii</em>：吸入囊體致 AIDS 肺炎", tx: true }
      ]
    },
    {
      id: "qz-p-15", sub: "sporozoa", qtype: "key",
      question: "• 五種常見於 AIDS 慢性腹瀉的胞子蟲快速鑑別：<br>① 哪一種<strong>新鮮糞便即「有」感染性</strong>、會<strong>自體感染</strong>、<strong>加氯無效</strong>，用 <strong>NZX</strong> 治療？<br>② 哪一種<strong>卵囊體積最大</strong>、modified acid-fast 染色、用磺胺治療？<br>③ 哪一種吃<strong>生肉（緩殖子）</strong>感染，用 ABZ？<br>④ 哪一種其實是真菌，泡溫泉／游泳還會引起<strong>角膜炎</strong>？",
      ask: "請依序答出 ①～④（及另一種用磺胺的環狀胞子蟲）！",
      answer: "腸道胞子蟲（隱 / 貝氏 / 環 / 肉）＆ 微胞子蟲",
      sci: "Cryptosporidium / Cystoisospora / Cyclospora / Sarcocystis / Microsporidium",
      fields: [
        { l: "五大胞子蟲配對", v: "• ① <strong>*隱胞子蟲 Cryptosporidium</strong>：<span class='hi'>*新鮮糞便有感染性</span>、<span class='hi'>自體感染、氯無效</span>、膽道/呼吸道 → <span class='hi'>NZX</span><br>• ② <strong>貝氏等胞子蟲 Cystoisospora belli</strong>：<span class='hi'>卵囊體積最大</span>、modified acid-fast → 磺胺<br>• <strong>環胞子蟲 Cyclospora</strong>：新鮮糞無感染性 → 磺胺<br>• ③ <strong>肉胞子蟲 Sarcocystis</strong>：吃生肉緩殖子 → ABZ<br>• ④ <strong>［真菌］微胞子蟲 Microsporidium</strong>：AIDS 腹瀉、泡溫泉/游泳致<span class='hi'>角膜炎</span> → ABZ", tx: true }
      ]
    }
  ]
);
