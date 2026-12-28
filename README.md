# Finora

[Try Finora](https://finora-rqlo.vercel.app/) · [Create an account](https://finora-rqlo.vercel.app/signup) · [Log in](https://finora-rqlo.vercel.app/login)

Finora is a paper trading app for the Indian stock market. You can follow stocks, place simulated trades and see how each order changes your portfolio. The balance is virtual. No money moves and no orders go to a broker.

I built Finora to understand what happens after someone clicks **Buy**. A single order changes the cash balance, the number of shares held and sometimes the average price. Getting those numbers to agree across the dashboard was the most interesting part of the project for me.

## Try a trade

1. Sign up and enter the code sent to your email. The code expires after five minutes.
2. Open **Funds** and add ₹10,000 in virtual cash.
3. Pick a stock from the watchlist and place a buy order.
4. Open **Orders** to see the trade, then check **Holdings** to see your quantity and average cost.
5. Buy the same stock at a different price, or sell part of the holding and check your balance again.

For example, buying 10 shares at ₹100 and another 5 at ₹130 costs ₹1,650 in total. You now hold 15 shares at an average cost of ₹110, with ₹8,350 left in cash. That’s a useful way to check the dashboard as you work on the order logic.

## How it fits together

Finora has two React apps and one Express API. The public site handles signup and login. Once you sign in, the dashboard takes over.

| Directory | What lives here |
| --- | --- |
| [frontend](./frontend) | Public pages, email verification and login. Built with React, Vite and React Router. |
| [dashboard](./dashboard) | Watchlist, charts, buy and sell windows, orders, holdings, positions and funds. Built with React, Material UI and Chart.js. |
| [backend](./backend) | Express routes, authentication, portfolio calculations and market data requests. Uses MongoDB through Mongoose. |

The API sends verification emails through Brevo. It also keeps the trending stocks response in memory for five minutes, so refreshing the dashboard won’t necessarily show a new price.

## Run locally

Use Node.js 24 with npm, a MongoDB connection, a Brevo API key with a verified sender, and a compatible market data API.

```bash
git clone https://github.com/ritik7033/Finora.git
cd Finora
npm install --prefix backend
npm install --prefix frontend
npm install --prefix dashboard
```

### 1. Configure the API

Create `backend/.env` and fill in the empty values.

```dotenv
PORT=3002
MONGO_URL=mongodb://127.0.0.1:27017/finora
JWT_SECRET=
BREVO_API_KEY=
MAIL_ID=
API_BASE_URL=
STOCK_API=
```

Use a long, random value for `JWT_SECRET`. Set `MAIL_ID` to your verified sender address. If you use MongoDB Atlas, replace the local connection string with your Atlas URI.

The [market data controller](./backend/controller/apiController.js) expects a provider that accepts an `x-api-key` header and serves `/trending`, `/industry_search` and `/historical_data`. The watchlist reads `top_gainers` and `top_losers` from `trending_stocks`. If your provider returns a different format, adapt the response before passing it to the dashboard.

### 2. Configure both React apps

Create `frontend/.env.local` with these values.

```dotenv
VITE_API_URL=http://localhost:3002
VITE_DASHBOARD_URL=http://localhost:5174
```

Create `dashboard/.env.local` separately.

```dotenv
VITE_API_URL=http://localhost:3002
```

Keep secrets in the backend environment. Vite exposes variables prefixed with `VITE_` to the browser.

### 3. Check two URLs before testing locally

- In [signup.jsx](./frontend/src/landing_page/signup/signup.jsx), the redirect after email verification points to the hosted dashboard. For local testing, replace that assignment with `window.location.href = "/login";` and sign in through the local login page.
- In [watchList.jsx](./dashboard/src/component/watchList.jsx), the search request uses a literal string for the API address. Replace its first Axios argument with the template literal below.

```js
`${import.meta.env.VITE_API_URL}/industry_search`
```

### 4. Start the three processes

Open three terminals in the repository root. Run one command in each.

| Service | Command | Local address |
| --- | --- | --- |
| API | `npm --prefix backend start` | http://localhost:3002 |
| Public site | `npm --prefix frontend run dev -- --port 5173 --strictPort` | http://localhost:5173 |
| Dashboard | `npm --prefix dashboard run dev -- --port 5174 --strictPort` | http://localhost:5174 |

Wait for `database connected!` in the API terminal, then open [the public site](http://localhost:5173). The API allows both local origins in [backend/index.js](./backend/index.js).

## Where to start reading the code

Follow a buy order through [the order routes](./backend/Routes/OrderRouter.js) into [the order controller](./backend/controller/OrderController.js). The controller checks the available balance and recalculates the average cost when the same stock is bought again. The [portfolio controller](./backend/controller/PortfolioController.js) reads the resulting holdings and positions for the signed-in user.

Built by [Ritik Kumar Singh](https://github.com/ritik7033).
