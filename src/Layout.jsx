import React from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppBody from "./components/layout/AppBody";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Company from "./pages/Company";
import ForFunders from "./pages/ForFunders";

const UILayout = () => {
  return (
    <div>
      <header></header>
      <Routes>
        <Route path="/" element={<AppBody />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="for-funders" element={<ForFunders />} />
        </Route>
        <Route path="/companies/:slug" element={<Company />} />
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
