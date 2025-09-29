import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const EnhancedCharts = ({ trades }) => {
  if (!trades || trades.length === 0) {
    return (
      <div className="analytics-dashboard">
        <div className="card-header">
          <h3>📊 Advanced Analytics</h3>
        </div>
        <div className="charts-container">
          <div className="no-data">
            <p>No trade data available for analytics</p>
          </div>
        </div>
      </div>
    );
  }

  // Process data for charts
  const monthlyData = processMonthlyData(trades);
  const symbolData = processSymbolData(trades);
  const performanceData = processPerformanceData(trades);
  const winRateData = processWinRateData(trades);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
    },
  };

  return (
    <div className="analytics-dashboard">
      <div className="card-header">
        <h3>📊 Advanced Analytics</h3>
        <span className="info">{trades.length} trades analyzed</span>
      </div>

      <div className="charts-container">
        {/* Monthly Performance Chart */}
        <div className="chart-card">
          <h4>📈 Monthly Performance</h4>
          <div className="chart-wrapper">
            <Bar
              data={monthlyData}
              options={{
                ...chartOptions,
                plugins: {
                  legend: {
                    display: false,
                  },
                  title: {
                    display: true,
                    text: "Profit/Loss by Month",
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Cumulative Performance Chart */}
        <div className="chart-card">
          <h4>🚀 Cumulative P&L</h4>
          <div className="chart-wrapper">
            <Line
              data={performanceData}
              options={{
                ...chartOptions,
                plugins: {
                  legend: {
                    display: false,
                  },
                  title: {
                    display: true,
                    text: "Running Total Over Time",
                  },
                },
                elements: {
                  line: {
                    tension: 0.4,
                    fill: true,
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Symbol Performance Chart */}
        <div className="chart-card">
          <h4>⭐ Top Symbols</h4>
          <div className="chart-wrapper">
            <Bar
              data={symbolData}
              options={{
                ...chartOptions,
                indexAxis: "y",
                plugins: {
                  legend: {
                    display: false,
                  },
                  title: {
                    display: true,
                    text: "Performance by Symbol",
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Win Rate Chart */}
        <div className="chart-card">
          <h4>🎯 Win Rate Analysis</h4>
          <div className="chart-wrapper">
            <Doughnut
              data={winRateData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "bottom",
                  },
                  title: {
                    display: true,
                    text: "Trade Success Distribution",
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Data processing functions
const processMonthlyData = (trades) => {
  const monthly = {};
  trades.forEach((trade) => {
    const month = trade.date.slice(0, 7); // YYYY-MM
    if (!monthly[month]) monthly[month] = 0;
    monthly[month] += trade.profitLoss;
  });

  const months = Object.keys(monthly).sort();
  const last6Months = months.slice(-6);

  return {
    labels: last6Months.map((month) => {
      const date = new Date(month + "-01");
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
    }),
    datasets: [
      {
        label: "Profit/Loss",
        data: last6Months.map((month) => monthly[month]),
        backgroundColor: last6Months.map((month) =>
          monthly[month] >= 0
            ? "rgba(16, 185, 129, 0.8)"
            : "rgba(239, 68, 68, 0.8)"
        ),
        borderColor: last6Months.map((month) =>
          monthly[month] >= 0 ? "rgb(16, 185, 129)" : "rgb(239, 68, 68)"
        ),
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };
};

const processSymbolData = (trades) => {
  const symbolMap = {};
  trades.forEach((trade) => {
    if (!symbolMap[trade.symbol]) {
      symbolMap[trade.symbol] = 0;
    }
    symbolMap[trade.symbol] += trade.profitLoss;
  });

  const sortedSymbols = Object.entries(symbolMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  return {
    labels: sortedSymbols.map(([symbol]) => symbol),
    datasets: [
      {
        label: "Total P&L",
        data: sortedSymbols.map(([, pnl]) => pnl),
        backgroundColor: sortedSymbols.map(([, pnl]) =>
          pnl >= 0 ? "rgba(99, 102, 241, 0.8)" : "rgba(239, 68, 68, 0.8)"
        ),
        borderColor: sortedSymbols.map(([, pnl]) =>
          pnl >= 0 ? "rgb(99, 102, 241)" : "rgb(239, 68, 68)"
        ),
        borderWidth: 2,
      },
    ],
  };
};

const processPerformanceData = (trades) => {
  const sortedTrades = [...trades].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  let runningTotal = 0;
  const cumulativeData = sortedTrades.map((trade) => {
    runningTotal += trade.profitLoss;
    return runningTotal;
  });

  const dates = sortedTrades.map((trade) =>
    new Date(trade.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );

  return {
    labels: dates,
    datasets: [
      {
        label: "Cumulative P&L",
        data: cumulativeData,
        borderColor: "rgb(99, 102, 241)",
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };
};

const processWinRateData = (trades) => {
  const profitable = trades.filter((trade) => trade.profitLoss > 0).length;
  const losing = trades.filter((trade) => trade.profitLoss <= 0).length;

  return {
    labels: ["Winning Trades", "Losing Trades"],
    datasets: [
      {
        data: [profitable, losing],
        backgroundColor: ["rgba(16, 185, 129, 0.8)", "rgba(239, 68, 68, 0.8)"],
        borderColor: ["rgb(16, 185, 129)", "rgb(239, 68, 68)"],
        borderWidth: 2,
      },
    ],
  };
};

export default EnhancedCharts;
