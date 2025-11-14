import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import Permcontext from './utils/PermissionsContext';
import { TabProvider } from './utils/ActivetabsContext';
import { AuctionContextProvider } from './utils/AuctionsContext';
import { SearchProvider } from './utils/SearchContext';
import "leaflet/dist/leaflet.css";
import { SoketAuctionContextProvider } from './utils/SoketContext';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SoketAuctionContextProvider>
    <AuctionContextProvider>
  <Permcontext>
    <TabProvider>
    <SearchProvider>

    <BrowserRouter>
    <App />
  </BrowserRouter>
    </SearchProvider>

    </TabProvider>
  </Permcontext>
  </AuctionContextProvider>
  </SoketAuctionContextProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
