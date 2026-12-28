import React from "react";
import userPhoto from "../../assets/user_avatar.png"
function Team() {
  return (
    <div className="container">
      <div className="row p-3 p-md-5 border-top">
        <h1 className="text-center">About</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-md-6 p-3 text-center">
          <img
            src={userPhoto}
            alt="Ritik"
            className="img-fluid rounded-circle"
            style={{ width: "200px", height: "200px", objectFit: "cover" }}
          />
          <h4 className="mt-3">Ritik Kumar Singh</h4>
          <h6>Developer</h6>
        </div>

        <div className="col-12 col-md-6 p-3">
          <p>
            Finora is a learning project I built to understand how a stock
            tracking app works, from live search to a watchlist.
          </p>
          <p>
            It uses real Indian market data, but it does not offer real
            trading.
          </p>
          <p>
            Connect on <a href="https://github.com/ritik7033">GitHub</a> / <a href="https://www.linkedin.com/in/ritik-kumar-singh-505a9b215">LinkedIn</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;