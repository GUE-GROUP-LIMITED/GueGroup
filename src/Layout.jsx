import React from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppBody from "./components/layout/AppBody";
import Home from "./pages/Home";

const UILayout = () => {
  return (
    <div>
      <header></header>
      <Routes>
        <Route path="/" element={<AppBody />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </div>
  );
};

const Layout = () => (
  <BrowserRouter>
    <Statecontext>
      <UILayout />
    </Statecontext>
  </BrowserRouter>
);

export default Layout;
