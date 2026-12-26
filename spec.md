# 開発者向け仕様書

野菜・レストラン・魚の3つのデータベースを作成した．
3つとも授業で作成した京葉線のデータベース（keiyo2）と同じ作りで，リソース名とページ遷移を統一している．

## リソース名

機能 | HTTPメソッド | 野菜 | レストラン | 魚
-|-|-|-|-
一覧表示 | GET | `/vegetable` | `/restaurant` | `/fish`
新規登録（フォーム） | GET | `/vegetable/create` | `/restaurant/create` | `/fish/create`
新規登録（処理） | POST | `/vegetable` | `/restaurant` | `/fish`
詳細表示 | GET | `/vegetable/:number` | `/restaurant/:number` | `/fish/:number`
編集（フォーム） | GET | `/vegetable/edit/:number` | `/restaurant/edit/:number` | `/fish/edit/:number`
更新（処理） | POST | `/vegetable/update/:number` | `/restaurant/update/:number` | `/fish/update/:number`
削除（処理） | GET | `/vegetable/delete/:number` | `/restaurant/delete/:number` | `/fish/delete/:number`

## 各システムの仕様書

- [野菜](spec_dev_vegetable.md)
- [レストラン](spec_dev_restaurant.md)
- [魚](spec_dev_fish.md)

管理者向けは [spec_admin.md](spec_admin.md)，利用者向けは [spec_user.md](spec_user.md) にまとめた．
