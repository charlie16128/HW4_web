## 1. UI 與樣式調整

- [x] 1.1 修改 `public/index.html`，將標題包裹在白色背景的 `.title-box` 中。
- [x] 1.2 在 `index.html` 標題旁新增「管理資料」按鈕。
- [x] 1.3 在 `style.css` 中定義 `.title-box` 等相關樣式，確保紅黃配色一致。

## 2. 資料管理頁面實作

- [x] 2.1 建立 `public/adddel.html`，包含年份(year)、價格(price)、類別(category)的輸入表單。
- [x] 2.2 為 `adddel.html` 加入基礎樣式與回首頁按鈕。
- [x] 2.3 實作管理頁面的 JavaScript，點擊提交後向 `/api/price` 發送 POST 請求。

## 3. 後端 API 與 補齊邏輯實作

- [x] 3.1 在 `app.js` 中新增 `POST /api/price` 端點。
- [x] 3.2 實作資料 Upsert 邏輯（使用 `INSERT OR REPLACE`）。
- [x] 3.3 實作「自動傳遞補齊」邏輯：檢查後續年份空缺並自動填充。

## 4. 驗證與測試

- [x] 4.1 測試修改現有年份資料，確認 `index.html` 圖表同步更新。
- [x] 4.2 測試新增一個舊年份（如 1990），確認 1991-2002 的空缺被正確補齊。
- [x] 4.3 驗證資料提交後的跳轉或成功提示訊息。
