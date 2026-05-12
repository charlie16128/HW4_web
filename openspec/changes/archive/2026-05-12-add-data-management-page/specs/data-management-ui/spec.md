## ADDED Requirements

### Requirement: 管理按鈕導航
系統廣播標題區域 SHALL 包含一個「管理資料」按鈕，點擊後導向 `/adddel.html`。

#### Scenario: 點擊管理按鈕
- **WHEN** 使用者在首頁點擊標題旁的「管理資料」按鈕
- **THEN** 瀏覽器導向至 `/adddel.html`

### Requirement: 資料管理介面
`/adddel.html` 頁面 SHALL 提供年份、價格、類別（單點/套餐）的輸入欄位與提交按鈕。

#### Scenario: 管理頁面載入
- **WHEN** 使用者訪問 `/adddel.html`
- **THEN** 頁面顯示「新增/修改資料」表單，且包含所有必要輸入項
