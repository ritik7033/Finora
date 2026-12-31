import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import PositiPng from "../../public/position.svg"
const Position = () => {
  const [Allposition, setAllPosition] = useState([])
  const [changeType, setChangeType] = useState("day");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/allposition`, {
      withCredentials: true
    }).then((res) => {
      setAllPosition(res.data)
    }).catch(() => {
      toast.error("something went wrong");

    })
  }, [])

  const [livePrice, setlivePrice] = useState({})
  const [cp, setcp] = useState({})
  useEffect(() => {
    const priceData = async () => {
      for (const stocks of Allposition) {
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
  }, [Allposition])



  const [liveStocks, setLiveStocks] = useState([]);
  useEffect(() => {
    axios.get("import.env.VITE_API_URL/trending", {
      withCredentials: true
    }).then((res) => {
      const { top_gainers, top_losers } = res.data.trending_stocks
      setLiveStocks([...top_gainers, ...top_losers])
    })
  }, [])


  const getPositionPnL = (stock) => {
    const qty = Number(stock.qty);
    const realized = Number(stock.realizedPnL ?? 0);

    if (qty === 0) return realized;

    const rawLtp = livePrice[stock.name];
    const ltp = Number(rawLtp);
    if (rawLtp == null || !Number.isFinite(ltp)) return null;

    return realized + (ltp - Number(stock.avg)) * qty;
  };

  const positionPnLs = Allposition.map(getPositionPnL);
  const TotalPL = positionPnLs.some((pnl) => pnl === null)
    ? null
    : positionPnLs.reduce((total, pnl) => total + pnl, 0);

  return (
    <>
      {!Allposition.length ? (
        <>
          <h3 className="title pt-3 fs-5 d-flex align-items-center gap-2">
            <BusinessCenterIcon fontSize="medium" style={{ color: "green" }} />
            <span className="Holding_main">{Allposition.length}</span>
          </h3>
          <hr />
          <span className="position-change">
            <button
              type="button"
              className={changeType === "day" ? "day_net active" : "day_net"}
              onClick={() => setChangeType("day")}
              aria-pressed={changeType === "day"}
            >
              Day
            </button>
            <button
              type="button"
              className={changeType === "net" ? "day_net active" : "day_net"}
              onClick={() => setChangeType("net")}
              aria-pressed={changeType === "net"}
            >
              Net
            </button>
          </span>
          <div className="position_svg">
            <img src={PositiPng} alt="posion image" />
            <h3>No Open Position</h3>
            <p className="text-muted">Your active trade will appear here.</p>
            <button className="btn btn-success rounded-3">Explore Stock</button>
          </div>

        </>
      ) : (
        <>
          <h3 className="title pt-3 fs-5 d-flex align-items-center gap-2">
            <BusinessCenterIcon fontSize="medium" style={{ color: "green" }} />
            Position<span className="Holding_main">{Allposition.length}</span>
          </h3>
          <div className="col-12 col-md-4">
            <div className="h-100 border rounded-3 bg-white py-3 px-4">
              <div className="text-muted small mb-1">Total P&amp;L</div>
              <h2 className={`h4 fw-bold mb-0 ${TotalPL > 0 ? "text-success" : TotalPL < 0 ? "text-danger" : "text-muted"
                }`}>
                {TotalPL === null
                  ? "—"
                  : `${TotalPL < 0 ? "−" : TotalPL > 0 ? "+" : ""}₹${Math.abs(TotalPL).toFixed(2)}`}
              </h2>
            </div>
          </div>
          <div className="order-table table-responsive mt-3 border rounded">
            <table className="table table-borderless">
              <thead>
                <tr>
                  <th> name</th>
                  <th>Product</th>
                  <th>Qty.</th>
                  <th>Avg</th>
                  <th>LTP</th>
                  <th>P&L</th>
                  <th>{changeType === "day" ? "Day chg." : "Net chg."}</th>
                </tr>
              </thead>
              <tbody>
                {Allposition.map((stock) => {
                  const qty = Number(stock.qty);
                  const avg = Number(stock.avg);
                  const rawLtp = livePrice[stock.name];
                  const rawClose = cp[stock.name];

                  const ltp = rawLtp == null ? NaN : Number(rawLtp);
                  const close = rawClose == null ? NaN : Number(rawClose);
                  const hasLtp = Number.isFinite(ltp);
                  const totalPnL = getPositionPnL(stock);
                  const dayChange = hasLtp && Number.isFinite(close) && close > 0
                    ? ((ltp - close) / close) * 100
                    : null;
                  const netChange = hasLtp && Number.isFinite(avg) && avg > 0
                    ? ((ltp - avg) / avg) * 100
                    : null;
                  const change = changeType === "day" ? dayChange : netChange;
                  const changeClass = change == null ? "" : change < 0 ? "loss" : "profit";

                  const pnlClass = totalPnL == null ? "" : totalPnL < 0 ? "loss" : "profit";
                  const dayClass = dayChange == null ? "" : dayChange < 0 ? "loss" : "profit";

                  return (
                    <tr key={stock._id} className="items">
                      <td>{stock.name}</td>
                      <td>{stock.product}</td>
                      <td>{qty}</td>
                      <td>{avg.toFixed(2)}</td>
                      <td>{hasLtp ? ltp.toFixed(2) : "—"}</td>
                      <td className={pnlClass}>
                        {totalPnL == null ? "—" : totalPnL.toFixed(2)}
                      </td>
                      <td className={changeClass}>
                        {change == null
                          ? "—"
                          : `${change > 0 ? "+" : ""}${change.toFixed(2)}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>


            </table>
          </div>
        </>
      )
      }
    </>
  )
};

export default Position;