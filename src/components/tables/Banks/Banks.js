import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Link, useNavigate } from "react-router-dom";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";

import Cookie from "cookie-universal";

import { Perm } from "../../../utils/PermissionsContext";
import AddBank from "./AddBank";
import EditBank from "./EditBank";
import DeleteBank from "./DeleteBank";

const Banks = () => {
  const [isDelete, setIsDelete] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [isEditBank, setIsEditBank] = useState(false);
  const [ReadEditBank, setReadEditBank] = useState(false);

  const [isAddBank, setIsAddBank] = useState(false);
  const [Data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const [doneDelete, setDoneDelete] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);

  const [permissions, setPermissions] = useState([]);

  const [total, setTotal] = useState(0);

  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);

  const nav = useNavigate();

  const toggleDelete = () => {
    setIsDelete(!isDelete);
  };

  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permission]);

  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  // Mock data for demonstration
  const mockBanks = [
    { id: 1, nameAr: "بنك الإمارات", nameEn: "Emirates Bank" },
    { id: 2, nameAr: "بنك دبي", nameEn: "Dubai Bank" },
    { id: 3, nameAr: "بنك أبوظبي", nameEn: "Abu Dhabi Bank" },
    { id: 4, nameAr: "بنك الخليج", nameEn: "Gulf Bank" },
    { id: 5, nameAr: "بنك الاستثمار", nameEn: "Investment Bank" },
    { id: 6, nameAr: "بنك الأهلي", nameEn: "National Bank" }
  ];

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for demonstration
        const startIndex = page * limit;
        const paginatedData = mockBanks.slice(startIndex, startIndex + limit);
        
        setData(paginatedData);
        setTotal(mockBanks.length);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  }, [doneAdd, doneDelete, doneEdit, page, limit]);

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }

  return (
    <>
      <div className="overflow-x-auto">
        <div className="overflow-x-auto w-full">
          <table className="min-w-full bg-transparent">
            <thead>
              <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                <th className="py-4 px-6 text-center text-black">اسم البنك-عربي </th>
                <th className="py-4 px-6 text-center text-black">اسم البنك-انجليزي </th>
                <th className="py-4 px-6 text-center"></th>
                <th className="py-4 px-6 text-center"></th>
                <th className="py-4 px-6 text-center"></th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {Data.map((item, index) =>
                isSuperAdmin === 1 || (permissions && permissions.includes("BANK_WRITE") && permissions.includes("BANK_READ")) ? (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === Data.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">
                     {item.nameAr}
                    </td>
                    <td className="py-[2rem] px-6 text-center">
                     {item.nameEn}
                    </td>
                    <td className="py-[2rem] px-6 text-center text-[#297EFF] underline cursor-pointer">
                      <Link to={`details/${item.id}`}>
                      الإيصالات المسندة
                      </Link>
                    </td>
               
                    <td>
                      <div className="flex items-center justify-center gap-4 mx-2">
                        <button
                          onClick={() => deleteHandler(item.id)}
                          className="bg-[#E50019]  shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                        >
                          <LuTrash2 />
                        </button>
                        <button
                          onClick={() => {
                            setIsEditBank(true);
                            setSelectedId(item.id);
                          }}
                          className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                        >
                          <FaPencil />
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : permissions && permissions.includes("BANK_READ") ? (
                  <tr
                    key={index}
                    className={`border-b ${
                      index === Data.length - 1
                        ? "border-transparent"
                        : "border-b-white"
                    }`}
                  >
                    <td className="py-[2rem] px-6 text-center">
                     {item.nameAr}
                    </td>
                    <td className="py-[2rem] px-6 text-center">
                     {item.nameEn}
                    </td>
                    <td className="py-[2rem] px-6 text-center text-[#297EFF] underline cursor-pointer">
                      <Link to={`details/${item.id}`}>
                      الإيصالات المسندة
                      </Link>
                    </td>
                    <td>
                      <div className="flex items-center justify-center gap-4 mx-2">
                        <button className="bg-[#555454]  cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md ">
                          <LuTrash2 />
                        </button>
                        <button
                          onClick={() => {
                            setIsEditBank(true);
                            setSelectedId(item.id);
                            setReadEditBank(true);
                          }}
                          className="bg-[#5CE19F] cursor-pointer shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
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

        {(isSuperAdmin || (permissions && permissions.includes("BANK_READ") && permissions.includes("BANK_WRITE")) ) && <div className="relative">
          <div
            className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
            style={{
              boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
            }}
          ></div>
          <button
            onClick={() => setIsAddBank(true)}
            className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full  hover:bg-[#297EFF] transition duration-300"
            style={{
              boxShadow:
                "0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)",
            }}
          >
            <FaPlus className="text-xl" />
          </button>
        </div>}

        {isAddBank && (
          <AddBank setIsAddBank={setIsAddBank} setDoneAdd={setDoneAdd} />
        )}
        {isEditBank && (
          <EditBank
            setDoneEdit={setDoneEdit}
            setIsEditBank={setIsEditBank}
            selectedId={selectedId}
            ReadEditBank={ReadEditBank}
          />
        )}
        {isDelete && (
          <DeleteBank
            setIsDelete={setIsDelete}
            selectedId={selectedId}
            setDoneDelete={setDoneDelete}
            setLoading={setLoading}
          />
        )}
      
        {loading && <Loading />}

        <div className="fixed bottom-0 w-full pl-8  lg:pl-[18rem]">
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        </div>
        
        {/* Demo Mode Notice */}
        <div className="text-center text-sm text-gray-500 mt-4">
          <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
        </div>
      </div>
    </>
  );
};

export default Banks;