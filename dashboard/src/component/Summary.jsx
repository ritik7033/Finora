import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const Summary = () => {
  const [equity, setequity] = useState([])
  const [AllHolding, setAllHolding] = useState([])
  const [liveStocks, setLiveStocks] = useState([]);
  const [livePrice, setlivePrice] = useState({})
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

  useEffect(() => {
    const priceData = async () => {
      for (const stocks of AllHolding) {
        const instrumentData = await axios.get(`${import.meta.env.VITE_API_URL}/instrument_key`, {
          params: { name: stocks.name },
          withCredentials: true
        })
        const instrument_key = instrumentData.data.instrumentkey?.[0]

        const priceData = await axios.get(`${import.meta.env.VITE_API_URL}/last_price`, {
          params: { key: instrument_key },
          withCredentials: true
        })

        setlivePrice((prev) => ({ ...prev, [stocks.name]: priceData.data.last_price }))
      }
    }
    priceData()
  }, [AllHolding])


  const UsedMargin = AllHolding.reduce((Total, stock) =>
    Total + stock.qty * stock.avg, 0
  )
  const CurrentValue = AllHolding.reduce(
    (total, stock) => total + stock.qty * Number(livePrice[stock.name]),
    0
  );

  const TotalPL = CurrentValue - UsedMargin;

  const pnlPercent =
    UsedMargin > 0 && Number.isFinite(TotalPL)
      ? (TotalPL / UsedMargin) * 100
      : null

  return (
    <>
      <div className="mt-3 mb-4">
        <h2>Dashboard</h2>
      </div>
      <div className="row g-3">
        <div className="col-md-6 col-12">
          <div className="p-4 border rounded">
            <h5>Equity</h5>
            <div className="border rounded px-3 mt-5 " style={{ backgroundColor: "#E8F8EF" }}>
              <p className="pt-3 mb-0">Available Balance</p>
              <h2>₹{Number(equity.Amount).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
              </h2>
            </div>

            <p className="d-flex justify-content-between align-items-center gap-2 mb-5 mt-3">
              <span>Opening Balance</span>

              <span className="fw-semibold">
                {equity?.opening_balance == null
                  ? "—"
                  : `₹${equity.opening_balance.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
              </span>
            </p>

            <Link to="/funds" className="text-success fw-semibold text-decoration-none">
              View Funds →
            </Link>
          </div>
        </div>
        <div className="col-md-6 col-12 ">
          <div className="p-4 border rounded">
            <h2 className="title pt-3 fs-5 mb-3">Holdings <span className="Holding_main">{AllHolding.length}</span></h2>
            <div className="mb-2">
              <div className="text-muted small mb-1">Total P&amp;L</div>
              <h2 className={`h4 fw-bold mb-0 ${TotalPL > 0 ? "text-success" : TotalPL < 0 ? "text-danger" : "text-muted"
                }`}>
                {Number.isFinite(TotalPL)
                  ? `${TotalPL < 0 ? "−" : TotalPL > 0 ? "+" : ""}₹${Math.abs(TotalPL).toFixed(2)}`
                  : "—"}

                {Number.isFinite(pnlPercent) && (
                  <span
                    className={`badge rounded-pill ms-2 align-middle ${pnlPercent > 0
                      ? "bg-success-subtle text-success"
                      : pnlPercent < 0
                        ? "bg-danger-subtle text-danger"
                        : "bg-secondary-subtle text-secondary"
                      }`}
                    style={{ fontSize: "12px" }}
                  >
                    {pnlPercent > 0 ? "+" : ""}{pnlPercent.toFixed(2)}%
                  </span>
                )}

              </h2>
            </div>
            <hr />
            <div className="row g-0 mb-4">
              <div className="col-6 border-end pe-3 mb-2">
                <p>Current Value</p>
                <h5> ₹{CurrentValue.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}</h5>
              </div>
              <div className="col-6 ps-3">
                <p>Invested Value</p>
                <h5>₹{UsedMargin.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}</h5>
              </div>
            </div>

            <Link to="/holdings" className="text-success fw-semibold text-decoration-none">
              View Holdings →
            </Link>
          </div>
        </div>
      </div>

    </>
  )
};

export default Summary;