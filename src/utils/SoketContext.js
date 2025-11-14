import  { createContext, useState, useContext } from 'react';


const socketContext = createContext();

export const useSoketAuctionContext = () => useContext(socketContext);

export const SoketAuctionContextProvider = ({ children }) => {
  const [soketAuctionConData, setSoketAucConData] = useState([]); 
  const [isData,setIsData]=useState(false)

  return (
    <socketContext.Provider value={{ soketAuctionConData, setSoketAucConData ,setIsData,isData}}>
      {children}
    </socketContext.Provider>
  );
};
