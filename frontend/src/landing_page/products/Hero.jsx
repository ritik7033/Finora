import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom">
      <div className="text-center mt-5 p-5">
        <h1>Follow the Indian market with Finora</h1>
        <h3 className="text-muted mt-3 fs-4">
          Search stocks, build your watchlist and practise trading with no real money.
        </h3>
        <p className="mt-3">
          <Link to="/signup" className="btn btn-primary px-4">
            Get started <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;