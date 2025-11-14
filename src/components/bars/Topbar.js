import { FaBars } from 'react-icons/fa';
import { useLocation, useParams } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import powerSVG from '../../Assets/power.svg';
import keySVG from '../../Assets/key.svg';
import bellSVG from '../../Assets/bell.svg';
import filter from '../../Assets/filter.svg';
import searchsvg from '../../Assets/search.svg';
import { Axios } from '../../Api/Axios';
import Cookie from 'cookie-universal';
import { Link } from 'react-router-dom';
import { useTab } from '../../utils/ActivetabsContext';
import { useSearch } from '../../utils/SearchContext';

const Topbar = ({ toggleSidebar }) => {
  const location = useLocation();
  const pathnameSegments = location.pathname.split('/').filter(Boolean); 
  const [search, setSearch] = useState('');
  const [openFilter, setOpenFilter] = useState(false);
  const [data, setData] = useState({});
  const { id } = useParams();
  const filterRef = useRef(null); 
  const [from,setFrom]=useState('')
  const[to,setTo]=useState('')
  const[status,setstatus]=useState('')

  useEffect(() => {
    if(location.pathname.split('/').filter(Boolean)[1] === 'role'){
      if(id){
        Axios.get(`/api/roles/${id}`)
        .then((response) => {
          setData(response.data.data);
        })
        .catch((err) => console.log(err));
      }
    }
  }, [id, location.pathname]);

  const cookie = Cookie();
  const userName = cookie.get('username');

  const arabicPathnames = {
    'dashboard': 'لوحة القيادة',
    'system-users': 'مستخدموا النظام',
    'role': 'إدارة المستخدمين',
    'accounting': ' قسم المحاسبة',
    'reporter-admin': 'محرر التقارير',
    'normal-user': 'مستخدم عادي',
    'writer': 'كاتب',
    'auctions': 'المزادات',
    'direct-pay': 'البيع المباشر',
    'random-paintings': 'اللوحات العشوائية',
    'special-paintings': 'اللوحات الخاصة',
    'settings': 'الدعم',
    'customers': 'الحسابات',
    'actions': 'لوحة التحكم',
    'manufacturers': 'الشركات المصنعة ', 
    'categories': ' فئات السيارات ', 
    'locations': ' المواقع  ', 
    'model': ' الطراز  ', 
    'banks': ' البنوك  ', 
    'bidders': ' المزايدين  ', 
  };



  const filteredSegments = pathnameSegments.filter(segment => segment !== 'permissions');

  const logOut = () => {
    cookie.remove('permissions');
    cookie.remove('isSuperAdmin');
    cookie.remove('username');
    cookie.remove('activeLink');
    cookie.remove('token', { path: '/' });
    window.location.pathname = '/';
  };

  const isCustomersOrSettings = location.pathname.includes('/customers') || location.pathname.includes('/settings');
  const isRole = location.pathname.includes('/role');
  const isCategories = location.pathname.includes('/categories');
  const ismanufacturers = location.pathname.includes('/manufacturers');
  const isbanks= location.pathname.includes('/banks');

  const { activeTabcont } = useTab();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setOpenFilter(false); 
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const {  setFromDate, setToDate ,setSearchValue,setStatus} = useSearch();


  const handleSearch = (event) => {
    setSearchValue(event.target.value); 
  };

  const handelSubmitFilter=()=>{
    setFromDate(from)
    setToDate(to)
    setStatus(status)
    setOpenFilter(false);
  }


  useEffect(() => {
    setSearchValue('');
    setFromDate('');
    setSearch('')
    setToDate('');
    setStatus('');
    setFrom('')
    setTo('')
  }, [location.pathname, activeTabcont]);
  
  return (
    <div className="bg-gray-100 p-4 flex justify-between items-center">
      <div className='flex items-center gap-5'>
        <button
          className="lg:hidden text-gray-600 focus:outline-none"
          onClick={toggleSidebar}
        >
          <FaBars size={24} />
        </button>

        <div className="text-lg font-bold flex items-center space-x-2">
          {filteredSegments.map((segment, index) => (
            segment !== 'dashboard' && (
              <span key={index} className="flex items-center text-[#297EFF] space-x-2">
                <span className='pl-1'>{arabicPathnames[segment]}</span>
                <span className="mx-1">›</span>
                {segment === 'role' && id === String(data.id) && <span>{data.name}</span>}
              </span>
            )
          ))}
        </div>
      </div>

      {!isRole && !isCategories && !ismanufacturers&& isbanks&& (
        (activeTabcont==='paid-paintings' || activeTabcont === 'customers'||activeTabcont==='special-paintings'||activeTabcont==='random-pantings' || activeTabcont === 'upcoming-auction' || activeTabcont === 'pending-auction' || activeTabcont === 'past-auction') && (
          <div className="hidden md:flex items-center w-1/3">
            <div className="flex-grow flex items-center border-b-2 border-gray-400 px-2 ml-4">
              <img src={searchsvg} alt='search' className="text-gray-600 w-5 font-bold ml-1" />
              <input
                type="text"
                value={search}
                onChange={(event)=>setSearch(event.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                placeholder="بحث"
                className="outline-none w-full bg-transparent"
              />
              {!isCustomersOrSettings && (
                <img
                  src={filter}
                  alt='filter'
                  onClick={() => setOpenFilter(prev => !prev)}
                  className="text-gray-600 w-5 font-bold cursor-pointer"
                />
              )}
            </div>
          </div>
        )
      )}

      {openFilter && (
        <div className="absolute top-16 left-[20%] xl:left-[30%] flex items-center justify-center z-50" ref={filterRef}>
          <div className="bg-white rounded-lg shadow-lg p-8 w-[20rem] sm:w-[25rem] md:w-[30rem]">
            <div className="flex justify-between mb-4">
              {/* Date inputs */}
              <div className="flex flex-col items-center">
                <input
                  type="date"
                  value={from}
                  onChange={(e)=>setFrom(e.target.value)}
                  className="border border-gray-300 rounded-md p-2 text-center w-36"
                />
                <label className="text-gray-500 mt-2">من تاريخ</label>
              </div>
              <div className="flex flex-col items-center">
                <input
                  type="date"
                  value={to}
                  onChange={(e)=>setTo(e.target.value)}

                  className="border border-gray-300 rounded-md p-2 text-center w-36"
                />
                <label className="text-gray-500 mt-2">إلى تاريخ</label>
              </div>
            </div>

            {/* Status Select */}
            {activeTabcont === 'past-auction' && (
              <div className="mb-4">
                <select
                value={status}
                onChange={(e)=>setstatus(e.target.value)}
                  className="border border-gray-300 rounded-md p-2 w-full text-gray-700 focus:ring-2 focus:ring-gray-300 focus:outline-none transition-all"
                >
                  <option value="">اختر الحالة</option>
                  <option value="ACCEPTED">مقبولة</option>
                  <option value="REJECTED">مرفوضة</option>
                  <option value="CANCELLED">ملغاة</option>
                </select>
              </div>
            )}
            <button onClick={handelSubmitFilter} className="bg-black text-white rounded-md py-2 w-full font-bold hover:bg-gray-800 transition-all">
              بحث
            </button>
          </div>
        </div>
      )}

      {/* Icons and user section */}
      <div className="flex items-center gap-2 p-3">
        <div className="relative">
          <img src={bellSVG} alt='notifications' className="cursor-pointer text-gray-600 w-5 mx-2" />
          <span className="absolute top-0 right-0 text-xs text-white bg-red-500 rounded-full p-2 h-3 w-3 flex items-center justify-center">2</span>
        </div>
        <div className='flex items-center gap-4'>
          <Link to={'/change'}>
            <img src={keySVG} alt='security' className="cursor-pointer text-gray-600 w-6 font-bold" />
          </Link>
          <img src={powerSVG} alt='power' className="cursor-pointer text-gray-600 w-5 font-bold" onClick={() => logOut()} />
        </div>
        <div className="font-semibold hidden sm:block">{userName}</div>
      </div>
    </div>
  );
};

export default Topbar;
