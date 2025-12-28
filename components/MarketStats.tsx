import React from "react";
import { useMarketStats } from "../utils/hooks";

function formatLargeNumber(num: number): string {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
}

export default function MarketStats() {
  const { stats, loading } = useMarketStats();

  if (loading) {
    return (
      <div className="flex gap-6 text-sm">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="h-3 bg-dark-card rounded w-16 mb-1.5"></div>
            <div className="h-4 bg-dark-card rounded w-20"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <div>
        <p className="text-text-muted text-xs uppercase tracking-wider mb-0.5">Market Cap</p>
        <p className="text-text-primary font-medium">{formatLargeNumber(stats.totalMarketCap)}</p>
      </div>
      <div>
        <p className="text-text-muted text-xs uppercase tracking-wider mb-0.5">24h Volume</p>
        <p className="text-text-primary font-medium">{formatLargeNumber(stats.totalVolume)}</p>
      </div>
      <div>
        <p className="text-text-muted text-xs uppercase tracking-wider mb-0.5">BTC Dominance</p>
        <p className="text-text-primary font-medium">{stats.btcDominance.toFixed(1)}%</p>
      </div>
    </div>
  );
}
