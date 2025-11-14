import { FaPencil, FaPlus } from "react-icons/fa6";
import { LuTrash2 } from "react-icons/lu";
import { useContext, useEffect, useState } from "react";
import Paginate from "../../../pagination/Paginate";
import { useNavigate } from "react-router-dom";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import Cookie from "cookie-universal";
import { Perm } from "../../../utils/PermissionsContext";
import { useParams } from 'react-router-dom';

const BankDetails = () => {
  const { id } = useParams();
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAddCategory, setIsAddCategory] = useState(false);
  const [Data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState();
  const [doneDelete, setDoneDelete] = useState(false);
  const [doneAdd, setDoneAdd] = useState(false);
  const [doneEdit, setDoneEdit] = useState(false);

  const [permissions, setPermissions] = useState([]);

  const [total, setTotal] = useState();

  const [limit, setlimit] = useState(6);
  const [page, setpage] = useState(0);


  const nav = useNavigate();

  const toggleDelete = () => {
    setIsDelete(!isDelete);
  };

  const { permission } = useContext(Perm);
  useEffect(() => {
    setPermissions(permission);
  }, [permissions]);

  console.log(permission);

  const cookie = Cookie();
  const isSuperAdmin = cookie.get("isSuperAdmin");

  useEffect(() => {
    setLoading(true);
    Axios.get(`/api/bank/details/${id}?is_pagination=1&size=${limit}&page=${page}`)
      .then((data) => {
        setData(data.data.data.data);
        setTotal(data.data.data.totalElements);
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
      })
      .finally(() => setLoading(false));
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
                  <th className="py-4 px-6 text-center text-black">الاسم</th>
                  <th className="py-4 px-6 text-center">الرقم الوطني</th>
                  <th className="py-4 px-6 text-center">رقم الهاتف</th>
                  <th className="py-4 px-6 text-center">المبلغ</th>
                  <th className="py-4 px-6 text-center">رقم المعاملة</th>
                  <th className="py-4 px-6 text-center"></th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {Data.map((item, index) =>
                  isSuperAdmin === 1 || permissions.includes("W4") ? (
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
                      {item.identityId}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                      {item.gsm}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                      {item.amount}
                      </td>
                      <td className="py-[2rem] px-6 text-center">
                      {item.id}
                      </td>
                      {/* <td className="py-[2rem] px-6 text-center text-[#297EFF] underline cursor-pointer">
                       استعراض الملف 
                      </td> */}
                    </tr>
                  ) : permissions.includes("R4") ? (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === Data.length - 1
                          ? "border-transparent"
                          : "border-b-white"
                      }`}
                    >
                      <td className="py-[2rem] px-6 text-center">
                       تتتتتتتت
                      </td>
                      <td className="py-[2rem] cursor-not-allowed px-6 items-center justify-center flex space-x-2">
                    تتتتت
                      </td>
                      {/* <td className="py-[2rem] px-6 text-center text-[#297EFF] underline cursor-pointer">
                       استعراض الملف 
                      </td> */}
                    </tr>
                  ) : (
                    ""
                  )
                )}
              </tbody>
            </table>
          </div>
        {loading && <Loading />}

        <div className="fixed bottom-0 w-full pl-8  lg:pl-[18rem]">
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        </div>
      </div>
    </>
  );
};

export default BankDetails;
