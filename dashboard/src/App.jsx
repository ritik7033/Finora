import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./component/Home.jsx";

function App() {
  const params = new URLSearchParams(window.location.search);
  const t = params.get("token");
  if (t && t !== "undefined") {
    localStorage.setItem("token", t);
    window.history.replaceState({}, "", window.location.pathname);
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;