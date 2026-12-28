import React, { useState, useContext, useEffect } from "react";
import { Tooltip, Grow } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp, MoreHoriz } from "@mui/icons-material";
import BarChartIcon from '@mui/icons-material/BarChart';
import GeneralContext from "./GeneralContext.jsx";
import { DonoughtChart } from "./DonoughtChart.jsx";
import axios from "axios"

const WatchList = () => {
  const [IsWatchList, setIsWatchList] = useState([])
  useEffect(() => {
    axios.get("https://finora-ytdj.onrender.com/trending", {
      withCredentials: true
    }).then((res) => {
      console.log(res.data);
      const { top_gainers, top_losers } = res.data.trending_stocks
      setIsWatchList([...top_gainers.slice(0, 5), ...top_losers.slice(0, 5)])
    })
  }, [])

  const labels = IsWatchList.map((subArray) => subArray["company_name"])
  const data = {
    labels,
    datasets: [
      {
        label: 'price',
        data: IsWatchList.map((stock => stock.price)),
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(153, 102, 255, 0.5)',
          'rgba(255, 159, 64, 0.5)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
      }
    ]
  }
  const [text, setText] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (text.length < 2) return;

    const timer = setTimeout(async () => {
      const res = await axios.get("https://finora-ytdj.onrender.com/industry_search", {
        params: { query: text },
        withCredentials: true,
      });
      console.log(res.data)
      setResults(res.data);

    }, 500);

    return () => clearTimeout(timer);
  }, [text]);
  return (
    <>
      <div className="watchlist-container">
        <div className="search-container">
          <input
            type="text"
            name="search"
            id="search"
            onChange={(e) => { setText(e.target.value) }}
            value={text}
            placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
            className="search"
          />
          <span className="counts">{IsWatchList.length} / 50</span>
        </div>
        <ul className="list">
          {text.length >= 2
            ? results.map((item, index) => (
              <li key={index}>
                <div className="item">
                  <p>{item.commonName}</p>
                  <div className="ItemInfo">
                    <span className="percent">{item.mgIndustry}</span>
                  </div>
                </div>
              </li>
            ))
            : IsWatchList.map((stock, index) => (
              <WatchlistItem stock={stock} key={index} />
            ))}
        </ul>
      </div>
      <DonoughtChart data={data} />
    </>
  );
};

export default WatchList;

const WatchlistItem = ({ stock }) => {
  const [showWatchlistActions, setWatchlistActions] = useState(false);
  const handleMouseEnter = (e) => {
    setWatchlistActions(true);
  }
  const handleMouseExit = (e) => {
    setWatchlistActions(false);
  }

  const isDown = parseFloat(stock.percent_change) < 0;

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit}>
      <div className="item">
        <p className={isDown ? "down" : "up"}>{stock.company_name}</p>
        <div className="ItemInfo">
          <span className="percent">{stock.percent_change}</span>
          {isDown ? (
            <KeyboardArrowDown className="down" />) : (<KeyboardArrowUp className="up" />)
          }
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && < WatchlistActions uid={stock.company_name} price={stock.price} />}
    </li>
  )
}

const WatchlistActions = ({ uid, price }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid, price);
  };
  const handleSellClick = () => {
    generalContext.openSellWindow(uid, price);
  };
  const handleAnalyticsClick = () => {
    generalContext.openAnalyticsWindow(uid);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)"
          placement="top"
          arrow
          slots={{ transition: Grow }} >
          <button className="buy" onClick={handleBuyClick} >Buy</button>
        </Tooltip>
        <Tooltip title="Sell (S)"
          placement="top"
          arrow
          slots={{ transition: Grow }} >
          <button className="sell" onClick={handleSellClick}>Sell</button>
        </Tooltip>
        <Tooltip title="Analytics (A)"
          placement="top"
          arrow
          slots={{ transition: Grow }} >
          <button onClick={handleAnalyticsClick}><BarChartIcon className="icon" /></button>
        </Tooltip>
        <Tooltip title="more"
          placement="top"
          arrow
          slots={{ transition: Grow }} >
          <button ><MoreHoriz className="icon" /></button>
        </Tooltip>
      </span>
    </span>
  )
}