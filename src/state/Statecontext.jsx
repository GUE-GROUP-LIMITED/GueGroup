import React, { createContext, useContext, useEffect, useState } from "react";

const context = createContext();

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
export const useStateContext = () => useContext(context);
