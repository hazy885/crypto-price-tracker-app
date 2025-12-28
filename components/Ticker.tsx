import React, { useMemo, useState } from "react";

import CryptoRow from "./CryptoRow";
import StatsCards from "./StatsCards";
import TimeFilter from "./TimeFilter";
import TrendingCoins from "./TrendingCoins";
import { useTickerContext } from "../context/TickerContext";

interface Props {
  searchQuery: string;
  onSelectCoin?: (id: string) => void;
}

type SortKey = "rank" | "name" | "price" | "change" | "marketCap" | "volume" | "favorite";
type SortDir = "asc" | "desc";
type TimePeriod = "1h" | "24h" | "7d";

export default function Ticker({ searchQuery, onSelectCoin }: Props) {
  const { cryptos, sparklines, marketData, loading, lastUpdated, isFavorite, toggleFavorite } = useTickerContext();
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("24h");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir(key === "change" ? "desc" : "asc");
    }
  };

  const sortedCryptos = useMemo(() => {
    let filtered = cryptos;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(query) ||
          crypto.id.toLowerCase().includes(query)
      );
    }

    return [...filtered].sort((a, b) => {
      let comparison = 0;
      const aMarket = marketData[a.id] || {};
      const bMarket = marketData[b.id] || {};

      const getChange = (crypto: typeof a, market: typeof aMarket) => {
        if (timePeriod === "1h") return market.priceChange1h || 0;
        if (timePeriod === "7d") return market.priceChange7d || 0;
        return crypto.priceChangePercent || 0;
      };

      switch (sortKey) {
        case "favorite":
          comparison = (isFavorite(b.id) ? 1 : 0) - (isFavorite(a.id) ? 1 : 0);
          break;
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "price":
          comparison = a.price - b.price;
          break;
        case "change":
          comparison = getChange(a, aMarket) - getChange(b, bMarket);
          break;
        case "marketCap":
          comparison = (aMarket.marketCap || 0) - (bMarket.marketCap || 0);
          break;
        case "volume":
          comparison = (a.volume || 0) - (b.volume || 0);
          break;
        default:
          comparison = (aMarket.marketCapRank || 999) - (bMarket.marketCapRank || 999);
      }

      return sortDir === "desc" ? -comparison : comparison;
    });
  }, [cryptos, searchQuery, sortKey, sortDir, isFavorite, marketData, timePeriod]);

  const SortIcon = ({ active, dir }: { active: boolean; dir: SortDir }) => {
    if (!active) return null;
    return (
      <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {dir === "asc" ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        )}
      </svg>
    );
  };

  if (sortedCryptos.length === 0 && !loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-text-muted">
        <p className="text-sm">No results found</p>
      </div>
    );
  }

  return (
    <div>
      <StatsCards cryptos={cryptos} marketData={marketData} />

      <TrendingCoins cryptos={cryptos} onSelect={onSelectCoin} />

      <div className="flex items-center justify-between mb-4">
        <TimeFilter selected={timePeriod} onChange={(p) => setTimePeriod(p as TimePeriod)} />
        {lastUpdated && (
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></span>
            <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-dark-border">
        <table className="w-full">
          <thead>
            <tr className="bg-dark-card border-b border-dark-border">
              <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider w-12"></th>
              <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider w-12">#</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">
                <button onClick={() => handleSort("name")} className="flex items-center hover:text-text-primary transition-colors">
                  Name <SortIcon active={sortKey === "name"} dir={sortDir} />
                </button>
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">
                <button onClick={() => handleSort("price")} className="flex items-center justify-end ml-auto hover:text-text-primary transition-colors">
                  Price <SortIcon active={sortKey === "price"} dir={sortDir} />
                </button>
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">
                <button onClick={() => handleSort("change")} className="flex items-center justify-end ml-auto hover:text-text-primary transition-colors">
                  {timePeriod.toUpperCase()} % <SortIcon active={sortKey === "change"} dir={sortDir} />
                </button>
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider hidden xl:table-cell">
                <button onClick={() => handleSort("marketCap")} className="flex items-center justify-end ml-auto hover:text-text-primary transition-colors">
                  Market Cap <SortIcon active={sortKey === "marketCap"} dir={sortDir} />
                </button>
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider hidden xl:table-cell">
                <button onClick={() => handleSort("volume")} className="flex items-center justify-end ml-auto hover:text-text-primary transition-colors">
                  Volume (24h) <SortIcon active={sortKey === "volume"} dir={sortDir} />
                </button>
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider hidden md:table-cell w-32">7 Days</th>
            </tr>
          </thead>
          <tbody className="bg-dark-bg">
            {sortedCryptos.map((crypto, index) => (
              <CryptoRow
                key={crypto.id}
                crypto={crypto}
                rank={marketData[crypto.id]?.marketCapRank || index + 1}
                sparkline={sparklines[crypto.id]}
                marketData={marketData[crypto.id]}
                isFavorite={isFavorite(crypto.id)}
                onToggleFavorite={() => toggleFavorite(crypto.id)}
                onSelect={() => onSelectCoin?.(crypto.id)}
                timePeriod={timePeriod}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
