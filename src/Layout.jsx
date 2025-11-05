import React from "react";
import Statecontext from "./state/Statecontext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppBody from "./components/layout/AppBody";
import Home from "./pages/Home";
import Subsidiaries from "./pages/Subsidiaries";



const UILayout = () => {
  return (
    <div>
      <header></header>
      <Routes>
        <Route path="/" element={<AppBody />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="subsidiaries" element={<Subsidiaries />} />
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
