import React from "react";
import "./footer.css";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink to={"/"}>Text</NavLink>
          </li>
          <li>
            <NavLink to={"/"}>Text</NavLink>
          </li>
          <li>
            <NavLink to={"/"}>Text</NavLink>
          </li>
          <li>
            <NavLink to={"/"}>Text</NavLink>
          </li>
          <li>
            <NavLink to={"/"}>Text</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Footer;
