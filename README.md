# わたしの運勢 📱

四柱推命 × 西洋占星術で、**あなた個人**にフォーカスした日・週・月の運勢を見るPWAアプリ。
命式（1978/10/20 6:53・愛知県豊田市）から、毎日の干支を実際に計算しています。

## GitHubに上げてスマホで使う手順

### 1. GitHubで空のリポジトリを作る
[github.com/new](https://github.com/new) で、例えば `unsei` という名前のリポジトリを作成（Publicのまま、READMEは追加しない）。

### 2. このフォルダをpush
ターミナルでこのフォルダ（`unsei-app`）に入って、以下を実行（`あなたのユーザー名`は自分のものに置換）:

```bash
git remote add origin https://github.com/あなたのユーザー名/unsei.git
git branch -M main
git push -u origin main
```

### 3. GitHub Pagesを有効化
リポジトリの **Settings → Pages** で
- **Source**: `Deploy from a branch`
- **Branch**: `main` / `/ (root)` を選んで **Save**

数分後、`https://あなたのユーザー名.github.io/unsei/` で公開されます。

### 4. スマホでホーム画面に追加（アプリ化）
公開URLをスマホのブラウザで開き、
- **iPhone (Safari)**: 共有ボタン → 「ホーム画面に追加」
- **Android (Chrome)**: メニュー → 「アプリをインストール」

これでアイコンから起動でき、オフラインでも動くアプリになります。

## ファイル構成
- `index.html` … アプリ本体（占いエンジン＋画面すべて）
- `manifest.webmanifest` … PWA設定
- `sw.js` … オフライン用Service Worker
- `icon-192/512/180.png` … アプリアイコン
- `generate-icons.js` … アイコン再生成スクリプト（`node generate-icons.js`）

## 注意
占いは未来を決めるものではなく、毎日のペース配分を決める「地図」として使うものです。
