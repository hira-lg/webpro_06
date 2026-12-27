"use strict";
// 最終レポート：野菜・レストラン・魚のデータベース
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== 野菜 =====
let vegetables = [
  { id:1, name:"トマト", family:"ナス科", season:"夏", part:"実", origin:"南アメリカ" },
  { id:2, name:"キャベツ", family:"アブラナ科", season:"春", part:"葉", origin:"地中海沿岸" },
  { id:3, name:"にんじん", family:"セリ科", season:"冬", part:"根", origin:"アフガニスタン" },
  { id:4, name:"ほうれん草", family:"ヒユ科", season:"冬", part:"葉", origin:"西アジア" },
  { id:5, name:"なす", family:"ナス科", season:"夏", part:"実", origin:"インド" },
  { id:6, name:"ブロッコリー", family:"アブラナ科", season:"冬", part:"花", origin:"地中海沿岸" },
];

app.get("/vegetable", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('vegetable', {data: vegetables} );
});

app.get("/vegetable/create", (req, res) => {
  res.redirect('/public/vegetable_new.html');
});

app.get("/vegetable/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = vegetables[ number ];
  res.render('vegetable_detail', {id: number, data: detail} );
});

app.post("/vegetable", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = vegetables.length + 1;
  const name = req.body.name;
  const family = req.body.family;
  const season = req.body.season;
  const part = req.body.part;
  const origin = req.body.origin;
  vegetables.push( { id: id, name: name, family: family, season: season, part: part, origin: origin } );
  console.log( vegetables );
  res.render('vegetable', {data: vegetables} );
});

app.get("/vegetable/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = vegetables[ number ];
  res.render('vegetable_edit', {id: number, data: detail} );
});

app.post("/vegetable/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  vegetables[req.params.number].name = req.body.name;
  vegetables[req.params.number].family = req.body.family;
  vegetables[req.params.number].season = req.body.season;
  vegetables[req.params.number].part = req.body.part;
  vegetables[req.params.number].origin = req.body.origin;
  console.log( vegetables );
  res.redirect('/vegetable' );
});

app.get("/vegetable/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  vegetables.splice( req.params.number, 1 );
  res.redirect('/vegetable' );
});

// ===== レストラン =====
let restaurants = [
  { id:1, name:"サイゼリヤ", genre:"イタリアン", birthplace:"千葉県市川市", founded:1967, dish:"ミラノ風ドリア" },
  { id:2, name:"吉野家", genre:"和食", birthplace:"東京都中央区（日本橋）", founded:1899, dish:"牛丼" },
  { id:3, name:"餃子の王将", genre:"中華", birthplace:"京都府京都市", founded:1967, dish:"餃子" },
  { id:4, name:"CoCo壱番屋", genre:"カレー", birthplace:"愛知県", founded:1978, dish:"ポークカレー" },
  { id:5, name:"一蘭", genre:"ラーメン", birthplace:"福岡県福岡市", founded:1960, dish:"天然とんこつラーメン" },
  { id:6, name:"コメダ珈琲店", genre:"カフェ", birthplace:"愛知県名古屋市", founded:1968, dish:"シロノワール" },
];

app.get("/restaurant", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('restaurant', {data: restaurants} );
});

app.get("/restaurant/create", (req, res) => {
  res.redirect('/public/restaurant_new.html');
});

app.get("/restaurant/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = restaurants[ number ];
  res.render('restaurant_detail', {id: number, data: detail} );
});

app.post("/restaurant", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = restaurants.length + 1;
  const name = req.body.name;
  const genre = req.body.genre;
  const birthplace = req.body.birthplace;
  const founded = req.body.founded;
  const dish = req.body.dish;
  restaurants.push( { id: id, name: name, genre: genre, birthplace: birthplace, founded: founded, dish: dish } );
  console.log( restaurants );
  res.render('restaurant', {data: restaurants} );
});

app.get("/restaurant/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = restaurants[ number ];
  res.render('restaurant_edit', {id: number, data: detail} );
});

app.post("/restaurant/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  restaurants[req.params.number].name = req.body.name;
  restaurants[req.params.number].genre = req.body.genre;
  restaurants[req.params.number].birthplace = req.body.birthplace;
  restaurants[req.params.number].founded = req.body.founded;
  restaurants[req.params.number].dish = req.body.dish;
  console.log( restaurants );
  res.redirect('/restaurant' );
});

app.get("/restaurant/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  restaurants.splice( req.params.number, 1 );
  res.redirect('/restaurant' );
});

// ===== 魚 =====
let fishes = [
  { id:1, name:"クロマグロ", meat:"赤身", order:"スズキ目", family:"サバ科", season:"冬" },
  { id:2, name:"サンマ", meat:"赤身", order:"ダツ目", family:"サンマ科", season:"秋" },
  { id:3, name:"シロザケ", meat:"白身", order:"サケ目", family:"サケ科", season:"秋" },
  { id:4, name:"マダイ", meat:"白身", order:"スズキ目", family:"タイ科", season:"春" },
  { id:5, name:"ブリ", meat:"赤身", order:"スズキ目", family:"アジ科", season:"冬" },
  { id:6, name:"ニホンウナギ", meat:"白身", order:"ウナギ目", family:"ウナギ科", season:"秋" },
];

app.get("/fish", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('fish', {data: fishes} );
});

app.get("/fish/create", (req, res) => {
  res.redirect('/public/fish_new.html');
});

app.get("/fish/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = fishes[ number ];
  res.render('fish_detail', {id: number, data: detail} );
});

app.post("/fish", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = fishes.length + 1;
  const name = req.body.name;
  const meat = req.body.meat;
  const order = req.body.order;
  const family = req.body.family;
  const season = req.body.season;
  fishes.push( { id: id, name: name, meat: meat, order: order, family: family, season: season } );
  console.log( fishes );
  res.render('fish', {data: fishes} );
});

app.get("/fish/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = fishes[ number ];
  res.render('fish_edit', {id: number, data: detail} );
});

app.post("/fish/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  fishes[req.params.number].name = req.body.name;
  fishes[req.params.number].meat = req.body.meat;
  fishes[req.params.number].order = req.body.order;
  fishes[req.params.number].family = req.body.family;
  fishes[req.params.number].season = req.body.season;
  console.log( fishes );
  res.redirect('/fish' );
});

app.get("/fish/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  fishes.splice( req.params.number, 1 );
  res.redirect('/fish' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
