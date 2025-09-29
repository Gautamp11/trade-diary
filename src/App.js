import React, { useState } from "react";
import Header from "./components/Layout/Header";
import TradeForm from "./components/TradeForm/TradeForm";
import TradeList from "./components/TradeList";
import TradeStats from "./components/TradeStats";
import TradeFilter from "./components/TradeFilter";
import EnhancedCharts from "./components/Analytics/EnhancedCharts";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useTheme } from "./hooks/useTheme";
import {
  calculateProfitLoss,
  calculateProfitLossPercentage,
  filterTrades,
} from "./utils/calculations";
import { exportToCSV, importFromCSV } from "./utils/exportUtils";
import "./App.css";

function App() {
  const [trades, setTrades] = useLocalStorage("trades", []);
  const [editingTrade, setEditingTrade] = useState(null);
  const [filters, setFilters] = useState({
    symbol: "",
    tradeType: "",
    startDate: "",
    endDate: "",
    profitability: "all",
    strategy: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("trades");

  const { theme, toggleTheme } = useTheme();

  const addTrade = (tradeData) => {
    const profitLoss =
      calculateProfitLoss(
        tradeData.entryPrice,
        tradeData.exitPrice,
        tradeData.quantity,
        tradeData.tradeType
      ) - (tradeData.commission || 0);

    const newTrade = {
      ...tradeData,
      profitLoss,
      profitLossPercentage: calculateProfitLossPercentage(
        tradeData.entryPrice,
        tradeData.exitPrice,
        tradeData.tradeType
      ),
      currency: "INR",
    };

    setTrades((prevTrades) => [newTrade, ...prevTrades]);
  };

  const updateTrade = (updatedTrade) => {
    const profitLoss =
      calculateProfitLoss(
        updatedTrade.entryPrice,
        updatedTrade.exitPrice,
        updatedTrade.quantity,
        updatedTrade.tradeType
      ) - (updatedTrade.commission || 0);

    const tradeWithProfitLoss = {
      ...updatedTrade,
      profitLoss,
      profitLossPercentage: calculateProfitLossPercentage(
        updatedTrade.entryPrice,
        updatedTrade.exitPrice,
        updatedTrade.tradeType
      ),
    };

    setTrades((prevTrades) =>
      prevTrades.map((trade) =>
        trade.id === updatedTrade.id ? tradeWithProfitLoss : trade
      )
    );
    setEditingTrade(null); // Clear editing state after update
  };

  const deleteTrade = (tradeId) => {
    if (window.confirm("Are you sure you want to delete this trade?")) {
      setTrades((prevTrades) =>
        prevTrades.filter((trade) => trade.id !== tradeId)
      );
      // If we're editing the deleted trade, clear the form
      if (editingTrade && editingTrade.id === tradeId) {
        setEditingTrade(null);
      }
    }
  };

  // FIXED: Proper edit function
  const startEditTrade = (trade) => {
    setEditingTrade(trade);
    // Scroll to form for better UX
    document.querySelector(".trade-form-container")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const cancelEdit = () => {
    setEditingTrade(null);
  };

  const handleExport = () => {
    exportToCSV(trades);
  };
  

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        const importedTrades = await importFromCSV(file);
        const transformedTrades = importedTrades.map((trade) => ({
          ...trade,
          id: Date.now().toString() + Math.random(),
          entryPrice: parseFloat(trade.entryprice),
          exitPrice: parseFloat(trade.exitprice),
          quantity: parseFloat(trade.quantity),
          profitLoss: parseFloat(trade.pnl || 0),
          timestamp: Date.now(),
          currency: "INR",
        }));

        setTrades((prev) => [...transformedTrades, ...prev]);
        alert(`Successfully imported ${transformedTrades.length} trades!`);
      } catch (error) {
        alert("Error importing trades. Please check the CSV format.");
      }
    }
    event.target.value = "";
  };

  const filteredTrades = filterTrades(trades, filters).filter(
    (trade) =>
      trade.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.strategy?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App" data-theme={theme}>
      <Header onImport={handleImport} onExport={handleExport} trades={trades} />

      <div className="app-container">
        <div className="sidebar">
          <TradeForm
            onAddTrade={addTrade}
            editingTrade={editingTrade}
            onUpdateTrade={updateTrade}
            onCancelEdit={cancelEdit}
          />
          <TradeStats trades={filteredTrades} />
        </div>

        <div className="main-content">
          <div className="content-header">
            <div className="tabs">
              <button
                className={`tab ${activeTab === "trades" ? "active" : ""}`}
                onClick={() => setActiveTab("trades")}
              >
                📋 Trades ({filteredTrades.length})
              </button>
              <button
                className={`tab ${activeTab === "analytics" ? "active" : ""}`}
                onClick={() => setActiveTab("analytics")}
              >
                📊 Analytics
              </button>
            </div>

            <div className="search-box">
              <input
                type="text"
                placeholder="🔍 Search trades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {activeTab === "trades" ? (
            <>
              <TradeFilter
                filters={filters}
                onFilterChange={setFilters}
                trades={trades}
              />
              <TradeList
                trades={filteredTrades}
                onEditTrade={startEditTrade} // FIXED: Use the proper function
                onDeleteTrade={deleteTrade}
              />
            </>
          ) : (
            <EnhancedCharts trades={trades} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
