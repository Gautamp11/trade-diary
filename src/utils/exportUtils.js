export const exportToCSV = (trades) => {
  const headers = [
    "Symbol",
    "Type",
    "Entry Price",
    "Exit Price",
    "Quantity",
    "Date",
    "P&L",
    "Notes",
  ];
  const csvContent = [
    headers.join(","),
    ...trades.map((trade) =>
      [
        trade.symbol,
        trade.tradeType,
        trade.entryPrice,
        trade.exitPrice,
        trade.quantity,
        trade.date,
        trade.profitLoss,
        `"${trade.notes.replace(/"/g, '""')}"`,
      ].join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `trades-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const importFromCSV = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target.result;
        const lines = csv.split("\n");
        const headers = lines[0].split(",").map((h) => h.trim());

        const trades = lines
          .slice(1)
          .map((line) => {
            const values = line
              .split(",")
              .map((v) => v.trim().replace(/^"|"$/g, ""));
            const trade = {};
            headers.forEach((header, index) => {
              trade[header.toLowerCase().replace(" ", "")] = values[index];
            });
            return trade;
          })
          .filter((trade) => trade.symbol);

        resolve(trades);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsText(file);
  });
};
