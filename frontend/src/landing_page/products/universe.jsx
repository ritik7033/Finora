import React from "react";
import { Link } from "react-router-dom";

const items = [
  { title: "Live search", text: "Find any listed company as you type." },
  { title: "Watchlist", text: "Keep the stocks you care about in one list." },
  { title: "Trending", text: "See today's top gainers and losers." },
  { title: "Donut chart", text: "A quick picture of your watchlist." },
  { title: "Buy and sell", text: "Try the order screens, no real money." },
  { title: "NSE and BSE", text: "Prices from both exchanges." },
];

function Universe() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 text-center mt-3 mb-4">
          <h1>Everything in one place</h1>
          <p>The tools Finora gives you to follow the Indian market</p>
        </div>

        {items.map((item) => (
          <div className="col-6 col-md-4 p-3 mt-4 text-center" key={item.title}>
            <h5 className="mb-2">{item.title}</h5>
            <p className="text-muted small">{item.text}</p>
          </div>
        ))}

        <div className="col-12 text-center mt-4 mb-5">
          <Link to="/signup" className="btn btn-primary px-4 py-2">
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;