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
      .get(`${import.meta.env.VITE_API_URL}/equity`, { withCredentials: true })
      .then((res) => setEquity(res.data))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/allholding`, { withCredentials: true })
      .then((res) => setAllHolding(res.data))
      .catch((error) => console.error(error));
  }, []);

  const available = Number(equity?.Amount) || 0;
  const usedMargin = allHolding.reduce(
    (total, stock) => total + stock.qty * stock.avg,
    0
  );
  const UsedMargin = allHolding.reduce((Total, stock) =>
    Total + stock.qty * stock.avg, 0
  )

  const [fundActivity, setFundActivity] = useState([]);

  const fetchFundActivity = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/fund-activity`,
        { withCredentials: true }
      );

      setFundActivity(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load fund activity");
    }
  };

  useEffect(() => {
    fetchFundActivity();
  }, []);

  return (
    <>
      <div className="mt-3 mb-5">
        <h3>
          Funds
          <span className="badge rounded-pill ms-2 bg-success bg-opacity-10 text-success align-middle fs-6">
            Demo funds
          </span>
        </h3>
      </div>
      <div className="border rounded-3 p-3 p-md-4" style={{ backgroundColor: "#E8F8EF" }}>
        <div className="row align-items-center">
          <div className="col-12 col-md-6">
            <p className="lh-1 fw-bold">Available Balance</p>
            <h3 className="lh-1 fw-boldmb-0">₹{available.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</h3>
          </div>
          <div className="col-12 col-md-6 mt-3 mt-md-0">
            <div className="row g-2 justify-content-md-end">
              <div className="col-6 col-md-auto">
                <button type="button" className="btn btn-success rounded-3 px-3 py-2 fw-semibold w-100" onClick={handleAddFund}>
                  Add Funds
                </button>
              </div>
              <div className="col-6 col-md-auto">
                <button type="button" className="btn btn-outline-success bg-white text-success rounded-3 px-3 py-2 fw-semibold w-100" onClick={handleWithdrawFund}>
                  Withdraw
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5">
        <div className="row g-3 ms-3">
          <div className="col-12 col-md-4 " style={{ minHeight: "220px" }}>
            <div className="h-100 border rounded-3 p-3">
              <p className="text-muted mb-1">Invested Value</p>
              <h5 className="fw-bold mb-0">
                ₹{UsedMargin.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h5>
            </div>
          </div>
          <div className="col-12 col-md-8">
            <div className="fund-activity h-100">
              <h5 className="fund-activity-title">
                Fund Activity
                <span className="fund-activity-badge">Sample activity</span>
              </h5>

              <div className="table-responsive mt-3">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th scope="col">Date</th>
                      <th scope="col">Type</th>
                      <th scope="col" className="text-end">Amount</th>
                    </tr>
                  </thead>

                  <tbody>
                    {fundActivity.length === 0 && (
                      <tr>
                        <td colSpan={3} className="text-center text-muted py-4">
                          No fund activity yet
                        </td>
                      </tr>
                    )}

                    {fundActivity.map((item) => {
                      const isAdd = item.mode === "Add";

                      return (
                        <tr key={item._id}>
                          <td className="text-nowrap">
                            {new Date(item.createdAt).toLocaleDateString("en-IN", {
                              timeZone: "Asia/Kolkata",
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>

                          <td>
                            <span className={`badge rounded-pill ${isAdd
                              ? "bg-success-subtle text-success"
                              : "bg-secondary-subtle text-secondary"
                              }`}>
                              {isAdd ? "Added funds" : "Withdrawal"}
                            </span>
                          </td>

                          <td className={`text-end text-nowrap fw-semibold ${isAdd ? "text-success" : ""}`}>
                            {isAdd ? "+" : "−"}₹{Math.abs(item.amount).toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;