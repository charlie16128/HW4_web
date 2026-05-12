## ADDED Requirements

### Requirement: 透過年份查詢價格 API
系統應提供一個 GET 介面 `/api/price`，允許使用者透過查詢參數 `year` 獲取對應年份的大麥克價格。

#### Scenario: 查詢存在年份的價格
- **WHEN** 使用者發送 `GET /api/price?year=2024`，且資料庫中有 2024 年的資料
- **THEN** 系統回傳 HTTP 200，並包含 JSON：`{"year": 2024, "price": 100}` (數值依資料庫而定)

#### Scenario: 查詢不存在年份的價格
- **WHEN** 使用者發送 `GET /api/price?year=1900`，且資料庫中無該年份資料
- **THEN** 系統回傳 HTTP 404，並包含 JSON：`{"error": "找不到該年份的價格資料"}`

#### Scenario: 未提供年份參數
- **WHEN** 使用者發送 `GET /api/price` 未帶 query string
- **THEN** 系統回傳 HTTP 400，並包含 JSON：`{"error": "請提供年份參數 (year)"}`
