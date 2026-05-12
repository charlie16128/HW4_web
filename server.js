import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import db from './db.js';
import axios from 'axios';
import { parse } from 'csv-parse/sync';

import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';
import http from 'http';
import debugLib from 'debug';
const debug = debugLib('hw4:server');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// 新增 API: 根據年份查詢大麥克價格
app.get('/api/price', (req, res) => {
    const { year, startYear, endYear } = req.query;

    if (!year && !startYear) {
        return res.status(400).json({ error: '請提供年份參數 (year 或 startYear & endYear)' });
    }

    let sql;
    let params;

    if (startYear && endYear) {
        sql = 'SELECT year, price, category FROM big_mac_prices WHERE year BETWEEN ? AND ? ORDER BY year ASC, category ASC';
        params = [parseInt(startYear), parseInt(endYear)];
    } else {
        sql = 'SELECT year, price, category FROM big_mac_prices WHERE year = ? ORDER BY category ASC';
        params = [parseInt(year || startYear)];
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: '伺服器內部錯誤' });
        }
        res.json({ data: rows });
    });
});

// 新增 API: 儲存/更新大麥克價格並自動補齊
app.post('/api/price', (req, res) => {
    const { year, price, category } = req.body;

    if (!year || !price || !category) {
        return res.status(400).json({ error: '請提供年份、價格與類別' });
    }

    // 1. 執行 Upsert (插入或替換)
    const upsertSql = 'INSERT OR REPLACE INTO big_mac_prices (year, price, category) VALUES (?, ?, ?)';
    
    db.run(upsertSql, [year, price, category], function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: '儲存失敗' });
        }

        // 2. 自動補齊邏輯：尋找下一個有資料的年份
        const findNextSql = 'SELECT MIN(year) as next_year FROM big_mac_prices WHERE year > ? AND category = ?';
        
        db.get(findNextSql, [year, category], (err, row) => {
            if (err) {
                console.error(err.message);
                return res.json({ success: true, count: 1 }); // 至少主記錄成功
            }

            const nextYear = row.next_year;
            if (!nextYear || nextYear <= year + 1) {
                return res.json({ success: true, count: 1 });
            }

            // 3. 補齊中間缺失的年份
            let affectedCount = 1;
            const fillTasks = [];
            for (let y = year + 1; y < nextYear; y++) {
                fillTasks.push(new Promise((resolve) => {
                    db.run(upsertSql, [y, price, category], function(err) {
                        if (!err) affectedCount++;
                        resolve();
                    });
                }));
            }

            Promise.all(fillTasks).then(() => {
                res.json({ success: true, count: affectedCount });
            });
        });
    });
});

// 新增 API: 從 Google Sheets 同步資料
app.post('/api/sync-sheets', async (req, res) => {
    const csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTB1F3kOn2oOcHo7xG-sic0bHrUlY1cjmZBmH9aRT92QEteAgDhccRdQVMGnP0NScqHZhg7ILMyzmrS/pub?gid=0&single=true&output=csv';

    try {
        console.log('正在從 Google Sheets 獲取 CSV...');
        const response = await axios.get(csvUrl);
        const records = parse(response.data, {
            columns: true,
            skip_empty_lines: true,
            trim: true
        });

        const categories = ['單點', '套餐'];
        const startYear = 2003;
        const endYear = 2026;

        db.serialize(() => {
            db.run('DELETE FROM big_mac_prices');
            
            const insertPromises = [];
            categories.forEach(cat => {
                const catPoints = records
                    .filter(r => r['類別'] === cat)
                    .map(r => ({ year: parseInt(r['年份']), price: parseFloat(r['價格']) }))
                    .filter(p => !isNaN(p.year) && !isNaN(p.price))
                    .sort((a, b) => a.year - b.year);

                if (catPoints.length === 0) return;

                let currentPrice = catPoints[0].price;
                for (let y = startYear; y <= endYear; y++) {
                    const found = catPoints.find(p => p.year === y);
                    if (found) {
                        currentPrice = found.price;
                    }
                    
                    const p = new Promise((resolve, reject) => {
                        db.run('INSERT INTO big_mac_prices (year, price, category) VALUES (?, ?, ?)', [y, currentPrice, cat], (e) => {
                            if (e) reject(e);
                            else resolve();
                        });
                    });
                    insertPromises.push(p);
                }
            });

            Promise.all(insertPromises)
                .then(() => {
                    console.log(`同步成功：共寫入 ${insertPromises.length} 筆資料 (2003-2026)`);
                    res.json({ success: true, message: `同步成功！已重新載入並補齊 2003-2026 數據。` });
                })
                .catch(e => {
                    console.error('寫入失敗:', e);
                    res.status(500).json({ error: '寫入資料庫失敗' });
                });
        });
    } catch (error) {
        console.error('同步 CSV 失敗:', error.message);
        res.status(500).json({ error: '無法從 Google Sheets 獲取資料' });
    }
});

export default app;

/**
 * Get port from environment and store in Express.
 */

var port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

/**
 * Create HTTP server.
 */

var server = http.createServer(app);

/**
 * Listen on provided port, on all network interfaces.
 */

server.listen(port);
server.on('error', onError);
server.on('listening', onListening);

/**
 * Normalize a port into a number, string, or false.
 */

function normalizePort(val) {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
}

/**
 * Event listener for HTTP server "error" event.
 */

function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  var bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;

  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

/**
 * Event listener for HTTP server "listening" event.
 */

function onListening() {
  var addr = server.address();
  var bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  debug('Listening on ' + bind);
}


