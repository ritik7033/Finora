import React from "react";
import FinoraCare from "../../assets/finora_care.png"
function Stats() {
  return (
    <div className="container py-4 py-lg-5">
      <div className="row p-2 p-lg-5 align-items-center">
        <div className="col-12 col-lg-6 p-3 p-lg-5">
          <h1 className="fs-2 mb-4">Built with care</h1>

          <h3 className="fs-4">Simple and fast</h3>
          <p className="text-muted">
            Search any listed company by name and see results as you type,
            without any clutter.
          </p>

          <h3 className="fs-4">Real market data</h3>
          <p className="text-muted">
            Prices and company details come from a live Indian stock market
            API covering NSE and BSE.
          </p>

          <h3 className="fs-4">No spam or gimmicks</h3>
          <p className="text-muted">
            No pop-ups and no push notifications. Use it at your own pace.
          </p>

          <h3 className="fs-4">Made to learn</h3>
          <p className="text-muted">
            Finora is a learning project, built step by step to understand how
            a real trading app works.
          </p>
        </div>

        <div className="col-12 col-lg-6 text-center p-3">
          <img
            src={FinoraCare}
            alt="Finora overview"
            className="img-fluid mb-4"
          />

          <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3">
            <a href="/product" style={{ textDecoration: "none" }}>
              Explore our features{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>

            <a href="/signup" style={{ textDecoration: "none" }}>
              Try Finora{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;