/* eslint-disable @next/next/no-img-element */
import React from "react";

interface NewsItem {
  id: number;
  title: string;
  source: string;
  time: string;
  image: string;
  category: string;
  trending?: boolean;
}

const demoNews: NewsItem[] = [
  {
    id: 1,
    title: "Bitcoin ETF Sees Record Inflows as Institutional Interest Grows",
    source: "CoinDesk",
    time: "2h ago",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400",
    category: "Bitcoin",
    trending: true,
  },
  {
    id: 2,
    title: "Ethereum Layer 2 Solutions Hit All-Time High in Total Value Locked",
    source: "The Block",
    time: "4h ago",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
    category: "Ethereum",
  },
  {
    id: 3,
    title: "DeFi Protocol Launches New Governance Token with Unique Mechanics",
    source: "Decrypt",
    time: "6h ago",
    image: "https://images.unsplash.com/photo-1642104704074-907c0698b98d?w=400",
    category: "DeFi",
  },
  {
    id: 4,
    title: "Major Bank Announces Plans to Offer Crypto Custody Services",
    source: "Bloomberg",
    time: "8h ago",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400",
    category: "Adoption",
    trending: true,
  },
  {
    id: 5,
    title: "Solana Network Processes Record Number of Transactions",
    source: "CryptoSlate",
    time: "10h ago",
    image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=400",
    category: "Solana",
  },
];

const categories = ["All", "Bitcoin", "Ethereum", "DeFi", "NFTs", "Regulation"];

export default function NewsFeed() {
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredNews = activeCategory === "All"
    ? demoNews
    : demoNews.filter(n => n.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Crypto News</h2>
          <p className="text-sm text-text-muted">Stay updated with the latest market news</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
              activeCategory === category
                ? "bg-accent-green text-dark-bg"
                : "bg-dark-card text-text-muted hover:text-text-primary border border-dark-border"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured News */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {demoNews.filter(n => n.trending).map((news) => (
          <div
            key={news.id}
            className="group bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-white/20 transition-all cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 to-transparent"></div>
              <span className="absolute top-4 left-4 px-3 py-1 bg-accent-red text-white text-xs font-medium rounded-full">
                Trending
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-accent-green font-medium">{news.category}</span>
                <span className="text-xs text-text-muted">•</span>
                <span className="text-xs text-text-muted">{news.time}</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-green transition-colors line-clamp-2">
                {news.title}
              </h3>
              <p className="text-sm text-text-muted mt-2">{news.source}</p>
            </div>
          </div>
        ))}
      </div>

      {/* News List */}
      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-border">
          <h3 className="font-medium text-text-primary">Latest Updates</h3>
        </div>
        <div className="divide-y divide-dark-border">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              className="flex items-start gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <img
                src={news.image}
                alt={news.title}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-accent-green font-medium">{news.category}</span>
                  <span className="text-xs text-text-muted">•</span>
                  <span className="text-xs text-text-muted">{news.time}</span>
                </div>
                <h4 className="font-medium text-text-primary line-clamp-2 hover:text-accent-green transition-colors">
                  {news.title}
                </h4>
                <p className="text-xs text-text-muted mt-1">{news.source}</p>
              </div>
              <button className="p-2 hover:bg-dark-border rounded-lg transition-colors flex-shrink-0">
                <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Market Sentiment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-text-muted mb-4">Market Sentiment</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-green to-emerald-600 flex items-center justify-center">
              <span className="text-xl font-bold text-white">72</span>
            </div>
            <div>
              <p className="text-lg font-semibold text-accent-green">Greed</p>
              <p className="text-xs text-text-muted">Fear & Greed Index</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-text-muted mb-4">Social Trending</h3>
          <div className="space-y-2">
            {["#Bitcoin", "#ETH", "#Solana"].map((tag, i) => (
              <div key={tag} className="flex items-center justify-between">
                <span className="text-sm text-text-primary">{tag}</span>
                <span className="text-xs text-accent-green">+{(12 - i * 3)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-medium text-text-muted mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-medium text-blue-400">15</span>
              </div>
              <div>
                <p className="text-sm text-text-primary">ETH Denver</p>
                <p className="text-xs text-text-muted">Conference</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-medium text-purple-400">22</span>
              </div>
              <div>
                <p className="text-sm text-text-primary">Solana Breakpoint</p>
                <p className="text-xs text-text-muted">Conference</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
