// ... previous calculations ...
export const calculateProfitLoss = (
  entryPrice,
  exitPrice,
  quantity,
  tradeType
) => {
  const difference = exitPrice - entryPrice;
  const profitLoss =
    tradeType === "long" ? difference * quantity : -difference * quantity;
  return parseFloat(profitLoss.toFixed(2));
};

export const calculateProfitLossPercentage = (
  entryPrice,
  exitPrice,
  tradeType
) => {
  const difference = exitPrice - entryPrice;
  const percentage =
    tradeType === "long"
      ? (difference / entryPrice) * 100
      : (-difference / entryPrice) * 100;
  return parseFloat(percentage.toFixed(2));
};

export const calculateTotalStats = (trades) => {
  if (!trades.length) return { totalProfitLoss: 0, winRate: 0, totalTrades: 0 };

  const profitableTrades = trades.filter(
    (trade) => trade.profitLoss > 0
  ).length;
  const totalProfitLoss = trades.reduce(
    (sum, trade) => sum + trade.profitLoss,
    0
  );
  const winRate = (profitableTrades / trades.length) * 100;

  return {
    totalProfitLoss: parseFloat(totalProfitLoss.toFixed(2)),
    winRate: parseFloat(winRate.toFixed(2)),
    totalTrades: trades.length,
    profitableTrades,
    losingTrades: trades.length - profitableTrades,
  };
};

export const filterTrades = (trades, filters) => {
  return trades.filter((trade) => {
    const matchesSymbol =
      !filters.symbol ||
      trade.symbol.toLowerCase().includes(filters.symbol.toLowerCase());
    const matchesType =
      !filters.tradeType || trade.tradeType === filters.tradeType;
    const matchesDate =
      (!filters.startDate || trade.date >= filters.startDate) &&
      (!filters.endDate || trade.date <= filters.endDate);
    const matchesResult =
      filters.profitability === "all" ||
      (filters.profitability === "profitable" && trade.profitLoss > 0) ||
      (filters.profitability === "losing" && trade.profitLoss <= 0);

    return matchesSymbol && matchesType && matchesDate && matchesResult;
  });
};
export const calculateRiskReward = (
  entryPrice,
  stopLoss,
  takeProfit,
  tradeType
) => {
  const risk =
    tradeType === "long" ? entryPrice - stopLoss : stopLoss - entryPrice;
  const reward =
    tradeType === "long" ? takeProfit - entryPrice : entryPrice - takeProfit;
  const ratio = risk > 0 ? reward / risk : 0;

  return {
    risk: parseFloat(risk.toFixed(2)),
    reward: parseFloat(reward.toFixed(2)),
    ratio: parseFloat(ratio.toFixed(2)),
  };
};

export const calculatePositionSize = (
  accountSize,
  riskPercent,
  entryPrice,
  stopLoss
) => {
  const riskAmount = accountSize * (riskPercent / 100);
  const priceDifference = Math.abs(entryPrice - stopLoss);
  const positionSize = riskAmount / priceDifference;

  return Math.floor(positionSize);
};

export const calculateDrawdown = (trades) => {
  if (!trades.length) return 0;

  let peak = 0;
  let maxDrawdown = 0;
  let runningTotal = 0;

  trades.forEach((trade) => {
    runningTotal += trade.profitLoss;
    if (runningTotal > peak) {
      peak = runningTotal;
    }
    const drawdown = peak - runningTotal;
    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown;
    }
  });

  return parseFloat(maxDrawdown.toFixed(2));
};

// ... existing calculations ...

export const formatINR = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const calculateTotalInvestment = (entryPrice, quantity) => {
  return entryPrice * quantity;
};

export const calculateNetProfitLoss = (profitLoss, commission = 0) => {
  return profitLoss - commission;
};
