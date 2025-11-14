import { Route, Routes } from 'react-router-dom';
import Login from './Auth/Login';
import Layout from './components/layout/Layout';
import Roles from './components/tables/Roles/Roles';
import ChangePassword from './Auth/ChangePassword'
import './App.css'
import Settings from './components/tables/Settings/Settings';
import RequireAuth from './Auth/RequireAuth';
import Customers from './components/tables/Customers/Customers';
import Requireback from './Auth/RequireBack';
import ControlePanel from './components/ControlPanel/ControlePanel';
import Announcements from './components/tables/Announcements/Announcements';
import Categories from './components/tables/Categories/Categories';
import Permissions from './components/permissions/Permissions'
import Locations from './components/tables/Locations/Locations';
import CarsCompanies from './components/tables/CarsCompanys/CarsCompanies';
import Banks from './components/tables/Banks/Banks';
import BiddersDetails from './components/tables/Announcements/BiddersDetails';
import BankDetails from './components/tables/Banks/BankDetails';

// import Auction from './components/tables/Auction/Auction';



function App() {
  return (
    <div dir="rtl">
    <Routes>
      <Route element={<Requireback/>}>
        <Route path='/' element={<Login/>}/>
        <Route path='/*' element={<Login/>}/>
      </Route>
      <Route element={<RequireAuth/>}>
        <Route path='/change' element={<ChangePassword/>}/>
       <Route path='/dashboard' element={<Layout/>}>
       <Route path='/dashboard/*' element={<Login/>}/>
        <Route path='role' element={<Roles/>}/>
        <Route path='actions' element={<ControlePanel/>}/>
        {/* <Route path='auctions' element={<Auction/>}/> */}
        <Route path='auctions' element={<Announcements/>}/>
        <Route path='locations' element={<Locations/>}/>
        <Route path='manufacturers' element={<CarsCompanies/>}/>
        <Route path='categories' element={<Categories/>}/>
        <Route path='customers' element={<Customers/>}/>
        <Route path='settings' element={<Settings/>}/>
        <Route path='banks' element={<Banks/>}/>
        <Route path='role/:id/permissions' element={<Permissions/>}/>
        <Route path='auctions/bidders/:id' element={<BiddersDetails/>}/>
        <Route path='banks/details/:id' element={<BankDetails/>}/>
      </Route>
      </Route>
    </Routes>
    </div>
  );
}

export default App;
