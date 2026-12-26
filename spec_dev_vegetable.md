# 野菜データベース　開発者向け仕様書

## 1. 概要

野菜の情報を一覧表示し，詳細表示・追加・編集・削除ができるWebアプリケーションである．
授業で作成した京葉線のデータベース（keiyo2）と同じ作りにしている．
データはサーバ内の変数（配列 `vegetables`）に記録する．

「野菜」「レストラン」「魚」の3つのアプリは，リソース名とページ遷移を統一している．
本アプリのリソース名は `/vegetable` で，他のアプリとはこの部分だけが異なる．

## 2. HTTPメソッドとリソース名一覧

機能 | HTTPメソッド | リソース名
-|-|-
一覧表示 | GET | `/vegetable`
新規登録（フォーム） | GET | `/vegetable/create`
新規登録（処理） | POST | `/vegetable`
詳細表示 | GET | `/vegetable/:number`
編集（フォーム） | GET | `/vegetable/edit/:number`
更新（処理） | POST | `/vegetable/update/:number`
削除（処理） | GET | `/vegetable/delete/:number`

`:number` には配列の番号（0から始まる）が入る．
`/vegetable/create` は `/vegetable/:number` より前に書いている．後に書くと `create` が番号として扱われてしまうためである．

## 3. ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 野菜名のリンク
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

次の項目を持つハッシュを，配列 `vegetables` に並べて記録する．

項目名 | 型 | 内容
-|-|-
`id` | 数値 | 通し番号
`name` | 文字列 | 野菜名
`family` | 文字列 | 科（種類）
`season` | 文字列 | 旬の季節
`part` | 文字列 | 食べる部分
`origin` | 文字列 | 原産地

例：

```javascript
{ id:1, name:"トマト", family:"ナス科", season:"夏", part:"実", origin:"南アメリカ" }
```

初期データとして6件を登録している．

## 5. リソース名ごとの機能の詳細

### GET /vegetable（一覧表示）
配列 `vegetables` を `vegetable.ejs` に渡し，一覧を表示する．

### GET /vegetable/create（新規登録のフォーム）
`/public/vegetable_new.html` にリダイレクトする．

### POST /vegetable（新規登録の処理）
フォームから送られた name，family，season，part，origin を `req.body` で受け取り，`id` を「件数+1」として配列の末尾に `push` で追加する．追加後に一覧を表示する．

### GET /vegetable/:number（詳細表示）
`req.params.number` の番号のデータを取り出し，`vegetable_detail.ejs` に `id`（番号）と `data` を渡して表示する．

### GET /vegetable/edit/:number（編集のフォーム）
番号のデータを取り出し，`vegetable_edit.ejs` に渡す．入力欄には今の値を入れておく．

### POST /vegetable/update/:number（更新の処理）
`req.body` で受け取った値で，番号のデータの各項目を上書きし，一覧にリダイレクトする．

### GET /vegetable/delete/:number（削除の処理）
`splice` で配列から番号のデータを1件取り除き，一覧にリダイレクトする．
