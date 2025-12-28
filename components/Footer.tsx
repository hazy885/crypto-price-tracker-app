import React from "react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-dark-border">
      <div className="px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span className="font-semibold text-text-primary">CryptoTracker</span>
            </div>
            <p className="text-sm text-text-muted max-w-sm">
              Real-time cryptocurrency prices and market data. Track your favorite coins and stay updated with the latest market movements.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.binance.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  Binance
                </a>
              </li>
              <li>
                <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  CoinGecko
                </a>
              </li>
              <li>
                <a href="https://coinmarketcap.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  CoinMarketCap
                </a>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">Learn</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://bitcoin.org" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  What is Bitcoin?
                </a>
              </li>
              <li>
                <a href="https://ethereum.org" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  Ethereum Guide
                </a>
              </li>
              <li>
                <a href="https://academy.binance.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-text-primary transition-colors">
                  Crypto Academy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-dark-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">
            Data provided by Binance & CoinGecko APIs
          </p>
          <p className="text-xs text-text-muted">
            Prices update every 5 seconds
          </p>
        </div>
      </div>
    </footer>
  );
}
