# Design: 同步 Google 試算表資料

## 系統架構變更

### 1. 後端新增依賴
- 需要安裝 `axios` (用於請求 URL) 與 `csv-parse/sync` (用於同步解析 CSV 內容)。

### 2. API 端點設計
- **Endpoint**: `POST /api/sync-sheets`
- **邏輯流程**:
    1.  讀取固定的 CSV URL: `https://docs.google.com/spreadsheets/d/e/2PACX-1vTB1F3kOn2oOcHo7xG-sic0bHrUlY1cjmZBmH9aRT92QEteAgDhccRdQVMGnP0NScqHZhg7ILMyzmrS/pub?gid=0&single=true&output=csv`
    2.  下載並解析 CSV。預期欄位：年份, 單點價格, 套餐價格 (或類似結構)。
    3.  開啟資料庫事務 (Transaction)。
    4.  `DELETE FROM big_mac_prices` 清空舊資料。
    5.  逐筆 `INSERT INTO big_mac_prices`。
    6.  執行補齊邏輯：若 CSV 只有離散年份，則自動遞補缺漏年份。

### 3. 前端變更
- **位置**: `public/index.html` 的 `.title-box` 區域。
- **元件**: `<button id="syncBtn">同步試算表數據</button>`。
- **樣式**: 黃底黑字（麥當勞配色風格），增加 `margin-left` 與管理按鈕區隔。
- **行為**: 
    - 點擊後顯示 "同步中..." 狀態。
    - 成功後彈出 `alert('同步成功！已重新載入資料。')` 並 `location.reload()`。
    - 失敗則提示錯誤訊息。

### 4. 資料驗證
- 解析 CSV 時需處理可能的非數字類型，並確保年份在 2003-2026 合理範圍內。
