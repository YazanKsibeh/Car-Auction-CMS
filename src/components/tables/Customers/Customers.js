import { useContext, useEffect, useRef, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { useNavigate } from "react-router-dom";
import Cookie from "cookie-universal";
import { Perm } from "../../../utils/PermissionsContext";
import { useTab } from "../../../utils/ActivetabsContext";
import { useSearch } from "../../../utils/SearchContext";

const Customers = () => {
  const [activeTab, setActiveTab] = useState("customers");
  const [loading, setLoading] = useState(false);
  const [Data, setData] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);
  const [notificationsPage, setNotificationsPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [totalNotifications, setTotalNotifications] = useState(0);
  const [permissions, setPermissions] = useState([]);

  const nav = useNavigate();
  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permission]);

  const { setActiveTabcont } = useTab();
  useEffect(()=>{
    setActiveTabcont(activeTab)
    
    },[activeTab])

  const { searchValue } = useSearch();

  // Mock data for customers
  const mockCustomers = [
    { id: 1, name: "عميل 1", type: "فرد", nationalId: "1234567890", gsm: "0501234567", wallet: "1000" },
    { id: 2, name: "عميل 2", type: "شركة", nationalId: "0987654321", gsm: "0507654321", wallet: "2500" },
    { id: 3, name: "عميل 3", type: "فرد", nationalId: "1122334455", gsm: "0501122334", wallet: "500" },
    { id: 4, name: "عميل 4", type: "شركة", nationalId: "5566778899", gsm: "0505566778", wallet: "1500" },
    { id: 5, name: "عميل 5", type: "فرد", nationalId: "6677889900", gsm: "0506677889", wallet: "3000" },
    { id: 6, name: "عميل 6", type: "شركة", nationalId: "9988776655", gsm: "0509988776", wallet: "2000" }
  ];

  // Mock data for notifications
  const mockNotifications = [
    { id: 1, title: "ملاحظة 1", body: "هذه ملاحظة تجريبية 1" },
    { id: 2, title: "ملاحظة 2", body: "هذه ملاحظة تجريبية 2" },
    { id: 3, title: "ملاحظة 3", body: "هذه ملاحظة تجريبية 3" },
    { id: 4, title: "ملاحظة 4", body: "هذه ملاحظة تجريبية 4" }
  ];

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("CUSTOMER_READ") ||
      (permissions.includes("CUSTOMER_READ") && permissions.includes("CUSTOMER_WRITE"))
    ) {
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for customers
          const startIndex = page * limit;
          const paginatedData = mockCustomers.slice(startIndex, startIndex + limit);
          
          setData(paginatedData);
          setTotal(mockCustomers.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [page, searchValue]);

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("R8") ||
      (permissions.includes("R8") && permissions.includes("W8"))
    ) {
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for notifications
          const startIndex = notificationsPage * limit;
          const paginatedData = mockNotifications.slice(startIndex, startIndex + limit);
          
          setNotifications(paginatedData);
          setTotalNotifications(mockNotifications.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [notificationsPage, searchValue]);

  return (
    <>
      <div className="w-[20rem] sm:w-[40rem] md:w-full mx-auto ">
        <div className="flex justify-center">
          {(isSuperAdmin ||
            permissions.includes("CUSTOMER_READ") ||
            (permissions.includes("CUSTOMER_READ") && permissions.includes("CUSTOMER_WRITE"))) && (
            <button
              onClick={() => setActiveTab("customers")}
              className={`px-2 w-full py-2 border-b-2 ${
                activeTab === "customers"
                  ? "border-[#297EFF] text-[#297EFF] font-bold"
                  : "border-transparent text-[#9dc1f7] "
              } focus:outline-none`}
            >
              حسابات المستخدمين
            </button>
          )}
          {(isSuperAdmin ||
            permissions.includes("R15") ||
            (permissions.includes("R15") && permissions.includes("W15"))) && (
            <button
              onClick={() => setActiveTab("notifications")}
              className={`px-2 py-2 border-b-2 w-full ${
                activeTab === "notifications"
                  ? "border-[#297EFF] text-[#297EFF] font-bold"
                  : "border-transparent text-[#9dc1f7]"
              } focus:outline-none`}
            >
              الإشعارات
            </button>
          )}
        </div>
        {activeTab === "customers" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">الاسم</th>
                  <th className="py-4 px-6 text-center text-black">نوع الحساب</th>
                  <th className="py-4 px-6 text-center text-black">
                    الرقم الوطني
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    رقم الهاتف
                  </th>
                  <th className="py-4 px-6 text-center text-black">قيمة المحفظة</th>
               
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {Data.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === Data.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">
                      {item.name}
                    </td>
                    <td className="py-[2rem] px-6 text-center">
                      {item.type}
                    </td>
                    <td className="py-[2rem] px-6 text-center">
                      {item.nationalId}
                    </td>
                    <td className="py-[2rem] px-6 text-center">{item.gsm}</td>
                    <td className="py-[2rem] px-6 text-center">{item.wallet}</td>
                  
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === "notifications" && (
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#d4d4d4] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">الاسم</th>
                  <th className="py-4 px-6 text-center text-black">الإشعار</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {notifications.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === notifications.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">{item.title}</td>
                    <td className="py-[2rem] px-6 text-center">
                      {item.body}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {loading && <Loading />}
      </div>
      <div className="fixed bottom-0 w-full pl-8  lg:pl-[18rem]">
        {activeTab === "customers" ? (
            <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
          ) : (
            <Paginate
              itemsPerPage={limit}
              setpage={setNotificationsPage}
              total={totalNotifications}
            />
          )}
      </div>
      
      {/* Demo Mode Notice */}
      <div className="text-center text-sm text-gray-500 mt-4">
        <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
      </div>
    </>
  );
};

export default Customers;