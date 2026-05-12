## ADDED Requirements

### Requirement: 資料庫類別欄位
`big_mac_prices` 資料表必須包含一個 `category` 欄位，該欄位為必填項目且僅限於「套餐」或「單點」之值。

#### Scenario: 成功新增類別欄位後的資料結構
- **WHEN** 執行專案或 migration script
- **THEN** 資料庫 `big_mac_prices` 資料表會出現 `category` 欄位

#### Scenario: 插入有效類別的資料
- **WHEN** 嘗試插入一個 `category` 為「套餐」的紀錄
- **THEN** 資料庫應成功接受該紀錄

#### Scenario: 現有資料處理
- **WHEN** 新增欄位時
- **THEN** 原有所有紀錄的 `category` 欄位預設值應為「單點」
