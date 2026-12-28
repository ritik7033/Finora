import { Routes, Route } from "react-router-dom";

import Summary from "./Summary.jsx"
import Orders from "./order.jsx"
import Apps from "./app.jsx"
import Positions from "./position.jsx"
import Funds from "./Funds.jsx"
import Holdings from "./Holding.jsx"
import { GeneralContextProvider } from "./GeneralContext.jsx";
import WatchList from "./watchList.jsx";

function Dashboard() {

  return (
    <>
    
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
   

    </>
  );
}

export default Dashboard;
