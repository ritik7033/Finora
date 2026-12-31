import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const menus = [
  { label: "Dashboard", to: "/" },
  { label: "Orders", to: "/orders" },
  { label: "Holdings", to: "/holdings" },
  { label: "Positions", to: "/positions" },
  { label: "Funds", to: "/funds" },
  { label: "Apps", to: "/apps" },
];

const Menu = () => {
  const location = useLocation();
  const [isProfileDropDownMenu, setIsProfileDropDownMenu] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/me`, { withCredentials: true })
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null));
  }, []);

  const handleProfileClick = () => {
    setIsProfileDropDownMenu(!isProfileDropDownMenu);
  };

  const handleLogout = async () => {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/logout`,
      {},
      { withCredentials: true }
    );
    window.location.href = `${import.meta.env.VITE_API_URL}/login`;
  };

  return (
    <div className="menu-container">
      <div className="menu-logo">
        <img src="/finora-large.svg" alt="FINORA Logo" />
      </div>

      <nav className="menus">
        <ul>
          {menus.map((item) => (
            <li key={item.to}>
              <Link to={item.to} style={{ textDecoration: "none" }}>
                <p
                  className={
                    location.pathname === item.to ? "menu selected" : "menu"
                  }
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{ position: "relative" }}>
        <div className="menu-profile" onClick={handleProfileClick}>
          <div className="profile-circle">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <span>{user?.name}</span>
        </div>

        {isProfileDropDownMenu && (
          <>
            <div
              style={{ position: "fixed", inset: 0, zIndex: 999 }}
              onClick={() => setIsProfileDropDownMenu(false)}
            />
            <div
              className="bg-white border rounded shadow-sm p-2 position-absolute end-0 mt-2"
              style={{ zIndex: 1000 }}
            >
              <button className="btn btn-danger w-100" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Menu;