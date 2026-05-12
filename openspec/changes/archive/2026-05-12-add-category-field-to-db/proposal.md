## Why

為了更細緻地分類大麥克價格數據，我們需要在資料庫中區分該價格是屬於「單點」還是「套餐」。

## What Changes

- 修改 `big_mac_prices` 資料表，新增 `category` 欄位。
- `category` 欄位的值限定為「套餐」或「單點」。
- 更新 `db.js` 的資料表初始化邏輯，以包含新欄位。
- 執行資料庫遷移（Migration）以更新現有的資料庫結構。

## Capabilities

### New Capabilities
- `db-category-field`: 在資料庫中支援類別欄位，並實施資料完整性校驗。

### Modified Capabilities
- 無

## Impact

- `db.js`: 資料表建立語句需要更新。
- `sqlite.db`: 架構（Schema）變更。
- 測試數據: 需要更新現有的測試數據以填補新欄位。
