import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Link, useNavigate } from "react-router-dom";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";

import Cookie from "cookie-universal";

import { Perm } from "../../../utils/PermissionsContext";
import AddCategory from "./AddCategory";
import EditCategory from "./EditCategory";
import Deleteategory from "./DeleteCategory";

const Categories = () => {
  const [isDelete, setIsDelete] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [isEditCategory, setIsEditCategory] = useState(false);
  const [ReadEditCategory, setReadEditCategory] = useState(false);

  const [isAddCategory, setIsAddCategory] = useState(false);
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
  const mockCategories = [
    { id: 1, nameAr: "سيارات", nameEn: "Cars" },
    { id: 2, nameAr: "دراجات نارية", nameEn: "Motorcycles" },
    { id: 3, nameAr: "شاحنات", nameEn: "Trucks" },
    { id: 4, nameAr: "حافلات", nameEn: "Buses" },
    { id: 5, nameAr: "مركبات أخرى", nameEn: "Other Vehicles" },
    { id: 6, nameAr: "قطع غيار", nameEn: "Spare Parts" }
  ];

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for demonstration
        const startIndex = page * limit;
        const paginatedData = mockCategories.slice(startIndex, startIndex + limit);
        
        setData(paginatedData);
        setTotal(mockCategories.length);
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
                <th className="py-4 px-6 text-center text-black">اسم الفئة-عربي</th>
                <th className="py-4 px-6 text-center">اسم الفئة-انجليزي</th>
                <th className="py-4 px-6 text-center"></th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {Data.map((item, index) =>
                isSuperAdmin === 1 || (permissions && permissions.includes("CATEGORY_WRITE") && permissions.includes("CATEGORY_READ")) ? (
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
                            setIsEditCategory(true);
                            setSelectedId(item.id);
                          }}
                          className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                        >
                          <FaPencil />
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : permissions && permissions.includes("CATEGORY_READ") ? (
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
                    <td>
                      <div className="flex items-center justify-center gap-4 mx-2">
                        <button className="bg-[#555454]  cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md ">
                          <LuTrash2 />
                        </button>
                        <button
                          onClick={() => {
                            setIsEditCategory(true);
                            setSelectedId(item.id);
                            setReadEditCategory(true);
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

        {(isSuperAdmin || (permissions && permissions.includes("CATEGORY_READ") && permissions.includes("CATEGORY_WRITE")) ) && <div className="relative">
          <div
            className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
            style={{
              boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
            }}
          ></div>
          <button
            onClick={() => setIsAddCategory(true)}
            className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full  hover:bg-[#297EFF] transition duration-300"
            style={{
              boxShadow:
                "0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)",
            }}
          >
            <FaPlus className="text-xl" />
          </button>
        </div>}

        {isAddCategory && (
          <AddCategory setIsAddCategory={setIsAddCategory} setDoneAdd={setDoneAdd} />
        )}
        {isEditCategory && (
          <EditCategory
            setDoneEdit={setDoneEdit}
            setIsEditCategory={setIsEditCategory}
            selectedId={selectedId}
            ReadEditCategory={ReadEditCategory}
          />
        )}
        {isDelete && (
          <Deleteategory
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

export default Categories;