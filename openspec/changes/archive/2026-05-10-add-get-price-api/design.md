## Context

專案已遷移至 ES Modules 語法，並已建立 `db.js` 作為 SQLite 的連線中心。目前的 `big_mac_prices` 資料表包含 `id`, `price`, `year` 欄位。

## Goals / Non-Goals

**Goals:**
- 在 `app.js` 新增一個查詢介面。
- 支援以年份 (`year`) 作為過濾條件。
- 回傳 JSON 格式的數據。

**Non-Goals:**
- 不涉及大數據量的分頁處理。
- 不提供資料的新增、修改或刪除介面。

## Decisions

- **存取點位置**: 雖然 Express 預設有 `routes/` 資料夾，但根據需求，我們將 API 直接寫在 `app.js` 中以符合「在 app.js 新增 api」的指示。
- **資料庫存取**: 直接在 `app.js` 引入 `db.js` 導出的 `db` 物件進行非同步查詢。
- **查詢參數**: 使用 `req.query.year` 獲取使用者輸入。
- **錯誤處理**: 若查詢失敗或找不到資料，應回傳適當的 HTTP 狀態碼與 JSON 訊息。

## Risks / Trade-offs

- **[Risk] SQL Injection** → 使用參數化查詢 (`db.get('... WHERE year = ?', [year], ...)`) 來避免風險。
- **[Risk] 資料類型不匹配** → 確保 `req.query.year` 轉換為整數後再進行查詢。
