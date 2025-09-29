import React, { useState } from "react";
import {
  calculatePositionSize,
  calculateRiskReward,
} from "../../utils/calculations";

const RiskCalculator = () => {
  const [riskData, setRiskData] = useState({
    accountSize: 10000,
    riskPercent: 2,
    entryPrice: "",
    stopLoss: "",
    takeProfit: "",
    tradeType: "long",
  });

  const handleChange = (e) => {
    setRiskData({
      ...riskData,
      [e.target.name]: e.target.value,
    });
  };

  const positionSize =
    riskData.entryPrice && riskData.stopLoss
      ? calculatePositionSize(
          riskData.accountSize,
          riskData.riskPercent,
          parseFloat(riskData.entryPrice),
          parseFloat(riskData.stopLoss)
        )
      : 0;

  const riskReward =
    riskData.entryPrice && riskData.stopLoss && riskData.takeProfit
      ? calculateRiskReward(
          parseFloat(riskData.entryPrice),
          parseFloat(riskData.stopLoss),
          parseFloat(riskData.takeProfit),
          riskData.tradeType
        )
      : null;

  return (
    <div className="risk-calculator">
      <h4>⚡ Risk Calculator</h4>

      <div className="risk-inputs">
        <div className="input-group">
          <label>Account Size ($):</label>
          <input
            type="number"
            name="accountSize"
            value={riskData.accountSize}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Risk per Trade (%):</label>
          <input
            type="number"
            name="riskPercent"
            value={riskData.riskPercent}
            onChange={handleChange}
            step="0.1"
            min="0.1"
            max="10"
          />
        </div>

        <div className="input-group">
          <label>Trade Type:</label>
          <select
            name="tradeType"
            value={riskData.tradeType}
            onChange={handleChange}
          >
            <option value="long">Long</option>
            <option value="short">Short</option>
          </select>
        </div>

        <div className="input-group">
          <label>Entry Price:</label>
          <input
            type="number"
            step="0.01"
            name="entryPrice"
            value={riskData.entryPrice}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div className="input-group">
          <label>Stop Loss:</label>
          <input
            type="number"
            step="0.01"
            name="stopLoss"
            value={riskData.stopLoss}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div className="input-group">
          <label>Take Profit:</label>
          <input
            type="number"
            step="0.01"
            name="takeProfit"
            value={riskData.takeProfit}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>
      </div>

      {positionSize > 0 && (
        <div className="risk-results">
          <div className="risk-metric">
            <span>Position Size:</span>
            <strong>{positionSize} shares</strong>
          </div>

          {riskReward && (
            <>
              <div className="risk-metric">
                <span>Risk/Reward Ratio:</span>
                <strong
                  className={riskReward.ratio >= 1 ? "positive" : "negative"}
                >
                  1:{riskReward.ratio.toFixed(2)}
                </strong>
              </div>

              <div className="risk-metric">
                <span>Risk Amount:</span>
                <strong>
                  $
                  {(
                    (riskData.accountSize * riskData.riskPercent) /
                    100
                  ).toFixed(2)}
                </strong>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default RiskCalculator;
