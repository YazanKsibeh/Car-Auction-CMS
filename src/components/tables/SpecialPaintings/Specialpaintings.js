import { useContext, useEffect, useRef, useState } from "react";
import { GoDotFill } from "react-icons/go";
import Paginate from "../../../pagination/Paginate";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import ReactDOM from "react-dom";
import { useNavigate } from "react-router-dom";
import Cookie from 'cookie-universal'
import { Perm } from "../../../utils/PermissionsContext";
import { useSearch } from "../../../utils/SearchContext";
import { useTab } from "../../../utils/ActivetabsContext";

const SpecialPaintings = () => {
  const [DetailUsername, setDetailUsername] = useState(null);
  const [PopupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [loading, setLoading] = useState(false);
  const [Data, setData] = useState([]);
  const [limit, setlimit] = useState(8);
  const [page, setpage] = useState(0);
  const [total,setTotal]=useState()

  const { searchValue,fromDate, toDate } = useSearch(); 
  const { setActiveTabcont } = useTab();

  



  const detailRef = useRef(null);
  const nav=useNavigate()
  const {permission} =useContext(Perm)

  const cookie=Cookie()
  const isSuperAdmin=cookie.get('isSuperAdmin')



  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailRef.current && !detailRef.current.contains(event.target)) {
        setDetailUsername(null);
      }
    };

    if (DetailUsername !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [DetailUsername]);

  useEffect(() => {
    setActiveTabcont('special-paintings')
    setLoading(true);
    Axios.get(`/api/plates/special?page=${page}&size=${limit}&is_pagination=1&search=${searchValue}&from=${fromDate}&to=${toDate}`)
      .then((data) =>{
        setTotal(data.data.data.totalElements)
        setData(data.data.data.data)
    setLoading(false);

      })
        .catch((err) =>{
          if(err.response?.status===401 || err.response?.status===403){
            cookie.remove('token')
            cookie.remove('activeLink')
            cookie.remove('permissions')
            cookie.remove('isSuperAdmin')
            cookie.remove('username')
            nav('/')
          }
           console.log(err)
    setLoading(false);

          })
      .finally(() => setLoading(false));
  }, [page,searchValue,fromDate,toDate]);

  const handleUserClick = (index, e) => {
    const rect = e.target.getBoundingClientRect();
    setPopupPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX });
    setDetailUsername(index);
  };

  return (
    <>
      <div className="w-[20rem] sm:w-[40rem] md:w-full mx-auto">
        <div className="overflow-x-auto w-full">
          <table className="min-w-full bg-transparent relative">
            <thead>
              <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                <th className="py-4 px-6 text-center text-black">رقم اللوحة</th>
                <th className="py-4 px-6 text-center text-black">التاريخ</th>
                <th className="py-4 px-6 text-center text-black">السعر</th>
                <th className="py-4 px-6 text-center text-black">الحالة </th>
                <th className="py-4 px-6 text-center text-black">اسم المستخدم</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {Data.map((item, index) => (
                (isSuperAdmin===1 || (permission.includes('W11')&&permission.includes('R11')) || permission.includes('R11'))?<tr key={index} className={`border-b ${index === Data.length - 1 ? 'border-transparent' : 'border-b-white'}`}>
                <td className="py-[2rem] px-6 text-center">{item.plateNumber}</td>
                <td className={`py-[2rem] px-6 text-center`}>{item.reserveDate}</td>
                <td className="py-[2rem] px-6 text-center">{item.price}</td>
                <td className="py-[2rem] px-6 text-center">
                  {item.status === 0 ? "محجوزة" : "متاحة"}
                </td>
                <td
                  ref={detailRef}
                  onClick={(e) => handleUserClick(index, e)}
                  className="py-[2rem] px-6 text-center underline cursor-pointer"
                >
                  {item.userName}
                </td>
              </tr>:""
              ))}
            </tbody>
          </table>
        </div>
        {loading && <Loading />}
      </div>

      <div className="fixed bottom-0 w-full pl-8 lg:pl-[18rem]">
        <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
      </div>

      {/* Render the popup outside the scroll */}
      {DetailUsername !== null &&
        ReactDOM.createPortal(
          <div
            className="absolute z-50 w-[22rem] rounded-md shadow-xl"
            style={{
              background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
              top: `${PopupPosition.top-20}px`,
              left: `${PopupPosition.left}px`,
            }}
          >
            <div className="absolute top-[-8px] left-[50%] transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-[#fbf7f7]"></div>
            <div className="py-3 px-6 flex items-end justify-end flex-col">
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{Data[DetailUsername].userName}</p>
                <span className="font-medium"> :اسم المستخدم</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{Data[DetailUsername].nationalId}</p>
                <span className="font-medium"> :الرقم الوطني</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{Data[DetailUsername].gsm}</p>
                <span className="font-medium"> :رقم الهاتف</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{Data[DetailUsername].vehicleNumber}</p>
                <span className="font-medium"> :رمز المركبة</span>
                <GoDotFill />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default SpecialPaintings;
