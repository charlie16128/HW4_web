# 大麥克價格趨勢查詢系統 - 最終規格表 (Final Spec)

本規格表整合了 **OpenSpec** 設計階段的需求與**最終成品**的實際功能實作，作為專案驗證與技術文件之用。

---

## 1. 系統架構 (System Architecture)

| 分類 | 規格描述 | 備註 |
| :--- | :--- | :--- |
| **後端框架** | Node.js (ESM 模組制) + Express | 整合於 `server.js` |
| **資料庫** | SQLite3 | 支援 Azure `/home/data` 持久化 |
| **前端開發** | HTML5, CSS3, Vanilla JavaScript | 無需額外框架，輕量化 |
| **數據視覺化** | Chart.js | 雙軸折線圖 (Line Chart) |
| **資料來源** | Google Sheets CSV 串接 | 支援自動同步爬蟲邏輯 |

---

## 2. 功能規格 (Functional Specifications)

### 2.1 資料同步與自動化 (Crawler & Sync)
- **同步機制**：採用 `axios` 抓取 Google Sheets 官方發佈的 CSV 位址。
- **資料轉換**：使用 `csv-parse/sync` 將 CSV 流轉為 JSON 結構。
- **補齊演算法 (Interpolation)**：
    - 起始年份：強制從 **2003 年** 開始追蹤。
    - 空缺處理：若年度資料缺失，系統會自動「向下遞補」前一年的價格直至 2026 年，確保圖表無斷點。

### 2.2 資料查詢服務 (API Service)
- **單年查詢**：`GET /api/price?year=YYYY`
- **歷史同步**：`POST /api/sync-sheets` (清空並重新匯入最新雲端數據)
- **手動管理**：`POST /api/price` (支援新增或修改特定年份價格)

### 2.3 前端使用者介面 (UI/UX)
- **主題視覺**：採用麥當勞標誌性的 **紅色 (#e60012)** 與 **黃色 (#ffbc0d)** 配色。
- **動態圖表**：
    - 同時呈現「單點價格」與「超值全餐組合價」兩條趨勢線。
    - 支援滑鼠懸停顯示該年度詳細數值。
- **搜尋功能**：
    - 提供「單年精準查詢」與「年份範圍過濾」兩組表單。

---

## 3. 資料庫 Schema (Database Structure)

### Table: `big_mac_prices`
| 欄位名稱 | 型態 | 約束 (Constraints) | 說明 |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 自動索引 |
| `year` | INTEGER | NOT NULL | 年份份 (2003-2026) |
| `price` | REAL | NOT NULL | 產品售價 |
| `category` | TEXT | DEFAULT '單點' | 類別 (單點/套餐) |
| - | - | **UNIQUE(year, category)** | **關鍵：防重複寫入機制** |

---

## 4. 部署規格 (Deployment)

| 環境變數 | 說明 | 預設值 |
| :--- | :--- | :--- |
| `PORT` | Azure 分配之連接埠 | 3000 |
| `WEBSITE_SITE_NAME` | 用於判定是否處於 Azure 環境 | undefined (本機) |

- **CI/CD**：支援透過 GitHub 直接部署至 Azure App Service。
- **持久空間**：資料庫實體路徑已設為 `/home/data/db/sqlite.db`。

---

## 5. 專案成品驗證基準 (Verification)
- [x] 資料庫必須包含 2003 至 2026 年完整的 48 筆記錄。
- [x] 首頁標題與按鈕必須保持在同一行（已修正樣式擠壓問題）。
- [x] 點擊「管理資料」可正常切換至 `adddel.html` 並回傳成功訊息。
- [x] 點擊「同步試算表」後，圖表能即時重新渲染。
