# Stock Watchlist

A React Native app for looking up stocks, watching tickers, and making paper trades.
It uses the [Alpha Vantage](https://www.alphavantage.co) API.

## Screens
- **Search**: looks up tickers with `SYMBOL_SEARCH`
- **Detail**: shows the current price and daily change (`GLOBAL_QUOTE`) plus a 100-day chart (`TIME_SERIES_DAILY`)
- **Buy** (modal): takes a share count and saves a paper trade
- **My Watchlist**: saved tickers and trades, loaded from AsyncStorage

## Project layout
```
App.js                      navigation (tabs + stack + modal)
src/config.js               API key, base URL, cache times
src/api/alphaVantage.js     every API call goes through the cache + rate-limit handling here
src/storage/portfolio.js    watchlist + trades in AsyncStorage
src/screens/                Search, Detail, Buy, Watchlist
src/components/             PriceChart, ConfirmModal
```

## Setup
1. Get a free key at https://www.alphavantage.co/support/#api-key
2. `cp .env.example .env`, then set `ALPHA_VANTAGE_API_KEY=your_key` (keep `demo` while developing)
3. `npm install`, then `cd ios && bundle exec pod install && cd ..`
4. `npm start -- --reset-cache`, then `npm run ios` or `npm run android`

After you edit `.env`, restart Metro with `--reset-cache`, or the old value will stick around.

## Rate limits
A free key allows 25 requests a day and 5 a minute. Every response is saved with a timestamp
and reused for 15 minutes (search results for 24 hours). If Alpha Vantage replies with a
rate-limit message, the app shows the last saved copy. Pull down on a stock page to skip
the cache and fetch fresh data (this uses API calls).
