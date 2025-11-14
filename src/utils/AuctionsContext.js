import  { createContext, useState, useContext } from 'react';

const AuctionContext = createContext();

export const useAuctionContext = () => useContext(AuctionContext);

export const AuctionContextProvider = ({ children }) => {
  const [auctionConData, setAucConData] = useState({
    category: "",
    manufacturer: "",
    model: "",
    productionYear: "",
    fuelType: "",
    images: [],
    shassehNumber: "",
    motorNumber: "",
    Cylinders: "",
    startDate:'',
    openValue:'',
    secretValue:'',
    intervalSeconds:'',
    table:'',
    insuranceValue:'',
  }); 

  return (
    <AuctionContext.Provider value={{ auctionConData, setAucConData }}>
      {children}
    </AuctionContext.Provider>
  );
};
