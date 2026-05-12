## Why

目前系統雖然已有 SQLite 資料庫與 API，但缺乏直觀的前端介面供使用者操作。為了提升使用者體驗，需要建立一個前端網頁，讓使用者能透過表單查詢特定年份的大麥克價格資訊。

## What Changes

- 在 `public/index.html` 建立一個搜尋表單介面。
- 實作前端 JavaScript 邏輯，透過 `fetch` 呼叫後端 `/api/price`。
- 動態將查詢結果（價格、年份、類別）顯示在網頁上。
- 美化基本樣式以符合網頁水準。

## Capabilities

### New Capabilities
- `frontend-price-search`: 提供年份區間或特定年份的查詢介面與結果展示功能。

### Modified Capabilities
- 無

## Impact

- `public/index.html`: 新增前端頁面結構。
- `public/stylesheets/style.css`: 增加搜尋介面相關樣式。
- `app.js`: 確保靜態檔案服務設定正確且 API 請求能被前端接收。
