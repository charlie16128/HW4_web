## Why

為了使數據分析更具完整性，我們需要將 2003 年至 2024 年的大麥克歷史價格數據導入資料庫。

## What Changes

- 匯入一系列預定義的年度大麥克價格（單點與套餐）。
- 實施數據補全邏輯：若某年份未提供新價格，則延用前一年的價格，確保 2003-2024 年間每年都有數據。
- 透過 `db.js` 或獨立的指令碼執行資料插入。

## Capabilities

### New Capabilities
- `historical-price-data`: 資料庫將包含從 2003 年起完整的年度「單點」與「套餐」大麥克價格紀錄。

### Modified Capabilities
- 無

## Impact

- `sqlite.db`: `big_mac_prices` 資料表將新增大量歷史紀錄。
- 資料完整性: 系統將具備連續性的年份數據。
