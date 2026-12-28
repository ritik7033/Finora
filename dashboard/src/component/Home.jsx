import TopBar from "./TopBar.jsx";
import Menu from "./Menu.jsx";
import Dashboard from "./dashboard.jsx";
import { Toaster } from "react-hot-toast";
import axios from "axios";

import { GeneralContextProvider } from "./GeneralContext.jsx";
import { FundGeneralContextProver } from "./FundGeneralContext.jsx";

const params = new URLSearchParams(window.location.search);
const urlToken = params.get("token");
if (urlToken) {
  localStorage.setItem("token", urlToken);
  window.history.replaceState({}, "", "/");
  

  axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = "Bearer " + token;
  }
  return config;
});
}

const Home = () => (

  <FundGeneralContextProver>
    <GeneralContextProvider>
      <Toaster position="top-center" />
      <div className="home-container">
        <div className="left-panel">
          <TopBar />
        </div>
        <div className="right-panel">
          <Menu />
          <div className="content">
            <Dashboard />
          </div>
        </div>
      </div>
    </GeneralContextProvider>
  </FundGeneralContextProver>

);
export default Home;


