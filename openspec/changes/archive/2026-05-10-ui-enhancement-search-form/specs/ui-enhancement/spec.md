## ADDED Requirements

### Requirement: 介面視覺優化
系統必須提供一個寬敞且美觀的查詢介面，包含卡片式佈局與現代化的輸入元件。

#### Scenario: 輸入框寬度測試
- **WHEN** 使用者開啟網頁
- **THEN** 搜尋輸入框應佔據約 60%-70% 的最大寬度（或固定足夠寬度），具有明顯的高度與圓角。

#### Scenario: 響應式佈局
- **WHEN** 在不同尺寸的瀏覽器視窗下
- **THEN** 主要容器應保持水平置中，並有適當的內距（Padding）。

#### Scenario: 查詢結果動效
- **WHEN** 查詢結果出現時
- **THEN** 結果區域應有簡單的出現動畫或柔和的切換感（透過 CSS Filter 或 Opacity）。
