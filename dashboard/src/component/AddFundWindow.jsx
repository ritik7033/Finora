import React from "react"
import axios from "axios"

import FundGeneralContext from "./FundGeneralContext";
import { useState } from "react";
import toast from "react-hot-toast";
const AddFundWindow = () => {
  const fundGeneralContext = React.useContext(FundGeneralContext)

  const [addAmount, setaddAmount] = useState()
  const handleAddFund = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/fund`, {
        Amount: addAmount
      }, {
        withCredentials: true
      })
      fundGeneralContext.closeFundWindow()
      toast.success(res?.data?.message)
    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  }


  const handlecancelclick = () => {
    fundGeneralContext.closeFundWindow()
  }

  return (
    <>
      <div className="fund-overlay">
        <div className="fund-card">
          <h3>Add Funds</h3>
          <p>Add money to your trading balance.</p>

          <label htmlFor="fund-amount">Enter amount</label>
          <div className="fund-input">
            <span>₹</span>
            <input
              id="fund-amount"
              type="number"
              min="1"
              step="0.5"
              value={addAmount}
              onChange={(e) => setaddAmount(e.target.value)}
            />
          </div>

          <div className="fund-actions">
            <button className="fund-cancel" onClick={handlecancelclick}>Cancel</button>
            <button className="fund-submit" onClick={handleAddFund}>Add Funds</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddFundWindow;