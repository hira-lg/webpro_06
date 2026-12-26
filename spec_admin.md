# データベース（野菜・レストラン・魚）　管理者向け仕様書

3つのアプリは1つのプログラム（`report.js`）で動く．

## 1. インストール方法

```text
$ git clone https://github.com/hira-lg/webpro_06.git
$ cd webpro_06
$ npm install
```

## 2. 起動方法

```text
$ node report.js
Example app listening on port 8080!
```

アプリ | URL
-|-
野菜 | `http://localhost:8080/vegetable`
レストラン | `http://localhost:8080/restaurant`
魚 | `http://localhost:8080/fish`

## 3. 起動できない場合

エラー | 対処方法
-|-
`Cannot find module 'express'` | `npm install` を実行する
`EADDRINUSE` | 他のプログラムがポート8080を使っている．`lsof -i :8080` でPIDを調べて `kill PID` で終了させる
`Cannot find module '…/report.js'` | `webpro_06` フォルダに移動してから実行する

## 4. 終了方法

ターミナルで `Ctrl` + `C` を押す．

## 5. 分かっている不具合

- データは変数に記録しているので，サーバを再起動すると最初の状態に戻る
- 存在しない番号のURL（例：`/vegetable/99`）を開くとエラーになる
- 削除は確認なしで実行される
- 途中のデータを削除したあとに追加すると，`id` が重複することがある（`id` を「件数+1」で決めているため）
