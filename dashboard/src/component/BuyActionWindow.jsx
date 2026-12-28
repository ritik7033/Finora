import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import axios from "axios";
import "./BuyActionWindow.css";
import toast from "react-hot-toast";

const BuyActionWatch = ({ uid, price }) => {
  const generalContext = useContext(GeneralContext);

  const [stockQuantity, setstockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(price);

  const handleBuyClick = async () => {
    try {
      const res = await axios.post("https://finora-ytdj.onrender.com/neworder", {
        name: uid,
        qty: stockQuantity,
        price: stockPrice,
        mode: "Buy"
      }, {
        withCredentials: true
      })
      toast.success(res?.data?.message)
      generalContext.closeBuyWindow();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);

    }

  }

  const handlecancelClick = () => {
    generalContext.closeBuyWindow();
  }

  return (
    <>
      <div className="container" id="buy-window" draggable="true" >
        <div className="regular-order">
          <div className="inputs">
            <fieldset>
              <legend>Qty.</legend>
              <input type="number" name="qty" id="qty"
                onChange={(e) => setstockQuantity(e.target.value)}
                value={stockQuantity} />
            </fieldset>
            <fieldset>
              <legend>Price</legend>
              <input type="number"
                name="price"
                readOnly
                step="0.5"
                id="price"
                value={stockPrice} />
            </fieldset>
          </div>
        </div>
        <div className="buttons">
          <span>Margin required &#8377;{stockPrice * stockQuantity}</span>
          <div>
            <button className="btn btn-blue" onClick={handleBuyClick}>buy</button>
            <button className="btn btn-grey" onClick={handlecancelClick}>cancel</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default BuyActionWatch;