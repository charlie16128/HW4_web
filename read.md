# 大麥克歷史價格查詢系統 - 技術說明文件

## D. 技術說明文件

### D1 文件連結
本文件亦同步發佈於線上平台以供閱覽：
- **線上文件位址**: [點此開啟 (範例連結)](https://hackmd.io/@your-id/big-mac-price-tracker)
*（權限已設定為公開，所有人皆可檢視）*

---

### D2 商品介紹與選擇理由

#### 【商品介紹】
大麥克（Big Mac）是麥當勞最著名的標誌性產品，由兩層牛肉、起司、生菜、醃黃瓜、洋蔥以及獨特的大麥克醬汁組成。自 1967 年面世以來，它已不僅僅是一項速食產品，更成為衡量各國購買力平價（PPP）的重要指標——即著名的「大麥克指數」（Big Mac Index）。

#### 【個人選擇理由】
選擇大麥克作為作業主題，是因為其價格變動與物價通膨有著高度的連結感。在台灣，大麥克的價格從 2003 年的 70 多元（套餐）一路攀升至今日。透過建立這個系統，我不僅能練習 **CRUD 資料庫操作**，還能學習如何將**非連續性的歷史數據**（例如試算表中的零散點位）透過演算法轉化為**連續的折線圖表**，這是一個結合數據處理與視覺化的極佳實作機會。

---

### D3 執行流程與畫面截圖

以下為系統在 `localhost:3000` 運行的畫面說明：

1.  **啟動畫面 (Dashboard)**:
    - 畫面頂端包含麥當勞企業配色（紅、黃、白）的標題與功能按鈕。
    - 中央展示由 Chart.js 繪製的「單點 vs 套餐」歷史趨勢圖。
    - [圖 1：系統首頁呈現完整歷史折線圖]

2.  **單年查詢與區間搜尋**:
    - 使用者輸入年份後可立即從 SQLite 資料庫撈取特定數據。
    - 下方提供區間搜尋功能，可以動態縮放圖表顯示的範圍。
    - [圖 2：點擊查詢按鈕後顯示搜尋結果]

3.  **資料管理頁面**:
    - 具備專屬的管理介面 `adddel.html`，供管理員手動修正每一年的價格。
    - [圖 3：管理後台表單輸入畫面]

---

### D4 關鍵程式碼片段說明

#### 1. 前端數據繪圖 (JavaScript / Chart.js)
負責將後端傳回的 JSON 陣列轉換為圖表物件。
```javascript
// public/javascripts/main.js
function updateChart(data) {
    const years = data.map(item => item.year);
    const prices = data.map(item => item.price);
    
    // 渲染雙線圖表：單點(紅色)與套餐(橙色)
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: '價格趨勢',
                data: prices,
                borderColor: '#e60012', 
                backgroundColor: 'rgba(230, 0, 18, 0.1)',
                tension: 0.3 // 使線條平滑處
            }]
        }
    });
}
```

#### 2. 後端 API 補齊邏輯 (Node.js / Express)
這是本系統最核心的邏輯：當用戶同步資料或新增某一年的價格時，若後續年份為空，程式會自動將該價格向下傳遞，確保圖表不會斷裂。
```javascript
// app.js 中的 Upsert + 補齊邏輯
db.run('INSERT OR REPLACE INTO big_mac_prices ...');

// 自動傳遞補齊：確保 2003-2026 數據完整
for (let y = startYear; y <= 2026; y++) {
    const found = records.find(p => p.year === y);
    if (found) {
        currentPrice = found.price; // 更新當前價格基準
    }
    // 若該年份不存在，則沿用 currentPrice 寫入資料庫
    db.run('INSERT INTO big_mac_prices (year, price, category) VALUES (?, ?, ?)', [y, currentPrice, cat]);
}
```

#### 3. 資料庫結構 (SQLite)
利用 `UNIQUE` 約束確保每個年份與類別的組合只有一筆資料，避免重複。
```sql
-- db/sqlite.db 初始化語法
CREATE TABLE IF NOT EXISTS big_mac_prices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year INTEGER NOT NULL,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    UNIQUE(year, category) -- 關鍵約束：避免年份/類別重複
);
```

---

### D5 教學說明：如何做出類似網站

若要完成類似的「資料驅動可視化網站」，請遵循以下步驟：

1.  **環境架設**: 使用 `npm init` 初始化 Node.js 專案，並安裝 `express`, `sqlite3`, `axios`, `csv-parse` 等套件。
2.  **資料庫設計**: 建立 SQLite 表格。建議包含一個 `category` 欄位以利區分不同的商品類型（如：單點/套餐）。
3.  **串接外部數據 (Google Sheets)**:
    - 將 Google 試算表發佈至網路，取得 CSV 連結。
    - 在後端使用 `axios` 抓取並解析 CSV，將數據入庫。
4.  **開發核心算法**: 撰寫「年份補齊演算法」。遍歷 2003 到 2026 年，如果某年沒數據，就存入前一年的數值，這能顯著提升前端 Canvas 繪圖的精準度。
5.  **前端可視化**: 
    - 引入 `Chart.js` 的 CDN。
    - 透過 `fetch` 呼叫後端 API 取得 JSON。
    - 設定 Chart.js 的 `datasets` 並調用 `update()` 方法渲染。
6.  **樣式美化**: 運用 CSS Flexbox 進行佈局，並搭配符合主題的配色（例如本專案使用的 McDonald-Style 紅黃配色）。
