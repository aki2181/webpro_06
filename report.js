"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let spots = [
    { id:1, name:"図書館の自習席", building:"図書館 1階", crowd:"空いている",seat:"普通の椅子",outlet:"あり",hours:"9:00~19:00",reported:"",memo:"勉強や読書に最適" },
  ];

  // 一覧
app.get("/spots", (req, res) => {
    // 本来ならここにDBとのやり取りが入る
    res.render('spots_list', {data: spots} );
  });

  // 新規登録（入力画面）
app.get("/spots/create", (req, res) => {
  res.redirect('/public/spots_new.html');
});

// 新規登録（登録処理）
app.post("/spots", (req, res) => {
  let id = 1;
  for( let row of spots ) {
    if( row.id >= id ) id = row.id + 1;
  }
  spots.push( {
    id: id,
    name: req.body.name,
    building: req.body.building,
    seat: req.body.seat,
    outlet: req.body.outlet,
    hours: req.body.hours,
    crowd: req.body.crowd,
    memo: req.body.memo,
    reported: ""
  } );
  res.redirect('/spots');
});
  // 詳細
app.get("/spots/:number", (req, res) => {
  const number = req.params.number;
  const detail = spots[ number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  res.render('spots_detail', {id: number, data: detail} );
});

// Edit
app.get("/spots/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = spots[ number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  res.render('spots_edit', {id: number, data: detail} );
});

// Update
app.post("/spots/update/:number", (req, res) => {
  const detail = spots[ req.params.number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  detail.name = req.body.name;
  detail.building = req.body.building;
  detail.seat = req.body.seat;
  detail.outlet = req.body.outlet;
  detail.hours = req.body.hours;
  detail.crowd = req.body.crowd;
  detail.memo = req.body.memo;
  res.redirect('/spots');
});

// Delete（確認画面）
app.get("/spots/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = spots[ number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  res.render('spots_delete', {id: number, data: detail} );
});

// Delete（削除処理）
app.post("/spots/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !spots[ number ] ) return res.status(404).send('場所が見つかりません');
  spots.splice( number, 1 );
  res.redirect('/spots');
});

// 混雑状況の報告
app.post("/spots/report/:number", (req, res) => {
  const detail = spots[ req.params.number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  const crowd = req.body.crowd;
  if( crowd!='空いている' && crowd!='普通' && crowd!='混んでいる' ) return res.status(400).send('混雑状況が正しくありません');
  detail.crowd = crowd;
  detail.reported = new Date().toLocaleString('ja-JP');
  res.redirect('/spots');
});

// ==================== 履修科目 ====================
let courses = [
  { id:1, name:"Webプログラミング", day:"金", period:"2・3", teacher:"須田宇宙", credits:2, absence:1, memo:"レポート2回" },
];

// 一覧
app.get("/courses", (req, res) => {
  res.render('courses_list', {data: courses} );
});

// 新規登録（入力画面）
app.get("/courses/create", (req, res) => {
  res.redirect('/public/courses_new.html');
});

// 新規登録（登録処理）
app.post("/courses", (req, res) => {
  let id = 1;
  for( let row of courses ) {
    if( row.id >= id ) id = row.id + 1;
  }
  courses.push( {
    id: id,
    name: req.body.name,
    day: req.body.day,
    period: req.body.period,
    teacher: req.body.teacher,
    credits: Number( req.body.credits ),
    absence: 0,
    memo: req.body.memo
  } );
  res.redirect('/courses');
});

// 詳細
app.get("/courses/:number", (req, res) => {
  const number = req.params.number;
  const detail = courses[ number ];
  if( !detail ) return res.status(404).send('科目が見つかりません');
  res.render('courses_detail', {id: number, data: detail} );
});

// Edit
app.get("/courses/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = courses[ number ];
  if( !detail ) return res.status(404).send('科目が見つかりません');
  res.render('courses_edit', {id: number, data: detail} );
});

// Update
app.post("/courses/update/:number", (req, res) => {
  const detail = courses[ req.params.number ];
  if( !detail ) return res.status(404).send('科目が見つかりません');
  detail.name = req.body.name;
  detail.day = req.body.day;
  detail.period = req.body.period;
  detail.teacher = req.body.teacher;
  detail.credits = Number( req.body.credits );
  detail.absence = Number( req.body.absence );
  detail.memo = req.body.memo;
  res.redirect('/courses');
});

// Delete（確認画面）
app.get("/courses/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = courses[ number ];
  if( !detail ) return res.status(404).send('科目が見つかりません');
  res.render('courses_delete', {id: number, data: detail} );
});

// Delete（削除処理）
app.post("/courses/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !courses[ number ] ) return res.status(404).send('科目が見つかりません');
  courses.splice( number, 1 );
  res.redirect('/courses');
});

// 欠席の報告（欠席回数を1増やす）
app.post("/courses/report/:number", (req, res) => {
  const detail = courses[ req.params.number ];
  if( !detail ) return res.status(404).send('科目が見つかりません');
  detail.absence += 1;
  res.redirect('/courses');
});

// ==================== 研究室 ====================
let labs = [
  { id:1, professor:"信川創", category:"脳・神経系におけるゆらぎの機能性の解析/工学的応用", money:1, atmosphere:"", status:"未検討" },
  { id:2, professor:"三木大輔", category:"人間の動作を理解するためのAI", money:2, atmosphere:"", status:"未検討" },
];

// 一覧
app.get("/labs", (req, res) => {
  res.render('labs_list', {data: labs} );
});

// 新規登録（入力画面）
app.get("/labs/create", (req, res) => {
  res.redirect('/public/labs_new.html');
});

// 新規登録（登録処理）
app.post("/labs", (req, res) => {
  let id = 1;
  for( let row of labs ) {
    if( row.id >= id ) id = row.id + 1;
  }
  labs.push( {
    id: id,
    professor: req.body.professor,
    category: req.body.category,
    money: Number( req.body.money ),
    atmosphere: req.body.atmosphere,
    status: "未検討"
  } );
  res.redirect('/labs');
});

// 詳細
app.get("/labs/:number", (req, res) => {
  const number = req.params.number;
  const detail = labs[ number ];
  if( !detail ) return res.status(404).send('研究室が見つかりません');
  res.render('labs_detail', {id: number, data: detail} );
});

// Edit
app.get("/labs/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = labs[ number ];
  if( !detail ) return res.status(404).send('研究室が見つかりません');
  res.render('labs_edit', {id: number, data: detail} );
});

// Update
app.post("/labs/update/:number", (req, res) => {
  const detail = labs[ req.params.number ];
  if( !detail ) return res.status(404).send('研究室が見つかりません');
  detail.professor = req.body.professor;
  detail.category = req.body.category;
  detail.money = Number( req.body.money );
  detail.atmosphere = req.body.atmosphere;
  detail.status = req.body.status;
  res.redirect('/labs');
});

// Delete（確認画面）
app.get("/labs/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = labs[ number ];
  if( !detail ) return res.status(404).send('研究室が見つかりません');
  res.render('labs_delete', {id: number, data: detail} );
});

// Delete（削除処理）
app.post("/labs/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !labs[ number ] ) return res.status(404).send('研究室が見つかりません');
  labs.splice( number, 1 );
  res.redirect('/labs');
});

// 検討状況の報告
app.post("/labs/report/:number", (req, res) => {
  const detail = labs[ req.params.number ];
  if( !detail ) return res.status(404).send('研究室が見つかりません');
  const status = req.body.status;
  if( status!='気になる' && status!='見学した' ) return res.status(400).send('検討状況が正しくありません');
  detail.status = status;
  res.redirect('/labs');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));