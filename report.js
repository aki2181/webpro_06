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

  // 詳細
app.get("/spots/:number", (req, res) => {
  const number = req.params.number;
  const detail = spots[ number ];
  if( !detail ) return res.status(404).send('場所が見つかりません');
  res.render('spots_detail', {id: number, data: detail} );
});

  app.listen(8080, () => console.log("Example app listening on port 8080!"));