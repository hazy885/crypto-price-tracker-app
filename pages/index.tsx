import React, { useState } from "react";
import type { NextPage } from "next";

import NoSSR from "../components/NoSSR";
import Meta from "../components/Meta";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import Ticker from "../components/Ticker";
import Portfolio from "../components/Portfolio";
import Watchlist from "../components/Watchlist";
import NewsFeed from "../components/NewsFeed";
import CoinDetail from "../components/CoinDetail";
import { TickerProvider, useTickerContext } from "../context/TickerContext";

function HomeContent() {
  const [activeTab, setActiveTab] = useState("market");
  const [searchQuery, setSearchQuery] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null);

  const { cryptos, sparklines, marketData, favorites, toggleFavorite } = useTickerContext();

  const selectedCrypto = cryptos.find((c) => c.id === selectedCoinId) || null;

  const renderContent = () => {
    switch (activeTab) {
      case "portfolio":
        return <Portfolio />;
      case "watchlist":
        return (
          <Watchlist
            cryptos={cryptos}
            sparklines={sparklines}
            marketData={marketData}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectCoin={setSelectedCoinId}
          />
        );
      case "news":
        return <NewsFeed />;
      default:
        return <Ticker searchQuery={searchQuery} onSelectCoin={setSelectedCoinId} />;
    }
  };

  return (
    <NoSSR>
      <Meta />
      <div className="min-h-screen bg-dark-bg">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        <div className="ml-72">
          {/* Top Bar */}
          <TopBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            currency={currency}
            onCurrencyChange={setCurrency}
          />

          {/* Page Content */}
          <main className="p-6">
            {renderContent()}
          </main>
        </div>

        {/* Coin Detail Drawer */}
        {selectedCrypto && (
          <CoinDetail
            crypto={selectedCrypto}
            marketData={marketData[selectedCrypto.id]}
            sparkline={sparklines[selectedCrypto.id]}
            onClose={() => setSelectedCoinId(null)}
          />
        )}
      </div>
    </NoSSR>
  );
}

const Home: NextPage = () => {
  return (
    <TickerProvider>
      <HomeContent />
    </TickerProvider>
  );
};

export default Home;
