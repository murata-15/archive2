// Source: attached archive brief; all 30 product records are retained.
const PRODUCTS = [
  {
    "id": 1,
    "name": "メンソレータム 薬用リップスティック",
    "shortName": "メンソレータム 薬用",
    "brand": "ロート製薬",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://jp.rohto.com/mentholatumlip/stick/",
    "imagePath": "assets/images/lip_01.png",
    "colors": {
      "primary": "#1f7a4c",
      "secondary": "#ffffff",
      "accent": "#0e4d2d"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "ドラッグストアやコンビニで安価に購入でき、2本パックも流通する圧倒的な手軽さがある。緑色のパッケージとナースのロゴは日本での知名度が極めて高く、定番の売れ筋として長年愛用者が多い。",
    "prejudice": "「ポケットやカバンの底でホコリまみれになっていても気にせず使われる」「使い切る前に洗濯機で回しがち」という雑な扱いの象徴として語られやすい。安価ゆえに「衛生面を意識する対象ですらない日常消耗品」になりやすい。",
    "keywords": [
      "ポケット",
      "ホコリ",
      "洗濯機",
      "消耗品",
      "雑"
    ]
  },
  {
    "id": 2,
    "name": "メンターム 薬用スティック レギュラー",
    "shortName": "メンターム 薬用",
    "brand": "近江兄弟社",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.omibh.co.jp/products/lipcare/stick-regular.html",
    "imagePath": "assets/images/lip_02.png",
    "colors": {
      "primary": "#2d8659",
      "secondary": "#f4f7f2",
      "accent": "#165736"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": false
    },
    "reason": "ドラッグストアの特売で最も安く並びやすい定番品の一つで、手軽さが際立つ。緑色のパッケージと名前は広く知られている。",
    "prejudice": "「メンソレータムの偽物・ジェネリック」と誤解されがち。価格が安すぎるあまり「失くしても痛くないから何本も買って家のあちこちに放置し、いつの購入品か分からないまま翌年も使っている」という声が多い。",
    "keywords": [
      "ジェネリック",
      "放置",
      "翌年",
      "安い",
      "失くす"
    ]
  },
  {
    "id": 3,
    "name": "ニベア モイスチャーリップ 無香料",
    "shortName": "ニベア モイスチャー",
    "brand": "ニベア花王",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.nivea.co.jp/products/moisture-49013017394450052.html",
    "imagePath": "assets/images/lip_03.png",
    "colors": {
      "primary": "#0032a0",
      "secondary": "#ffffff",
      "accent": "#4da6ff"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "300〜400円前後で買える手軽さと、ニベアブランドの知名度・定番人気を兼ね備える。医薬部外品で無香料・ノンメントールのため世代を問わず使われている。",
    "prejudice": "「とりあえず迷ったらこれを買う無難の極み」「学生の筆箱に高確率で入っている」。クセがない反面、日常に溶け込みすぎて「食後に唇を拭いてから塗る」といった衛生意識が抜け落ちやすい。",
    "keywords": [
      "無難",
      "筆箱",
      "学生",
      "食後",
      "無意識"
    ]
  },
  {
    "id": 4,
    "name": "ニベア ディープモイスチャーリップ",
    "shortName": "ニベア ディープ",
    "brand": "ニベア花王",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.nivea.co.jp/highlights/lip-deep-moisture",
    "imagePath": "assets/images/lip_04.png",
    "colors": {
      "primary": "#0b2e78",
      "secondary": "#d9b35b",
      "accent": "#f2e5bd"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "500円前後で買える手軽さながら、はちみつやアミノ酸系保水成分、2種の有効成分を配合した医薬部外品で保湿力の検証評価も高い。ドラッグストアの顔とも言える知名度と愛用者数を誇る。",
    "prejudice": "「プチプラ界の優等生」「これを使っていれば唇ケアをちゃんとしている感が出る」。柔らかい質感ゆえに、繰り出しすぎたり雑に塗ったりすると容器のフチにクリームが溜まり、「ちょっと汚く見えやすい」という意見もある。",
    "keywords": [
      "優等生",
      "柔らかい",
      "フチ",
      "汚く見える",
      "高保湿"
    ]
  },
  {
    "id": 5,
    "name": "メンソレータム メルティクリームリップ",
    "shortName": "メルティクリームリップ",
    "brand": "ロート製薬",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://jp.rohto.com/meltycreamlip/",
    "imagePath": "assets/images/lip_05.png",
    "colors": {
      "primary": "#f5e6c8",
      "secondary": "#ffffff",
      "accent": "#c9963b"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "400〜500円台で買える手軽さに加え、唇や空気中の水分と反応してとろける独自技術による高保湿が支持されている。限定フレーバーも多くSNSで話題になりやすい人気定番品。",
    "prejudice": "「美味しそうな香り（ミルクバニラや抹茶など）がするので、唇に塗るものなのに食べ物感覚で舐めてしまいがち」。また、非常に柔らかいため夏場やポケットの中で溶けてドロドロになり、衛生面や見た目が崩れやすいという声がある。",
    "keywords": [
      "舐める",
      "食べ物",
      "香り",
      "溶ける",
      "ポケット"
    ]
  },
  {
    "id": 6,
    "name": "メンソレータム ウォーターリップ",
    "shortName": "ウォーターリップ",
    "brand": "ロート製薬",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://jp.rohto.com/waterlip/",
    "imagePath": "assets/images/lip_06.png",
    "colors": {
      "primary": "#5bc0eb",
      "secondary": "#ffffff",
      "accent": "#1e88e5"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": false
    },
    "reason": "200〜300円台で手に入る圧倒的なコスパの良さと、水色の爽やかなパッケージによる高い認知度がある。",
    "prejudice": "「中高生が最初に自分のお小遣いで買うリップ」「保湿力は弱いが、みずみずしくて安いから何回も塗り直して消費する用」。頻繁に直塗りする前提のため、雑菌や皮脂の付着を気にしている人は少ない印象を持たれがち。",
    "keywords": [
      "中高生",
      "直塗り",
      "雑菌",
      "皮脂",
      "コスパ"
    ]
  },
  {
    "id": 7,
    "name": "メンソレータム リップフォンデュ",
    "shortName": "リップフォンデュ",
    "brand": "ロート製薬",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://jp.rohto.com/lipfondue/",
    "imagePath": "assets/images/lip_07.png",
    "colors": {
      "primary": "#f29cb8",
      "secondary": "#fff0f5",
      "accent": "#d81b60"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "600〜700円前後で買え、美容液オイルが唇をラッピングするような厚膜のツヤと保湿感で根強いファンを持つ。",
    "prejudice": "「一度繰り出すと二度と戻らない容器」が有名。粘度が高く糸を引くほど柔らかいため、「塗るたびに先端とキャップの内側がベタベタになり、ホコリや髪の毛がくっついて不衛生に見えやすい」というリアルな悩みがよく語られる。",
    "keywords": [
      "ベタベタ",
      "ホコリ",
      "髪の毛",
      "戻らない",
      "不衛生"
    ]
  },
  {
    "id": 8,
    "name": "DHC 薬用リップクリーム",
    "shortName": "DHC 薬用リップ",
    "brand": "DHC",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.dhc.co.jp/goods/13.html",
    "imagePath": "assets/images/lip_08.png",
    "colors": {
      "primary": "#f4c2c2",
      "secondary": "#f8f4f0",
      "accent": "#b08d57"
    },
    "criteria": {
      "hygienic": false,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "1999年発売の超ロングセラーで、オリーブバージンオイル配合の保湿力と知名度は抜群。キャラクターコラボも多く、年代を問わず愛用者が多い。",
    "prejudice": "「細身で少し大人っぽいイメージだが、使い続けると独特の油臭さ（原料の酸化臭）が気になって『これ古くなって腐ってない？』と疑われがち」。香りが変わったタイミングで初めて衛生面や使用期限を意識する人が多い代表的なリップ。",
    "keywords": [
      "酸化臭",
      "油臭さ",
      "使用期限",
      "腐る",
      "ロングセラー"
    ]
  },
  {
    "id": 9,
    "name": "ニベア リッチケア＆カラーリップ",
    "shortName": "ニベア リッチケア&カラー",
    "brand": "ニベア花王",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.nivea.co.jp/highlights/lip-rich-care-and-color",
    "imagePath": "assets/images/lip_09.png",
    "colors": {
      "primary": "#c62828",
      "secondary": "#ffffff",
      "accent": "#e57373"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "ドラッグストアで気軽に買える色付きリップの代表格であり、美容オイル配合の塗り心地と豊富なカラー展開で非常に人気が高い。",
    "prejudice": "「校則が厳しい学生や、メイクを手抜きしたい日の味方」。口紅ほど厳重に扱われない一方、色が付くため「食後にそのまま塗り直すと食べかすや油分がスティック表面に混ざって色が濁るのが目に見えて気になる」という衛生面の気づきが起こりやすい。",
    "keywords": [
      "色付き",
      "食後",
      "食べかす",
      "油分",
      "学生"
    ]
  },
  {
    "id": 10,
    "name": "ケイト パーソナルリップクリーム",
    "shortName": "KATE パーソナルリップ",
    "brand": "カネボウ化粧品",
    "shape": "スティック",
    "category": "定番・プチプラ",
    "officialUrl": "https://www.kao-kirei.com/ja/item/kbb/kate/4973167937440/",
    "imagePath": "assets/images/lip_10.png",
    "colors": {
      "primary": "#212121",
      "secondary": "#424242",
      "accent": "#d32f2f"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "税込550円という手頃さと、KATEブランドの知名度、パーソナルカラーに合わせやすい血色感でリピーターが多い。",
    "prejudice": "「リップクリームと口紅の中間」「メンズが血色補正のためにこっそり買うこともある」。黒いシャープなパッケージのおかげで、プチプラでも生活感が出にくく、人前で塗り直しても恥ずかしくない・清潔感があると思われやすい。",
    "keywords": [
      "黒い",
      "清潔感",
      "血色",
      "生活感",
      "人前"
    ]
  },
  {
    "id": 11,
    "name": "モアリップ",
    "shortName": "モアリップ",
    "brand": "資生堂薬品",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.shiseido.co.jp/moilip/",
    "imagePath": "assets/images/lip_11.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#f5f5f5",
      "accent": "#d32f2f"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "口唇炎・口角炎を治療する第3類医薬品で、効果への信頼が圧倒的に高い。チューブ先端を拭き取れる形状と「薬」というパッケージが清潔な印象を与え、知名度・人気ともにトップクラス。",
    "prejudice": "「唇が完全に終わった時の最終兵器」「薬だから清潔で安全そう」。一方で「症状が治った後にポーチの奥で放置され、1〜2年後にまた荒れた時にそのまま使い回されがち」という、医薬品ゆえの長期放置あるあるがある。",
    "keywords": [
      "最終兵器",
      "医薬品",
      "放置",
      "使い回し",
      "清潔"
    ]
  },
  {
    "id": 12,
    "name": "メンソレータム メディカルリップnc",
    "shortName": "メディカルリップnc",
    "brand": "ロート製薬",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://jp.rohto.com/medicallip/m-lip_nc",
    "imagePath": "assets/images/lip_12.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#e8f0fe",
      "accent": "#1565c0"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": false
    },
    "reason": "唇のひび割れ・口角炎に効く第3類医薬品。チューブタイプで指を汚さずに使え、清涼成分無配合の医療系イメージから衛生的に見られやすい。",
    "prejudice": "「モアリップの隣に置いてあるライバル」「ドラッグストアで本気で唇が切れている人が駆け込みで買うやつ」。チューブ直塗りが便利だが、口角炎などの患部に直接当てた先端をティッシュで拭かずにキャップを閉める人も多く、衛生観念の個人差が出やすい。",
    "keywords": [
      "患部",
      "ティッシュ",
      "直塗り",
      "医薬品",
      "個人差"
    ]
  },
  {
    "id": 13,
    "name": "ユースキン メディカルリップ",
    "shortName": "ユースキン メディカル",
    "brand": "ユースキン製薬",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.yuskin.co.jp/products/series/series_04.html",
    "imagePath": "assets/images/lip_13.png",
    "colors": {
      "primary": "#ff9800",
      "secondary": "#ffffff",
      "accent": "#e65100"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": false
    },
    "reason": "ハンドクリームで有名なユースキンのリップケアシリーズ（旧リリップ）。治療用の医薬品タイプから予防用の医薬部外品まで揃い、製薬会社ならではの安心感と清潔感がある。",
    "prejudice": "「おばあちゃんの家や実家の薬箱に入っていそう」「クリームがビタミンB2由来の黄色なので、見た目にちょっとクセがあるが効き目だけはガチ」。ファッション性よりも治療・実用重視の真面目なイメージが強い。",
    "keywords": [
      "薬箱",
      "黄色",
      "実家",
      "治療",
      "実用"
    ]
  },
  {
    "id": 14,
    "name": "ベビーワセリンリップ",
    "shortName": "ベビーワセリンリップ",
    "brand": "健栄製薬",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.kenei-pharm.com/baby-waserinlip/",
    "imagePath": "assets/images/lip_14.png",
    "colors": {
      "primary": "#fff9c4",
      "secondary": "#ffffff",
      "accent": "#4fc3f7"
    },
    "criteria": {
      "hygienic": true,
      "affordable": true,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "200〜300円台で買える手軽さ、白色ワセリン100%・無添加で赤ちゃんから使える清潔・安全なイメージ、斜めカットチューブの使いやすさから、ランキング上位常連の知名度と人気を持つ。",
    "prejudice": "「『赤ちゃん用』と書いてあるだけで無条件に最も衛生的で安全そうに見える（ハロー効果）」。しかし内容量が10gと多いため全く減らず、「何年前のものか分からないまま使い続けがち」「冬になると硬くなって出てこない」という声も多い。",
    "keywords": [
      "赤ちゃん",
      "安全",
      "減らない",
      "放置",
      "無添加"
    ]
  },
  {
    "id": 15,
    "name": "キュレル リップケア クリーム",
    "shortName": "キュレル リップケア",
    "brand": "花王",
    "shape": "スティック",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.kao-kirei.com/ja/item/kbb/curel/4901301251589/",
    "imagePath": "assets/images/lip_15.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#e1f5fe",
      "accent": "#0288d1"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "乾燥性敏感肌向けブランドとしての知名度・人気が非常に高く、セラミド機能成分と消炎剤による高い保湿・荒れ防止効果がある。白と水色の清潔感あるパッケージと無香料・アルコールフリー処方により衛生的な印象が強い。",
    "prejudice": "「皮膚科が勧めていそう」「意識高めで清潔感のある人が持っているリップ」。1,000円近くするため安物より丁寧に扱われやすいが、柔らかいため出しすぎて折る人が続出する。",
    "keywords": [
      "皮膚科",
      "清潔感",
      "敏感肌",
      "丁寧",
      "折れる"
    ]
  },
  {
    "id": 16,
    "name": "ユリアージュ モイストリップ",
    "shortName": "ユリアージュ モイスト",
    "brand": "佐藤製薬",
    "shape": "スティック",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.uriage.st/products/lip_cream/",
    "imagePath": "assets/images/lip_16.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#e3f2fd",
      "accent": "#00acc1"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "比較検証メディア等でトップ評価を得ることが多い高保湿リップで、フランス温泉水由来のスキンケアブランドと製薬会社（佐藤製薬）の取り扱いによるクリーンな印象と高いリピート率がある。",
    "prejudice": "「リップオタクや美容マニアが行き着く正解」「ドラッグストアの棚の少し高い位置にあって、知っている人だけ買う通なアイテム」。清潔感のある白パッケージゆえに、キャップの汚れが目立つと急に気になって拭き取る人が多い。",
    "keywords": [
      "美容マニア",
      "白パッケージ",
      "拭き取る",
      "清潔感",
      "通"
    ]
  },
  {
    "id": 17,
    "name": "アベンヌ 薬用リップケア モイスト",
    "shortName": "アベンヌ 薬用リップ",
    "brand": "ピエール ファーブル ジャポン",
    "shape": "スティック",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.avene.co.jp/products/bpc/07/",
    "imagePath": "assets/images/lip_17.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#fff3e0",
      "accent": "#ef6c00"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": false
    },
    "reason": "温泉水スプレーで有名なアベンヌブランドの知名度と、コールドクリーム成分・2種の有効成分による高い保護力を持つ。敏感肌向け・低刺激処方の医療寄りイメージから清潔感が高い。",
    "prejudice": "「薬局のカウンセリングコーナーにありそうな高級感のある薬用リップ」「値段が1,200円超えなので、ポケットに直入れせずポーチにしまう丁寧な人が使っていそう」。",
    "keywords": [
      "ポーチ",
      "丁寧",
      "薬局",
      "高級感",
      "低刺激"
    ]
  },
  {
    "id": 18,
    "name": "ロコベースリペア リップクリーム",
    "shortName": "ロコベースリペア",
    "brand": "第一三共ヘルスケア",
    "shape": "スティック",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.daiichisankyo-hc.co.jp/site_locobase/product/lipcream/",
    "imagePath": "assets/images/lip_18.png",
    "colors": {
      "primary": "#fff176",
      "secondary": "#ffffff",
      "accent": "#1565c0"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": false,
      "popular": false
    },
    "reason": "製薬会社による低刺激・防腐剤無添加処方という極めて衛生的なイメージと、3種の肌脂質成分によるバリア機能サポートへの高い実感評価がある。",
    "prejudice": "「手荒れに悩む医療従事者や、本気で唇の皮むけに苦しんでいるガチ勢向け」「見た目が完全に薬局の専門ケア用品なので、色気はないが信頼感はMAX」。",
    "keywords": [
      "医療従事者",
      "防腐剤無添加",
      "ガチ勢",
      "信頼感",
      "専門"
    ]
  },
  {
    "id": 19,
    "name": "オバジ ダーマパワーX リップエッセンス",
    "shortName": "オバジ リップエッセンス",
    "brand": "ロート製薬",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://www.obagi.co.jp/derma-powerx/lip-essence/",
    "imagePath": "assets/images/lip_19.png",
    "colors": {
      "primary": "#f5f5f5",
      "secondary": "#e0e0e0",
      "accent": "#283593"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "コラーゲンやエラスチン等を配合した高機能リップ美容液で、口コミサイトの上位常連。チューブタイプかつドクターズコスメ風の端正なデザインで衛生的なイメージがある。",
    "prejudice": "「1,650円もする『唇の高級美容液』なので、外で雑に塗るのではなく、夜のスキンケアの最後に綺麗な唇へ塗るもの」。価格帯が上がることで、使う側の衛生意識も自然と高まる好例。",
    "keywords": [
      "高級",
      "美容液",
      "スキンケア",
      "綺麗な唇",
      "衛生意識"
    ]
  },
  {
    "id": 20,
    "name": "トリデン ソリッドイン セラミド リップエッセンス",
    "shortName": "トリデン リップエッセンス",
    "brand": "Torriden",
    "shape": "チューブ",
    "category": "医薬品・高機能",
    "officialUrl": "https://torriden.jp/products/no0018",
    "imagePath": "assets/images/lip_20.png",
    "colors": {
      "primary": "#fff59d",
      "secondary": "#fffde7",
      "accent": "#fbc02d"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "韓国コスメ発のセラミド配合リップ美容液としてSNSやバラエティショップで急拡大した人気商品。チューブで先端を拭いやすく、シンプルでクリーンなパステルイエローのデザインも清潔感がある。",
    "prejudice": "「Z世代のポーチの定番」「韓国のオリーブヤングでまとめ買いするやつ」。チューブ口に液が溜まりやすいが、見た目が可愛いので他のチューブ薬ほど生活感が出ず、オシャレアイテムとして扱われる。",
    "keywords": [
      "韓国コスメ",
      "Z世代",
      "ポーチ",
      "チューブ口",
      "オシャレ"
    ]
  },
  {
    "id": 21,
    "name": "キュレル リップケア バーム",
    "shortName": "キュレル リップバーム",
    "brand": "花王",
    "shape": "ジャー",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.kao-kirei.com/ja/item/kbb/curel/4901301364869/",
    "imagePath": "assets/images/lip_21.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#e1f5fe",
      "accent": "#0288d1"
    },
    "criteria": {
      "hygienic": false,
      "affordable": false,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "寝る前の「唇パック処方」による翌朝までの高保湿効果が高く評価され、ナイトケア用として人気が高い。",
    "prejudice": "「キュレルだから清潔そうに見えて、実はジャータイプなので指を直接突っ込むことに抵抗がある人も多い」。ただし「お風呂上がりの綺麗な手で、寝る前に部屋で使う専用だからギリギリ衛生的に許容できる」という独自の線引きが生まれやすい。",
    "keywords": [
      "指塗り",
      "抵抗",
      "お風呂上がり",
      "許容",
      "寝る前"
    ]
  },
  {
    "id": 22,
    "name": "ニベア ディープモイスチャー ナイトプロテクト",
    "shortName": "ニベア ナイトプロテクト",
    "brand": "ニベア花王",
    "shape": "ジャー",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.nivea.co.jp/products/balm-49013013708390052.html",
    "imagePath": "assets/images/lip_22.png",
    "colors": {
      "primary": "#102a71",
      "secondary": "#d4af37",
      "accent": "#ffffff"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "500〜600円前後で買える手軽さで、就寝中の乾燥を防ぐ濃厚バームとして愛用者が多い。",
    "prejudice": "「指で直接すくうので、爪が長いと爪の間に入り込んで不衛生になりそう」「蓋を開けている間に部屋のホコリや糸くずが表面に張り付きがち」。それでも保湿力とコスパのために衛生面のモヤモヤを許容して使う人が多い。",
    "keywords": [
      "指塗り",
      "爪",
      "ホコリ",
      "糸くず",
      "許容"
    ]
  },
  {
    "id": 23,
    "name": "ヴァセリン リップ オリジナル",
    "shortName": "ヴァセリン リップ",
    "brand": "ユニリーバ・ジャパン",
    "shape": "ジャー",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.vaseline.jp/p/lip_original.html/04902111738826",
    "imagePath": "assets/images/lip_23.png",
    "colors": {
      "primary": "#004b93",
      "secondary": "#fff8e1",
      "accent": "#1e88e5"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "400円前後で買える手軽さ、圧倒的なブランド知名度、ワセリンならではの密閉保湿力とミニ容器の可愛さで人気が根強い。",
    "prejudice": "「小さいジャーを持ち歩けるのが可愛いけれど、外出先の洗っていない手で指塗りするのはさすがに不衛生では？と思われがち」。結果的に「唇を直接ジャーに押し付けて塗る（通称：直キス塗り）」という賛否両論の塗り方をする人も現れる。",
    "keywords": [
      "指塗り",
      "外出先",
      "不衛生",
      "直キス塗り",
      "ミニ容器"
    ]
  },
  {
    "id": 24,
    "name": "サベックス リップクリーム ジャータイプ",
    "shortName": "サベックス ジャー",
    "brand": "Savex",
    "shape": "ジャー",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://savexlipcare-jp.com/",
    "imagePath": "assets/images/lip_24.png",
    "colors": {
      "primary": "#ffffff",
      "secondary": "#f5f5f5",
      "accent": "#1565c0"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": true,
      "popular": false
    },
    "reason": "バラエティショップ等で手頃な価格で長年流通しており、アメリカ発の定番リップとして知名度・保湿力ともに評価が高い。",
    "prejudice": "「90年代〜2000年代から続くオシャレな輸入リップの定番」「バニラの甘い香りが強烈」。ジャー容器が深めで指が汚れやすいため、「外では絶対に使わない自宅専用」「使い切る頃には底のほうがホコリ混じりになりがち」という声がある。",
    "keywords": [
      "自宅専用",
      "ホコリ",
      "指塗り",
      "バニラ",
      "輸入"
    ]
  },
  {
    "id": 25,
    "name": "ラネージュ リップスリーピングマスク",
    "shortName": "ラネージュ スリーピング",
    "brand": "LANEIGE",
    "shape": "ジャー",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://jp.laneige.com/products/lip-sleeping-mask",
    "imagePath": "assets/images/lip_25.png",
    "colors": {
      "primary": "#f48fb1",
      "secondary": "#fce4ec",
      "accent": "#ec407a"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "口コミサイトのベストコスメ常連で知名度・人気・角質ケア/保湿効果が非常に高い。ジャータイプでありながら専用スパチュラが付属しており、衛生面への配慮が明確に設計されている。",
    "prejudice": "「スパチュラ付きで衛生的！と感動して買うのに、結局1週間でスパチュラを紛失するか、毎回ティッシュで拭くのが面倒になって普通に指で取り始める」という、人間の面倒くさがりと衛生意識の敗北を象徴するあるあるが多い。",
    "keywords": [
      "スパチュラ",
      "紛失",
      "ティッシュ",
      "指塗り",
      "面倒"
    ]
  },
  {
    "id": 26,
    "name": "カントリー＆ストリーム ハニーフルリップ HM",
    "shortName": "ハニーフルリップ",
    "brand": "井田ラボラトリーズ",
    "shape": "チューブ",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.idalabo.co.jp/brand/country_and_stream/products/4901008613437/",
    "imagePath": "assets/images/lip_26.png",
    "colors": {
      "primary": "#ffca28",
      "secondary": "#fff8e1",
      "accent": "#8d6e63"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": true,
      "famous": false,
      "popular": true
    },
    "reason": "税込506円の手頃な価格ながら保湿成分96%の濃厚な使用感で、長年リピーターが多い隠れた名品。",
    "prejudice": "「クマの絵が可愛くてハチミツの香りがするので、完全に『食べられる甘いシロップ』感覚で塗ってしまう」。甘い香りゆえに無意識に舐め取ってしまい、衛生面よりも「美味しいから許せる」という感覚が勝ちやすい。",
    "keywords": [
      "ハチミツ",
      "舐める",
      "食べ物",
      "クマ",
      "甘い"
    ]
  },
  {
    "id": 27,
    "name": "レブロン キス シュガー スクラブ",
    "shortName": "レブロン シュガースクラブ",
    "brand": "レブロン",
    "shape": "スティック",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.revlon-japan.com/products/revlon-kiss-sugar-scrub",
    "imagePath": "assets/images/lip_27.png",
    "colors": {
      "primary": "#80cbc4",
      "secondary": "#ffffff",
      "accent": "#26a69a"
    },
    "criteria": {
      "hygienic": false,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "洗い流し不要で古い角質をケアできるリップスクラブの火付け役で、知名度・人気・つるんとした仕上がりへの実感が非常に高い。",
    "prejudice": "「砂糖の粒で角質を削り取るため、『剥がれた自分の皮や角質がスティックの先端に残っているのでは？』とふと我に返ると少しゾッとする」という衛生面の疑問が湧きやすい。また、甘い味とミントの香りで中毒性が高い。",
    "keywords": [
      "角質",
      "皮",
      "先端",
      "ゾッとする",
      "スクラブ"
    ]
  },
  {
    "id": 28,
    "name": "ニベアメン リップケア モイスト",
    "shortName": "ニベアメン リップ",
    "brand": "ニベア花王",
    "shape": "スティック",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.kao-kirei.com/ja/item/khg/niveaformen/4901301290915/",
    "imagePath": "assets/images/lip_28.png",
    "colors": {
      "primary": "#1c2833",
      "secondary": "#34495e",
      "accent": "#2980b9"
    },
    "criteria": {
      "hygienic": false,
      "affordable": true,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "ドラッグストアで手軽に買えるメンズ向けリップの代表格。テカリにくいマット質感とUVカット機能で男性の愛用者が多い。",
    "prejudice": "「黒くて太めの容器なので『男の最低限の身だしなみ』として堂々と持ち歩ける」。一方、メンズは化粧直し用の鏡を見ずに無造作に塗ることが多く、「ヒゲの剃り跡や食事の油分がついた唇にそのまま直塗りしていても全く気にしていない」というイメージを持たれやすい。",
    "keywords": [
      "メンズ",
      "直塗り",
      "油分",
      "無造作",
      "身だしなみ"
    ]
  },
  {
    "id": 29,
    "name": "ジョンマスターオーガニック リップカーム",
    "shortName": "ジョンマスター リップカーム",
    "brand": "ジョンマスターオーガニック",
    "shape": "スティック",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://johnmastersorganics.jp/products/lip",
    "imagePath": "assets/images/lip_29.png",
    "colors": {
      "primary": "#efebe9",
      "secondary": "#ffffff",
      "accent": "#5d4037"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": true,
      "famous": true,
      "popular": true
    },
    "reason": "税込1,760円のオーガニック系リップの定番。6種のオーガニック保湿オイルによる潤い持続力と、プレゼント需要による高い知名度・人気がある。天然由来・洗練されたデザインから清潔感・衛生イメージも高い。",
    "prejudice": "「自分ではなかなか買わないけれど、誕生日やちょっとしたお礼でもらうと一番嬉しいギフトの定番」「『オーガニック＝口に入っても安全で綺麗』という安心感がある」。高価なので雑に扱われにくいが、天然オイル系のため夏に溶けやすいのが弱点。",
    "keywords": [
      "オーガニック",
      "ギフト",
      "安全",
      "溶ける",
      "高価"
    ]
  },
  {
    "id": 30,
    "name": "ディオール アディクト リップ グロウ",
    "shortName": "Dior リップグロウ",
    "brand": "ディオール",
    "shape": "スティック",
    "category": "ジャー・特別ケア",
    "officialUrl": "https://www.dior.com/ja_jp/beauty/products/%E3%83%87%E3%82%A3%E3%82%AA%E3%83%BC%E3%83%AB-%E3%82%A2%E3%83%87%E3%82%A3%E3%82%AF%E3%83%88-%E3%83%AA%E3%83%83%E3%83%97-%E3%82%B0%E3%83%AD%E3%82%A6-Y0457000.html",
    "imagePath": "assets/images/lip_30.png",
    "colors": {
      "primary": "#f8bbd0",
      "secondary": "#ffffff",
      "accent": "#bdbdbd"
    },
    "criteria": {
      "hygienic": true,
      "affordable": false,
      "effective": false,
      "famous": true,
      "popular": true
    },
    "reason": "税込4,950円のラグジュアリーリップバームの象徴。SNSやギフトでの知名度・人気は圧倒的で、高級ブランドならではの管理・清潔イメージを持つ。",
    "prejudice": "「約5,000円もするリップクリームなので、100円のメンソレータムとは扱いの丁寧さが雲泥の差」「食後は必ずティッシュオフしてから塗る、ケースが汚れたらすぐ拭く、絶対に人に貸さない」。『価格が高いほど、人の衛生意識も高くなる』という価値観の差を可視化するうえで最適な比較対象。",
    "keywords": [
      "高級",
      "ティッシュ",
      "丁寧",
      "貸さない",
      "デパコス"
    ]
  }
];
