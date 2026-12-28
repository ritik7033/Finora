import React, { useState } from "react";

const helpLinks = [
  "Using the watchlist",
  "Searching for stocks",
  "Understanding trending stocks",
  "Buy and sell guide",
];

const features = ["Live stock search", "Top gainers and losers"];

function Hero() {
  const [query, setQuery] = useState("");

  const stay = (e) => e.preventDefault();

  return (
    <section className="container-fluid py-3" id="SupportHero">
      <div className="p-3 mt-5" id="SupportTitle">
        <h3>Support Portal</h3>
        <a href="#" onClick={stay}>Track Tickets</a>
      </div>

      <div className="row px-5 mb-5">
        <div className="col-12 col-md-6 p-3" id="SupportWrapper">
          <h1 className="fs-2 mb-5">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            type="text"
            placeholder="Eg. how do I add a stock to my watchlist"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <br />
          {helpLinks.map((link) => (
            <a href="#" key={link} onClick={stay}>
              {link}
            </a>
          ))}
        </div>

        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-2">Features</h1>
          <ol style={{ lineHeight: "2" }}>
            {features.map((feature) => (
              <li key={feature}>
                <a href="#" onClick={stay}>{feature}</a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;