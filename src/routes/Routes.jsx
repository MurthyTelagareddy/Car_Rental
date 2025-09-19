import React from "react";
import { createBrowserRouter } from "react-router-dom";
import MainLayouts from "../layouts/MainLayouts";
import Home from "../pages/Home";
import Cars from "../pages/Cars";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import Details from "../pages/Details";
import BookNow from "../pages/BookNow";
import Body from "../pages/Body";

export const Routs = createBrowserRouter([
  {
    path: "",
    element: <MainLayouts />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/cars",
        element: <Cars />,
      },
      {
        path: "/cars/:carId",
        element: <Details />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <SignUp />,
      },
      {
        path: "/book/:carId",
        element: <BookNow />,
      },
      {
        path: "/body",
        element: <Body />,
      },
    ],
  },
]);

export default Routs;
