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
  onSelect?: (id: string) => void;
}

export default function TrendingCoins({ cryptos, onSelect }: Props) {
  // Get top 6 coins by absolute price change (most volatile)
  const trending = [...cryptos]
    .filter((c) => c.priceChangePercent !== undefined)
    .sort((a, b) => Math.abs(b.priceChangePercent || 0) - Math.abs(a.priceChangePercent || 0))
    .slice(0, 6);

  if (trending.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">Trending Now</h3>
            <p className="text-xs text-text-muted">Most volatile in 24h</p>
          </div>
        </div>
        <button className="text-xs text-text-muted hover:text-text-primary transition-colors">
          View All
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {trending.map((crypto, index) => {
          const isUp = (crypto.priceChangePercent || 0) > 0;
          return (
            <button
              key={crypto.id}
              onClick={() => onSelect?.(crypto.id)}
              className="flex-shrink-0 bg-dark-card border border-dark-border rounded-2xl p-4 min-w-[180px] hover:border-white/20 hover-lift transition-all text-left group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <img
                    src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${crypto.iconCode}.png`}
                    alt={crypto.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-text-primary group-hover:text-white transition-colors">{crypto.name}</p>
                    <p className="text-[10px] text-text-muted">#{index + 1} Trending</p>
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-lg font-bold text-text-primary">{formatPrice(crypto.price)}</p>
                  <p className={`text-sm font-medium ${isUp ? "text-accent-green" : "text-accent-red"}`}>
                    {isUp ? "+" : ""}{crypto.priceChangePercent?.toFixed(2)}%
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isUp ? "bg-accent-green/20" : "bg-accent-red/20"}`}>
                  <svg className={`w-5 h-5 ${isUp ? "text-accent-green" : "text-accent-red"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isUp ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    )}
                  </svg>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
