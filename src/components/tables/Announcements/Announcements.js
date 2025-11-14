import { useContext, useEffect, useRef, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import Cookie from "cookie-universal";
import { Perm } from "../../../utils/PermissionsContext";
import AddAnnouncement from "../Auction/MultiStepForm/AddAnnouncement";
import EditAnnouncement from "./EditAnnouncement";
import { FaPencil, FaPlus } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useTab } from "../../../utils/ActivetabsContext";
import { LuTrash2 } from "react-icons/lu";
import AuctionDelete from "../Auction/AuctionDelete";
import AnnouncemetDetails from "../Announcements/AnnouncementDetails";
import UpcommingAnounceDetails from "./UpcommingAnounceDetails";
import AddAnnounce from "./AddAnnounce";
import EditAnnounce from "./EditAnnounce";
import PastAuctionDetails from "../Auction/PastAuctionDetail";
import OpenAuctions from "./OpenAuctions";
import EditAuctionS1 from "../Auction/MultiStepFormEdit/EditAuctionS1";
import { GoDotFill } from "react-icons/go";

import ReactDOM from "react-dom";
import { useSoketAuctionContext } from "../../../utils/SoketContext";

const Announcements = () => {
  const [loading, setLoading] = useState(false);
  const [Data, setData] = useState([]);
  const [pastData, setPastData] = useState([]);
  const [limit, setlimit] = useState(8);
  const [page, setpage] = useState(0);
  const [total, setTotal] = useState(0);
  const [isAddAnnouncement, setIsAddAnnouncement] = useState(false);
  const [isEditAnnouncement, setIsEditAnnouncement] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [toggleStates, setToggleStates] = useState({});
  const [activeTab, setActiveTab] = useState("upcoming-auction");
  const [permissions, setPermissions] = useState([]);
  const [isEditAuction, setIsEditAuction] = useState(false);
  const [detailsId, setDetailsId] = useState("");
  const [upcomingDetails, setupcomingDetails] = useState(false);
  const [upcomingData, setUpcomingData] = useState([]);
  const [isActivated, setIsActivated] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [ReadAuction, setReadAuction] = useState(false);
  const [DoneDelete, setDoneDelete] = useState(false);
  const [openDetails, setopenDetails] = useState(false);
  const [openPastDetails, setopenPastDetails] = useState(false);
  const [DetailUsername, setDetailUsername] = useState(null);
  const [PopupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [winnerName, setWinnerName] = useState("");
  const [winnerId, setWinnerId] = useState("");

  const detailRef = useRef(null);

  const ActivateAuction = (id) => {
    setSelectedId(id);
    setIsActivated(true);
  };

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }

  const nav = useNavigate();
  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permission]);

  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  // Mock data for upcoming auctions
  const mockUpcomingData = [
    { id: 1, category: "سيارات", manufacturer: "تويوتا", model: "كامري 2020", openValue: "50000" },
    { id: 2, category: "دراجات نارية", manufacturer: "هوندا", model: "CBR 600", openValue: "15000" },
    { id: 3, category: "شاحنات", manufacturer: "نيissan", model: "فرونتر 2019", openValue: "40000" },
    { id: 4, category: "سيارات", manufacturer: "مرسيدس", model: "C200 2021", openValue: "80000" },
    { id: 5, category: "مركبات أخرى", manufacturer: "فورد", model: "فوكس 2018", openValue: "25000" },
    { id: 6, category: "سيارات", manufacturer: "BMW", model: "320i 2020", openValue: "70000" }
  ];

  // Mock data for past auctions
  const mockPastData = [
    { 
      id: 1, 
      category: "سيارات", 
      manufacturer: "تويوتا", 
      model: "كامري 2020", 
      currentValue: "55000", 
      biddersCount: 12, 
      startDate: "2023-05-01", 
      closedDate: "2023-05-05", 
      status: 2, 
      winner: { name: "أحمد محمد", nationalId: "1234567890", type: "فرد", bidValue: "55000", bidDate: "2023-05-05 14:30" } 
    },
    { 
      id: 2, 
      category: "دراجات نارية", 
      manufacturer: "هوندا", 
      model: "CBR 600", 
      currentValue: "17000", 
      biddersCount: 8, 
      startDate: "2023-04-15", 
      closedDate: "2023-04-20", 
      status: 2, 
      winner: { name: "سارة عبدالله", nationalId: "0987654321", type: "فرد", bidValue: "17000", bidDate: "2023-04-20 10:15" } 
    },
    { 
      id: 3, 
      category: "شاحنات", 
      manufacturer: "نيissan", 
      model: "فرونتر 2019", 
      currentValue: "42000", 
      biddersCount: 5, 
      startDate: "2023-03-10", 
      closedDate: "2023-03-15", 
      status: 2, 
      winner: { name: "شركة الإمارات للتجارة", nationalId: "1122334455", type: "شركة", bidValue: "42000", bidDate: "2023-03-15 16:45" } 
    }
  ];

  const { setActiveTabcont } = useTab();
  const { soketAuctionConData, setIsData, isData } = useSoketAuctionContext();

  useEffect(() => {
    // Mock live auction data
    setTimeout(() => {
      setIsData(true);
    }, 500);
  }, []);

  useEffect(() => {
    setActiveTabcont(activeTab);
  }, [activeTab]);

  // Mock API calls with setTimeout to simulate network delay
  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for past auctions
        setTotal(Math.ceil(mockPastData.length / limit));
        setPastData(mockPastData);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  }, []);

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for upcoming auctions
        const startIndex = page * limit;
        const paginatedData = mockUpcomingData.slice(startIndex, startIndex + limit);
        
        setTotal(Math.ceil(mockUpcomingData.length / limit));
        setUpcomingData(paginatedData);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  }, [doneAdd, doneEdit, DoneDelete, page]);

  const handleToggle = async (id) => {
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      try {
        const updatedHiddenState = !toggleStates[id]; // Toggle the hidden state
        setToggleStates((prevState) => ({
          ...prevState,
          [id]: updatedHiddenState,
        }));
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  };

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

  const handleUserClick = (index, e) => {
    if (!e.target.textContent.trim()) {
      console.log(e.target.textContent.trim());
      return;
    }
    const rect = e.target.getBoundingClientRect();
    setPopupPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setDetailUsername(index);
    console.log(index);
  };

  return (
    <>
      <div className="w-[20rem] sm:w-[40rem] md:w-full mx-auto">
        {/* Tab Buttons */}
        <div className="flex justify-center">
          {(!isData || Object.keys(soketAuctionConData).length > 0) && (
            <button
              onClick={() => setActiveTab("open-auction")}
              className={`px-2 w-full py-2 border-b-2 ${
                activeTab === "open-auction"
                  ? "border-[#297EFF] text-[#297EFF] font-bold"
                  : "border-transparent text-[#9dc1f7]"
              } focus:outline-none`}
            >
              المفتوحة
            </button>
          )}
          <button
            onClick={() => setActiveTab("upcoming-auction")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "upcoming-auction"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            القادمة
          </button>
          <button
            onClick={() => setActiveTab("past-auction")}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "past-auction"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            السابقة
          </button>
        </div>

        {activeTab === "open-auction" &&
          (!isData || Object.keys(soketAuctionConData).length > 0) && (
            <OpenAuctions />
          )}

        {activeTab === "upcoming-auction" && (
          <>
            <div className="overflow-x-auto w-full">
              <table className="min-w-full bg-transparent">
                <thead>
                  <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                    <th className="py-4 px-6 text-center text-black">الفئة </th>
                    <th className="py-4 px-6 text-center text-black">
                      {" "}
                      الصانع
                    </th>
                    <th className="py-4 px-6 text-center text-black">الطراز</th>
                    <th className="py-4 px-6 text-center text-black">
                      القيمة الافتتاحية
                    </th>
                    <th className="py-4 px-6 text-center text-black"></th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {upcomingData.map((item, index) =>
                    isSuperAdmin === 1 ||
                    (permissions.includes("W20") &&
                      permissions.includes("R20")) ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === upcomingData.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        } `}
                      >
                        <td className="py-[2rem] px-6 text-center">
                          {item.category}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.manufacturer}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.model}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.openValue} ل.س
                        </td>
                        <td className="py-[2rem] px-6 items-center justify-center flex space-x-2">
                          <button
                            className="underline text-[#297EFF] px-3 py-1 font-bold"
                            onClick={() => {
                              setupcomingDetails(true);
                              setDetailsId(item.id);
                            }}
                          >
                            تفاصيل
                          </button>
                        </td>
                        <td>
                          <div className="flex items-center justify-center gap-4 mx-2">
                            <button
                              onClick={() => deleteHandler(item.id)}
                              className="bg-[#E50019] shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                            >
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setIsEditAnnouncement(true);
                                setSelectedId(item.id);
                                // setReadPlate(true)
                              }}
                              className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : permissions.includes("R20") ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === upcomingData.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        } `}
                      >
                        <td className="py-[2rem] px-6 text-center">
                          {item.category}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.manufacturer}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.model}
                        </td>
                        <td className="py-[2rem] px-6 text-center">
                          {item.openValue}
                        </td>
                        <td className="py-[2rem] px-6 text-center">التفاصيل</td>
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
                            <button className="bg-[#E50019] cursor-not-allowed shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600">
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedId(item.id);
                                //  setReadPlate(true)
                              }}
                              className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      ""
                    )
                  )}
                </tbody>
              </table>
            </div>
            {/* {(isSuperAdmin || (permissions.includes("W20")&&permissions.includes("R20"))) &&  */}
            <div className="relative">
              <div
                className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
                style={{
                  boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
                }}
              ></div>
              <button
                onClick={() => ""}
                className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-black transition duration-300"
                style={{
                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.8)",
                }}
              >
                <FaPlus className="text-xl" />
              </button>
            </div>
            {/* } */}
          </>
        )}

        {activeTab === "past-auction" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full table-auto border-collapse bg-transparent">
              <thead>
                <tr className="0 border-b border-white text-gray-700 text-sm leading-normal">
                  <th className="py-4 px-4 text-center text-black">الفئة</th>
                  <th className="py-4 px-4 text-center text-black">الصانع</th>
                  <th className="py-4 px-4 text-center text-black">الطراز</th>
                  <th className="py-4 px-4 text-center text-black">
                    القيمة النهائية
                  </th>
                  <th className="py-4 px-4 text-center text-black">
                    عدد المشتركين
                  </th>
                  <th className="py-4 px-4 text-center text-black">
                    تاريخ البداية
                  </th>
                  <th className="py-4 px-4 text-center text-black">
                    تاريخ النهاية
                  </th>
                  <th className="py-4 px-4 text-center text-black">
                    حالة المزاد
                  </th>
                  <th className="py-4 px-4 text-center text-black">الرابح</th>
                  <th className="py-4 px-4 text-center text-black">
                    المزايدين
                  </th>
                  <th className="py-4 px-4 text-center text-black">تفاصيل</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {pastData.map((item, index) => (
                  <tr key={index} className="border-b border-white ">
                    <td className="py-[2rem] px-4 text-center">
                      {item.category}
                    </td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.manufacturer}
                    </td>
                    <td className="py-[2rem] px-4 text-center">{item.model}</td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.currentValue} ل.س
                    </td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.biddersCount}
                    </td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.startDate}
                    </td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.closedDate}
                    </td>
                    <td className="py-[2rem] px-4 text-center">
                      {item.status === 2
                        ? "ACCEPTED"
                        : item.status === 3
                        ? "REJECTED"
                        : item.status === 4
                        ? "CANCELED"
                        : ""}
                    </td>
                    {item.winner ? (
                      <td
                        ref={detailRef}
                        onClick={(e) => handleUserClick(index, e)}
                        className="py-3 px-4 text-center underline cursor-pointer"
                      >
                        {item.winner?.name}
                      </td>
                    ) : (
                      <td className="py-3 px-4 text-center">----</td>
                    )}
                    <td className="py-3 px-4 text-center text-green-600 font-bold underline">
                      <Link to={`bidders/${item.id}`}>المزايدين</Link>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => {
                          setopenPastDetails(true);
                          setDetailsId(item.id);
                        }}
                        className="underline text-blue-600 font-bold"
                      >
                        تفاصيل
                      </button>
                    </td>
                  </tr>
                ))}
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
              onClick={() => setIsAddAnnouncement(true)}
              className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full shadow-lg "
              style={{
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.8)",
              }}
            >
              <FaPlus className="text-xl" />
            </button>
          </div>
        )}

        {/* Add/Edit/Delete Announcements Modals */}
        {isAddAnnouncement && (
          <AddAnnouncement
            setIsAddAnnouncement={setIsAddAnnouncement}
            setDoneAdd={setDoneAdd}
          />
        )}
        {isEditAnnouncement && (
          <EditAuctionS1
            setIsEditAnnouncement={setIsEditAnnouncement}
            selectedId={selectedId}
            setDoneEdit={setDoneEdit}
          />
        )}
        {upcomingDetails && (
          <UpcommingAnounceDetails
            upcomingDetails={upcomingDetails}
            setupcomingDetails={setupcomingDetails}
            detailsId={detailsId}
          />
        )}
        {openPastDetails && (
          <PastAuctionDetails
            setopenPastDetails={setopenPastDetails}
            openPastDetails={openPastDetails}
            detailsId={detailsId}
          />
        )}

        {loading && <Loading />}
      </div>
      {isDelete && (
        <AuctionDelete
          setIsDelete={setIsDelete}
          selectedId={selectedId}
          setDoneDelete={setDoneDelete}
          setLoading={setLoading}
        />
      )}
      {openDetails && (
        <AnnouncemetDetails
          openDetails={openDetails}
          setopenDetails={setopenDetails}
          detailId={detailsId}
        />
      )}
      {activeTab !== "open-auction" && (
        <div className="fixed bottom-0 w-full pl-8 lg:pl-[18rem]">
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        </div>
      )}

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
                <p>{pastData[DetailUsername]?.winner?.name}</p>
                <span className="font-medium text-[#297EFF]">
                  {" "}
                  :اسم المستخدم
                </span>
                <GoDotFill color="#297EFF" />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{pastData[DetailUsername]?.winner?.nationalId}</p>
                <span className="font-medium text-[#297EFF]">
                  {" "}
                  :الرقم الوطني
                </span>
                <GoDotFill color="#297EFF" />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{pastData[DetailUsername]?.winner?.type}</p>
                <span className="font-medium text-[#297EFF]"> :النوع </span>
                <GoDotFill color="#297EFF" />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{pastData[DetailUsername]?.winner?.bidValue}</p>
                <span className="font-medium text-[#297EFF]">
                  {" "}
                  :قيمة المزايدة{" "}
                </span>
                <GoDotFill color="#297EFF" />
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <p>{pastData[DetailUsername]?.winner?.bidDate}</p>
                <span className="font-medium text-[#297EFF]">
                  {" "}
                  :وقت المزايدة{" "}
                </span>
                <GoDotFill color="#297EFF" />
              </div>
            </div>
          </div>,
          document.body
        )}
        
        {/* Demo Mode Notice */}
        <div className="text-center text-sm text-gray-500 mt-4">
          <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
        </div>
    </>
  );
};

export default Announcements;