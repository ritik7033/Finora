import React, { useState } from "react"
import axios from "axios"

import FundGeneralContext from "./FundGeneralContext";

import toast from "react-hot-toast";
const WithdrawFund = () => {
  const fundGeneralContext = React.useContext(FundGeneralContext)
  const [withdrawAmount, setwithdrawAmount] = useState()
  const handleWithdrawFund = async () => {
    try {
      const res = await axios.post("https://finora-ytdj.onrender.com/withdraw", {
        Amount: withdrawAmount
      }, {
        withCredentials: true
      })
      fundGeneralContext.closeWithdrawWindow()
      toast.success(res?.data?.message)
    } catch (err) {
      toast.error(err.response?.data || err.message);
    }
  }


  const handlecancelclick = () => {
    fundGeneralContext.closeWithdrawWindow()
  }

  return (
    <>
      <div className="fund-overlay">
        <div className="fund-card">
          <h3>Withdraw Funds</h3>
          <p>Add money to your trading balance.</p>

          <label htmlFor="fund-amount">Enter amount</label>
          <div className="fund-input">
            <span>₹</span>
            <input
              id="fund-amount"
              type="number"
              min="1"
              step="0.5"
              value={withdrawAmount}
              onChange={(e) => setwithdrawAmount(e.target.value)}
            />
          </div>

          <div className="fund-actions">
            <button className="fund-cancel" onClick={handlecancelclick}>Cancel</button>
            <button className="fund-submit-withdraw" onClick={handleWithdrawFund}>Withdraw</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default WithdrawFund;