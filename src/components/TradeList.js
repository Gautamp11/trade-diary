import React from "react";
import {
  calculateProfitLoss,
  calculateProfitLossPercentage,
} from "../utils/calculations";
import { formatINR } from "../utils/calculations"; // Make sure this function exists

const TradeList = ({ trades, onEditTrade, onDeleteTrade }) => {
  if (trades.length === 0) {
    return (
      <div className="trade-list">
        <div className="trade-list-header">
          <h3>📋 Trade History</h3>
        </div>
        <div className="no-trades">
          <p>No trades recorded yet.</p>
          <p className="text-muted">Start by adding your first trade above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="trade-list">
      <div className="trade-list-header">
        <h3>📋 Trade History ({trades.length} trades)</h3>
      </div>

      <div className="trades-container">
        {trades.map((trade) => {
          const profitLoss =
            calculateProfitLoss(
              trade.entryPrice,
              trade.exitPrice,
              trade.quantity,
              trade.tradeType
            ) - (trade.commission || 0);

          const profitLossPercent = calculateProfitLossPercentage(
            trade.entryPrice,
            trade.exitPrice,
            trade.tradeType
          );

          return (
            <div
              key={trade.id}
              className={`trade-card ${
                profitLoss >= 0 ? "profitable" : "losing"
              }`}
            >
              <div className="trade-header">
                <div className="trade-symbol">{trade.symbol}</div>
                <div className="trade-type">{trade.tradeType}</div>
                <div className="trade-date">
                  <span>📅</span>
                  {new Date(trade.date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </div>

              <div className="trade-details">
                <div className="trade-prices">
                  <div className="price-item">
                    <span className="price-label">Entry Price</span>
                    <span className="price-value">
                      ₹{trade.entryPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="price-item">
                    <span className="price-label">Exit Price</span>
                    <span className="price-value">
                      ₹{trade.exitPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="price-item">
                    <span className="price-label">Quantity</span>
                    <span className="price-value">{trade.quantity}</span>
                  </div>
                </div>

                <div className="trade-result">
                  <div
                    className={`profit-loss ${
                      profitLoss >= 0 ? "positive" : "negative"
                    }`}
                  >
                    <div>P&L: ₹{Math.abs(profitLoss).toFixed(2)}</div>
                    <div>
                      ({profitLoss >= 0 ? "+" : ""}
                      {profitLossPercent.toFixed(2)}%)
                    </div>
                  </div>
                </div>
              </div>

              {trade.strategy && (
                <div className="trade-meta">
                  <span className="trade-strategy">
                    Strategy: {trade.strategy}
                  </span>
                </div>
              )}

              {trade.notes && (
                <div className="trade-notes">
                  <strong>Notes:</strong> {trade.notes}
                </div>
              )}

              <div className="trade-actions">
                <button
                  onClick={() => onEditTrade(trade)} // FIXED: Direct function call
                  className="btn-edit"
                  title="Edit this trade"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onDeleteTrade(trade.id)}
                  className="btn-delete"
                  title="Delete this trade"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TradeList;
