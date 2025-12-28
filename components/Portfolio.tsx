/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { formatPrice } from "../utils";

interface Holding {
  id: string;
  name: string;
  symbol: string;
  iconCode: number;
  amount: number;
  avgPrice: number;
  currentPrice: number;
}

// Demo holdings data
const demoHoldings: Holding[] = [
  { id: "BTC", name: "Bitcoin", symbol: "BTC", iconCode: 1, amount: 0.5, avgPrice: 42000, currentPrice: 43250 },
  { id: "ETH", name: "Ethereum", symbol: "ETH", iconCode: 1027, amount: 4.2, avgPrice: 2200, currentPrice: 2340 },
  { id: "SOL", name: "Solana", symbol: "SOL", iconCode: 5426, amount: 25, avgPrice: 95, currentPrice: 102 },
];

export default function Portfolio() {
  const [holdings] = useState<Holding[]>(demoHoldings);

  const totalValue = holdings.reduce((sum, h) => sum + h.amount * h.currentPrice, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.amount * h.avgPrice, 0);
  const totalPnL = totalValue - totalCost;
  const totalPnLPercent = (totalPnL / totalCost) * 100;

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 bg-gradient-to-br from-dark-card to-dark-card/50 border border-dark-border rounded-2xl p-6">
          <p className="text-sm text-text-muted mb-2">Total Portfolio Value</p>
          <p className="text-4xl font-bold text-text-primary mb-2">{formatPrice(totalValue)}</p>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${totalPnL >= 0 ? "text-accent-green" : "text-accent-red"}`}>
              {totalPnL >= 0 ? "+" : ""}{formatPrice(totalPnL)}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${totalPnL >= 0 ? "bg-accent-green/20 text-accent-green" : "bg-accent-red/20 text-accent-red"}`}>
              {totalPnL >= 0 ? "+" : ""}{totalPnLPercent.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <p className="text-sm text-text-muted mb-2">24h Change</p>
          <p className="text-2xl font-bold text-accent-green">+$1,245.32</p>
          <p className="text-xs text-text-muted mt-1">+2.34% today</p>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <p className="text-sm text-text-muted mb-2">Best Performer</p>
          <div className="flex items-center gap-2">
            <img
              src="https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png"
              alt="Solana"
              className="w-8 h-8 rounded-full"
            />
            <div>
              <p className="font-medium text-text-primary">Solana</p>
              <p className="text-xs text-accent-green">+7.37%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings */}
      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-border flex items-center justify-between">
          <h3 className="font-medium text-text-primary">Your Holdings</h3>
          <button className="text-sm text-accent-green hover:text-accent-green/80 font-medium transition-colors">
            + Add Asset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left py-3 px-6 text-xs font-medium text-text-muted uppercase">Asset</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-text-muted uppercase">Price</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-text-muted uppercase">Holdings</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-text-muted uppercase">Avg. Cost</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-text-muted uppercase">P&L</th>
                <th className="text-right py-3 px-6 text-xs font-medium text-text-muted uppercase">Value</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding) => {
                const value = holding.amount * holding.currentPrice;
                const cost = holding.amount * holding.avgPrice;
                const pnl = value - cost;
                const pnlPercent = (pnl / cost) * 100;

                return (
                  <tr key={holding.id} className="border-b border-dark-border/50 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${holding.iconCode}.png`}
                          alt={holding.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-text-primary">{holding.name}</p>
                          <p className="text-xs text-text-muted">{holding.symbol}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-medium text-text-primary">{formatPrice(holding.currentPrice)}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-text-primary">{holding.amount} {holding.symbol}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-text-secondary">{formatPrice(holding.avgPrice)}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex flex-col items-end">
                        <span className={pnl >= 0 ? "text-accent-green" : "text-accent-red"}>
                          {pnl >= 0 ? "+" : ""}{formatPrice(pnl)}
                        </span>
                        <span className={`text-xs ${pnl >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                          {pnl >= 0 ? "+" : ""}{pnlPercent.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-medium text-text-primary">{formatPrice(value)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation Chart Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="font-medium text-text-primary mb-4">Allocation</h3>
          <div className="flex items-center gap-4">
            <div className="w-32 h-32 rounded-full border-8 border-accent-green relative">
              <div className="absolute inset-2 rounded-full border-8 border-blue-500"></div>
              <div className="absolute inset-4 rounded-full border-8 border-purple-500"></div>
            </div>
            <div className="space-y-2">
              {holdings.map((h) => {
                const value = h.amount * h.currentPrice;
                const percent = (value / totalValue) * 100;
                return (
                  <div key={h.id} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${h.id === "BTC" ? "bg-accent-green" : h.id === "ETH" ? "bg-blue-500" : "bg-purple-500"}`}></div>
                    <span className="text-sm text-text-secondary">{h.name}</span>
                    <span className="text-sm font-medium text-text-primary">{percent.toFixed(1)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="font-medium text-text-primary mb-4">Performance</h3>
          <div className="h-32 flex items-end gap-1">
            {[40, 55, 45, 60, 52, 68, 75, 65, 80, 72, 85, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-accent-green/30 rounded-t hover:bg-accent-green/50 transition-colors"
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-text-muted">
            <span>Jan</span>
            <span>Dec</span>
          </div>
        </div>
      </div>
    </div>
  );
}
