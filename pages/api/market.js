// Cache for 2 minutes
let cache = { data: null, timestamp: 0 };
const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes

export default async function handler(req, res) {
  try {
    const { ids } = req.query;
    const now = Date.now();

    // Return cached data if fresh
    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
      return res.status(200).json(cache.data);
    }

    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&sparkline=true&price_change_percentage=1h,24h,7d`
    );

    if (response.status === 429) {
      // Rate limited - return cached data or empty array
      if (cache.data) {
        return res.status(200).json(cache.data);
      }
      return res.status(200).json([]);
    }

    if (!response.ok) {
      if (cache.data) {
        return res.status(200).json(cache.data);
      }
      return res.status(200).json([]);
    }

    const data = await response.json();

    // Update cache
    cache = { data, timestamp: now };

    res.status(200).json(data);
  } catch (error) {
    console.error('Market API error:', error);
    // Return cached data on error
    if (cache.data) {
      return res.status(200).json(cache.data);
    }
    res.status(200).json([]);
  }
}
