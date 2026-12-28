import React from "react";
import { Link } from "react-router-dom";

const apps = [
  { title: "Watchlist", text: "Track gainers, losers and search any stock.", to: "/" },
  { title: "Holdings", text: "See your stocks, profit and loss in one table.", to: "/holdings" },
  { title: "Funds", text: "Check your margin and add or withdraw money.", to: "/funds" },
  { title: "Orders", text: "Look at every buy and sell you have placed.", to: "/orders" },
];

const Apps = () => {
  return (
    <div className="containers">
      <h3 className="fs-5 mb-4">Apps</h3>
      <div className="row">
        {apps.map((app) => (
          <div className="col-12 col-md-6 mb-3" key={app.title}>
            <Link to={app.to} className="text-decoration-none">
              <div className="border rounded p-3 h-100">
                <h5 className="text-dark">{app.title}</h5>
                <p className="text-muted small mb-0">{app.text}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;