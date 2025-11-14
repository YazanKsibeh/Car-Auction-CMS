import { useEffect, useState } from "react";
import Paginate from "../../../pagination/Paginate"
import { Axios } from "../../../Api/Axios";
import { useParams } from "react-router-dom";

function BiddersDetails() {
    const [limit, setlimit] = useState(8);
  const [page, setpage] = useState(0);
  const [total, setTotal] = useState(3);
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const {id}=useParams()


  useEffect(() => {
    setLoading(true);
    Axios.get(`/api/auctions/${id}/bidders`)
      .then((data) => {
        setTotal(data.data.data.totalElements);
        setData(data.data.data);   
      })
      .catch((err) => {
        // if (err.response?.status === 401 || err.response?.status === 403) {
        //   cookie.remove("token");
        //   cookie.remove("activeLink");
        //   cookie.remove("permissions");
        //   cookie.remove("isSuperAdmin");
        //   cookie.remove("username");
        //   nav("/");
        // }
        console.log(err);
      })
      .finally(() => setLoading(false));
  }, []);
  

  return (
        <div className="overflow-x-auto w-full">
          <table className="min-w-full bg-transparent">
            <thead>
              <tr className="bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                <th className="py-4 px-6 text-center text-black">الاسم</th>
                <th className="py-4 px-6 text-center text-black">نوع الحساب</th>
                <th className="py-4 px-6 text-center text-black">
                  قيمة المزايدة 
                </th>
                <th className="py-4 px-6 text-center text-black">
                  وقت المزايدة 
                </th>
             
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {Data?.map((item, index) => (
                <tr
                key={index}
                className={`border-b ${
                  index === Data.length - 1
                    ? "border-transparent"
                    : "border-b-white"
                } `}
                 
                >
                  <td className="py-[2rem] px-6 text-center">
                    {item.name}
                  </td>
                  <td className="py-[2rem] px-6 text-center">
                  {item.type}

                  </td>
                  <td className="py-[2rem] px-6 text-center">
                  {item.bidValue}

                  </td>
                  
                  <td className="py-[2rem] px-6 text-center">
                  {item.bidDate}

                  </td>
              
                
                </tr>
              ))}
            </tbody>
          </table>
          <div className="fixed bottom-0 w-full pl-8 lg:pl-[18rem]">
        <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
      </div>
        </div>
  )
}

export default BiddersDetails