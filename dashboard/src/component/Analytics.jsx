
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { LineChart } from "./LineChart";
import GeneralContext from "./GeneralContext";
import "./Analytics.css"
const Analytics = ({ uid }) => {
  const [isAnalytics, setisAnalytics] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("https://finora-ytdj.onrender.com/historical_data", {
        params: { company_name: uid },
        withCredentials: true
      });
      setisAnalytics(res.data.data.datasets[0].values);
    };
    console.log(uid)
    fetchData();
  }, [uid]);

  const labels = isAnalytics.map((item) => item[0]);

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: isAnalytics.map((item) => Number(item[1])),
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)"
      }
    ]
  };

  const generalContext = useContext(GeneralContext);

  const handleCancelClick = () => {
    generalContext.closeAnalyticsWindow();
  };
  return (
    <div className="analytics-window" draggable="true">
      <div className="analytics-chart">
        <LineChart data={data} />
      </div>
      <div>
        <button className="btn btn-grey" onClick={handleCancelClick}>cancel</button>
      </div>
    </div>

  )
}

export default Analytics;