/* eslint-disable @next/next/no-img-element */
import React, { memo } from "react";

import SparklineChart from "./SparklineChart";
import { formatPrice } from "../utils";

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
    explorer: string;
  };
  sparkline?: number[];
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function Crypto({ crypto, sparkline, isFavorite, onToggleFavorite }: Props) {
  const priceChangePercent = crypto.priceChangePercent || 0;
  const isUp = priceChangePercent > 0;
  const isDown = priceChangePercent < 0;

  return (
    <div className="card group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${crypto.iconCode}.png`}
            alt={crypto.name}
            className="w-9 h-9"
          />
          <div>
            <h3 className="font-medium text-text-primary">{crypto.name}</h3>
            <p className="text-text-muted text-xs">{crypto.id}</p>
          </div>
        </div>
        <button
          onClick={onToggleFavorite}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            className={`w-4 h-4 ${isFavorite ? "text-yellow-500 fill-yellow-500" : "text-text-muted"}`}
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        </button>
      </div>

      <div className="mb-3">
        <SparklineChart data={sparkline || []} width={180} height={40} />
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-lg font-semibold text-text-primary font-mono">
          {formatPrice(crypto.price)}
        </span>
        <span
          className={`text-xs font-medium ${
            isUp ? "text-accent-green" : isDown ? "text-accent-red" : "text-text-muted"
          }`}
        >
          {isUp ? "+" : ""}{priceChangePercent.toFixed(2)}%
        </span>
      </div>

      <div className="flex justify-between text-xs text-text-muted mt-2 pt-2 border-t border-dark-border/50">
        <span>H {formatPrice(crypto.highPrice)}</span>
        <span>L {formatPrice(crypto.lowPrice)}</span>
      </div>
    </div>
  );
}

export default memo(Crypto);
