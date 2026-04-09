import React, { useState } from "react";
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { BiMessageSquareDetail } from "react-icons/bi";
import "./nav.css";

function Nav() {
  const [activeNav, setactiveNav] = useState("#");
  return (
    <nav>
      <a
        className={activeNav === "#" ? "active" : ""}
        href="#"
        onClick={() => setactiveNav("#")}
      >
        <IoHomeOutline />
      </a>
      <a
        className={activeNav === "#about" ? "active" : ""}
        href="#about"
        onClick={() => setactiveNav("#about")}
      >
        <LuUserRound />
      </a>
      <a
        className={activeNav === "#services" ? "active" : ""}
        href="#services"
        onClick={() => setactiveNav("#services")}
      >
        <BiBook />
      </a>
      <a
        className={activeNav === "#projects" ? "active" : ""}
        href="#projects"
        onClick={() => setactiveNav("#projects")}
      >
        <RiServiceLine />
      </a>
      <a
        className={activeNav === "#contact" ? "active" : ""}
        href="#contact"
        onClick={() => setactiveNav("#contact")}
      >
        <BiMessageSquareDetail />
      </a>
    </nav>
  );
}

export default Nav;
