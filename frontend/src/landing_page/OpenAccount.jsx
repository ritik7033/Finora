import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container py-4 py-md-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-3 mt-md-5 mb-3">Try Finora</h1>

        <p className="mb-4">
          Search any Indian stock, build your watchlist and explore live
          market data. Free, with no hidden charges.
        </p>

        <Link
          to="/signup"
          className="btn btn-primary px-4 py-2 mb-5 d-block mx-auto"
          style={{ width: "fit-content" }}
        >
          Sign up now
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;