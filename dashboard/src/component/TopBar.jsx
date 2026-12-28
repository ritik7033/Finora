import React from "react";
import WatchList from "./watchList";

const TopBar = () => {
  return (
    <div className="topbar-container">
   <div className="indices-container">
  <div className="nifty">
    <p className="index">NIFTY 50</p>
    <p className="index-points">—</p>
  </div>
  <div className="sensex">
    <p className="index">SENSEX</p>
    <p className="index-points">—</p>
  </div>
</div>
      <WatchList/>
    </div>
  );
};

export default TopBar;