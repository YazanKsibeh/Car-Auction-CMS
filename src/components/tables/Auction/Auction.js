import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useRef, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Link, useNavigate } from "react-router-dom";
import AddAuction from "./AddAuction";
import AuctionDetails from "./AuctionDetail";
import { GoDotFill } from "react-icons/go";
import PastAuctionDetails from "./PastAuctionDetail";
import EditAuction from "./EditAuction";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import acceptsvg from "../../../Assets/accept.svg";
import rejectsvg from "../../../Assets/reject.svg";
import AcceptPopup from "../../Popups/AcceptPopup";
import UpcomingDetails from "./UpcomingDetails";
import PendingAuctionDetails from "./PendingAuctionDetails";
import ReactDOM from "react-dom";
import RejectPopup from "../../Popups/RejectPopup";
import Cookie from "cookie-universal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTab } from "../../../utils/ActivetabsContext";
import AuctionDelete from "./AuctionDelete";
import { useAuctionContext } from "../../../utils/AuctionsContext";
import SSEComponent from "../../../webSocket/WebSocket";
import { useSearch } from "../../../utils/SearchContext";
import { Perm } from "../../../utils/PermissionsContext";
import ActivatePopup from "../../Popups/ActivatePopup";
import { all } from "axios";



const Auction = () => {
  const [isAddAuction, setisAddAuction] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [openDetails, setopenDetails] = useState(false);
  const [upcomingDetails, setupcomingDetails] = useState(false);
  const [pendingDetails, setpendingDetails] = useState(false);
  const [detailsId, setDetailsId] = useState("");
  const [openPastDetails, setopenPastDetails] = useState(false);
  const [isEditAuction, setIsEditAuction] = useState(false);
  const [activeTab, setActiveTab] = useState("open-auction");
  const [isDelete, setIsDelete] = useState(false);
  const [isAccept, setIsAccept] = useState(false);
  const [isActivated, setIsActivated] = useState(false);
  const [isReject, setIsReject] = useState(false);
  const [Data, setData] = useState([]);
  const [pastData, setPastData] = useState([]);
  const [pendingData, setPendingData] = useState([]);
  const [upcomingData, setUpcomingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [timeFinished, setTimeFinished] = useState(false);
  const [DoneDelete, setDoneDelete] = useState(false);
  const [DoneAccept, setDoneAccept] = useState(false);
  const [DoneReject, setDoneReject] = useState(false);
  const [DoneActivate, setDoneActivate] = useState(false);
  const [toggleStates, setToggleStates] = useState({});
  const [openedPage, setopenedPage] = useState(0);
  const [pendingPage, setpendingPage] = useState(0);
  const [upcomingPage, setupcomingPage] = useState(0);
  const [pastPage, setpastPage] = useState(0);
  const [limit, setlimit] = useState(6);
  const [DetailUsername, setDetailUsername] = useState(null);
  const [PopupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [openTotal,setOpenTotal]=useState()
  const [pendingTotal,setPendingTotal]=useState()
  const [upCommingTotal,setUpcommingTotal]=useState()
  const [pastTotal,setPastTotal]=useState()
  const [permissions, setPermissions] = useState([]);
  const [ReadAuction, setReadAuction] = useState(false);


  const cookie = Cookie();

  const isSuperAdmin=cookie.get('isSuperAdmin')
  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permissions]);

  const nav = useNavigate();
  const {auctionConData}=useAuctionContext()

  const [showSocketData, setShowSocketData] = useState(false);
  const [SocketData, setSocketData] = useState([]);

  useEffect(() => {
    setShowSocketData(Object.keys(auctionConData).length>0);
  }, [auctionConData]);


  const notify = (message) =>
    toast.success(`${message} `, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });


  const errorNotify = (message) =>
    toast.error(`${message}`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

  const CatcherrorNotify = () =>
    toast.error(`حدث خطأ ما !`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });


  const handleToggle = async (id) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("status", "OPENED");
      const res = await Axios.patch(`/api/auctions/${id}/status`, formData);
      const updatedHiddenState = !toggleStates[id]; // Toggle the hidden state
      if (res.status === 200) {
        if (res.data.status === 1) {
          notify(res.data.message);
          setToggleStates((prevState) => ({
            ...prevState,
            [id]: updatedHiddenState,
          }));
        } else {
          errorNotify(res.data.message);
        }
      }
      Axios.get(`/api/auctions?type=2`)
        .then((data) => setUpcomingData(data.data.data))
        .catch((err) => console.log(err));
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
      CatcherrorNotify();
    }
  };

  const detailRef = useRef(null);

  const { searchValue,fromDate, toDate,status,setStatus } = useSearch(); 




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
  

  function convertSeconds(durationSeconds) {
    if (durationSeconds <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, timeLeft: 0 };
    }
  
    const days = Math.floor(durationSeconds / (24 * 60 * 60));
    const hours = Math.floor((durationSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((durationSeconds % (60 * 60)) / 60);
    const seconds = Math.floor(durationSeconds % 60);
  
    return { days, hours, minutes, seconds, timeLeft: durationSeconds };
  }
  const [timerss, setTimerss] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setTimerss((prevTimers) => {
        const newTimers = {};
        let allTimersDone = true;
        Data.forEach((item) => {
          const timeLeft = convertSeconds(item.durationSeconds);
          newTimers[item.id] = timeLeft; 
          if (item.durationSeconds > 0) {
                      item.durationSeconds -= 1;
                      allTimersDone = false;
                    }
        });
        if(allTimersDone) {
          setTimeFinished(true)
        }
        return newTimers;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [SocketData,Data]);

  

  useEffect(() => {
    setLoading(true);
    if(Object.keys(auctionConData).length>0){
      setData(prevData => {
        const lastId = prevData.length > 0 ? prevData[prevData.length - 1].id : null; 
        const updatedResponse = { ...auctionConData, id: lastId }; 
        return [updatedResponse]; 
      });
      setSocketData(auctionConData)
      setLoading(false)
      if(timeFinished) window.location.reload();
    }
    else{
      Axios.get(
        `/api/auctions?type=0&is_pagination=1&size=${limit}&page=${openedPage}`
      )
        .then((data) => {
          const auctionData = data.data.data.data.map((item) => ({
            ...item,
            endTime: new Date().getTime() + item.durationSeconds * 1000, 
          }));
          setData(auctionData);
          setOpenTotal(data.data.data.totalElements);
    setLoading(false);

        })
        .catch((err) => {
          if (err.response?.status === 401 || err.response?.status === 403) {
            cookie.remove("token");
            cookie.remove("activeLink");
            cookie.remove("permissions");
            cookie.remove("isSuperAdmin");
            cookie.remove("username");
            nav("/");
          }
          console.log(err);
    setLoading(false);

        })
        .finally(() => {
          setLoading(false)
         });
    }

    
  }, [timeFinished, openedPage,DoneActivate,auctionConData,DoneActivate]);

  
 
  useEffect(() => {
    setLoading(true);
    Axios.get(
      `/api/auctions?type=1&is_pagination=1&size=${limit}&page=${pendingPage}&search=${searchValue}&from=${fromDate}&to=${toDate}`
    )
      .then((data) => {
        setPendingData(data.data.data.data);
        setPendingTotal(data.data.data.totalElements);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response?.status === 401 || err.response?.status === 403) {
          cookie.remove("token");
          cookie.remove("activeLink");
          cookie.remove("permissions");
          cookie.remove("isSuperAdmin");
          cookie.remove("username");
          nav("/");
        }
        console.log(err);
    setLoading(false);

      })
      .finally(() => setLoading(false));
  }, [pendingPage,searchValue,fromDate,toDate,DoneAccept,DoneReject,timeFinished]);


  useEffect(() => {
    setLoading(true);
  
    const fetchAuctionData = () => {
      Axios.get(
        `/api/auctions?type=2&is_pagination=1&size=${limit}&page=${upcomingPage}&search=${searchValue}&from=${fromDate}&to=${toDate}`
      )
        .then((data) => {
          setUpcomingData(data.data.data.data);
          setUpcommingTotal(data.data.data.totalElements);
          setLoading(false);
        })
        .catch((err) => {
          if (err.response?.status === 401 || err.response?.status === 403) {
            cookie.remove("token");
            cookie.remove("activeLink");
            cookie.remove("permissions");
            cookie.remove("isSuperAdmin");
            cookie.remove("username");
            nav("/");
          }
          console.log(err);
          setLoading(false);
        })
        .finally(() => setLoading(false));
    };
  
    fetchAuctionData(); 
  
    // 30s
    const intervalId = setInterval(fetchAuctionData, 30000);
  
    return () => clearInterval(intervalId); 
  }, [upcomingPage, searchValue, fromDate, toDate, doneAdd, doneEdit, DoneDelete, DoneActivate]);
  


  useEffect(() => {
    setLoading(true)
    Axios.get(
      `/api/auctions?type=3&is_pagination=1&size=${limit}&page=${pastPage}&search=${searchValue}&from=${fromDate}&to=${toDate}&status=${status}`
    )
      .then((data) => {
        setPastData(data.data.data.data);
        setPastTotal(data.data.data.totalElements);
        setLoading(false)
      })
      .catch((err) => {
        if (err.response?.status === 401 || err.response?.status === 403) {
          cookie.remove("token");
          cookie.remove("activeLink");
          cookie.remove("permissions");
          cookie.remove("isSuperAdmin");
          cookie.remove("username");
          nav("/");
        }
        console.log(err);
        setStatus('')
        setLoading(false)
      })
      .finally(()=>setLoading(false))
  }, [pastPage,searchValue,fromDate,toDate,status,DoneReject,DoneAccept]);

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }

  const ActivateAuction=(id)=>{
    setSelectedId(id);
    setIsActivated(true)
  }

  
  function acceptHandler(id) {
    setSelectedId(id);
    setIsAccept(true);
  }

  

  function RejectHandler(id) {
    setSelectedId(id);
    setIsReject(true);
  }

  

const handleUserClick = (index, e) => {
  if (!e.target.textContent.trim()) {
    console.log(e.target.textContent.trim())
    return;
  }
  const rect = e.target.getBoundingClientRect();
  setPopupPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX });
  setDetailUsername(index);
  console.log(index)
};



const { setActiveTabcont } = useTab();

useEffect(()=>{
  setActiveTabcont(activeTab)
},[activeTab])


  return (
    <>
      <div className="w-[20rem] sm:w-[40rem] md:w-full mx-auto ">
        {/* Tab Buttons */}
        <div className="flex justify-center">
          <button
            onClick={() => setActiveTab("open-auction")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "open-auction"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            المفتوحة
          </button>
          <button
            onClick={() => setActiveTab("pending-auction")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "pending-auction"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            قيد الدراسة
          </button>
          <button
            onClick={() => setActiveTab("upcoming-auction")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "upcoming-auction"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            القادمة
          </button>
          <button
            onClick={() => setActiveTab("past-auction")}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "past-auction"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            السابقة
          </button>
        </div>

        {/* Conditional Rendering Based on Active Tab */}
        {activeTab === "open-auction" && (
          <>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    السعر الحالي
                  </th>
                  <th className="py-4 px-6 text-center text-black">الوقت </th>
                  <th className="py-4 px-6 text-center text-black"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
              { Data.map((item, index) => {
                const { days, hours, minutes, seconds } =convertSeconds(item.durationSeconds)
          return (
            <tr key={index} className="border-b border-b-white">
              <td className="py-[2rem] px-6 text-center">
                {item.plateNumber || item.plate?.number}
              </td>
              <td className="py-[2rem] px-6 text-center">
                {item.currentValue}
              </td>
              <td className="py-[2rem] px-6 text-center">
                <div className="flex items-center justify-center gap-3 text-black">
                  <div className="flex flex-col items-center justify-center">
                    <span className="font-bold">{days}</span>
                    <p>يوم</p>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="font-bold">{hours}</span>
                    <p>ساعة</p>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="font-bold">{minutes}</span>
                    <p>دقيقة</p>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="font-bold">{seconds}</span>
                    <p>ثانية</p>
                  </div>
                </div>
              </td>
              <td className="py-[2rem] px-6 items-center justify-center flex space-x-2">
                <button
                  onClick={() => {
                    setopenDetails(true);
                    setDetailsId(item.id);
                  }}
                  className="underline text-black px-3 py-1 font-bold"
                >
                  تفاصيل
                </button>
              </td>
            </tr>
          );
        })}
              </tbody>
            </table>
          </div>
        </>
        )}

        {/* pending auctions */}
        {activeTab === "pending-auction" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    السعر الحالي
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    {" "}
                    تاريخ البداية 
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    تاريخ الإنتهاء
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    {" "}
                    الفائز بالمزاد
                  </th>
                  <th className="py-4 px-6 text-center text-black">
الحالة                  </th>
                  <th className="py-4 px-6 text-center text-black"></th>
                  <th className="py-4 px-6 text-center text-black"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {pendingData.map((item, index) => {

                  return (
                    <tr key={index} className="border-b border-b-white ">
                      <td className="py-[2rem] px-6 text-center">
                        {item.plate?.number}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.currentValue}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.startDate}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.endDate}
                      </td>
                        <td ref={detailRef} onClick={(e) => handleUserClick(index, e)} className={`cursor-pointer py-[2rem] px-6 text-center underline`}>
                        {item.winnerFirstName} {item.winnerLastName}
                      </td>
                      <td className={`py-[2rem] px-6 text-center ${item.status==='PENDING'?'text-[#e2985b]':item.status==='CLOSED' ? 'text-[#E50019]' : 'text-[#5CE19F]'}`}>
                        {item.status==='PENDING'?'معلقة':item.status==='CLOSED' ? 'مغلقة' : 'مفتوحة'}
                      </td>
                      <td className="py-[2rem] px-6 items-center justify-center flex space-x-2">
                        <button
                          onClick={() => {
                            setpendingDetails(true);
                            setDetailsId(item.id);
                          }}
                          className="underline text-black px-3 py-1 font-bold"
                        >
                          تفاصيل
                        </button>
                      </td>
                      {(isSuperAdmin || (permissions.includes("W9")&&permissions.includes("R9")))?<td>
                        <div className="flex items-center justify-center gap-4 mx-2">
                          <button
                            onClick={() => acceptHandler(item.id)}
                            className="flex items-center gap-1 underline text-[#5BE29E]"
                          >
                            <img src={acceptsvg} alt="acceptsvg" width={14} />
                            <p>قبول</p>
                          </button>
                          <button
                            onClick={() => RejectHandler(item.id)}
                            className="flex items-center gap-1 underline text-[#E50019]"
                          >
                            <img src={rejectsvg} alt="rejectsvg" width={14} />
                            <p>رفض</p>
                          </button>
                        </div>
                      </td>
                      :permissions.includes("R9")?
                      <td>
                        <div className="flex items-center justify-center gap-4 mx-2">
                          <button
                            className="flex items-center gap-1 cursor-not-allowed underline text-[#a1a0b2]"
                          >
                            <img src={acceptsvg} alt="acceptsvg" className="grayscale" width={14} />
                            <p>قبول</p>
                          </button>
                          <button
                            className="flex items-center gap-1 cursor-not-allowed underline text-[#a1a0b2]"
                          >
                            <img src={rejectsvg} alt="rejectsvg" className="grayscale" width={14} />
                            <p>رفض</p>
                          </button>
                        </div>
                      </td>:''}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* upcoming auctions */}
        {activeTab === "upcoming-auction" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    القيمة الإفتتاحية{" "}
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    {" "}
                    وقت بداية المزاد{" "}
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    {" "}
الحالة                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    {" "}
تفعيل المزاد                  </th>
                  <th className="py-4 px-6 text-center text-black"></th>
                  <th className="py-4 px-6 text-center text-black"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {upcomingData.map((item, index) => {
                  return (
                    <tr key={index} className="border-b border-b-white ">
                      <td className="py-[2rem] px-6 text-center">
                        {item.plate?.number}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {" "}
                        {item.openValue}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.startDate}
                      </td>
                      <td className={`py-[2rem] px-6 text-center ${item.status==='PENDING'?'text-[#e2985b]':item.status==='CLOSED' ? 'text-[#E50019]' : 'text-[#5CE19F]'}`}>
                      {item.status==='PENDING'?'معلقة':item.status==='CLOSED' ? 'مغلقة' : 'مفتوحة'}

                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.started ===1 ?<div className="flex items-center justify-center gap-4 mx-2">
                          <button
                            onClick={() => ActivateAuction(item.id)}
                            className="flex items-center gap-1 underline text-[#5BE29E]"
                          >
                            <img src={acceptsvg} alt="acceptsvg" width={14} />
                            <p>قبول</p>
                          </button>
                        </div>:<p className="text-red-500">لم يحن وقت المزاد بعد</p>}
                      </td>
                      <td className="py-[2rem] px-6 items-center justify-center flex space-x-2">
                        <button
                          onClick={() => {
                            setupcomingDetails(true);
                            setDetailsId(item.id);
                          }}
                          className="underline text-black px-3 py-1 font-bold"
                        >
                          تفاصيل
                        </button>
                      </td>
                      {(isSuperAdmin || (permissions.includes("W9")&&permissions.includes("R9")))?<td>
                        <div className="flex items-center justify-center gap-4 mx-2">
                          <div
                            onClick={() => handleToggle(item.id)}
                            className={`shadow-gray-400 shadow-lg w-12 h-6 flex items-center rounded-full p-1 cursor-pointer border-2 transition-colors duration-300 ${
                              toggleStates[item.id]
                                ? "bg-white border-black"
                                : "bg-[#f2f2f2] border-[#919090]"
                            }`}
                          >
                            <div
                              className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                                toggleStates[item.id]
                                  ? "translate-x-0 bg-black"
                                  : "-translate-x-5 bg-gray-400"
                              }`}
                            ></div>
                          </div>
                          <button
                            onClick={() => deleteHandler(item.id)}
                            className="bg-[#E50019] shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                          >
                            <LuTrash2 />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedId(item.id);
                              setIsEditAuction(true);
                            }}
                            className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                          >
                            <FaPencil />
                          </button>
                        </div>
                      </td>:
                      permissions.includes("R9")?<td>
                      <div className="flex items-center justify-center gap-4 mx-2">
                        <div
                          className={`shadow-gray-400 shadow-lg w-12 h-6 flex items-center rounded-full p-1 cursor-pointer border-2 transition-colors duration-300 ${
                            toggleStates[item.id]
                              ? "bg-white border-black"
                              : "bg-[#f2f2f2] border-[#919090]"
                          }`}
                        >
                          <div
                            className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                              toggleStates[item.id]
                                ? "translate-x-0 bg-black"
                                : "-translate-x-5 bg-gray-400"
                            }`}
                          ></div>
                        </div>
                        <button
                          className="bg-[#E50019] cursor-not-allowed shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                        >
                          <LuTrash2 />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedId(item.id);
                            setIsEditAuction(true);
                            setReadAuction(true)
                          }}
                          className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                        >
                          <FaPencil />
                        </button>
                      </div>
                    </td>:''}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Past Auctions Tab */}
        {activeTab === "past-auction" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    السعر النهائي
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    تاريخ الانتهاء
                  </th>
                  <th className="py-4 px-6 text-center text-black">
الحالة                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    اسم الفائز
                  </th>
                  <th className="py-4 px-6 text-center text-black"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {pastData.map((item, index) => {
                  return (
                    <tr key={index} className={`border-b border-b-white`}>
                      <td className="py-[2rem] px-6 text-center">
                        {item.plate?.number}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                        {item.currentValue}
                      </td>
                      <td className={`py-[2rem] px-6 text-center`}>
                        {item.endDate}
                      </td>
                      <td className={`py-[2rem] px-6 text-center ${item.status==='CANCELLED'?'text-[#e2985b]':item.status==='REJECTED' ? 'text-[#E50019]' : 'text-[#5CE19F]'}`}>
                      {item.status==='REJECTED'?'مرفوضة':item.status==='ACCEPTED'?'مقبولة':item.status}
                      </td>
                      <td
                        ref={detailRef}
                        onClick={(e) => handleUserClick(index, e)}
                        className="py-[2rem] px-6 text-center underline cursor-pointer relative"
                      >
                        {item.winnerFirstName} {item.winnerLastName}
                      </td>
                      <td className="py-[2rem] px-6 items-center justify-center flex space-x-2">
                        <button
                          onClick={() => {
                            setopenPastDetails(true);
                            setDetailsId(item.id);
                          }}
                          className="underline text-black px-3 py-1 font-bold"
                        >
                          تفاصيل
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "upcoming-auction" && (
          <div className="relative">
            <div
              className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
              style={{
                boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
              }}
            ></div>
            <button
              onClick={() => setisAddAuction(true)}
              className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-black transition duration-300"
              style={{
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.8)",
              }}
            >
              <FaPlus className="text-xl" />
            </button>
          </div>
        )}

        {/* Add/Edit/Delete Auction Modals */}
        {isAddAuction && (
          <AddAuction
            setisAddAuction={setisAddAuction}
            setDoneAdd={setDoneAdd}
          />
        )}
        {openDetails && (
          <AuctionDetails
            openDetails={openDetails}
            setopenDetails={setopenDetails}
            detailId={detailsId}
          />
        )}
        {upcomingDetails && (
          <UpcomingDetails
            upcomingDetails={upcomingDetails}
            setupcomingDetails={setupcomingDetails}
            detailId={detailsId}
          />
        )}
        {pendingDetails && (
          <PendingAuctionDetails
            pendingDetails={pendingDetails}
            setpendingDetails={setpendingDetails}
            detailId={detailsId}
          />
        )}
        {openPastDetails && (
          <PastAuctionDetails
            setopenPastDetails={setopenPastDetails}
            openPastDetails={openPastDetails}
            detailsId={detailsId}
          />
        )}
        {isEditAuction && (
          <EditAuction
            setEditAuction={setIsEditAuction}
            selectedId={selectedId}
            setDoneEdit={setDoneEdit}
            ReadAuction={ReadAuction}
          />
        )}
        {isDelete && (
          <AuctionDelete

            setIsDelete={setIsDelete}
            selectedId={selectedId}
            setDoneDelete={setDoneDelete}
            setLoading={setLoading}
          />
        )}
        {isAccept && (
          <AcceptPopup
            setIsAccept={setIsAccept}
            selectedId={selectedId}
            setDoneAccept={setDoneAccept}
            setLoading={setLoading}

          />
        )}
        {isActivated && (
          <ActivatePopup
          setIsActivated={setIsActivated}
          setLoading={setLoading}
            selectedId={selectedId}
            setDoneActivate={setDoneActivate}
          />
        )}
        {isReject && (
          <RejectPopup
            setIsReject={setIsReject}
            selectedId={selectedId}
            setDoneReject={setDoneReject}
            setLoading={setLoading}

          />
        )}
        {loading && <Loading />}

        <div className="fixed bottom-0 w-full pl-8  lg:pl-[18rem]">
          {activeTab === "open-auction" ? (
            <Paginate
              itemsPerPage={limit}
              setpage={setopenedPage}
              total={openTotal}
            />
          ) : activeTab === "pending-auctions" ? (
            <Paginate
              itemsPerPage={limit}
              setpage={setpendingPage}
              total={pendingPage}
            />
          ) : activeTab === "upcoming-auction" ? (
            <Paginate
              itemsPerPage={limit}
              setpage={setupcomingPage}
              total={upCommingTotal}
            />
          ) : (
            <Paginate
              itemsPerPage={limit}
              setpage={setpastPage}
              total={pastTotal}
            />
          )}
        </div>
        {DetailUsername !== null &&
          ReactDOM.createPortal(
            <div
              className="absolute z-50 w-[22rem] rounded-md shadow-xl"
              style={{
                background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
                top: `${PopupPosition.top - 20}px`,
                left: `${PopupPosition.left - 100}px`,
              }}
            >
              <div className="absolute top-[-8px] left-[50%] transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-[#fbf7f7]"></div>
              <div className="py-3 px-6 flex items-end justify-end flex-col">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <p>
                    {pastData[DetailUsername].winnerFirstName +
                      "" +
                      pastData[DetailUsername].winnerLastName}
                  </p>
                  <span className="font-medium"> :اسم المستخدم</span>
                  <GoDotFill />
                </div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  <p>{pastData[DetailUsername].nationalId}</p>
                  <span className="font-medium"> :الرقم الوطني</span>
                  <GoDotFill />
                </div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  <p>{pastData[DetailUsername].gsm}</p>
                  <span className="font-medium"> :رقم الهاتف</span>
                  <GoDotFill />
                </div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  <p>{pastData[DetailUsername].plate?.number}</p>
                  <span className="font-medium"> :رمز المركبة</span>
                  <GoDotFill />
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
      <ToastContainer />
    <SSEComponent/>

    </>
  );
};

export default Auction;
