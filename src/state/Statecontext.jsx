import React, { useEffect, useState } from "react";
import { context } from "./context";

const Statecontext = ({ children }) => {
  const [name, setName] = useState();
  useEffect(() => {
    
  }, []);

  return (
    <context.Provider
      // This Variables will be available globally by destructuring them from a useStateContext instance
      value={{
        name,
        setName,
      }}
    >
      {children}
    </context.Provider>
  );
};

export default Statecontext;
