import React from "react";
import { calculateTotalStats } from "../utils/calculations";

const TradeStats = ({ trades }) => {
  const stats = calculateTotalStats(trades);

  return (
    <div className="trade-stats">
      <h3>Performance Summary</h3>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">₹{stats.totalProfitLoss}</div>
          <div className="stat-label">Total P&L</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.winRate}%</div>
          <div className="stat-label">Win Rate</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.totalTrades}</div>
          <div className="stat-label">Total Trades</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.profitableTrades}</div>
          <div className="stat-label">Winning Trades</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.losingTrades}</div>
          <div className="stat-label">Losing Trades</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">
            {stats.totalTrades > 0
              ? `₹${(stats.totalProfitLoss / stats.totalTrades).toFixed(2)}`
              : "₹0.00"}
          </div>
          <div className="stat-label">Avg. P&L per Trade</div>
        </div>
      </div>
    </div>
  );
};

export default TradeStats;
