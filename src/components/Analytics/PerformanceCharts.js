import React from "react";

const PerformanceCharts = ({ trades }) => {
  const monthlyData = calculateMonthlyPerformance(trades);
  const symbolPerformance = calculateSymbolPerformance(trades);

  return (
    <div className="analytics-dashboard">
      <h3>📊 Performance Analytics</h3>

      <div className="charts-grid">
        <div className="chart-container">
          <h4>Monthly Performance</h4>
          <div className="bar-chart">
            {monthlyData.map((month) => (
              <div key={month.month} className="bar-item">
                <div className="bar-label">{month.month}</div>
                <div className="bar-track">
                  <div
                    className={`bar-fill ${
                      month.pnl >= 0 ? "positive" : "negative"
                    }`}
                    style={{
                      height: `${Math.min(
                        (Math.abs(month.pnl) / 1000) * 100,
                        100
                      )}%`,
                    }}
                  ></div>
                </div>
                <div className="bar-value">${month.pnl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h4>Symbol Performance</h4>
          <div className="symbol-performance">
            {symbolPerformance.map((symbol) => (
              <div key={symbol.symbol} className="symbol-item">
                <span className="symbol-name">{symbol.symbol}</span>
                <span
                  className={`symbol-pnl ${
                    symbol.totalPnl >= 0 ? "positive" : "negative"
                  }`}
                >
                  ${symbol.totalPnl}
                </span>
                <span className="symbol-trades">{symbol.trades} trades</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper functions
const calculateMonthlyPerformance = (trades) => {
  const monthly = {};
  trades.forEach((trade) => {
    const month = trade.date.slice(0, 7); // YYYY-MM
    if (!monthly[month]) monthly[month] = 0;
    monthly[month] += trade.profitLoss;
  });

  return Object.entries(monthly)
    .map(([month, pnl]) => ({ month, pnl }))
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6); // Last 6 months
};

const calculateSymbolPerformance = (trades) => {
  const symbolMap = {};
  trades.forEach((trade) => {
    if (!symbolMap[trade.symbol]) {
      symbolMap[trade.symbol] = { totalPnl: 0, trades: 0 };
    }
    symbolMap[trade.symbol].totalPnl += trade.profitLoss;
    symbolMap[trade.symbol].trades += 1;
  });

  return Object.entries(symbolMap)
    .map(([symbol, data]) => ({
      symbol,
      totalPnl: parseFloat(data.totalPnl.toFixed(2)),
      trades: data.trades,
    }))
    .sort((a, b) => b.totalPnl - a.totalPnl)
    .slice(0, 5); // Top 5 symbols
};

export default PerformanceCharts;
