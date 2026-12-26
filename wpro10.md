# 第10回 京葉線データベースアプリのページ遷移図

```mermaid
stateDiagram-v2
    list: 一覧　GET /keiyo2
    create: 新規登録　GET /keiyo2/create
    store: 新規登録処理　POST /keiyo2
    detail: 詳細表示　GET /keiyo2/番号
    edit: 編集　GET /keiyo2/edit/番号
    update: 更新処理　POST /keiyo2/update/番号
    confirm: 削除確認　GET /keiyo2/delete/番号
    remove: 削除処理　POST /keiyo2/delete/番号

    [*] --> list
    list --> create: 追加
    create --> store: 登録
    store --> list: リダイレクト
    list --> detail: 駅名をクリック
    detail --> edit: 編集
    edit --> update: 更新
    update --> list: リダイレクト
    detail --> confirm: 削除
    confirm --> remove: 削除する
    remove --> list: リダイレクト
    detail --> list: 駅一覧に戻る
```

間違って削除しないように，確認画面を表示してからPOSTで削除する．
