## Why

使用者需要透過 API 根據年份查詢大麥克指數（大麥克價格），以便進行數據分析或呈現。

## What Changes

- 在 `app.js` 中新增一個 GET API 端點。
- 該 API 接受 `year` 作為查詢參數（Query Parameter）。
- 從 SQLite 資料庫的 `big_mac_prices` 資料表中查詢對應年份的價格並回傳。

## Capabilities

### New Capabilities
- `get-price-by-year`: 提供一個 GET 介面，根據輸入的年份回傳當年度的大麥克價格。

### Modified Capabilities
- 無

## Impact

- `app.js`: 新增路由處理邏輯。
- `db.js`: 提供資料庫查詢介面。
- API: 新增 `GET /api/price?year=YYYY` 介面。
