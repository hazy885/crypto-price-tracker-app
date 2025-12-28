// Cache for 2 minutes
let cache = { data: null, timestamp: 0 };
const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes

// Default data when API fails
const DEFAULT_DATA = {
  data: {
    total_market_cap: { usd: 3200000000000 },
    total_volume: { usd: 150000000000 },
    market_cap_percentage: { btc: 52 }
  }
};

export default async function handler(req, res) {
  try {
    const now = Date.now();

    // Return cached data if fresh
    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
      return res.status(200).json(cache.data);
    }

    const response = await fetch('https://api.coingecko.com/api/v3/global');

    if (response.status === 429) {
      // Rate limited - return cached or default data
      return res.status(200).json(cache.data || DEFAULT_DATA);
    }

    if (!response.ok) {
      return res.status(200).json(cache.data || DEFAULT_DATA);
    }

    const data = await response.json();

    // Update cache
    cache = { data, timestamp: now };

    res.status(200).json(data);
  } catch (error) {
    console.error('Global API error:', error);
    res.status(200).json(cache.data || DEFAULT_DATA);
  }
}
