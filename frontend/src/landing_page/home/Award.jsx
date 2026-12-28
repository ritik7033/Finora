import React from "react";
import finoraFeature from "../../assets/finora-features.png"
function Awards() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-3 p-md-5 text-center">
          <img
            src={finoraFeature}
            alt="Finora features"
            className="img-fluid"
          />
        </div>

        <div className="col-12 col-md-6 p-3 p-md-5 mb-4">
          <h1>Everything you need to track the market</h1>

          <p>
            Finora brings live Indian market data into one simple screen:
          </p>

          <div className="row mt-4">
            <div className="col-12 col-sm-6">
              <ul>
                <li><p>Live stock search</p></li>
                <li><p>Top gainers and losers</p></li>
                <li><p>Personal watchlist</p></li>
              </ul>
            </div>

            <div className="col-12 col-sm-6">
              <ul>
                <li><p>Donut chart of your picks</p></li>
                <li><p>Buy and sell screens</p></li>
                <li><p>NSE and BSE prices</p></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;