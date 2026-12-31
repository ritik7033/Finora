import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Navbar() {
  const [user, setUser] = useState("");

  useEffect(() => {
    axios
      .get("import.env.VITE_API_URL/me", { withCredentials: true })
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        setUser(null);
      });
  }, []);

  return (
    <div className="container" style={{ backgroundColor: "#fff" }}>
      <nav className="navbar navbar-expand-lg border-bottom">
        <div className="container p-2">
          <Link className="navbar-brand fw-bold fs-3" to="/">
            Finora
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {!user ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/signup">SignUp</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/login">Login</Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <a className="nav-link active" href={import.meta.env.VITE_DASHBOARD_URL}>
                    Dashboard
                  </a>
                </li>
              )}
              <li className="nav-item">
                <Link className="nav-link active" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/product">Product</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/support">Support</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;