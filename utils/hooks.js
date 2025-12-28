import { useState, useEffect, useCallback, useRef } from "react";

import { getSymbols, findByValue } from "../utils";
import { CRYPTOCURRENCIES, COINGECKO_IDS } from "../configs";

const useTicker = () => {
  const [cryptos, setCryptos] = useState([...CRYPTOCURRENCIES]);
  const [sparklines, setSparklines] = useState({});
  const [marketData, setMarketData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchPrices = useCallback(async () => {
    try {
      const symbols = getSymbols();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(
        `https://api.binance.com/api/v3/ticker/24hr?symbols=${JSON.stringify(symbols)}`,
        { signal: controller.signal }
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Binance API error: ${response.status}`);
      }

      const data = await response.json();

      setCryptos((prevCryptos) =>
        prevCryptos.map((crypto) => {
          const ticker = findByValue(data, crypto.symbol, "symbol");
          if (ticker) {
            return {
              ...crypto,
              prevPrice: crypto.price,
              price: parseFloat(ticker.lastPrice),
              highPrice: parseFloat(ticker.highPrice),
              lowPrice: parseFloat(ticker.lowPrice),
              priceChangePercent: parseFloat(ticker.priceChangePercent),
              volume: parseFloat(ticker.quoteVolume),
            };
          }
          return crypto;
        })
      );

      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error("Failed to fetch prices:", err);
    }
  }, []);

  const fetchMarketData = useCallback(async () => {
    try {
      const ids = Object.values(COINGECKO_IDS).join(",");
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&sparkline=true&price_change_percentage=1h,24h,7d`,
        { signal: controller.signal }
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        console.warn("CoinGecko API returned:", response.status);
        return;
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        console.warn("CoinGecko API returned non-array data");
        return;
      }

      const sparklineData = {};
      const marketDataMap = {};

      data.forEach((coin) => {
        const cryptoId = Object.keys(COINGECKO_IDS).find(
          (key) => COINGECKO_IDS[key] === coin.id
        );
        if (cryptoId) {
          if (coin.sparkline_in_7d?.price) {
            sparklineData[cryptoId] = coin.sparkline_in_7d.price;
          }
          marketDataMap[cryptoId] = {
            marketCap: coin.market_cap,
            totalVolume: coin.total_volume,
            circulatingSupply: coin.circulating_supply,
            priceChange1h: coin.price_change_percentage_1h_in_currency,
            priceChange7d: coin.price_change_percentage_7d_in_currency,
            marketCapRank: coin.market_cap_rank,
          };
        }
      });

      setSparklines(sparklineData);
      setMarketData(marketDataMap);
    } catch (err) {
      console.error("Failed to fetch market data:", err);
    }
  }, []);

  useEffect(() => {
    // Fetch prices immediately and in parallel with market data
    fetchPrices();
    fetchMarketData();

    const priceInterval = setInterval(fetchPrices, 5000);
    const marketInterval = setInterval(fetchMarketData, 120000); // 2 minutes to avoid rate limits

    return () => {
      clearInterval(priceInterval);
      clearInterval(marketInterval);
    };
  }, [fetchPrices, fetchMarketData]);

  return { cryptos, sparklines, marketData, loading, error, lastUpdated };
};

const useMarketStats = () => {
  const [stats, setStats] = useState({
    totalMarketCap: 0,
    totalVolume: 0,
    btcDominance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        const response = await fetch(
          "https://api.coingecko.com/api/v3/global",
          { signal: controller.signal }
        );

        clearTimeout(timeoutId);

        if (!response.ok) throw new Error("Failed to fetch market stats");

        const data = await response.json();
        setStats({
          totalMarketCap: data.data.total_market_cap.usd,
          totalVolume: data.data.total_volume.usd,
          btcDominance: data.data.market_cap_percentage.btc,
        });
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch market stats:", err);
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 120000); // 2 minutes to avoid rate limits
    return () => clearInterval(interval);
  }, []);

  return { stats, loading };
};

const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("crypto-favorites");
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to load favorites:", err);
    }
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const newFavorites = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      try {
        localStorage.setItem("crypto-favorites", JSON.stringify(newFavorites));
      } catch (err) {
        console.error("Failed to save favorites:", err);
      }
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites]);

  return { favorites, toggleFavorite, isFavorite };
};

export { useTicker, useMarketStats, useFavorites };
