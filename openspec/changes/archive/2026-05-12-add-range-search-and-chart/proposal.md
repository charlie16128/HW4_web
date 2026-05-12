## Why

目前使用者僅能查詢特定單一年度的大麥克價格。為了讓使用者能觀察價格隨時間的變化軌跡，需要新增「年份範圍查詢」功能，並以視覺化的「折線圖」呈現趋势，讓數據更易於理解與分析。

## What Changes

- 修改 `public/index.html`：
    - 將標題移至頁面頂部。
    - 在現有的單年查詢下方新增「開始年份」與「結束年份」的範圍選擇器。
    - 引入圖表庫（預計使用 Chart.js）的 CDN。
- 修改 `public/stylesheets/style.css` 以適應雙重表單與圖表容器的佈局。
- 修改 `app.js` API 以支援 `startYear` 與 `endYear` 參數。
- 修改 `public/javascripts/main.js`：
    - 增加範圍查詢的邏輯。
    - 實作圖表繪製功能，顯示單點與套餐的價格走勢。

## Capabilities

### New Capabilities
- `range-price-search`: 允許使用者指定起始與結束年份獲取多筆數據。
- `data-visualization-line-chart`: 將查詢到的歷史數據繪製成帶有標籤與數值的折線圖。

### Modified Capabilities
- `frontend-price-search`: 修改介面佈局，整合範圍查詢。

## Impact

- `app.js`: API 邏輯變更。
- `public/index.html`: UI 結構大改。
- `public/javascripts/main.js`: 新增圖表繪製邏輯。
