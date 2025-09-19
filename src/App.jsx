import React from "react";
import { RouterProvider } from "react-router-dom";
import { Routs } from "./routes/Routes";
import { AuthProvider } from "./AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={Routs} />
    </AuthProvider>
  );
};

export default App;
