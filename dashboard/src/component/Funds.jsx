import React, { useContext, useState, useEffect } from "react";
import FundGeneralContext from "./FundGeneralContext";
import axios from "axios";

const Funds = () => {
  const fundGeneralContext = useContext(FundGeneralContext);

  const handleAddFund = () => {
    fundGeneralContext.openFundWindow();
  };
  const handleWithdrawFund = () => {
    fundGeneralContext.openWithdrawWindow();
  };

  const [equity, setEquity] = useState({});
  const [allHolding, setAllHolding] = useState([]);

  useEffect(() => {
    axios
      .get("https://finora-ytdj.onrender.com/equity", { withCredentials: true })
      .then((res) => setEquity(res.data))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    axios
      .get("https://finora-ytdj.onrender.com/allholding", { withCredentials: true })
      .then((res) => setAllHolding(res.data))
      .catch((error) => console.error(error));
  }, []);

  const available = Number(equity.Amount) || 0;
  const usedMargin = allHolding.reduce(
    (total, stock) => total + stock.qty * stock.avg,
    0
  );

  const money = (value) =>
    value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const rows = [
    ["Available margin", money(available)],
    ["Used margin", money(usedMargin)],
    ["Available cash", money(available)],
    "line",
    ["Opening balance", "0.00"],
    ["SPAN", "0.00"],
    ["Delivery margin", "0.00"],
    ["Exposure", "0.00"],
    ["Option premium", "0.00"],
    "line",
    ["Collateral (liquid funds)", "0.00"],
    ["Collateral (equity)", "0.00"],
    ["Total collateral", "0.00"],
  ];

  return (
    <>
      <div className="d-md-block d-lg-flex gap-2 pt-2 justify-content-end align-items-center">
        <p className="text-muted mb-2 mb-lg-0">
          Instant, zero-cost fund transfer with UPI
        </p>
        <button className="btn btn-primary me-2 me-lg-0" onClick={handleAddFund}>
          Add funds
        </button>
        <button className="btn btn-primary" onClick={handleWithdrawFund} type="button">
          Withdraw
        </button>
      </div>

      <div className="funds-equity">
        <h5 className="text-muted">Equity</h5>
        <div className="funds_table text-muted col-md-4">
          {rows.map((row, index) =>
            row === "line" ? (
              <hr key={index} />
            ) : (
              <p key={index} className="d-flex align-items-center mb-1">
                {row[0]}
                <span className="ms-auto col-6">{row[1]}</span>
              </p>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default Funds;