## Why

使用者需要一個友善的介面來新增或更新大麥克價格資料，而不需要直接操作資料庫。此外，當歷史資料不完整時（例如某年份缺失），系統應能根據歷史資料自動填充以保持趨勢連貫性。

## What Changes

- **UI 調整**：將 `index.html` 的標題包裹在白色卡片容器中，並新增「管理資料」按鈕。
- **新增管理頁面**：建立 `adddel.html` 提供年份、價格與類別的輸入介面。
- **資料儲存邏輯**：
  - 若輸入的年份與類別已存在，則覆蓋舊資料。
  - 若不存在則新增。
  - **自動補齊邏輯**：當新增某年份資料（如 1999），若後續年份（如 2000）無資料，系統將自動套用前一年的資料直至銜接上現有資料。
- **API 擴展**：新增 `POST /api/price` 用於接收並處理上述邏輯。

## Capabilities

### New Capabilities
- `data-management-ui`: 提供管理資料的頁面與導航按鈕。
- `data-propagation-logic`: 實作新增資料時的「自動向前填充/補齊」邏輯。

### Modified Capabilities
- `price-api`: 修改 API 以支援資料的新增與更新（Upsert），並包含自動補齊邏輯。

## Impact

- `public/index.html`: 新增樣式與導航按鈕。
- `public/adddel.html`: 新增前端管理頁面。
- `app.js`: 新增 API 端點處理資料邏輯。
- `db.js`: 可能需要封裝更複雜的資料庫寫入方法。
