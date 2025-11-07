import React, { useEffect, useState } from "react";
import { Context } from "./context";

const Statecontext = ({ children }) => {
  const [name, setName] = useState();
  useEffect(() => {
    
  }, []);

  return (
    <Context.Provider
      // This Variables will be available globally by destructuring them from a useStateContext instance
      value={{
        name,
        setName,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default Statecontext;
