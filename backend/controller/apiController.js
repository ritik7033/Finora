const axios = require("axios")

let cachedData = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000;
module.exports.TrendingController = async (req, res) => {
  try {
    if (cachedData && Date.now() - lastFetchTime < CACHE_DURATION) {
      return res.json(cachedData);
    }

    const response = await axios.get(`${process.env.API_BASE_URL}/trending`, {
      headers: { "x-api-key": process.env.STOCK_API }
    });
    cachedData = response.data;
    lastFetchTime = Date.now();
    return res.status(200).json(response.data);
  } catch (err) {
    console.log(err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: "Trending fetch failed" });
  }
}
module.exports.industry_search = async (req, res) => {
  const { query } = req.query;
  const response = await axios.get(`${process.env.API_BASE_URL}/industry_search`, {
    params: { query },
    headers: { "x-api-key": process.env.STOCK_API }
  })
  res.json(response.data)
}


let historicalCachedData = null;
let historicalLastFetchTime = 0;
module.exports.historicalData = async (req, res) => {
  try {
    const response = await axios.get(process.env.API_BASE_URL + "/historical_data", {
      headers: { "X-Api-Key": process.env.STOCK_API },
      params: {
        stock_name: req.query.company_name,
        period: "1m",
        filter: "price"
      }
    })
    historicalCachedData = response.data;
    historicalLastFetchTime = Date.now();
  } catch (err) {
    console.error(err.response?.data || err.message)
    return res.status(500).json({ message: "Analytics data failed" })
  }
  return res.status(200).json({ data: historicalCachedData })
}

module.exports.instrumentKey = async (req, res) => {
  const name = req.query.name;
  if (!name) {
    return res.status(400).json({ message: "instrument key not found" })
  }
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.UPSTOCK_ACCESS_TOKEN}`
  }
  const response = await axios.get(`${process.env.UPSTOCK_URL}/v2/instruments/search`, {
    headers,
    params: {
      query: name,
      exchanges: "BSE",
      segments: "EQ"
    }
  })
  const stocks = response.data.data
  const instrumentkey = stocks.map((item) => (item.instrument_key))
  return res.status(200).json({ instrumentkey })
}


module.exports.LastPrice = async (req, res) => {
  try {
    const key = req.query.key;
    if (!key) {
      return res.status(400).json({ message: "Instrument key is required" })
    }
    const headers = {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.UPSTOCK_ACCESS_TOKEN}`
    }
    const priceData = await axios.get(`${process.env.UPSTOCK_URL}/v3/market-quote/ltp`, {
      headers,
      params: {
        instrument_key: key,
      }
    })
    const tradePrice = priceData.data.data
    const [quote] = Object.values(tradePrice ?? {})
    if (!quote) {
      return res.status(404).json({ message: "data.not found" })
    }
    return res.status(200).json({ last_price: quote.last_price, cp: quote.cp })
  } catch (err) {
    return res.status(502).json({ message: "failed to fetch" })
  }

}
