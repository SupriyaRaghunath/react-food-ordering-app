import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LOGOIMAGE } from "../utils/constants";

const Header = () => {
  const [buttonName, setButtonName] = useState("Login");

  useEffect(() => {
    console.log("useEffect is called");
  }, []);
  return (
    <div className="header">
      <div className="logo-container">
        <img src={LOGOIMAGE} className="logo" />
      </div>
      <div className="nav-items">
        <ul>
          <li className="nav-item">
            <Link to="/">Home</Link>
          </li>
          <li>
            <a href="/about">About Us</a>
          </li>
          <li>
            <Link to="/contactus">Contact Us</Link>
          </li>
          <li>Cart</li>
          <button
            className="login-button"
            onClick={() => {
              setButtonName((prev) => (prev === "Logout" ? "Login" : "Logout"));
            }}
          >
            {buttonName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
