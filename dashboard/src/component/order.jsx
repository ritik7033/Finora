import axios from "axios";
import React, { useState, useEffect } from "react";
import noOrder from "../../public/no_orders.svg"
import { toast } from "react-hot-toast";
const Order = () => {
  const [orderData, setOrderData] = useState([]);
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/order`, {
      withCredentials: true
    }).then((res) => {
      setOrderData(res.data)
    }).catch((err) => {
      toast.error(err.message)
    })
  }, [])
  

  const [orderFilter, setOrderFilter] = useState("all");
  const dateFormat = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
  });
  const today = dateFormat.format(new Date());
  const visibleOrders = orderFilter === "today"
    ? orderData.filter((order) => {
      if (!order.createdAt) return false;
      const date = new Date(order.createdAt);
      return Number.isFinite(date.getTime()) && dateFormat.format(date) === today;
    })
    : orderData;

  const summary = [
    { label: "Total Orders", count: visibleOrders.length },
    { label: "Buy Orders", count: visibleOrders.filter((order) => order.mode === "Buy").length },
    { label: "Sell Orders", count: visibleOrders.filter((order) => order.mode === "Sell").length },
  ];

  return (<>
    {!orderData.length ? (
      <>
        <h3 className="title pt-3 fs-5 d-flex align-items-center gap-2">
          Orders
        </h3>
        <div className="d-flex flex-column align-items-center">

          <div className="position_svg">
            <img src={noOrder} alt="posion image" />
            <h3>No orders yet</h3>
            <p className="text-muted">Your buy and sell orders will appear here</p>
            <button
              className="order_btn"
              onClick={() => toast("Select a stock from your watchlist to place your first order.")}
            >
              Get Started
            </button>
          </div>
        </div>
      </>
    ) : (
      <div>
        <h2 className="title pt-3 mb-4 fs-5 d-flex align-items-center gap-2">
          Orders
        </h2>
        <div className="row g-3">
          {summary.map(({ label, count }) => (
            <div className="col-12 col-md-4" key={label}>
              <div className="h-100 border rounded-3 bg-white py-3 px-4">
                <div className="text-muted small mb-1">{label}</div>
                <h2 className="h4 fw-bold mb-0">{count}</h2>
              </div>
            </div>
          ))}
        </div>

        <div className="order-table table-responsive mt-3 border rounded">
          <div className="d-flex gap-2 p-3">
            <button
              type="button"
              className="order-filter-btn"
              aria-pressed={orderFilter === "today"}
              onClick={() => setOrderFilter("today")}
            >
              Today
            </button>

            <button
              type="button"
              className="order-filter-btn"
              aria-pressed={orderFilter === "all"}
              onClick={() => setOrderFilter("all")}
            >
              All Orders
            </button>
          </div>

          <table className="table table-borderless">
            <thead>
              <tr>
                <th>time</th>
                <th>Stock</th>
                <th>Mode</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-4">
                    No orders today
                  </td>
                </tr>
              )}
              {visibleOrders.map((stock) => (
                <tr key={stock._id} className="items">
                  <td>
                    {stock.createdAt
                      ? new Date(stock.createdAt).toLocaleTimeString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })
                      : "—"}
                  </td>
                  <td>{stock.name}</td>
                  <td>
                    <span className={`badge rounded-pill ${stock.mode === "Buy"
                      ? "bg-success bg-opacity-10 text-success"
                      : "bg-danger bg-opacity-10 text-danger"
                      }`}>
                      {stock.mode}
                    </span>
                  </td>
                  <td>{stock.qty}</td>
                  <td>{stock.price}</td>
                  <td>₹{(stock.price * stock.qty).toFixed(2)}</td>

                  <td>
                    <span
                      className={`order-status ${stock.status === "executed" ? "executed" : "missing"}`}>
                      {stock.status ?? "—"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </>)
}

export default Order;