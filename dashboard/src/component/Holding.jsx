import { Tooltip, Grow } from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import axios from "axios"
import GeneralContext from "./GeneralContext.jsx";
import { Verticalchart } from "./VerticalChart.jsx";
const Holding = () => {

  const [AllHolding, setAllHolding] = useState([])

  const labels = AllHolding.map((subArray) => subArray["name"]);
  const data = {
    labels,
    datasets: [
      {
        label: "Current value",
        data: AllHolding.map((stock) => stock.price * stock.qty),
        backgroundColor: "rgba(255, 99, 132, 0.5)"
      }
    ]
  };

  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/allholding", { withCredentials: true }).then((res) => {
      console.log("res.data")
      setAllHolding(res.data)
    }).catch((error) => {
      console.error(error);
    })
  }, [])


  const [IsHolding, setIsHolding] = useState([])
  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/trending", {
      withCredentials: true
    }).then((res) => {
      const { top_gainers, top_losers } = res.data.trending_stocks
      setIsHolding([...top_gainers, ...top_losers])
    })
  }, [])
  const generalContext = useContext(GeneralContext);

  const handleSellClick = (uid, price) => {
    generalContext.openSellWindow(uid, price);
  };

  return (
    <>
      <h3 className="title pt-3 fs-5">Holdings({AllHolding.length})</h3>


      <div className="order-table table-responsive mt-3">
        <table className="table table-borderless">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          {AllHolding.map((stock, index) => {
            const liveStock = IsHolding.find(item => item.company_name === stock.name);
            const ltp = liveStock?.price ? Number(liveStock.price) : null;
            const invested = stock.avg * stock.qty;
            const curValue = ltp == null ? invested : ltp * stock.qty;
            const pnl = curValue - invested;
            const profClass = pnl >= 0 ? "profit" : "loss";
            const netChange = liveStock?.net_change;
            const percentChange = liveStock?.percent_change;
            const netClass = parseFloat(netChange) < 0 ? "loss" : "profit";
            const dayClass = parseFloat(percentChange) < 0 ? "loss" : "profit";
            return (
              <tbody key={stock._id}>
                <tr key={index} className="items">
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>&#8377;{stock.avg.toFixed(2)}</td>
                  <td>&#8377;{ltp == null ? "-" : ltp.toFixed(2)}</td>
                  <td>&#8377;{curValue.toFixed(2)}</td>
                  <td className={profClass}>{pnl.toFixed(2)}</td>
                  <td className={netClass}>
                    {netChange == null ? "-" : <>&#8377;{netChange}</>}
                  </td>
                  <td className={dayClass}>
                    {percentChange == null ? "-" : `${percentChange}%`}
                  </td>
                  <td>
                    <Tooltip title="Sell (S)"
                      placement="top"
                      arrow
                      slots={{ transition: Grow }} >
                      <button className="holding-sell" onClick={() => handleSellClick(stock.name, ltp)}>Sell</button>
                    </Tooltip>
                  </td>
                </tr>
              </tbody>)
          })}

        </table>


      </div>
      <Verticalchart data={data} />
    </>
  )
};

export default Holding;