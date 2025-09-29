import React from "react";
import ThemeToggle from "./ThemeToggle"; // Fixed import - no curly braces

const Header = ({ onImport, onExport, trades }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1> TradeNotes Pro</h1>
          <p>Your Trading Journal & Analytics</p>
        </div>

        <div className="header-actions">
          <button
            onClick={onExport}
            disabled={trades.length === 0}
            className="btn-header"
            title="Export to CSV"
          >
            📤 Export
          </button>
          <label htmlFor="import-csv" className="btn-header">
            📥 Import
            <input
              id="import-csv"
              type="file"
              accept=".csv"
              onChange={onImport}
              style={{ display: "none" }}
            />
          </label>
          <ThemeToggle /> {/* Fixed component usage */}
        </div>
      </div>
    </header>
  );
};

export default Header; // Make sure this is default export
