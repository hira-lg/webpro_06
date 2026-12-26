# レストランデータベース　開発者向け仕様書

## 1. 概要

店の情報を一覧表示し，詳細表示・追加・編集・削除ができるWebアプリケーションである．
授業で作成した京葉線のデータベース（keiyo2）と同じ作りにしている．
データはサーバ内の変数（配列 `restaurants`）に記録する．

「野菜」「レストラン」「魚」の3つのアプリは，リソース名とページ遷移を統一している．
本アプリのリソース名は `/restaurant` で，他のアプリとはこの部分だけが異なる．

## 2. HTTPメソッドとリソース名一覧

機能 | HTTPメソッド | リソース名
-|-|-
一覧表示 | GET | `/restaurant`
新規登録（フォーム） | GET | `/restaurant/create`
新規登録（処理） | POST | `/restaurant`
詳細表示 | GET | `/restaurant/:number`
編集（フォーム） | GET | `/restaurant/edit/:number`
更新（処理） | POST | `/restaurant/update/:number`
削除（処理） | GET | `/restaurant/delete/:number`

`:number` には配列の番号（0から始まる）が入る．
`/restaurant/create` は `/restaurant/:number` より前に書いている．後に書くと `create` が番号として扱われてしまうためである．

## 3. ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 店名のリンク
    一覧表示 --> 新規登録: 追加のリンク
    新規登録 --> 新規登録処理: 登録ボタン
    新規登録処理 --> 一覧表示
    詳細表示 --> 編集: 編集のリンク
    編集 --> 更新処理: 登録ボタン
    更新処理 --> 一覧表示
    詳細表示 --> 一覧表示: 一覧に戻る
    一覧表示 --> 削除処理: 削除のリンク
    削除処理 --> 一覧表示
```

削除のリンクは一覧の各行に置いた．一覧では各行の番号（`number`）を使っているので，その番号を削除のリンクにも使える．

## 4. データ構造

次の項目を持つハッシュを，配列 `restaurants` に並べて記録する．

項目名 | 型 | 内容
-|-|-
`id` | 数値 | 通し番号
`name` | 文字列 | 店名
`genre` | 文字列 | ジャンル
`birthplace` | 文字列 | 発祥の地
`founded` | 数値 | 創業年
`dish` | 文字列 | 代表的なメニュー

例：

```javascript
{ id:1, name:"サイゼリヤ", genre:"イタリアン", birthplace:"千葉県市川市", founded:1967, dish:"ミラノ風ドリア" }
```

初期データとして6件を登録している．

## 5. リソース名ごとの機能の詳細

### GET /restaurant（一覧表示）
配列 `restaurants` を `restaurant.ejs` に渡し，一覧を表示する．

### GET /restaurant/create（新規登録のフォーム）
`/public/restaurant_new.html` にリダイレクトする．

### POST /restaurant（新規登録の処理）
フォームから送られた name，genre，birthplace，founded，dish を `req.body` で受け取り，`id` を「件数+1」として配列の末尾に `push` で追加する．追加後に一覧を表示する．

### GET /restaurant/:number（詳細表示）
`req.params.number` の番号のデータを取り出し，`restaurant_detail.ejs` に `id`（番号）と `data` を渡して表示する．

### GET /restaurant/edit/:number（編集のフォーム）
番号のデータを取り出し，`restaurant_edit.ejs` に渡す．入力欄には今の値を入れておく．

### POST /restaurant/update/:number（更新の処理）
`req.body` で受け取った値で，番号のデータの各項目を上書きし，一覧にリダイレクトする．

### GET /restaurant/delete/:number（削除の処理）
`splice` で配列から番号のデータを1件取り除き，一覧にリダイレクトする．
