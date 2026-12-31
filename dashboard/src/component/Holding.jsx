import { Tooltip, Grow } from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import axios from "axios"
import GeneralContext from "./GeneralContext.jsx";
import { Verticalchart } from "./VerticalChart.jsx";




const Holding = () => {
  const [livePrice, setlivePrice] = useState({})
  const [AllHolding, setAllHolding] = useState([])

  const labels = AllHolding.map((subArray) => subArray["name"]);
  const data = {
    labels,
    datasets: [
      {
        label: "Current value",
        data: AllHolding.map((stock) => {
          const ltp = livePrice[stock.name]
          return ltp == null ? null : Number(ltp) * stock.qty
        }),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        maxBarThickness: 48,
        borderRadius: 6,
      }
    ]
  };
  const [cp, setcp] = useState({})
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
        setcp((prev) => ({ ...prev, [stocks.name]: priceData.data.cp }))
      }
    }
    priceData()
  }, [AllHolding])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/allholding`, { withCredentials: true }).then((res) => {
      console.log("res.data")
      setAllHolding(res.data)
    }).catch((error) => {
      console.error(error);
    })
  }, [])


  const [trendingStocks, setTrendingStocks] = useState([])

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/trending`, {
        withCredentials: true,
      })
      .then(({ data }) => {
        const trending = data?.trending_stocks

        if (!trending) {
          console.error("Unexpected trending response:", data)
          return
        }

        const { top_gainers = [], top_losers = [] } = trending
        setTrendingStocks([...top_gainers, ...top_losers])
      })
      .catch((error) => {
        console.error("Trending request failed:", error.response?.data ?? error.message)
      })
  }, [])
  const UsedMargin = AllHolding.reduce((Total, stock) =>
    Total + stock.qty * stock.avg, 0
  )
  const CurrentValue = AllHolding.reduce((Total, stock) => {
    const Ltp = livePrice[stock.name]
    return Total + stock.qty * Ltp
  }, 0)

  const TotalPL = CurrentValue - UsedMargin

  const pnlPercent =
    UsedMargin > 0 && Number.isFinite(TotalPL)
      ? (TotalPL / UsedMargin) * 100
      : null

  const { openSellWindow } = useContext(GeneralContext)

  return (
    <>
      <h2 className="title pt-3 fs-5">Holdings <span className="Holding_main">{AllHolding.length}</span></h2>

      <div className="row g-3">
        <div className="col-12 col-md-4">
          <div className="h-100 border rounded-3 bg-white py-3 px-4">
            <div className="text-muted small mb-1">Invested Value</div>
            <h2 className="h4 fw-bold mb-0">₹{UsedMargin.toLocaleString("en-In", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</h2>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="h-100 border rounded-3 bg-white py-3 px-4">
            <div className="text-muted small mb-1">Current Value</div>
            <h2 className="h4 fw-bold mb-0">₹{CurrentValue.toLocaleString(("en-In"), {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</h2>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="h-100 border rounded-3 bg-white py-3 px-4">
            <div className="text-muted small mb-1">Total P&amp;L</div>
            <h2 className={`h4 fw-bold mb-0 ${TotalPL > 0 ? "text-success" : TotalPL < 0 ? "text-danger" : "text-muted"
              }`}>
              {TotalPL > 0 ? "+" : TotalPL < 0 ? "−" : ""}
              ₹{Math.abs(TotalPL).toFixed(2)}
              {pnlPercent !== null && (
                <span
                  className={`badge rounded-pill ms-2 align-middle ${pnlPercent > 0
                    ? "bg-success bg-opacity-10 text-success"
                    : pnlPercent < 0
                      ? "bg-danger bg-opacity-10 text-danger"
                      : "bg-secondary bg-opacity-10 text-secondary"
                    }`}
                  style={{ fontSize: "12px" }}
                >
                  {pnlPercent > 0 ? "+" : ""}
                  {pnlPercent.toFixed(2)}%
                </span>
              )}
            </h2>
          </div>
        </div>
      </div>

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
          <tbody>
            {AllHolding.map((stock) => {
              const rawLtp = livePrice[stock.name];
              const rawClose = cp[stock.name];
              const ltp = rawLtp == null ? null : Number(rawLtp);
              const close = rawClose == null ? null : Number(rawClose);

              const avg = Number(stock.avg);
              const invested = avg * stock.qty;
              const curValue = ltp == null ? null : ltp * stock.qty;
              const pnl = curValue == null ? null : curValue - invested;

              const netChange = ltp == null || close == null ? null : ltp - close;
              const percentChange =
                netChange == null || close === 0 ? null : (netChange / close) * 100;

              return (
                <tr key={stock._id} className="items">
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{avg.toFixed(2)}</td>
                  <td>{ltp == null ? "—" : `₹${ltp.toFixed(2)}`}</td>
                  <td>{curValue == null ? "—" : `₹${curValue.toFixed(2)}`}</td>

                  <td className={pnl == null ? "" : pnl < 0 ? "loss" : "profit"}>
                    {pnl == null ? "—" : pnl.toFixed(2)}
                  </td>

                  <td className={netChange == null ? "" : netChange < 0 ? "loss" : "profit"}>
                    {netChange == null ? "—" : `₹${netChange.toFixed(2)}`}
                  </td>

                  <td className={percentChange == null ? "" : percentChange < 0 ? "loss" : "profit"}>
                    {percentChange == null ? "—" : `${percentChange.toFixed(2)}%`}
                  </td>

                  <td>
                    <Tooltip title="Sell (S)" placement="top" arrow slots={{ transition: Grow }}>
                      <button
                        className="holding-sell"
                        disabled={!Number.isFinite(ltp)}
                        onClick={() => openSellWindow(stock.name, ltp)}
                      >
                        Sell
                      </button>
                    </Tooltip>
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>


      </div>
      <div style={{ position: "relative", height: "220px" }}>
        <Verticalchart data={data} />
      </div>

    </>
  )
};

export default Holding;