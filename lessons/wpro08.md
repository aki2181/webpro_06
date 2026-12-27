# 第8回 データの追加のページ遷移図

### 駅の追加（登録後に入力画面へ戻る）
```mermaid
stateDiagram-v2
    [*] --> /public/keiyo_add.html
    /public/keiyo_add.html --> /keiyo_add:登録
    /keiyo_add --> /public/keiyo_add.html:リダイレクト
```

### 山の追加（登録後に一覧を表示する）
```mermaid
stateDiagram-v2
    [*] --> /mountain
    /mountain --> /public/mountain_add.html:追加
    /public/mountain_add.html --> /mountain_add:登録
    /mountain_add --> /mountain:リダイレクト
```

### どちらの画面を表示するのが良いか
- 入力画面に戻る方法は，続けて何件も登録するときに便利だが，登録できたかどうかが分かりにくい．
- 一覧を表示する方法は，登録した結果をすぐに確認できる．
