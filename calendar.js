/* 96ターンの時間割(ver1.9〜。作り手の指定:96ターンを完全に決めて、学習と恋愛のバランスをとる)
   1か月=8ターン(第1週前半・後半 … 第4週後半)。t は 0〜95 で、この配列の順番がそのまま t になる。
   行動をえらぶメニューはなく、決まった場面が順に起こる。プレイヤーがえらぶのは、場面の中の選択肢と問題の答えだけ。
   k(種類):
     lec    講義 u=単元 s=節(0から)。am='road'(朝に通学路の勝負)/'boss'(校門のDNA先生)/'mate'(朝にクラスメイト)
     test   単元テスト u
     uev    単元イベント u。lessons/<u>.js の ev があればそれ。無ければ fix(行事の名前)か ev(ほかのキャラのイベントのid)。仮=true は単元イベントができるまでの代わり
     fix    行事(index.html の fix('名前') )
     ch     ヒロインの物語 n=章
     hday   ヒロインの日 n。date=true はデート、ほかは会話
     vol    病院ボランティア p=患者さん(1回で3つの話を最後まで)
     skill  実技練習(器具ならべ)
     mate   クラスメイトと話す c=人数
     mtest  ハヤカワ先生の小テスト
     ev     ほかのキャラのイベント id
     review 総復習 n=1 まちがいノート/2 模擬試験
   名前を変えたいときは nm を書く(ホーム画面の「今日の予定」に出る) */
window.CAL=[
 /* 4月 細胞 */
 {k:'lec',u:'cell',s:0,am:'road'},{k:'fix',n:'クラスの自己紹介'},{k:'lec',u:'cell',s:1,am:'mate'},{k:'mate',c:2},
 {k:'lec',u:'cell',s:2,am:'mate'},{k:'test',u:'cell'},{k:'uev',u:'cell'},{k:'ch',n:1},
 /* 5月 骨と筋肉 */
 {k:'lec',u:'bone',s:0,am:'road'},{k:'mate',c:1},{k:'fix',n:'解剖学の授業'},{k:'lec',u:'bone',s:1,am:'mate'},
 {k:'lec',u:'bone',s:2},{k:'test',u:'bone'},{k:'uev',u:'bone',fix:'体育祭'},{k:'skill'},
 /* 6月 心臓と循環 */
 {k:'fix',n:'救命講習'},{k:'lec',u:'heart',s:0,am:'road'},{k:'vol',p:'P02'},{k:'lec',u:'heart',s:1,am:'mate'},
 {k:'lec',u:'heart',s:2,am:'mate'},{k:'test',u:'heart'},{k:'uev',u:'heart',fix:'体育の持久走'},{k:'ch',n:2},
 /* 7月 くすりの基本 */
 {k:'fix',n:'通学路の交通事故'},{k:'lec',u:'drug',s:0,am:'road'},{k:'lec',u:'drug',s:1,am:'mate'},{k:'lec',u:'drug',s:2},
 {k:'test',u:'drug'},{k:'uev',u:'drug',ev:'kouatsu_bp'},{k:'fix',n:'前期試験'},{k:'hday',n:1,nm:'夏休みの約束'},
 /* 8月 夏休み(単元なし) */
 {k:'mtest'},{k:'ev',id:'karui_gokon'},{k:'skill',nm:'実技練習(夏の補習)'},{k:'vol',p:'P04'},
 {k:'ev',id:'anki_battle'},{k:'fix',n:'夏祭り'},{k:'hday',n:2,date:true,nm:'夏のデート'},{k:'ev',id:'gai_quiz',nm:'ガイコツ先輩の前期まとめ'},
 /* 9月 呼吸とガス交換 */
 {k:'lec',u:'resp',s:0,am:'road'},{k:'lec',u:'resp',s:1},{k:'fix',n:'基礎看護実習'},{k:'lec',u:'resp',s:2},
 {k:'test',u:'resp'},{k:'uev',u:'resp',ev:'donaru_run',仮:true},{k:'vol',p:'P03'},{k:'ev',id:'kizawa_rival'},
 /* 10月 消化と吸収 */
 {k:'lec',u:'dig',s:0,am:'road'},{k:'lec',u:'dig',s:1},{k:'fix',n:'購買のやきそばパン'},{k:'lec',u:'dig',s:2},
 {k:'test',u:'dig'},{k:'uev',u:'dig',ev:'yae_soudan',仮:true},{k:'ch',n:3},{k:'fix',n:'学園祭'},
 /* 11月 腎臓と体液・体温 */
 {k:'lec',u:'kid',s:0,am:'road'},{k:'lec',u:'kid',s:1},{k:'lec',u:'kid',s:2},{k:'test',u:'kid'},
 {k:'fix',n:'病院見学'},{k:'uev',u:'kid',ev:'honehara_report',仮:true},{k:'vol',p:'P07'},{k:'ev',id:'kibishi_test'},
 /* 12月 免疫と感染 */
 {k:'lec',u:'imm',s:0,am:'road'},{k:'lec',u:'imm',s:1},{k:'lec',u:'imm',s:2},{k:'test',u:'imm'},
 {k:'fix',n:'後期中間試験'},{k:'uev',u:'imm',fix:'かぜの流行'},{k:'ch',n:4},{k:'fix',n:'クリスマス'},
 /* 1月 神経とホルモン */
 {k:'hday',n:3,nm:'新年のあいさつ'},{k:'lec',u:'nerve',s:0,am:'road'},{k:'lec',u:'nerve',s:1},{k:'lec',u:'nerve',s:2},
 {k:'test',u:'nerve'},{k:'uev',u:'nerve',ev:'rain_umbrella',仮:true},{k:'vol',p:'P06'},{k:'ev',id:'mizuki_help'},
 /* 2月 くすり(まとめ) */
 {k:'lec',u:'drug',s:0,am:'boss',d:2},{k:'lec',u:'drug',s:1,d:2},{k:'fix',n:'バレンタイン'},{k:'lec',u:'drug',s:2,d:2},
 {k:'test',u:'drug',d:2},{k:'fix',n:'薬理学の特別講義'},{k:'uev',u:'drug',d:2,ev:'miyabi_quiz',仮:true},{k:'skill'},
 /* 3月 まとめ(単元なし) */
 {k:'ch',n:5},{k:'review',n:1},{k:'review',n:2},{k:'ev',id:'kibishi_test',nm:'実技の仕上げ(キビシ主任)'},
 {k:'fix',n:'進級試験'},{k:'vol',p:'P10',nm:'病院ボランティア(最後の訪問)'},{k:'hday',n:4,date:true,nm:'春の約束'},{k:'fix',n:'修了式'}
];
