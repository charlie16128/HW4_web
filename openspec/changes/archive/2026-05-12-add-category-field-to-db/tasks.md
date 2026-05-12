## 1. 資料庫遷移

- [ ] 1.1 建立 `migration.js` 指令碼，執行 `ALTER TABLE` 新增 `category` 欄位
- [ ] 1.2 執行該指令碼並驗證 `sqlite.db` 是否已更新
- [ ] 1.3 更新 `db.js` 中的 `CREATE TABLE` 語句，使其包含 `category` 欄位

## 2. API 與數據更新

- [ ] 2.1 修改 `seed_test_data.js` 插入帶有 `category` 的測試數據
- [ ] 2.2 更新 `app.js` 中的 API 查詢，使其回傳包含 `category` 的完整資料

## 3. 驗證

- [ ] 3.1 驗證現有資料的類別預設為「單點」
- [ ] 3.2 驗證新插入的「套餐」資料能正確儲存與查詢
