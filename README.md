# Sentinel Academy

Sentinel Academy 是一個多語言網絡安全學習網站。你可以跟著短課建立基礎，透過防禦情境題練習，或從資源頁前往卡內基美隆大學的 CyLab Security Academy。

[開啟網站](https://happyyharry1209-oss.github.io/sentinel-academy/) · [瀏覽課程目錄](https://happyyharry1209-oss.github.io/sentinel-academy/#courses) · [開啟挑戰庫](https://happyyharry1209-oss.github.io/sentinel-academy/#challenges) · [瀏覽 CyLab 官方資源](https://happyyharry1209-oss.github.io/sentinel-academy/#cylab)

## 功能

- **五種語言**。預設使用繁體中文，可切換簡體中文、英文、日文或西班牙文。介面、站內教材和練習題會一起切換。
- **學習總覽**。接續最近開啟的課程，並查看完成進度與推薦路徑。
- **課程目錄**。十個主題共一百個可單獨開啟的實作模組。每個模組提供任務資料、指令參考、執行輸出及兩組驗證資料。可下載輸出與所寫的指令。
- **學習路徑**。按十個主題排列實作課程，每條路徑都有建議順序和完成進度。可在同頁展開基礎短課，各主題也可直接開啟相關練習。
- **挑戰庫**。十個主題共 56 道瀏覽器實作，支援搜尋、分頁及主題與難度篩選。新增的 40 道實作可配對資料表、排查事故、模擬權限規則及處理證物。每道新題都能先預覽輸出，並以額外資料驗證。可下載 CSV 或文字結果。
- **學習進度**。語言偏好、完成紀錄和積分依網站網址儲存在目前的瀏覽器。

課程安排參考 CyLab 的循序學習路徑，站內課文與練習由本站撰寫。CyLab 資源頁提供官方目錄、挑戰庫和入門資料的連結。官方教材使用 CyLab 提供的語言，作答與進度由 CyLab 帳戶管理。[CyLab 學習路徑](https://learn.cylabacademy.org/learning-paths) · [CyLab 挑戰庫](https://learn.cylabacademy.org/library)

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
| `curriculum.js`、`curriculum-expansion.js` | 學習路徑、課節及實作清單 |
| `lab-content.js`、`challenge-expansion.js`、`lab-tools.js`、`lab-locales.js` | 練習題目、驗證資料及介面翻譯 |
| `workshops.js`、`workshops.css` | 學習路徑、課程目錄和實作介面 |
| `workshops.html` | 舊課程連結的轉址入口 |
| `workshop-data.js`、`workshop-engine.js`、`workshop-locales.js` | 百個模組、驗證工具與五語文字 |
| `hero.jpg`、`icon.svg` | 首頁主圖和網站圖示 |

## 部署

GitHub Pages 從 `main` 分支的根目錄直接發佈靜態檔案，推送更新後會自動重新部署。可在 GitHub Actions 查看部署結果。[部署紀錄](https://github.com/happyyharry1209-oss/sentinel-academy/actions)
