/* eslint-disable @next/next/no-img-element */
import React from "react";
import { formatPrice } from "../utils";
import SparklineChart from "./SparklineChart";

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  iconCode: number;
  price: number;
  priceChangePercent?: number;
}

interface MarketData {
  marketCap?: number;
  priceChange1h?: number;
  priceChange7d?: number;
}

interface Props {
  cryptos: Crypto[];
  sparklines: Record<string, number[]>;
  marketData: Record<string, MarketData>;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectCoin: (id: string) => void;
}

export default function Watchlist({ cryptos, sparklines, marketData, favorites, onToggleFavorite, onSelectCoin }: Props) {
  const watchlistCryptos = cryptos.filter((c) => favorites.includes(c.id));

  if (watchlistCryptos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-20 h-20 rounded-full bg-dark-card border border-dark-border flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">No favorites yet</h3>
        <p className="text-sm text-text-muted text-center max-w-sm">
          Add coins to your watchlist by clicking the star icon on any cryptocurrency in the market view.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Your Watchlist</h2>
          <p className="text-sm text-text-muted">{watchlistCryptos.length} coins tracked</p>
        </div>
        <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-sm text-text-secondary hover:text-text-primary transition-colors">
          Edit List
        </button>
      </div>

      {/* Watchlist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {watchlistCryptos.map((crypto) => {
          const change = crypto.priceChangePercent || 0;
          const isUp = change > 0;
          const data = marketData[crypto.id] || {};

          return (
            <div
              key={crypto.id}
              onClick={() => onSelectCoin(crypto.id)}
              className="bg-dark-card border border-dark-border rounded-2xl p-5 hover:border-white/20 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${crypto.iconCode}.png`}
                    alt={crypto.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-text-primary">{crypto.name}</p>
                    <p className="text-xs text-text-muted">{crypto.symbol.replace("USDT", "")}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleFavorite(crypto.id); }}
                  className="p-1.5 hover:bg-dark-border rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-text-primary">{formatPrice(crypto.price)}</p>
                  <p className={`text-sm font-medium ${isUp ? "text-accent-green" : "text-accent-red"}`}>
                    {isUp ? "+" : ""}{change.toFixed(2)}%
                  </p>
                </div>
                <div className="w-24 h-12">
                  <SparklineChart data={sparklines[crypto.id] || []} width={96} height={48} />
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-4 pt-4 border-t border-dark-border grid grid-cols-3 gap-2">
                <div>
                  <p className="text-[10px] text-text-muted uppercase">1H</p>
                  <p className={`text-xs font-medium ${(data.priceChange1h || 0) >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                    {(data.priceChange1h || 0) >= 0 ? "+" : ""}{(data.priceChange1h || 0).toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase">24H</p>
                  <p className={`text-xs font-medium ${change >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                    {change >= 0 ? "+" : ""}{change.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted uppercase">7D</p>
                  <p className={`text-xs font-medium ${(data.priceChange7d || 0) >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                    {(data.priceChange7d || 0) >= 0 ? "+" : ""}{(data.priceChange7d || 0).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Price Alerts */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-text-primary">Price Alerts</h3>
          <button className="text-sm text-accent-green hover:text-accent-green/80 font-medium">
            + Create Alert
          </button>
        </div>
        <div className="text-center py-8">
          <svg className="w-12 h-12 text-text-muted mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
          <p className="text-sm text-text-muted">No price alerts set</p>
          <p className="text-xs text-text-muted mt-1">Get notified when prices hit your targets</p>
        </div>
      </div>
    </div>
  );
}
