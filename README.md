# Sentinel Academy

Sentinel Academy 是一個多語言網絡安全學習網站。你可以跟著短課建立基礎，透過防禦情境題練習，或從資源頁前往卡內基美隆大學的 CyLab Security Academy。

[開啟網站](https://happyyharry1209-oss.github.io/sentinel-academy/) · [瀏覽 CyLab 官方資源](https://happyyharry1209-oss.github.io/sentinel-academy/#cylab)

## 功能

- **五種語言**。預設使用繁體中文，可切換簡體中文、英文、日文或西班牙文。介面、站內教材和練習題會一起切換。
- **學習路徑**。三條路徑共九堂短課，涵蓋網絡安全基礎、密碼學入門、防禦與事件應變。
- **挑戰庫**。六道防禦情境題，支援搜尋、難度篩選、提示和答題回饋。
- **學習進度**。語言偏好、完成紀錄和積分依網站網址儲存在目前的瀏覽器。

CyLab 資源頁提供官方目錄、挑戰庫和入門資料的連結。官方教材使用 CyLab 提供的語言，作答與進度由 CyLab 帳戶管理。[CyLab 學習路徑](https://learn.cylabacademy.org/learning-paths) · [CyLab 挑戰庫](https://learn.cylabacademy.org/library)

## 本機預覽

網站使用 HTML、CSS 和原生 JavaScript。先複製儲存庫，再用 Python 3 啟動本機伺服器。

```sh
git clone https://github.com/happyyharry1209-oss/sentinel-academy.git
cd sentinel-academy
python -m http.server 8000
```

Windows 也可使用 `py -m http.server 8000`。伺服器啟動後，在瀏覽器開啟 [本機預覽](http://localhost:8000/)。

## 專案結構

| 檔案 | 用途 |
| --- | --- |
| `index.html`、`styles.css` | 網站版面和響應式樣式 |
| `app.js` | 頁面導覽、語言切換、答題及進度 |
| `locales.js` | 五種語言的介面文字 |
| `curriculum.js` | 學習路徑、課節及挑戰題 |
| `hero.jpg`、`icon.svg` | 首頁主圖和網站圖示 |

## 部署

GitHub Pages 從 `main` 分支的根目錄直接發佈靜態檔案，推送更新後會自動重新部署。可在 GitHub Actions 查看部署結果。[部署紀錄](https://github.com/happyyharry1209-oss/sentinel-academy/actions)
