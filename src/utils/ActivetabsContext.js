import React, { createContext, useState, useContext } from 'react';

const TabContext = createContext();

export const useTab = () => useContext(TabContext);

export const TabProvider = ({ children }) => {
  const [activeTabcont, setActiveTabcont] = useState(''); 

  return (
    <TabContext.Provider value={{ activeTabcont, setActiveTabcont }}>
      {children}
    </TabContext.Provider>
  );
};
