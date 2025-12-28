/* eslint-disable @next/next/no-img-element */
import React, { memo } from "react";

import SparklineChart from "./SparklineChart";
import { formatPrice } from "../utils";

interface MarketData {
  marketCap?: number;
  totalVolume?: number;
  circulatingSupply?: number;
  priceChange1h?: number;
  priceChange7d?: number;
  marketCapRank?: number;
}

interface Props {
  crypto: {
    id: string;
    name: string;
    symbol: string;
    iconCode: number;
    price: number;
    highPrice: number;
    lowPrice: number;
    prevPrice: number;
    priceChangePercent?: number;
    volume?: number;
    explorer: string;
  };
  rank: number;
  sparkline?: number[];
  marketData?: MarketData;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelect?: () => void;
  timePeriod?: "1h" | "24h" | "7d";
}

function formatCompact(num: number): string {
  if (!num) return "-";
  if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

function CryptoRow({ crypto, rank, sparkline, marketData, isFavorite, onToggleFavorite, onSelect, timePeriod = "24h" }: Props) {
  const getPriceChange = () => {
    if (timePeriod === "1h") return marketData?.priceChange1h || 0;
    if (timePeriod === "7d") return marketData?.priceChange7d || 0;
    return crypto.priceChangePercent || 0;
  };

  const priceChangePercent = getPriceChange();
  const isUp = priceChangePercent > 0;
  const isDown = priceChangePercent < 0;

  return (
    <tr
      className="border-b border-dark-border/50 hover:bg-dark-card/50 transition-colors group cursor-pointer"
      onClick={onSelect}
    >
      <td className="py-4 px-4">
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
          className={`transition-opacity ${isFavorite ? "opacity-100" : "opacity-30 group-hover:opacity-100"}`}
        >
          <svg
            className={`w-4 h-4 ${isFavorite ? "text-yellow-400 fill-yellow-400" : "text-text-muted"}`}
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        </button>
      </td>

      <td className="py-4 px-4 text-sm text-text-muted">{rank}</td>

      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <img
            src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${crypto.iconCode}.png`}
            alt={crypto.name}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <p className="font-medium text-sm text-text-primary">{crypto.name}</p>
            <p className="text-xs text-text-muted">{crypto.id}</p>
          </div>
        </div>
      </td>

      <td className="py-4 px-4 text-right">
        <span className="font-medium text-sm tabular-nums">{formatPrice(crypto.price)}</span>
      </td>

      <td className="py-4 px-4 text-right">
        <span className={`text-sm font-medium tabular-nums ${isUp ? "text-accent-green" : isDown ? "text-accent-red" : "text-text-muted"}`}>
          {isUp ? "+" : ""}{priceChangePercent.toFixed(2)}%
        </span>
      </td>

      <td className="py-4 px-4 text-right hidden xl:table-cell">
        <span className="text-sm text-text-secondary tabular-nums">
          {formatCompact(marketData?.marketCap || 0)}
        </span>
      </td>

      <td className="py-4 px-4 text-right hidden xl:table-cell">
        <span className="text-sm text-text-secondary tabular-nums">
          {formatCompact(crypto.volume || marketData?.totalVolume || 0)}
        </span>
      </td>

      <td className="py-4 px-4 text-right hidden md:table-cell">
        <div className="flex justify-end">
          <SparklineChart data={sparkline || []} width={100} height={32} />
        </div>
      </td>
    </tr>
  );
}

export default memo(CryptoRow);
