/* eslint-disable @next/next/no-img-element */
import React from "react";
import { formatPrice } from "../utils";

interface Crypto {
  id: string;
  name: string;
  iconCode: number;
  price: number;
  priceChangePercent?: number;
}

interface Props {
  cryptos: Crypto[];
  marketData: Record<string, { marketCap?: number; totalVolume?: number }>;
}

function formatCompact(num: number): string {
  if (!num) return "$0";
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  return `$${num.toLocaleString()}`;
}

export default function StatsCards({ cryptos, marketData }: Props) {
  const sortedByChange = [...cryptos]
    .filter((c) => c.priceChangePercent !== undefined)
    .sort((a, b) => (b.priceChangePercent || 0) - (a.priceChangePercent || 0));

  const topGainer = sortedByChange[0];
  const topLoser = sortedByChange[sortedByChange.length - 1];

  const totalVolume = Object.values(marketData).reduce(
    (sum, data) => sum + (data.totalVolume || 0),
    0
  );

  const totalMarketCap = Object.values(marketData).reduce(
    (sum, data) => sum + (data.marketCap || 0),
    0
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {/* Top Gainer */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Top Gainer
          </span>
          <span className="text-[10px] text-accent-green bg-accent-green/10 px-2 py-1 rounded-full font-medium">
            24H
          </span>
        </div>
        {topGainer && (
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${topGainer.iconCode}.png`}
                alt={topGainer.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent-green rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary truncate">{topGainer.name}</p>
              <p className="text-sm text-text-muted">{formatPrice(topGainer.price)}</p>
            </div>
            <span className="text-lg font-bold text-accent-green">
              +{topGainer.priceChangePercent?.toFixed(2)}%
            </span>
          </div>
        )}
      </div>

      {/* Top Loser */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Top Loser
          </span>
          <span className="text-[10px] text-accent-red bg-accent-red/10 px-2 py-1 rounded-full font-medium">
            24H
          </span>
        </div>
        {topLoser && (
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${topLoser.iconCode}.png`}
                alt={topLoser.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent-red rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-text-primary truncate">{topLoser.name}</p>
              <p className="text-sm text-text-muted">{formatPrice(topLoser.price)}</p>
            </div>
            <span className="text-lg font-bold text-accent-red">
              {topLoser.priceChangePercent?.toFixed(2)}%
            </span>
          </div>
        )}
      </div>

      {/* Market Cap */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Market Cap
          </span>
          <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-text-primary">{formatCompact(totalMarketCap)}</span>
        </div>
        <p className="text-xs text-text-muted mt-2">Total tracked assets</p>
      </div>

      {/* 24h Volume */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            24h Volume
          </span>
          <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-text-primary">
            {formatCompact(totalVolume)}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-text-muted">
          <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></span>
          <span>Trading activity</span>
        </div>
      </div>
    </div>
  );
}
