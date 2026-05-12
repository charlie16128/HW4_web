# Tasks: 同步 Google 試算表資料

## 1. 準備工作
- [x] 安裝套件：`npm install axios csv-parse` (已由程式碼內引用確認)

## 2. 後端開發 (app.js)
- [x] 引入 `axios` 與 `csv-parse/sync`。
- [x] 實作 `POST /api/sync-sheets` 端點：
    - [x] 請求 Google Sheets CSV 網址。
    - [x] 清空 `big_mac_prices` 資料表。
    - [x] 解析內容並寫入資料庫。
    - [x] 執行年份間隙補齊邏輯。

## 3. 前端開發 (public/index.html & main.js)
- [x] 在 `index.html` 的管理按鈕旁新增「同步試算表數據」按鈕。
- [x] 在 `main.js` (或 `index.html` 下方 script) 新增按鈕監聽事件。
- [x] 實作 `fetch('/api/sync-sheets', { method: 'POST' })` 呼叫邏輯。

## 4. 測試與驗證
- [ ] 點擊按鈕，確認資料庫是否更新為試算表內容。
- [ ] 確認圖表是否能正確呈現同步後的數據。
