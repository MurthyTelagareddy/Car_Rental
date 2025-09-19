import React from "react";
import Navbar from "../components/Navbar";
import Fotter from "../components/Fotter";
import { Outlet } from "react-router-dom";

const MainLayouts = () => {
  return (
    <div>
      <Navbar />
      <div>
        <Outlet />
      </div>
      <Fotter />
    </div>
  );
};

export default MainLayouts;
