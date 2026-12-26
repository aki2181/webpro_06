"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let spots = [
    { id:1, name:"図書館の自習席", building:"図書館 1階", crowd:"空いている" },
  ];

  // 一覧
app.get("/spots", (req, res) => {
    // 本来ならここにDBとのやり取りが入る
    res.render('spots_list', {data: spots} );
  });

  app.listen(8080, () => console.log("Example app listening on port 8080!"));