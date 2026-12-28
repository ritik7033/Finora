import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
const Position = () => {
  const [Allposition, setAllPosition] = useState([])

  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/allposition", {
      withCredentials: true
    }).then((res) => {
      setAllPosition(res.data)
    }).catch(() => {
      toast.error("something went wrong");

    })
  }, [])


  const [liveStocks, setLiveStocks] = useState([]);
  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/trending", {
      withCredentials: true
    }).then((res) => {
      const { top_gainers, top_losers } = res.data.trending_stocks
      setLiveStocks([...top_gainers, ...top_losers])
    })
  }, [])
  return (
    <>
      {!Allposition.length ? (
        <h3 className="text-muted">You haven't bought or sold any stocks yet</h3>
      ) : (
        <>
          <h3 className="title fs-5 pt-3">Position ({Allposition.length})</h3>
          <div className="order-table table-responsive mt-3">
            <table className="table table-borderless">
              <thead>
                <tr>
                  <th>Product</th>
                  <th> name</th>
                  <th>Qty.</th>
                  <th>Avg</th>
                  <th>LTP</th>
                  <th>P&L</th>
                  <th>chg.</th>

                </tr>
              </thead>
              {Allposition.map((stock, index) => {
                const PositionStock = liveStocks.find(item => item.company_name === stock.name)
                const ltp = PositionStock?.price != null ? Number(PositionStock.price) : null;
                const unrealisedPnL = Number.isFinite(ltp)
                  ? (ltp - stock.avg) * stock.qty
                  : null;

                const realisedPnL = Number(stock.realisedPnL ?? 0);
                const totalPnL = stock.qty === 0
                  ? realisedPnL
                  : unrealisedPnL === null
                    ? null
                    : realisedPnL + unrealisedPnL;
                const curValue = stock.price * stock.qty;
                const isProfit = curValue - stock.avg * stock.qty >= 0.0;
                const profClass = isProfit ? "profit" : "loss";
                const dayClass = stock.isLoss ? "loss" : "profit";
                return (
                  <tbody key={stock._id}>
                    <tr key={index} className="items">
                      <td>{stock.product}</td>
                      <td>{stock.name}</td>
                      <td>{stock.qty}</td>
                      <td>{stock.avg.toFixed(2)}</td>
                      <td>{Number.isFinite(ltp) ? ltp.toFixed(2) : "—"}</td>
                      <td className={totalPnL == null ? "" : totalPnL >= 0 ? "profit" : "loss"}>
                        {totalPnL == null ? "—" : totalPnL.toFixed(2)}
                      </td>

                      <td className={dayClass}>{PositionStock?.percent_change}%</td>
                    </tr>
                  </tbody>)
              })}

            </table>
          </div>
        </>
      )}
    </>
  )
};

export default Position;