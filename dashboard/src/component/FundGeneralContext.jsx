import React from "react";
import { useState } from "react";
import AddFundWindow from "./AddFundWindow";
import WithdrawFund from "./WithdrawFund";

const FundGeneralContext = React.createContext({
  openFundWindow: () => { },
  closeFundWindow: () => { },

  openWithdrawWindow: () => { },
  closeWithdrawWindow: () => { }
})

export const FundGeneralContextProver = (prop) => {
  const [FundWindow, setFundWindow] = useState(false)
  const [withdrawWindow, setWithdrawWindow] = useState(false)
  const [amount, setAmount] = useState()

  //Add fund
  const handleFundOpenWindow = () => {
    setFundWindow(true)
  }
  const handleFundCloseWindow = () => {
    setFundWindow(false)
  }
  //withdraw fund
  const handleWithdrawOpenWindow = (Amount) => {
    setWithdrawWindow(true)
    setAmount(Amount)
  }
  const handleWithdrawCloseWindow = () => {
    setWithdrawWindow(false)
  }
  return (
    <>
      <FundGeneralContext.Provider value={{
        openFundWindow: handleFundOpenWindow,
        closeFundWindow: handleFundCloseWindow,
        openWithdrawWindow: handleWithdrawOpenWindow,
        closeWithdrawWindow: handleWithdrawCloseWindow
      }}>
        {prop.children}
        {FundWindow && <AddFundWindow />}
        {withdrawWindow && <WithdrawFund Amount={amount} />}
      </FundGeneralContext.Provider>
    </>
  )
}

export default FundGeneralContext;