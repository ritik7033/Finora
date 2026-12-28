import TopBar from "./TopBar.jsx";
import Menu from "./Menu.jsx";
import Dashboard from "./dashboard.jsx";
import { Toaster } from "react-hot-toast";

import { GeneralContextProvider } from "./GeneralContext.jsx";
import { FundGeneralContextProver } from "./FundGeneralContext.jsx";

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


