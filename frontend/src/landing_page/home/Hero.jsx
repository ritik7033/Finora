import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/finora_main.png";

function Hero() {
  return (
    <div className="container py-4 py-md-5 mb-5">
      <div className="text-center">
        <img
          src={heroImg}
          alt="Finora dashboard"
          className="img-fluid mb-4 mb-md-5"
        />
      </div>

      <div className="text-center">
        <h1 className="mt-3 mt-md-4 mb-3">Follow the market with Finora</h1>

        <p className="mb-4">
          Search stocks, build a watchlist and practise trading with no real money.
        </p>

        <Link to="/signup" className="btn btn-primary px-4 py-2 mb-4">
          Sign up now
        </Link>
      </div>
    </div>
  );
}

export default Hero;