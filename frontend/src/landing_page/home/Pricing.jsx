import React from "react";

function Pricing() {
  return (
    <div className="container mb-5">
      <div className="row align-items-center">
        <div className="col-12 col-lg-4 mb-4 mb-lg-0">
          <h1 className="mb-3 fs-2">Free to explore</h1>
          <p>
            Finora is a learning project, so there are no fees and no hidden
            charges. Search, track and try it as much as you like.
          </p>
          <a href="/signup" style={{ textDecoration: "none" }}>
            Try Finora{" "}
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        <div className="d-none d-lg-block col-lg-2"></div>

        <div className="col-12 col-lg-6">
          <div className="row g-3 text-center">
            <div className="col-12 col-sm-6">
              <div className="border rounded p-3 h-100">
                <h1 className="mb-3">
                  <i className="fa-solid fa-indian-rupee-sign"></i> 0
                </h1>
                <p className="mb-0">Search and watchlist</p>
              </div>
            </div>

            <div className="col-12 col-sm-6">
              <div className="border rounded p-3 h-100">
                <h1 className="mb-3">
                  <i className="fa-solid fa-indian-rupee-sign"></i> 0
                </h1>
                <p className="mb-0">Trending stocks and charts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;