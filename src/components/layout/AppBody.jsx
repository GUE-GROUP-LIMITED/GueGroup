import React from "react";
import { Outlet } from "react-router-dom";

const AppBody = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

export default AppBody;
