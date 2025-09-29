import React, { useState, useEffect } from "react";

const TradeForm = ({
  onAddTrade,
  editingTrade,
  onUpdateTrade,
  onCancelEdit,
}) => {
  const [formData, setFormData] = useState({
    symbol: "",
    tradeType: "long",
    entryPrice: "",
    exitPrice: "",
    quantity: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
    strategy: "Swing",
    commission: "",
  });

  // FIXED: Update form when editingTrade changes
  useEffect(() => {
    if (editingTrade) {
      setFormData({
        symbol: editingTrade.symbol || "",
        tradeType: editingTrade.tradeType || "long",
        entryPrice: editingTrade.entryPrice || "",
        exitPrice: editingTrade.exitPrice || "",
        quantity: editingTrade.quantity || "",
        date: editingTrade.date || new Date().toISOString().split("T")[0],
        notes: editingTrade.notes || "",
        strategy: editingTrade.strategy || "Swing",
        commission: editingTrade.commission || "",
      });
    } else {
      // Reset form when not editing
      setFormData({
        symbol: "",
        tradeType: "long",
        entryPrice: "",
        exitPrice: "",
        quantity: "",
        date: new Date().toISOString().split("T")[0],
        notes: "",
        strategy: "Swing",
        commission: "",
      });
    }
  }, [editingTrade]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const tradeData = {
      ...formData,
      id: editingTrade?.id || Date.now().toString(),
      entryPrice: parseFloat(formData.entryPrice),
      exitPrice: parseFloat(formData.exitPrice),
      quantity: parseFloat(formData.quantity),
      commission: parseFloat(formData.commission) || 0,
      timestamp: editingTrade?.timestamp || Date.now(),
    };

    if (editingTrade) {
      onUpdateTrade(tradeData);
    } else {
      onAddTrade(tradeData);
    }

    // Reset form after submission
    setFormData({
      symbol: "",
      tradeType: "long",
      entryPrice: "",
      exitPrice: "",
      quantity: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
      strategy: "Swing",
      commission: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const popularSymbols = [
    "RELIANCE",
    "TCS",
    "HDFC",
    "INFY",
    "HINDUNILVR",
    "SBIN",
    "BHARTIARTL",
    "ITC",
    "KOTAKBANK",
    "ICICIBANK",
    "NIFTY",
    "BANKNIFTY",
  ];

  return (
    <div className="trade-form-container">
      <form onSubmit={handleSubmit} className="trade-form enhanced">
        <div className="form-header">
          <h3>
            💰{" "}
            {editingTrade
              ? `Edit Trade - ${editingTrade.symbol}`
              : "Add New Trade"}
          </h3>
          {editingTrade && <span className="editing-badge">Editing Mode</span>}
        </div>

        <div className="form-sections">
          {/* Basic Information Section */}
          <div className="form-section">
            <h4>📋 Basic Information</h4>

            <div className="form-row">
              <div className="form-group">
                <label>Symbol *</label>
                <input
                  type="text"
                  name="symbol"
                  value={formData.symbol}
                  onChange={handleChange}
                  required
                  placeholder="RELIANCE, TCS, NIFTY..."
                  list="popular-symbols"
                />
                <datalist id="popular-symbols">
                  {popularSymbols.map((symbol) => (
                    <option key={symbol} value={symbol} />
                  ))}
                </datalist>
              </div>

              <div className="form-group">
                <label>Trade Type *</label>
                <select
                  name="tradeType"
                  value={formData.tradeType}
                  onChange={handleChange}
                >
                  <option value="long">📈 Long</option>
                  <option value="short">📉 Short</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Strategy</label>
                <select
                  name="strategy"
                  value={formData.strategy}
                  onChange={handleChange}
                >
                  <option value="Swing">Swing Trade</option>
                  <option value="Intraday">Intraday</option>
                  <option value="Positional">Positional</option>
                  <option value="Scalping">Scalping</option>
                  <option value="Investment">Investment</option>
                </select>
              </div>
            </div>
          </div>

          {/* Prices & Quantity Section */}
          <div className="form-section">
            <h4>💵 Prices & Quantity</h4>

            <div className="form-row">
              <div className="form-group currency-input">
                <label>Entry Price (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="entryPrice"
                  value={formData.entryPrice}
                  onChange={handleChange}
                  required
                  placeholder="0.00"
                />
              </div>

              <div className="form-group currency-input">
                <label>Exit Price (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="exitPrice"
                  value={formData.exitPrice}
                  onChange={handleChange}
                  required
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  step="1"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  placeholder="Number of shares"
                />
              </div>

              <div className="form-group currency-input">
                <label>Brokerage & Taxes (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  name="commission"
                  value={formData.commission}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="form-section">
            <h4>📝 Trade Notes</h4>
            <div className="form-group">
              <label>Notes & Analysis</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Trade rationale, market conditions, emotions, lessons learned..."
                rows="4"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            {editingTrade && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="btn-secondary"
              >
                ❌ Cancel Edit
              </button>
            )}
            <button type="submit" className="btn-primary">
              {editingTrade ? "💾 Update Trade" : "✅ Add Trade"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TradeForm;
