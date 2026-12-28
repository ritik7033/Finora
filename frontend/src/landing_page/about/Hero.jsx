import React from "react";

function AboutPage() {
  return (
    <div className="container">
      <div className="row p-3 p-md-5">
        <h1 className="fs-4 text-center">
          Finora is a simple way to search and track Indian stocks.
          <br className="d-none d-md-block" />
          Built as a learning project.
        </h1>
      </div>

      <div
        className="row p-3 p-md-5 mt-3 mt-md-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-md-6 p-3 p-md-4">
          <p>
            I started Finora to learn how a real stock app works behind the
            scenes, from searching a company by name to building a watchlist.
          </p>

          <p>
            It is built with React on the front end, Node and Express on the
            back end, and a live Indian stock market API for the data.
          </p>
        </div>

        <div className="col-12 col-md-6 p-3 p-md-4">
          <p>
            You can search for any listed company, see top gainers and losers,
            and try the buy and sell screens.
          </p>

          <p>
            Finora is not a broker and does not place real orders. Market data
            is shown for demonstration only.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;