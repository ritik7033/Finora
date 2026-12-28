import React from "react";
import { Link } from "react-router-dom";

const sample = [
  { name: "Jubilant Ingrevia", change: "15.28", price: "661.45", down: false },
  { name: "Yes Bank", change: "6.89", price: "19.70", down: false },
  { name: "Bosch", change: "-10.87", price: "2910.00", down: true },
  { name: "SJVN", change: "-8.14", price: "62.15", down: true },
];

function Education() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <div className="border rounded shadow-sm p-3 mx-auto" style={{ maxWidth: "380px" }}>
            <p className="text-muted small mb-2">Watchlist</p>
            {sample.map((s) => (
              <div
                key={s.name}
                className="d-flex justify-content-between border-bottom py-2"
              >
                <span className={s.down ? "text-danger" : "text-success"}>
                  {s.name}
                </span>
                <span className="small">
                  {s.change}% &nbsp; {s.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-md-6">
          <h1 className="mb-3 fs-2">Learn the market by watching it</h1>

          <p className="mt-4">
            Pick any company you know and follow its price through the day.
            Green means it is up, red means it is down. That is the whole
            idea, and you will pick up the rest as you go.
          </p>

          <Link to="/signup" style={{ textDecoration: "none" }}>
            Start your watchlist <i className="fa-solid fa-arrow-right"></i>
          </Link>

          <p className="mt-4">
            Every day the top gainers and top losers show who moved the most.
            It is the quickest way to see what is driving the market, and you
            can practise buying and selling with no real money.
          </p>

          <Link to="/signup" style={{ textDecoration: "none" }}>
            Try it free <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Education;