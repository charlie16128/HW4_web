## Context

目前後端已經實作了基於 SQLite 的 `/api/price` 介面，並有 `public/` 目錄存放靜態檔案。使用者需要一個圖形化介面來取代直接輸入 URL 呼叫 API。

## Goals / Non-Goals

**Goals:**
- 提供一個 HTML/CSS 表單介面。
- 使用原生 JavaScript (Fetch API) 與後端通訊。
- 顯示查詢結果，包含年份、單點/套餐價格及類別。
- 錯誤處理（如：查無資料時顯示提示）。

**Non-Goals:**
- 建立複雜的 SPA 框架（如 React/Vue）。
- 實作管理員資料編輯介面。
- 分頁功能（目前資料量小，一次顯示即可）。

## Decisions

### 1. 前端架構
- **選擇**: 使用原生 HTML/CSS/JavaScript。
- **原因**: 專案規模小，不需引入額外工具鏈或框架，提升讀取速度。

### 2. API 通訊
- **選擇**: `fetch` API。
- **原因**: 現代瀏覽器原生支援，語法簡潔，不需依賴 Axios 等函式庫。

### 3. 使用者介面元件
- **選擇**: 使用 `HTML5 <form>` 配合 `type="number"` 的 input。
- **原因**: 提供基本的客戶端內容驗證，並確保年份輸入格式正確。

## Risks / Trade-offs

- **[Risk] 使用者輸入超範圍年份** → **Mitigation**: 在 input 設定 `min="2003"` 與 `max="2024"`。
- **[Risk] API 請求失敗（網路問題或伺服器錯誤）** → **Mitigation**: `catch` 塊中捕獲錯誤並在頁面顯示錯誤訊息给使用者。
