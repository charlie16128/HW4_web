## Context

目前的 `big_mac_prices` 資料表僅有 `id`, `price`, `year` 三個欄位。我們需要加入 `category` 欄位。

## Goals / Non-Goals

**Goals:**
- 在現有資料表中安全地新增 `category` 欄位。
- 確保新舊程式碼都能與資料庫結構對應。
- 賦予現有資料一個預設值（例如：單點）。

**Non-Goals:**
- 不重新建立整個資料表（除非必要，SQLite 的 `ALTER TABLE` 足以應付新增欄位）。
- 不處理歷史資料的精確補遺（僅設為預設值）。

## Decisions

- **遷移方式**: 建立一個一次性的 migration script 物件或直接在啟動時偵測。考慮到作業環境，將使用 `ALTER TABLE ... ADD COLUMN ...` 指令。
- **欄位定義**: `category TEXT CHECK(category IN ('套餐', '單點'))` 以在資料庫層級限制值。
- **預設值**: 為避免現有資料出現 NULL 導致約束失敗，新增欄位時設定預設值為 '單點'。

## Risks / Trade-offs

- **[Risk] SQLite ALTER TABLE 限制** → SQLite 支援新增欄位，但若要新增帶有複雜 CHECK 約束的欄位，在舊版本可能會有限制。
- **[Mitigation]** → 先新增欄位並給予 DEFAULT，CHECK 可以在以後的重新建構中加強，或依賴應用程式層級檢查。
