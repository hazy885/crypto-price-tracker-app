import React from "react";
import { useMarketStats } from "../utils/hooks";

function formatCompact(num: number): string {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
  return `$${num.toLocaleString()}`;
}

export default function Header() {
  const { stats, loading } = useMarketStats();

  return (
    <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
      <div className="px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <h1 className="text-base font-semibold tracking-tight flex items-center gap-2">
              <svg className="w-5 h-5 text-text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>CryptoTracker</span>
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            {loading ? (
              <div className="flex gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse h-4 w-20 bg-dark-card rounded" />
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-text-muted">Market Cap:</span>
                  <span className="font-medium">{formatCompact(stats.totalMarketCap)}</span>
                </div>
                <div className="w-px h-4 bg-dark-border" />
                <div className="flex items-center gap-2">
                  <span className="text-text-muted">24h Vol:</span>
                  <span className="font-medium">{formatCompact(stats.totalVolume)}</span>
                </div>
                <div className="w-px h-4 bg-dark-border" />
                <div className="flex items-center gap-2">
                  <span className="text-text-muted">BTC:</span>
                  <span className="font-medium">{stats.btcDominance.toFixed(1)}%</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
