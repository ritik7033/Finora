import axios from "axios";
import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
const Order = () => {
  const [orderData, setOrderData] = useState([]);
  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/order", {
      withCredentials: true
    }).then((res) => {
      setOrderData(res.data)
    }).catch((err) => {
      toast.error(err.message)
    })
  }, [])
  return (
    <>
      {!orderData.length ? (
        <div className="d-flex flex-column align-items-center">
          <p className="text-muted">You haven't placed anny orders today </p>
          <button className="order_btn" onClick={() => toast("Buy or sell a stock to see your orders here.", {
            icon: "!", style: { background: "#fff3cd", color: "#856404" }
          })}>Get Started</button>
        </div>) : (
        <div className="order-table table-responsive mt-3">
          <table className="table table-borderless">
            <thead>
              <tr>
                <th> name</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>mode</th>

              </tr>
            </thead>
            {orderData.map((stock, index) => {
              return (
                <tbody key={stock._id}>
                  <tr key={index} className="items">
                    <td>{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>{stock.price}</td>
                    <td>{stock.mode}</td>
                  </tr>
                </tbody>)
            })}

          </table>

        </div>
      )}
    </>

  );
};

export default Order;