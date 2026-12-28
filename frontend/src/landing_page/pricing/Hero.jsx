import React from "react";
import { Link } from "react-router-dom";



function Hero() {
  return (
    <>
      <div className="container">
        <div className="row p-3 border-bottom p-md-5 text-center">
          <h1 className="fs-2">
            Pricing
          </h1>
          <h3 className=" fs-5 mt-3">Free equity investments and flat ₹20 traday and F&O trades</h3>
        </div>

        <div className="row p-3 p-md-5 mt-3 mt-md-5 text-center">
          <div className="col-12 col-md-4 p-3 p-md-4">
            <img src="../assets/pricingEquity.svg" alt="" />
            <h1 className="fs-2">free equity delivery</h1>
            <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free -  ₹ Ø brokerage.</p>
          </div>
          <div className="col-12 col-md-4 p-3 p-md-4">
            <img src="../assets/intradayTrades.svg" />
            <h1 className="fs-2">Intraday and F&O trades</h1>
            <p className="text-muted">Flat Rs. 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.</p>
          </div>
          <div className="col-12 col-md-4 p-3 p-md-4">
            <img src="../assets/pricingEquity.svg" />
            <h1 className="fs-2">Free direct MF</h1>
            <p className="text-muted">All direct mutual fund investments are absolutely free0 commissions & DP charges.</p>
          </div>
        </div>
      </div>

    </>

  )
}
export default Hero;