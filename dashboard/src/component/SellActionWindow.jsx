import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";
import { useState } from "react";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid, price }) => {
  const generalContext = useContext(GeneralContext);
  const [Sellqty, setSellqty] = useState(1);
  const [SellPrice, setSellPrice] = useState(price);


  const handleSell = async () => {
    try {
      const res = await axios.post("https://finora-ytdj.onrender.com/sellstock", {
        name: uid,
        qty: Sellqty,
        price: SellPrice,
        mode: "Sell"
      }, {
        withCredentials: true
      })
      toast.success(res.data)
      generalContext.closeSellWindow();
    } catch (err) {
      console.log(" error", err.response?.status, err.response?.data, err.message);
      toast.error(err.response?.data?.message || err.response?.data || "Something went wrong");
    }
  }


  const handelSellCancel = () => {
    toast.success("SELL Canceled!");
    generalContext.closeSellWindow();

  }
  return (

    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>

            <legend>qty</legend>
            <input type="number" id="qty" name="qty" onChange={((e) => setSellqty(e.target.value))} value={Sellqty} />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input type="number" id="price" name="price" readOnly step="0.5"
              value={SellPrice} />
          </fieldset>
        </div>
      </div>
      <div className="buttons">
        <span>Aprrox Credit &#8377;{SellPrice * Sellqty}</span>

        <div>
          <button className="btn btn-danger" onClick={handleSell} >SELL</button>
          <button className="btn btn-grey" onClick={handelSellCancel}>cancel</button>
        </div>
      </div>

    </div>
  )
}

export default SellActionWindow;