import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [equity, setequity] = useState([])
  const [AllHolding, setAllHolding] = useState([])
  const [liveStocks, setLiveStocks] = useState([]);
  const [user, setUser] = useState("");
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/equity`, {
      withCredentials: true
    }).then((res) => {
      setequity(res.data)
    })
  }, [])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/allholding`, { withCredentials: true }).then((res) => {
      console.log("res.data")
      setAllHolding(res.data)
    }).catch((error) => {
      console.error(error);
    })
  }, [])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/trending`, {
      withCredentials: true
    }).then((res) => {
      const { top_gainers, top_losers } = res.data.trending_stocks
      setLiveStocks([...top_gainers, ...top_losers])
    })
  }, [])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/me`, {
      withCredentials: true
    }).then((res) => {
      setUser(res.data.user);
    }).catch(() => {
      setUser(null);
    });
  }, []);
  const usedMargin = AllHolding.reduce(
    (total, stock) => total + stock.qty * stock.avg,
    0
  );

  const totalPnL = AllHolding.reduce((total, stock) => {
    const live = liveStocks.find(item => item.company_name === stock.name);
    const ltp = live?.price ? Number(live.price) : stock.avg;
    return total + (ltp - stock.avg) * stock.qty;
  }, 0);

  const pnlPercent = usedMargin > 0 && Number.isFinite(totalPnL)
    ? (totalPnL / usedMargin) * 100
    : null;

  const currentValue = usedMargin + totalPnL;


  return (
    <>
      <div className="mt-5">
        <h5 style={{ fontWeight: "400" }}>{user.name}</h5>
        <hr />
      </div>

      <div className="pt-5">
        <p className="fs-6">Equity</p>
        <div className="d-flex h-100 pt-4">
          <div>
            <h2 className="mt-5 fw-normal">
              {Number(equity?.Amount ?? 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </h2>
            <p className="text-muted" style={{ fontSize: "12px" }}>Margin available</p>
          </div>
          <div className="vr ms-5 text-muted"></div>
          <div className="ps-md-5 ps-2 pt-5">
            <p className="text-muted mb-1">margin used : {usedMargin}</p>
            <p className="text-muted">Opening Balance:10,000</p>

          </div>
        </div>
      </div>
      <hr className="my-5" />
      <div className="pt-5">
        <p className="fs-6">Holdings({AllHolding.length})</p>
        <div className="d-flex h-80 pt-4">
          <div>
            <h2 className={`mt-5 fw-normal ${totalPnL < 0 ? "text-danger" : "text-success"}`}>
              {totalPnL.toFixed(2)}{" "}
              <span style={{ fontSize: "12px" }}>
                {pnlPercent === null ? "—" : `${pnlPercent.toFixed(2)}%`}
              </span>
            </h2>
            <p className="text-muted mt-4">P&L</p>

          </div>
          <div className="vr ms-5 text-muted"></div>
          <div className="ps-md-5 ps-2 pt-5">
            <p className="text-muted mb-1">current value {Number.isFinite(currentValue) ? currentValue.toFixed(2) : "—"}</p>
            <p className="text-muted">Investment {usedMargin}</p>

          </div>
        </div>


      </div>
    </>
  )
};

export default Summary;