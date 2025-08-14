import React from "react";
import logo from "../../Icons/navLogo.png";
import { NavLink } from "react-router-dom";
import "./navigationMenu.css";

const NavigationMenu = () => {
  return (
    <div className="container">
      <nav className="navigationMenu">
        <ul className="navUl">
          <li className="navLi">
            <img src={logo} alt="Logo" />
          </li>
          <li className="navLi">
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li className="navLi">
            <NavLink to={"/plans"}>Plans</NavLink>
          </li>
          <li className="navLi">
            <NavLink to={"/about"}>About Us</NavLink>
          </li>
          <li className="navLi">
            <NavLink to={"/faq"}>FAQ</NavLink>
          </li>
        </ul>
        <div className="authCase">
          <button className="logBtn">Login</button>
          <button className="regBtn">Sign Up</button>
        </div>
      </nav>
    </div>  
  );
};

export default NavigationMenu;
