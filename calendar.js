/* 96ターンの時間割(ver1.11〜。作り手の指定:毎ターンのノルマ=学習枠1つ+イベント3つ)
   1か月=8ターン(第1週前半・後半 … 第4週後半)。t は 0〜95 で、この配列の順番がそのまま t になる。
   1ターン = {L:学習枠, E:[イベント3つ]}。ターンの最後に、4つとも1つもまちがえずにクリアしていれば、ヒロインとのご褒美。
   学習枠 L の k(種類):
     lec    講義 u=単元 s=節(0から) d=2 は2月のくすり(まとめ)
     drill  演習(その単元の問題5問。ハヤカワ先生)
     test   単元テスト u(3回まで。落ちると補習)
     prev   前の単元の復習(まちがいノート+前の月の単元から5問)
     furi   ふり返り(その月の単元から3問)
     summer 夏期補習(8月。前期の単元から5問)
     matome 総まとめ(3月。全部の単元から5問)
     review 総復習 n=1 まちがいノート/2 模擬試験
     mtest  ハヤカワ先生の小テスト
     fix    試験(前期試験・後期中間試験・進級試験)
   イベント E の k(種類)。'r' は「ランダムの枠」(①〜⑥のどれが出るかは、月ごとのノルマ表 QUOTA で決まる。index.html)
     fix    行事(index.html の fix('名前') )
     uev    単元イベント u。lessons/<u>.js の ev があればそれ。無ければ fix か ev。仮=true は単元イベントができるまでの代わり
     ch     ヒロインの物語 n=章
     hday   ヒロインの日 n。date=true はデート、ほかは会話
     ev     ほかのキャラのイベント id
     road   通学路の勝負(boss=true は校門のDNA先生)
     mate   クラスメイトと話す
     nori   伝説の看護師ノリさんの物語 n=1〜4
   名前を変えたいときは nm を書く(ホーム画面の「今日の予定」に出る) */
(function(){
 const R='r';
 const lec=(u,s,d)=>({k:'lec',u,s,d}), drill=(u,d)=>({k:'drill',u,d}), test=(u,d)=>({k:'test',u,d}), prev=()=>({k:'prev'}), furi=(u,d)=>({k:'furi',u,d});
 const F=(n,nm)=>({k:'fix',n,nm}), EV=(id,nm)=>({k:'ev',id,nm}), SUM={k:'summer'}, MAT={k:'matome'};
 /* 講義のある月の学習枠:講義①② → 演習 → 講義③ → 演習 → 単元テスト → 前の単元の復習 → ふり返り(試験の月は試験) */
 const std=(u,d,last)=>[lec(u,0,d),lec(u,1,d),drill(u,d),lec(u,2,d),drill(u,d),test(u,d),prev(),last||furi(u,d)];
 const month=(L,E)=>L.map((l,i)=>({L:l,E:E[i]}));
 window.CAL=[].concat(
 /* 4月 細胞 */
 month(std('cell'),[
  [{k:'road'},F('クラスの自己紹介'),R],[{k:'mate'},R,R],[R,R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'cell'},R,R],[R,R,R],[{k:'ch',n:1},R,R]]),
 /* 5月 骨と筋肉 */
 month(std('bone'),[
  [R,R,R],[{k:'nori',n:1},R,R],[F('解剖学の授業'),R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'bone',fix:'体育祭'},R,R],[R,R,R],[R,R,R]]),
 /* 6月 心臓と循環 */
 month(std('heart'),[
  [F('救命講習'),R,R],[R,R,R],[R,R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'heart',fix:'体育の持久走'},R],[R,R,R],[{k:'ch',n:2},R,R]]),
 /* 7月 くすりの基本(月の最後は前期試験) */
 month(std('drug',0,F('前期試験')),[
  [F('通学路の交通事故'),R,R],[R,R,R],[R,R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'drug',ev:'kouatsu_bp'},R,R],[R,R,R],[{k:'hday',n:1,nm:'夏休みの約束'},R,R]]),
 /* 8月 夏休み(夏期補習) */
 month([{k:'mtest'},SUM,SUM,SUM,SUM,SUM,SUM,SUM],[
  [R,R,R],[EV('karui_gokon'),R,R],[R,R,R],[{k:'nori',n:2},R,R],
  [EV('anki_battle'),R,R],[F('夏祭り'),R,R],[{k:'hday',n:2,date:true,nm:'夏のデート'},R,R],[EV('gai_quiz','ガイコツ先輩の前期まとめ'),R,R]]),
 /* 9月 呼吸とガス交換 */
 month(std('resp'),[
  [R,R,R],[R,R,R],[F('基礎看護実習'),R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'resp',ev:'donaru_run',仮:true},R,R],[R,R,R],[EV('kizawa_rival'),R,R]]),
 /* 10月 消化と吸収 */
 month(std('dig'),[
  [R,R,R],[R,R,R],[F('購買のやきそばパン'),R],[R,R,R],
  [R,R,R],[{k:'uev',u:'dig',ev:'yae_soudan',仮:true},R,R],[{k:'ch',n:3},R,R],[F('学園祭'),R,R]]),
 /* 11月 腎臓と体液・体温 */
 month(std('kid'),[
  [R,R,R],[R,R,R],[R,R,R],[R,R,R],
  [F('病院見学'),R,R],[{k:'uev',u:'kid',ev:'honehara_report',仮:true},R,R],[R,R,R],[EV('kibishi_test'),R,R]]),
 /* 12月 免疫と感染(月の最後は後期中間試験) */
 month(std('imm',0,F('後期中間試験')),[
  [R,R,R],[R,R,R],[{k:'nori',n:3},R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'imm',fix:'かぜの流行'},R,R],[{k:'ch',n:4},R,R],[F('クリスマス'),R,R]]),
 /* 1月 神経とホルモン */
 month(std('nerve'),[
  [{k:'hday',n:3,nm:'新年のあいさつ'},R,R],[R,R,R],[R,R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'nerve',ev:'rain_umbrella',仮:true},R,R],[R,R,R],[EV('mizuki_help'),R,R]]),
 /* 2月 くすり(まとめ) */
 month(std('drug',2),[
  [{k:'road',boss:true},R,R],[R,R,R],[F('バレンタイン'),R,R],[R,R,R],
  [R,R,R],[{k:'uev',u:'drug',d:2,ev:'miyabi_quiz',仮:true},R,R],[F('薬理学の特別講義'),R,R],[R,R,R]]),
 /* 3月 まとめ(進級試験・修了式) */
 month([MAT,{k:'review',n:1},{k:'review',n:2},MAT,F('進級試験'),MAT,MAT,MAT],[
  [{k:'ch',n:5},R,R],[R,R,R],[R,R,R],[EV('kibishi_test','実技の仕上げ(キビシ主任)'),R,R],
  [R,R,R],[R,R,R],[{k:'nori',n:4},{k:'hday',n:4,date:true,nm:'春の約束'},R],[R,R,F('修了式')]])
 );
})();
