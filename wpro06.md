# webpro_06のページ遷移図

### じゃんけん関係
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken.html
/public/janken.html --> /janken:手を選択(1)
/janken --> /janken:手を選択(2)
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数


### じゃんけん（ラジオボタン版）
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken_radio.html
/public/janken_radio.html --> /janken_radio:手を選択(1)
/janken_radio --> /janken_radio:手を選択(2)
```

(1)，(2)のパラメータはテキスト入力版と同じで，handの属性だけがradioになる．

### input要素のtype，name，idの働き
- type：入力欄の種類（text，radio，numberなど）を決める．
- name：サーバに送るときのパラメータ名になる．サーバ側では`req.query.名前`で受け取る．ラジオボタンでは，同じnameのものが1つのグループになる．
- id：ページ内で要素を区別する名前．labelのforと対応させると，ラベルのクリックでも選択できる．サーバには送られない．

### htmlファイルとejsファイルの使い分け
- html：最初の入力フォームのように，いつ誰が見ても内容が同じページに使う．publicに置き，そのまま送信する．
- ejs：勝敗の表示のように，処理の結果によって一部が変わるページに使う．viewsに置き，`res.render`で値を渡して表示する．
