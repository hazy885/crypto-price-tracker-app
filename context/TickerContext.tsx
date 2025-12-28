import React, { createContext, useContext, ReactNode } from "react";
import { useTicker, useFavorites } from "../utils/hooks";

interface Crypto {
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
}

interface MarketData {
  marketCap?: number;
  totalVolume?: number;
  circulatingSupply?: number;
  priceChange1h?: number;
  priceChange7d?: number;
  marketCapRank?: number;
}

interface TickerContextType {
  cryptos: Crypto[];
  sparklines: Record<string, number[]>;
  marketData: Record<string, MarketData>;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const TickerContext = createContext<TickerContextType | null>(null);

export function TickerProvider({ children }: { children: ReactNode }) {
  const ticker = useTicker();
  const favorites = useFavorites();

  return (
    <TickerContext.Provider value={{ ...ticker, ...favorites }}>
      {children}
    </TickerContext.Provider>
  );
}

export function useTickerContext() {
  const context = useContext(TickerContext);
  if (!context) {
    throw new Error("useTickerContext must be used within a TickerProvider");
  }
  return context;
}
