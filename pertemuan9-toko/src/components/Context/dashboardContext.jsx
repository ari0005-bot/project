import { Children, createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export const DashboarProvider = ({ Children }) => {
  const [search, setSearch] = useState("");

  return (
    <DashboardContext.Provider value={{search, setSearch}}>
      {Children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => useContext(DashboardContext);