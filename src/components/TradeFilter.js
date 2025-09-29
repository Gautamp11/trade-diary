import React, { useState, useEffect } from "react";

const TradeFilter = ({ filters, onFilterChange, trades = [] }) => {
  const [activeFilters, setActiveFilters] = useState(0);

  useEffect(() => {
    // Count active filters
    const count = Object.keys(filters).filter((key) => {
      if (key === "profitability") return filters[key] !== "all";
      return filters[key] !== "" && filters[key] !== null;
    }).length;
    setActiveFilters(count);
  }, [filters]);

  const handleChange = (e) => {
    onFilterChange({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const clearFilters = () => {
    onFilterChange({
      symbol: "",
      tradeType: "",
      startDate: "",
      endDate: "",
      profitability: "all",
      strategy: "",
    });
  };

  // Get unique symbols and strategies for suggestions
  const uniqueSymbols = [
    ...new Set(trades.map((trade) => trade.symbol)),
  ].sort();
  const uniqueStrategies = [
    ...new Set(trades.map((trade) => trade.strategy).filter(Boolean)),
  ].sort();

  return (
    <div className="trade-filter">
      <div className="filter-header">
        <h3>
          <span className="filter-icon">🔍</span>
          Filter Trades
          {activeFilters > 0 && (
            <span className="filter-badge">({activeFilters} active)</span>
          )}
        </h3>
      </div>

      <div className="filter-content">
        <div className="filter-grid">
          {/* Symbol Filter */}
          <div className="filter-group">
            <label htmlFor="symbol-filter">
              <span>📊</span>
              Symbol
            </label>
            <input
              id="symbol-filter"
              type="text"
              name="symbol"
              value={filters.symbol}
              onChange={handleChange}
              placeholder="RELIANCE, TCS..."
              list="symbol-suggestions"
            />
            <datalist id="symbol-suggestions">
              {uniqueSymbols.map((symbol) => (
                <option key={symbol} value={symbol} />
              ))}
            </datalist>
          </div>

          {/* Trade Type Filter */}
          <div className="filter-group">
            <label htmlFor="type-filter">
              <span>📈</span>
              Trade Type
            </label>
            <select
              id="type-filter"
              name="tradeType"
              value={filters.tradeType}
              onChange={handleChange}
            >
              <option value="">All Types</option>
              <option value="long">📈 Long</option>
              <option value="short">📉 Short</option>
            </select>
          </div>

          {/* Strategy Filter */}
          <div className="filter-group">
            <label htmlFor="strategy-filter">
              <span>🎯</span>
              Strategy
            </label>
            <select
              id="strategy-filter"
              name="strategy"
              value={filters.strategy}
              onChange={handleChange}
            >
              <option value="">All Strategies</option>
              <option value="Swing">Swing Trade</option>
              <option value="Intraday">Intraday</option>
              <option value="Positional">Positional</option>
              <option value="Scalping">Scalping</option>
              <option value="Investment">Investment</option>
            </select>
          </div>

          {/* Profitability Filter */}
          <div className="filter-group">
            <label htmlFor="profitability-filter">
              <span>💰</span>
              Result
            </label>
            <select
              id="profitability-filter"
              name="profitability"
              value={filters.profitability}
              onChange={handleChange}
            >
              <option value="all">All Trades</option>
              <option value="profitable">✅ Profitable</option>
              <option value="losing">❌ Losing</option>
            </select>
          </div>

          {/* Date Range Filters */}
          <div className="filter-group">
            <label htmlFor="start-date">
              <span>📅</span>
              Start Date
            </label>
            <input
              id="start-date"
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleChange}
              max={filters.endDate || new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="end-date">
              <span>📅</span>
              End Date
            </label>
            <input
              id="end-date"
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleChange}
              min={filters.startDate}
              max={new Date().toISOString().split("T")[0]}
            />
          </div>
        </div>

        <div className="filter-actions">
          <button
            onClick={clearFilters}
            className="btn-clear"
            disabled={activeFilters === 0}
          >
            🗑️ Clear All Filters
          </button>
        </div>

        {/* Quick Filter Stats */}
        {trades.length > 0 && (
          <div className="filter-stats">
            <div className="stats-row">
              <span>
                Total Trades: <strong>{trades.length}</strong>
              </span>
              <span>
                Filtered:{" "}
                <strong>
                  {
                    trades.filter((trade) => {
                      const matchesSymbol =
                        !filters.symbol ||
                        trade.symbol
                          .toLowerCase()
                          .includes(filters.symbol.toLowerCase());
                      const matchesType =
                        !filters.tradeType ||
                        trade.tradeType === filters.tradeType;
                      const matchesStrategy =
                        !filters.strategy ||
                        trade.strategy === filters.strategy;
                      const matchesDate =
                        (!filters.startDate ||
                          trade.date >= filters.startDate) &&
                        (!filters.endDate || trade.date <= filters.endDate);
                      const matchesResult =
                        filters.profitability === "all" ||
                        (filters.profitability === "profitable" &&
                          trade.profitLoss > 0) ||
                        (filters.profitability === "losing" &&
                          trade.profitLoss <= 0);

                      return (
                        matchesSymbol &&
                        matchesType &&
                        matchesStrategy &&
                        matchesDate &&
                        matchesResult
                      );
                    }).length
                  }
                </strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradeFilter;
