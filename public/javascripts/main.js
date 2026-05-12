let myChart = null;

function renderTable(data, title) {
  const resultsDiv = document.getElementById('results');
  if (!data || data.length === 0) {
    resultsDiv.innerHTML = '<p class="error-message">查無資料。</p>';
    return;
  }

  let tableHtml = `
    <h3>${title}</h3>
    <table>
      <thead>
        <tr>
          <th>年份</th>
          <th>價格 (TWD)</th>
          <th>類別</th>
        </tr>
      </thead>
      <tbody>
  `;

  data.forEach(item => {
    tableHtml += `
      <tr>
        <td>${item.year}</td>
        <td>${item.price}</td>
        <td>${item.category}</td>
      </tr>
    `;
  });

  tableHtml += '</tbody></table>';
  resultsDiv.innerHTML = tableHtml;
}

function updateChart(data) {
  const chartWrapper = document.getElementById('chartWrapper');
  const ctx = document.getElementById('priceChart').getContext('2d');

  if (!data || data.length === 0) {
    chartWrapper.style.display = 'none';
    return;
  }

  chartWrapper.style.display = 'block';

  // 按年份排序
  const sortedData = [...data].sort((a, b) => a.year - b.year);
  
  // 提取標籤（年份）
  const years = [...new Set(sortedData.map(d => d.year))];
  
  // 準備兩個類別的數據
  const singlePrices = years.map(y => {
    const found = sortedData.find(d => d.year === y && (d.category === 'Single' || d.category === '單點'));
    return found ? found.price : null;
  });

  const mealPrices = years.map(y => {
    const found = sortedData.find(d => d.year === y && (d.category === 'Meal' || d.category === '套餐'));
    return found ? found.price : null;
  });

  if (myChart) {
    myChart.destroy();
  }

  myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [
        {
          label: '單點價格 (Single)',
          data: singlePrices,
          borderColor: '#e60012',
          backgroundColor: 'rgba(230, 0, 18, 0.1)',
          borderWidth: 3,
          tension: 0.3,
          fill: true
        },
        {
          label: '套餐價格 (Meal)',
          data: mealPrices,
          borderColor: '#ffbc0d',
          backgroundColor: 'rgba(255, 188, 13, 0.1)',
          borderWidth: 3,
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index',
      },
      scales: {
        y: {
          beginAtZero: false,
          title: {
            display: true,
            text: '價格 (TWD)'
          }
        },
        x: {
          title: {
            display: true,
            text: '年份'
          }
        }
      },
      plugins: {
        legend: {
          position: 'top',
        }
      }
    }
  });
}

// 同步試算表邏輯
const syncBtn = document.getElementById('syncBtn');
if (syncBtn) {
  syncBtn.addEventListener('click', async () => {
    if (!confirm('確定要從 Google 試算表同步資料嗎？這將會清除目前的資料庫資料。')) {
      return;
    }

    syncBtn.disabled = true;
    syncBtn.textContent = '🔄 同步中...';

    try {
      const response = await fetch('/api/sync-sheets', {
        method: 'POST'
      });
      const result = await response.json();

      if (response.ok) {
        alert(result.message);
        location.reload();
      } else {
        alert('同步失敗：' + result.error);
      }
    } catch (error) {
      alert('發生錯誤：' + error.message);
    } finally {
      syncBtn.disabled = false;
      syncBtn.textContent = '🔄 同步試算表';
    }
  });
}

document.getElementById('searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const year = document.getElementById('yearInput').value;
  const resultsDiv = document.getElementById('results');
  const chartWrapper = document.getElementById('chartWrapper');
  
  resultsDiv.innerHTML = '<p class="loading">查詢中...</p>';
  chartWrapper.style.display = 'none';

  try {
    const response = await fetch(`/api/price?year=${year}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || '伺服器發生錯誤');

    renderTable(data.data, `${year} 年大麥克價格資訊`);
  } catch (error) {
    resultsDiv.innerHTML = `<p class="error-message">錯誤: ${error.message}</p>`;
  }
});

document.getElementById('rangeSearchForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const startYear = document.getElementById('startYear').value;
  const endYear = document.getElementById('endYear').value;
  const resultsDiv = document.getElementById('results');
  
  resultsDiv.innerHTML = '<p class="loading">分析中...</p>';

  try {
    const response = await fetch(`/api/price?startYear=${startYear}&endYear=${endYear}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || '伺服器發生錯誤');

    renderTable(data.data, `${startYear} - ${endYear} 價格變動歷史`);
    updateChart(data.data);
  } catch (error) {
    resultsDiv.innerHTML = `<p class="error-message">錯誤: ${error.message}</p>`;
  }
});