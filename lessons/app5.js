const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create（入力画面）
// 注意：/keiyo2/:number より上に書かないと動かない
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Create（登録処理）
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 削除した後でもIDが重複しないように，最大のID+1とする
  let id = 1;
  for( let row of station2 ) {
    if( row.id >= id ) id = row.id + 1;
  }
  station2.push( {
    id: id,
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number( req.body.passengers ),
    distance: Number( req.body.distance )
  } );
  res.redirect('/keiyo2');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  if( !detail ) return res.status(404).send('駅が見つかりません');
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete（確認画面）
app.get("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[ number ];
  if( !detail ) return res.status(404).send('駅が見つかりません');
  res.render('keiyo2_delete', {id: number, data: detail} );
});

// Delete（削除処理）
app.post("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !station2[ number ] ) return res.status(404).send('駅が見つかりません');
  station2.splice( number, 1 );
  res.redirect('/keiyo2');
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[ number ];
  if( !detail ) return res.status(404).send('駅が見つかりません');
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  const detail = station2[ req.params.number ];
  if( !detail ) return res.status(404).send('駅が見つかりません');
  detail.code = req.body.code;
  detail.name = req.body.name;
  detail.change = req.body.change;
  detail.passengers = Number( req.body.passengers );
  detail.distance = Number( req.body.distance );
  res.redirect('/keiyo2');
});

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});

// 駅以外のデータの例：山の一覧と追加
let mountain = [
  { id:1, name:"富士山", height:3776, area:"山梨県・静岡県"},
  { id:2, name:"北岳", height:3193, area:"山梨県"},
  { id:3, name:"奥穂高岳", height:3190, area:"長野県・岐阜県"},
  { id:4, name:"高尾山", height:599, area:"東京都"},
];

app.get("/mountain", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('mountain', { data: mountain });
});

app.get("/mountain_add", (req, res) => {
  const newdata = {
    id: mountain.length + 1,
    name: req.query.name,
    height: Number( req.query.height ),
    area: req.query.area
  };
  mountain.push( newdata );
  // 追加した結果をすぐ確認できるように一覧を表示する
  // （再読み込みで二重に登録されないようにリダイレクトする）
  res.redirect('/mountain');
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

// じゃんけんを1回行い，テンプレートに渡すデータを返す
function playJanken( query ) {
  const hand = query.hand;
  let win = Number( query.win );
  let total = Number( query.total );
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';

  if( hand!='グー' && hand!='チョキ' && hand!='パー' ) {
    // じゃんけんの手ではないので，試合数に数えない
    judgement = '無効（グー，チョキ，パーのどれかを出してください）';
  } else if( hand==cpu ) {
    judgement = 'あいこ';
    total += 1;
  } else if( ( hand=='グー' && cpu=='チョキ' )
          || ( hand=='チョキ' && cpu=='パー' )
          || ( hand=='パー' && cpu=='グー' ) ) {
    judgement = '勝ち';
    win += 1;
    total += 1;
  } else {
    judgement = '負け';
    total += 1;
  }
  return { your: hand, cpu: cpu, judgement: judgement, win: win, total: total };
}

// テキスト入力版
app.get("/janken", (req, res) => {
  res.render( 'janken', playJanken( req.query ) );
});

// ラジオボタン版
app.get("/janken_radio", (req, res) => {
  res.render( 'janken_radio', playJanken( req.query ) );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
