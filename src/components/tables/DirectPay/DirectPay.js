import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useRef, useState } from "react";
import { GoDotFill } from "react-icons/go";
import Paginate from "../../../pagination/Paginate";
import Addpainting from "./Addpainting";
import Editpainting from "./Editpainting";
import { Axios } from "../../../Api/Axios";
import Cookie from "cookie-universal";
import Loading from "../../loading/Loading";
import { useNavigate } from "react-router-dom";
import ReactDOM from "react-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Perm } from "../../../utils/PermissionsContext";
import PlateDelete from "./PlateDelete";
import { useSearch } from "../../../utils/SearchContext";
import { useTab } from "../../../utils/ActivetabsContext";

const DirectPay = () => {
  const [AddPanting, setAddPanting] = useState(false);
  const [EditPanting, setEditPanting] = useState(false);
  const [activeTab, setActiveTab] = useState("available-paintings");
  const [DetailUsername, setDetailUsername] = useState(null);
  const [isDelete, setIsDelete] = useState(false);
  const [toggleStates, setToggleStates] = useState({});
  const [data, setData] = useState([]);
  const [reservedData, setReservedData] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const [loading, setLoading] = useState(false);
  const [doneDelete, setDoneDelete] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);
  const [ReadPlate, setReadPlate] = useState(false);
  const [total, setTotal] = useState();
  const [totalReserved, setTotalReserved] = useState();
  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);
  const [saledPage, setSaledPage] = useState(0);
  const [PopupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [permissions, setPermissions] = useState([]);

  const cookie = Cookie();
  const isSuperAdmin=cookie.get('isSuperAdmin')
  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permissions]);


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

  const toggleDelete = () => {
    setIsDelete(!isDelete);
  };

  const detailRef = useRef(null);

  // Close DetailWinner when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailRef.current && !detailRef.current.contains(event.target)) {
        setDetailUsername(null);
      }
    };

    // Add event listener when DetailWinner is active
    if (DetailUsername !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      // Clean up event listener
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [DetailUsername]);

  const handleUserClick = (index, e) => {
    const rect = e.target.getBoundingClientRect();
    setPopupPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setDetailUsername(index);
  };

  const nav = useNavigate();
  const { searchValue,fromDate, toDate } = useSearch(); 
  const { setActiveTabcont } = useTab();

  useEffect(()=>{
    setActiveTabcont(activeTab)
  },[activeTab,permissions])

  useEffect(() => {
    setLoading(true);
    Axios.get(
      `/api/plates/directAvailable?page=${page}&size=${limit}&is_pagination=1&search=${searchValue}&from=${fromDate}&to=${toDate}`
    )
      .then((data) => {
        setData(data.data.data.data);
        setTotal(data.data.data.totalElements);
        
        // Initialize toggleStates based on the isHidden property
        const initialToggleStates = {};
        data.data.data.data.forEach((item) => {
          initialToggleStates[item.id] = item.isHidden;
        });
        setToggleStates(initialToggleStates);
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
  }, [doneDelete, doneAdd, doneEdit, page,searchValue,fromDate,toDate]);

  useEffect(() => {
    setLoading(true);
    Axios.get(
      `/api/plates/directReserved?page=${saledPage}&size=${limit}&is_pagination=1&search=${searchValue}&from=${fromDate}&to=${toDate}`
    )
      .then((data) => {
        setReservedData(data.data.data.data);
        setTotalReserved(data.data.data.totalElements);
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
  }, [saledPage,searchValue,fromDate,toDate]);

  const handleToggle = async (id, currentState) => {
    setLoading(true);
    try {
      const newHiddenState = !currentState;
      const res = await Axios.get(`/api/plates/hide/${id}`, {
        isHidden: newHiddenState,
      });
      if (res.status === 200) {
        if (res.data.status === 200) {
          notify(res.data.message);
          setToggleStates((prevState) => ({
            ...prevState,
            [id]: newHiddenState,
          }));
        } else {
          errorNotify(res.data.message);
        }
      }
    } catch (err) {
      console.log(err);
      CatcherrorNotify();
    } finally {
      setLoading(false);
    }
  };

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }


  return (
    <>
      <div className="w-[20rem] sm:w-[40rem] md:w-full mx-auto ">
        {/* Tab Buttons */}
        <div className="flex justify-center">
          <button
            onClick={() => {
              setActiveTab("available-paintings");
            }}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "available-paintings"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            اللوحات المتاحة
          </button>
          <button
            onClick={() => {
              setActiveTab("paid-paintings");
            }}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "paid-paintings"
                ? "border-black font-bold"
                : "border-transparent text-[#a1a0a0]"
            } focus:outline-none`}
          >
            اللوحات المباعة
          </button>
        </div>

        {/* Conditional Rendering Based on Active Tab */}
        {activeTab === "available-paintings" && (
          <>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black"> التاريخ</th>
                  <th className="py-4 px-6 text-center text-black">السعر</th>
                  <th className="py-4 px-6 text-center text-black"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {data.map((item, index) =>
                  (isSuperAdmin===1||(permissions.includes("W20")&&permissions.includes("R20")))?<tr
                  key={index}
                  className={`border-b ${
                    index === data.length - 1
                      ? "border-transparent"
                      : "border-b-white"
                  } `}
                >
                  <td className="py-[2rem] px-6 text-center">
                    {item.plateNumber}
                  </td>
                  <td className="py-[2rem] px-6 text-center">
                    {item.createdAt}
                  </td>
                  <td className="py-[2rem] px-6 text-center">
                    {item.price}
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-4 mx-2">
                      <div
                        onClick={() =>
                          handleToggle(item.id, toggleStates[item.id])
                        }
                        className={`shadow-gray-400 shadow-lg w-12 h-6 flex items-center rounded-full p-1 cursor-pointer border-2 transition-colors duration-300 ${
                          toggleStates[item.id]
                            ? "bg-[#f2f2f2] border-[#919090]"
                            : "bg-white border-black"
                        }`}
                      >
                        <div
                          className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                            toggleStates[item.id]
                              ? "-translate-x-5 bg-gray-400"
                              : "translate-x-0 bg-black"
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
                          setEditPanting(true);
                          setSelectedId(item.id);
                        }}
                        className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                      >
                        <FaPencil />
                      </button>
                    </div>
                  </td>
                </tr>:permissions.includes("R20")?<tr
                key={index}
                className={`border-b ${
                  index === data.length - 1
                    ? "border-transparent"
                    : "border-b-white"
                } `}
              >
                <td className="py-[2rem] px-6 text-center">
                  {item.plateNumber}
                </td>
                <td className="py-[2rem] px-6 text-center">
                  {item.createdAt}
                </td>
                <td className="py-[2rem] px-6 text-center">
                  {item.price}
                </td>
                <td>
                  <div className="flex items-center justify-center gap-4 mx-2">
                    <div
                    
                      className={`shadow-gray-400 cursor-not-allowed shadow-lg w-12 h-6 flex items-center rounded-full p-1 border-2 transition-colors duration-300 ${
                        toggleStates[item.id]
                          ? "bg-[#f2f2f2] border-[#919090]"
                          : "bg-white border-black"
                      }`}
                    >
                      <div
                        className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                          toggleStates[item.id]
                            ? "-translate-x-5 bg-gray-400"
                            : "translate-x-0 bg-black"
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
                        setEditPanting(true);
                        setSelectedId(item.id);
                        setReadPlate(true)
                      }}
                      className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                    >
                      <FaPencil />
                    </button>
                  </div>
                </td>
              </tr>:''
              )}
              </tbody>
            </table>
          </div>
          {(isSuperAdmin || (permissions.includes("W20")&&permissions.includes("R20"))) && 
          <div className="relative">
            <div
              className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
              style={{
                boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
              }}
            ></div>
            <button
              onClick={() => setAddPanting(true)}
              className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-black transition duration-300"
              style={{
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.8)",
              }}
            >
              <FaPlus className="text-xl" />
            </button>
          </div>}
          </>
        )}

        {activeTab === "paid-paintings" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    رقم اللوحة
                  </th>
                  <th className="py-4 px-6 text-center text-black">التاريخ</th>
                  <th className="py-4 px-6 text-center text-black">السعر</th>
                  <th className="py-4 px-6 text-center text-black">الحالة </th>
                  <th className="py-4 px-6 text-center text-black">
                    اسم المستخدم
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {reservedData.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === reservedData.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">
                      {item.plateNumber}
                    </td>
                    <td className={`py-[2rem] px-6 text-center`}>
                      {item.reserveDate}
                    </td>
                    <td className="py-[2rem] px-6 text-center">{item.price}</td>
                    <td className="py-[2rem] px-6 text-center">
                      {item.status === 0 ? "محجوزة" : "متاحة"}
                    </td>
                    <td
                      ref={detailRef}
                      onClick={(e) => handleUserClick(index, e)}
                      className="py-[2rem] px-6 text-center underline cursor-pointer relative"
                    >
                      {item.userName}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

       

        {AddPanting && (
          <Addpainting setAddPanting={setAddPanting} setDoneAdd={setDoneAdd} />
        )}
        {EditPanting && (
          <Editpainting
            setDoneEdit={setDoneEdit}
            setEditPanting={setEditPanting}
            selectedId={selectedId}
            ReadPlate={ReadPlate}
          />
        )}
        {isDelete && (
          <PlateDelete
            setLoading={setLoading}
            toggle={toggleDelete}
            setIsDelete={setIsDelete}
            selectedId={selectedId}
            setDoneDelete={setDoneDelete}
          />
        )}
        {loading && <Loading />}
      </div>
      <div className="fixed bottom-0 w-full pl-8  lg:pl-[18rem]">
        {activeTab === "available-paintings" ? (
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        ) : (
          <Paginate
            itemsPerPage={limit}
            setpage={setSaledPage}
            total={totalReserved}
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
              left: `${PopupPosition.left}px`,
            }}
          >
            <div className="absolute top-[-8px] left-[50%] transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-[#fbf7f7]"></div>
            <div className="py-3 px-6 flex items-end justify-end flex-col">
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{reservedData[DetailUsername].userName}</p>
                <span className="font-medium"> :اسم المستخدم</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{reservedData[DetailUsername].nationalId}</p>
                <span className="font-medium"> :الرقم الوطني</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{reservedData[DetailUsername].gsm}</p>
                <span className="font-medium"> :رقم الهاتف</span>
                <GoDotFill />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{reservedData[DetailUsername].vehicleNumber}</p>
                <span className="font-medium"> :رمز المركبة</span>
                <GoDotFill />
              </div>
            </div>
          </div>,
          document.body
        )}
      <ToastContainer />
    </>
  );
};

export default DirectPay;
