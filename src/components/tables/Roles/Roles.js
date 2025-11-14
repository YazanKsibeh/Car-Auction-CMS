import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { Link, useNavigate } from "react-router-dom";
import { Axios } from "../../../Api/Axios";
import AddRoles from "./AddRoles";
import Loading from "../../loading/Loading";
import EditRoles from "./EditRoles";
import AddSystemusers from "../SystemUsers/AddSystemusers";
import Cookie from "cookie-universal";
import EditSystemusers from "../SystemUsers/EditSystemusers";
import { Perm } from "../../../utils/PermissionsContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import RoleDelete from "./RoleDelete";
import UserDelete from "../SystemUsers/UserDelete";

const Roles = () => {
  const [isDelete, setIsDelete] = useState(false);
  const [isUserDelete, setIsUserDelete] = useState(false);
  const [activeTab, setActiveTab] = useState("roles");
  const [loading, setLoading] = useState(false);
  const [EditRole, setEditRole] = useState(false);
  const [ReadEditRole, setReadEditRole] = useState(false);
  const [ReadEditUser, setReadEditUser] = useState(false);
  const [EditUser, setEditUser] = useState(false);
  const [AddRole, setAddRole] = useState(false);
  const [Data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const [doneDelete, setDoneDelete] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);
  const [usersData, setUsersData] = useState([]);
  const [AddUser, setAddUser] = useState(false);
  const [permissions, setPermissions] = useState([]);

  const [total, setTotal] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);
  const [userPage, setUserPage] = useState(0);

  const nav = useNavigate();

  const toggleDelete = () => {
    setIsDelete(!isDelete);
  };
  const toggleUserDelete = () => {
    setIsUserDelete(!isUserDelete);
  };

  useEffect(()=>{
    if(!isSuperAdmin){
      permissions.includes('ROLE_READ') ? setActiveTab('roles'):
      permissions.includes('USER_READ') ? setActiveTab('system-users'):setActiveTab('');
    }
  },[permissions])

  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permission]);

  // Mock data for roles
  const mockRoles = [
    { id: 1, name: "مدير النظام" },
    { id: 2, name: "مدير المحتوى" },
    { id: 3, name: "موظف الدعم" },
    { id: 4, name: "مشرف المزادات" }
  ];

  // Mock data for users
  const mockUsers = [
    { id: 1, name: "أحمد محمد", email: "ahmed@example.com", role: "مدير النظام" },
    { id: 2, name: "فاطمة علي", email: "fatima@example.com", role: "مدير المحتوى" },
    { id: 3, name: "سارة عبدالله", email: "sara@example.com", role: "موظف الدعم" },
    { id: 4, name: "خالد حسن", email: "khaled@example.com", role: "مشرف المزادات" },
    { id: 5, name: "محمد أحمد", email: "mohammed@example.com", role: "مدير النظام" },
    { id: 6, name: "علي عبدالله", email: "ali@example.com", role: "مدير المحتوى" }
  ];

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("ROLE_READ") ||
      (permissions.includes("ROLE_READ")&&permissions.includes("ROLE_WRITE"))
    ){
      setLoading(true);
      
      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for roles
          const startIndex = page * limit;
          const paginatedData = mockRoles.slice(startIndex, startIndex + limit);
          
          setData(paginatedData);
          setTotal(mockRoles.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [doneAdd, doneDelete, doneEdit, page, limit,activeTab]);

  useEffect(() => {
    if (
      isSuperAdmin ||
      permissions.includes("USER_READ") ||
      (permissions.includes("USER_READ") && permissions.includes("USER_WRITE"))
    ){
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        try {
          // Use mock data for users
          const startIndex = userPage * limit;
          const paginatedData = mockUsers.slice(startIndex, startIndex + limit);
          
          setUsersData(paginatedData);
          setTotalUsers(mockUsers.length);
          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      }, 500);
    }
  }, [doneAdd, doneDelete, doneEdit, userPage,activeTab]);

  function deleteHandler(id) {
    setSelectedId(id);
    setIsDelete(true);
  }

  function deleteUserHandler(id) {
    setSelectedId(id);
    setIsUserDelete(true);
  }

  return (
    <>
      <div className="overflow-x-auto">
        {/* Tab Buttons */}
        <div className="flex justify-around">
          {(isSuperAdmin ||
            permissions.includes("ROLE_READ") ||
           ( permissions.includes("ROLE_READ")&& permissions.includes("ROLE_WRITE")))&&<button
            onClick={() => {
              setActiveTab("roles");
            }}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "roles"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            الأدوار
          </button>}
          {(isSuperAdmin || permissions.includes("USER_READ") || (permissions.includes("USER_WRITE") && permissions.includes("USER_READ")))&&<button
            onClick={() => {
              setActiveTab("system-users");
            }}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "system-users"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            المستخدمون
          </button>}
        </div>

        {activeTab === "roles" && (
          <>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    اسم الدور
                  </th>
                  <th className="py-4 px-6 text-center"></th>
                  <th className="py-4 px-6 text-center"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {Data.map((item, index) =>
                  (
                    isSuperAdmin === 1 ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === Data.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        }`}
                      >
                        <td className="py-[2rem] px-6 text-center">{item.name}</td>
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
                                setEditRole(true);
                                setSelectedId(item.id);
                              }}
                              className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                            <Link to={`${item.id}/permissions`}>
                              <button className="bg-[#297EFF] text-white px-4 py-2 rounded-md">
                                الصلاحيات
                              </button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ) : (permissions.includes("ROLE_READ") && permissions.includes("ROLE_WRITE")) ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === Data.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        }`}
                      >
                        <td className="py-[2rem] px-6 text-center">{item.name}</td>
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
                                setEditRole(true);
                                setSelectedId(item.id);
                              }}
                              className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                            <Link to={`${item.id}/permissions`}>
                              <button className="bg-[#297EFF] text-white px-4 py-2 rounded-md">
                                الصلاحيات
                              </button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ) : permissions.includes("ROLE_READ") ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === Data.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        }`}
                      >
                        <td className="py-[2rem] px-6 text-center">{item.name}</td>
                        <td>
                          <div className="flex items-center justify-center gap-4 mx-2">
                            <button className="bg-[#555454] cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md">
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setEditRole(true);
                                setSelectedId(item.id);
                                setReadEditRole(true);
                              }}
                              className="bg-[#5CE19F] cursor-pointer shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                            >
                              <FaPencil />
                            </button>
                            <Link to={`${item.id}/permissions`}>
                              <button className="bg-[#297EFF] text-white px-4 py-2 rounded-md">
                                الصلاحيات
                              </button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      ""
                    )
                  )
                )}
              </tbody>
            </table>
          </div>

          {(isSuperAdmin || (permissions.includes("ROLE_READ") && permissions.includes("ROLE_WRITE"))) && (
            <div className="relative">
              <div
                className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
                style={{
                  boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
                }}
              ></div>
              <button
                onClick={() => setAddRole(true)}
                className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full hover:bg-[#297EFF] transition duration-300"
                style={{
                  boxShadow:
                    "0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)",
                }}
              >
                <FaPlus className="text-xl" />
              </button>
            </div>
          )}

          {AddRole && (
            <AddRoles setAddRole={setAddRole} setDoneAdd={setDoneAdd} />
          )}
          {EditRole && (
            <EditRoles
              setDoneEdit={setDoneEdit}
              setEditRole={setEditRole}
              selectedId={selectedId}
              ReadEditRole={ReadEditRole}
            />
          )}
          {isDelete && (
            <RoleDelete
              setIsDelete={setIsDelete}
              selectedId={selectedId}
              setDoneDelete={setDoneDelete}
            />
          )}
        </>
      )}

      {activeTab === "system-users" && (
        <>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full bg-transparent">
              <thead>
                <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">الاسم</th>
                  <th className="py-4 px-6 text-center text-black">البريد الإلكتروني</th>
                  <th className="py-4 px-6 text-center text-black">الدور</th>
                  <th className="py-4 px-6 text-center"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {usersData.map((item, index) =>
                  isSuperAdmin === 1 || (permissions.includes("USER_READ") && permissions.includes("USER_WRITE")) ? (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === usersData.length - 1
                          ? "border-transparent"
                          : "border-b-white"
                      }`}
                    >
                      <td className="py-[2rem] px-6 text-center">{item.name}</td>
                      <td className="py-[2rem] px-6 text-center">{item.email}</td>
                      <td className="py-[2rem] px-6 text-center">{item.role}</td>
                      <td>
                        <div className="flex items-center justify-center gap-4 mx-2">
                          <button
                            onClick={() => deleteUserHandler(item.id)}
                            className="bg-[#E50019] shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600"
                          >
                            <LuTrash2 />
                          </button>
                          <button
                            onClick={() => {
                              setEditUser(true);
                              setSelectedId(item.id);
                            }}
                            className="bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400"
                          >
                            <FaPencil />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : permissions.includes("USER_READ") ? (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === usersData.length - 1
                          ? "border-transparent"
                          : "border-b-white"
                      }`}
                    >
                      <td className="py-[2rem] px-6 text-center">{item.name}</td>
                      <td className="py-[2rem] px-6 text-center">{item.email}</td>
                      <td className="py-[2rem] px-6 text-center">{item.role}</td>
                      <td>
                        <div className="flex items-center justify-center gap-4 mx-2">
                          <button className="bg-[#555454] cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md">
                            <LuTrash2 />
                          </button>
                          <button
                            onClick={() => {
                              setEditUser(true);
                              setSelectedId(item.id);
                              setReadEditUser(true);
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

          {(isSuperAdmin || (permissions.includes("USER_READ") && permissions.includes("USER_WRITE"))) && (
            <div className="relative">
              <div
                className="fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full"
                style={{
                  boxShadow: "0px 5px 20px 5px rgba(255, 255, 255, 0.9)",
                }}
              ></div>
              <button
                onClick={() => setAddUser(true)}
                className="fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full hover:bg-[#297EFF] transition duration-300"
                style={{
                  boxShadow:
                    "0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)",
                }}
              >
                <FaPlus className="text-xl" />
              </button>
            </div>
          )}

          {AddUser && (
            <AddSystemusers setAddUser={setAddUser} setDoneAdd={setDoneAdd} />
          )}
          {EditUser && (
            <EditSystemusers
              setDoneEdit={setDoneEdit}
              setEditUser={setEditUser}
              selectedId={selectedId}
              ReadEditUser={ReadEditUser}
            />
          )}
          {isUserDelete && (
            <UserDelete
              setIsUserDelete={setIsUserDelete}
              selectedId={selectedId}
              setDoneDelete={setDoneDelete}
            />
          )}
        </>
      )}

      {loading && <Loading />}
      
      <div className="fixed bottom-0 w-full pl-8 lg:pl-[18rem]">
        {activeTab === "roles" ? (
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        ) : (
          <Paginate
            itemsPerPage={limit}
            setpage={setUserPage}
            total={totalUsers}
          />
        )}
      </div>
      
      {/* Demo Mode Notice */}
      <div className="text-center text-sm text-gray-500 mt-4">
        <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
      </div>
    </div>
  </>
);
};

export default Roles;