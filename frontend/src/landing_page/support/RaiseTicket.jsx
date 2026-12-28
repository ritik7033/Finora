import React, { useState } from "react";

const topics = [
  {
    icon: "fa-solid fa-circle-user",
    title: "Your Account",
    links: ["Sign up", "Login problems", "Update profile"],
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Watchlist and Search",
    links: ["Searching for a stock", "Adding to watchlist", "Reading the donut chart"],
  },
  {
    icon: "fa-regular fa-credit-card",
    title: "Buy and Sell",
    links: ["Placing a buy order", "Placing a sell order", "Order not showing"],
  },
];

function RaiseTicket() {
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSelect = (e, link) => {
    e.preventDefault();
    setSelected(link);
    setMessage("");
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="container">
      <div className="row p-3 p-md-5">
        <h1 className="fs-4 text-center">
          To create a ticket, select a relevant topic
        </h1>
      </div>

      <div className="row">
        {topics.map((topic) => (
          <div className="col-12 col-md-4 p-3 p-md-5" key={topic.title}>
            <h4 className="fs-4 mb-5">
              <i className={topic.icon}></i> {topic.title}
            </h4>
            <div style={{ lineHeight: "2.5" }}>
              {topic.links.map((link) => (
                <div key={link}>
                  <a
                    href="#"
                    onClick={(e) => handleSelect(e, link)}
                    style={{ textDecoration: "none" }}
                  >
                    {link}
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-md-6 border rounded p-4">
            {sent ? (
              <p className="mb-0 text-success">
                Thanks, we have noted your issue about "{selected}".
              </p>
            ) : (
              <form onSubmit={handleSubmit}>
                <h5 className="mb-3">{selected}</h5>
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  placeholder="Tell us what went wrong"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <button className="btn btn-primary" type="submit">
                  Submit ticket
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default RaiseTicket;