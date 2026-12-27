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

app.listen(8080, () => console.log("Example app listening on port 8080!"));