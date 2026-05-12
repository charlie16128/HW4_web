import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 3-2. SQLite 檔案路徑切換：在 Azure 用 /home/data，本機用當前專案下的 ./db
const isAzure = !!process.env.WEBSITE_SITE_NAME;
const dataDir = isAzure ? '/home/data/db' : path.join(__dirname, 'db');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'sqlite.db');

// 開啟 SQLite 資料庫
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('無法開啟資料庫:', err.message);
    } else {
        console.log('成功連接到 SQLite 資料庫：', dbPath);
        initDatabase();
    }
});

function initDatabase() {
    db.serialize(() => {
        // 1. 建立具有 UNIQUE 約束的資料表 (確保同一年份/類別唯一)
        db.run(`CREATE TABLE IF NOT EXISTS big_mac_prices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            price REAL NOT NULL,
            year INTEGER NOT NULL,
            category TEXT DEFAULT '單點',
            UNIQUE(year, category)
        )`, (err) => {
            if (err) {
                console.error('建立資料表失敗:', err.message);
            } else {
                console.log('資料表 big_mac_prices 已就緒');
                checkAndImportHistory();
            }
        });
    });
}

function checkAndImportHistory() {
    // 檢查是否有資料，如果沒資料才匯入歷史預設值
    db.get('SELECT COUNT(*) as count FROM big_mac_prices', (err, row) => {
        if (!err && row.count === 0) {
            console.log('偵測到空資料庫，正在初始化歷史數據...');
            importHistoricalData();
        }
    });
}

function importHistoricalData() {
    const rawData = [
        { year: 2003, price: 70, type: '單點' },
        { year: 2003, price: 109, type: '套餐' },
        { year: 2011, price: 115, type: '套餐' },
        { year: 2011, price: 79, type: '單點' },
        { year: 2012, price: 119, type: '套餐' },
        { year: 2013, price: 59, type: '單點' },
        { year: 2013, price: 99, type: '套餐' },
        { year: 2014, price: 109, type: '套餐' },
        { year: 2014, price: 79, type: '單點' },
        { year: 2016, price: 115, type: '套餐' },
        { year: 2018, price: 119, type: '套餐' },
        { year: 2019, price: 72, type: '單點' },
        { year: 2020, price: 127, type: '套餐' },
        { year: 2021, price: 130, type: '套餐' },
        { year: 2021, price: 75, type: '單點' },
        { year: 2022, price: 140, type: '套餐' },
        { year: 2024, price: 143, type: '套餐' },
        { year: 2024, price: 78, type: '單點' },
    ];

    const startYear = 2003;
    const endYear = 2026;
    let currentPrices = { '單點': 70, '套餐': 109 };
    const processedData = [];

    for (let year = startYear; year <= endYear; year++) {
        const standalone = rawData.find(d => d.year === year && d.type === '單點');
        if (standalone) currentPrices['單點'] = standalone.price;
        const combo = rawData.find(d => d.year === year && d.type === '套餐');
        if (combo) currentPrices['套餐'] = combo.price;

        processedData.push({ year, price: currentPrices['單點'], category: '單點' });
        processedData.push({ year, price: currentPrices['套餐'], category: '套餐' });
    }

    const stmt = db.prepare('INSERT OR REPLACE INTO big_mac_prices (year, price, category) VALUES (?, ?, ?)');
    processedData.forEach(item => {
        stmt.run(item.year, item.price, item.category);
    });
    stmt.finalize((err) => {
        if (err) console.error('歷史數據匯入失敗:', err.message);
        else console.log(`已成功匯入 ${processedData.length} 筆初始數據。`);
    });
}

export default db;