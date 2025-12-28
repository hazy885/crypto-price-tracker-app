/* eslint-disable @next/next/no-img-element */
import React from "react";
import { formatPrice } from "../utils";

interface MarketData {
  marketCap?: number;
  totalVolume?: number;
  circulatingSupply?: number;
  priceChange1h?: number;
  priceChange7d?: number;
  marketCapRank?: number;
}

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  iconCode: number;
  price: number;
  highPrice: number;
  lowPrice: number;
  priceChangePercent?: number;
  volume?: number;
  explorer: string;
}

interface Props {
  crypto: Crypto | null;
  marketData?: MarketData;
  sparkline?: number[];
  onClose: () => void;
}

function formatCompact(num: number): string {
  if (!num) return "-";
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

function formatSupply(num: number): string {
  if (!num) return "-";
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
  return num.toLocaleString();
}

export default function CoinDetail({ crypto, marketData, sparkline, onClose }: Props) {
  if (!crypto) return null;

  const priceChange24h = crypto.priceChangePercent || 0;
  const priceChange1h = marketData?.priceChange1h || 0;
  const priceChange7d = marketData?.priceChange7d || 0;

  const StatItem = ({ label, value, change }: { label: string; value: string; change?: number }) => (
    <div className="flex justify-between items-center py-3 border-b border-dark-border/50">
      <span className="text-sm text-text-muted">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-text-primary">{value}</span>
        {change !== undefined && (
          <span className={`text-xs font-medium ${change > 0 ? "text-accent-green" : change < 0 ? "text-accent-red" : "text-text-muted"}`}>
            {change > 0 ? "+" : ""}{change.toFixed(2)}%
          </span>
        )}
      </div>
    </div>
  );

  // Calculate price range position
  const priceRange = crypto.highPrice - crypto.lowPrice;
  const pricePosition = priceRange > 0 ? ((crypto.price - crypto.lowPrice) / priceRange) * 100 : 50;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />
      <div
        className="relative w-full max-w-md bg-dark-card border-l border-dark-border h-full overflow-y-auto animate-slide-in-right scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-dark-card border-b border-dark-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${crypto.iconCode}.png`}
              alt={crypto.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="font-semibold text-text-primary">{crypto.name}</h2>
              <p className="text-sm text-text-muted">{crypto.symbol.replace("USDT", "")}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-border rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Price */}
        <div className="p-4 border-b border-dark-border">
          <p className="text-3xl font-bold text-text-primary mb-1">
            {formatPrice(crypto.price)}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className={priceChange24h >= 0 ? "text-accent-green" : "text-accent-red"}>
              {priceChange24h >= 0 ? "+" : ""}{priceChange24h.toFixed(2)}% (24h)
            </span>
          </div>
        </div>

        {/* 24h Range */}
        <div className="p-4 border-b border-dark-border">
          <p className="text-xs text-text-muted mb-2">24h Range</p>
          <div className="flex items-center justify-between text-xs text-text-muted mb-2">
            <span>{formatPrice(crypto.lowPrice)}</span>
            <span>{formatPrice(crypto.highPrice)}</span>
          </div>
          <div className="h-2 bg-dark-border rounded-full relative">
            <div
              className="absolute top-0 h-2 bg-gradient-to-r from-accent-red via-yellow-500 to-accent-green rounded-full"
              style={{ width: "100%" }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border-2 border-dark-card"
              style={{ left: `calc(${pricePosition}% - 6px)` }}
            />
          </div>
        </div>

        {/* Price Changes */}
        <div className="p-4 border-b border-dark-border">
          <p className="text-xs text-text-muted uppercase tracking-wider mb-3">Price Changes</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-dark-bg rounded-lg p-3 text-center">
              <p className="text-xs text-text-muted mb-1">1H</p>
              <p className={`text-sm font-medium ${priceChange1h >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                {priceChange1h >= 0 ? "+" : ""}{priceChange1h.toFixed(2)}%
              </p>
            </div>
            <div className="bg-dark-bg rounded-lg p-3 text-center">
              <p className="text-xs text-text-muted mb-1">24H</p>
              <p className={`text-sm font-medium ${priceChange24h >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                {priceChange24h >= 0 ? "+" : ""}{priceChange24h.toFixed(2)}%
              </p>
            </div>
            <div className="bg-dark-bg rounded-lg p-3 text-center">
              <p className="text-xs text-text-muted mb-1">7D</p>
              <p className={`text-sm font-medium ${priceChange7d >= 0 ? "text-accent-green" : "text-accent-red"}`}>
                {priceChange7d >= 0 ? "+" : ""}{priceChange7d.toFixed(2)}%
              </p>
            </div>
          </div>
        </div>

        {/* Market Stats */}
        <div className="p-4 border-b border-dark-border">
          <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Market Stats</p>
          <StatItem label="Market Cap" value={formatCompact(marketData?.marketCap || 0)} />
          <StatItem label="24h Volume" value={formatCompact(crypto.volume || marketData?.totalVolume || 0)} />
          <StatItem label="Circulating Supply" value={formatSupply(marketData?.circulatingSupply || 0)} />
          <StatItem label="Market Cap Rank" value={`#${marketData?.marketCapRank || "-"}`} />
        </div>

        {/* Quick Links */}
        <div className="p-4">
          <p className="text-xs text-text-muted uppercase tracking-wider mb-3">Quick Links</p>
          <div className="flex gap-2">
            <a
              href={crypto.explorer}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-4 bg-dark-bg hover:bg-dark-border rounded-lg text-sm text-text-secondary text-center transition-colors"
            >
              Explorer
            </a>
            <a
              href={`https://www.binance.com/en/trade/${crypto.id}_USDT`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-4 bg-dark-bg hover:bg-dark-border rounded-lg text-sm text-text-secondary text-center transition-colors"
            >
              Trade
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
