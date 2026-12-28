import React, { useState } from "react";

import BuyActionWatch from "./BuyActionWindow";
import Analytics from "./Analytics"
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid, price) => { },
  closeBuyWindow: () => { },

  //sell context 
  openSellWindow: (uid, price) => { },
  closeSellWindow: () => { },

  //Analytics
  openAnalyticsWindow: (uid) => { },
  closeAnalyticsWindow: () => { }
})

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setisBuyWindowOpen] = useState(false)
  const [selectSctockUID, setselectStockUID] = useState("")
  //sell window usestate
  const [isSellWindowOpen, setisSellWindowOpen] = useState(false)
  const [selectSellSctockUID, setselectSellStockUID] = useState("")

  const [isAnalyticsWindowOpen, setAnalyticsWindowOpen] = useState(false)
  const [selectSAnalyticsSctockUID, setAnalyticsStockUID] = useState("")


  //stock price 
  const [selectStockPrice, setStockPrice] = useState(0)

  const handleOpenBuyWiondow = (uid, price) => {
    setisBuyWindowOpen(true);
    setselectStockUID(uid);
    setStockPrice(price)
  };


  const handleAnalyticsOPenWiondow = (uid) => {
    setAnalyticsWindowOpen(true);
    setAnalyticsStockUID(uid);
  };
  const handleCloseOPenWiondow = (uid) => {
    setAnalyticsWindowOpen(false);
    setAnalyticsStockUID("");
  };

  const handleCloseBuyWindow = () => {
    setisBuyWindowOpen(false);
    setselectStockUID("");

  };

  // sell window  open & close logic
  const handleOpenSellWiondow = (uid, price) => {
    setisSellWindowOpen(true);
    setselectSellStockUID(uid);
    setStockPrice(price)
  };

  const handleCloseSellWindow = () => {
    setisSellWindowOpen(false);
    setselectSellStockUID("");
  };
  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWiondow,
        closeBuyWindow: handleCloseBuyWindow,
        //provider sell
        openSellWindow: handleOpenSellWiondow,
        closeSellWindow: handleCloseSellWindow,
        //Analytics data
        openAnalyticsWindow: handleAnalyticsOPenWiondow,
        closeAnalyticsWindow: handleCloseOPenWiondow,

      }}>
      {props.children}
      {isBuyWindowOpen && <BuyActionWatch uid={selectSctockUID} price={selectStockPrice} />}
      {isSellWindowOpen && <SellActionWindow uid={selectSellSctockUID} price={selectStockPrice} />}
      {isAnalyticsWindowOpen && <Analytics uid={selectSAnalyticsSctockUID} />}


    </GeneralContext.Provider>
  )
}

export default GeneralContext;