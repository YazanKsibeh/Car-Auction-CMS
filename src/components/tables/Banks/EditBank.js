import { useEffect, useState } from "react";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookie from "cookie-universal";
import { useNavigate } from "react-router-dom";

function EditBank({ setDoneEdit ,setIsEditBank,selectedId,ReadEditBank }) {

  const [name,setName]=useState('')
  const [nameAr,setNameAR]=useState('')
  const [loading,setLoading]=useState(false)
  const [accept, setaccept] = useState(false)
  const nav = useNavigate();

  const cookie = Cookie()


  const notify = (message) => toast.success(`${message} `,{
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });

  const errorNotify=(message)=>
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

  const CatcherrorNotify=()=>toast.error(`حدث خطأ ما !`, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    });

    useEffect(() => {
      setLoading(true);
      Axios.get(`/api/bank/${selectedId}`)
        .then((data) => {
          setName(data.data.data.nameEn);
          setNameAR(data.data.data.nameAr);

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
    }, []);


   async function HandelEditBank(e) {
    e.preventDefault();
    setaccept(true)
    try{
      if(name.length>=2){
        setLoading(true)
        const formData=new FormData()
        formData.append('nameEn',name)
        formData.append('nameAr',nameAr)
        const res=await Axios.patch(`/api/bank/${selectedId}`,formData)
        setLoading(false)
        if(res.status===200){
          if(res.data.status===200){
            notify(res.data.message)
          }else{
            errorNotify(res.data.message)
          }
        }
        setTimeout(() => {
            setIsEditBank(false)
            setDoneEdit((prev)=>!prev)
        }, 1500);   
      }
    }catch(err){
      console.log(err)
      setLoading(false)
      CatcherrorNotify()
      setTimeout(() => {
        setIsEditBank(false)
      }, 1500);   
    }
  }


  const isFormValid = name&&nameAr;

 

  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"

      >
                   {/* Header */}
                   <h2 className="text-xl font-semibold text-right mb-6 text-[#297EFF]"> تعديل البنك </h2>
            <hr className="mb-6" />

          <form>
            <div className="mb-4">
              <label className="block text-[#312F2F] font-bold mb-2">اسم البنك-عربي</label>
              <input
                value={nameAr}
                onChange={(e)=>setNameAR(e.target.value)}
                type="text"
                className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-[#312F2F] font-bold mb-2">اسم البنك-انجليزي</label>
              <input
                value={name}
                onChange={(e)=>setName(e.target.value)}
                type="text"
                className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center px-2 justify-end gap-3">
            {ReadEditBank ? <div  className={`px-9 py-2 border bg-[#bccfed] border-gray-400 text-white rounded-lg`}>
              <button className={`cursor-not-allowed`} type="button">حفظ</button>
            </div>:<div onClick={!isFormValid ? null :HandelEditBank} className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg   ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <button className={`cursor-pointer`} disabled={!isFormValid} type="button">حفظ</button>
            </div>}
            <div
                onClick={()=>setIsEditBank(false)}
                className="px-9 py-2 cursor-pointer border border-black text-black rounded-lg bg-white"
              >
                <button type="button">إلغاء</button>
              </div>
            </div>
          </form>
        
      </div>
      {loading && <Loading/>}
      <ToastContainer />

    </div>
  );
}

export default EditBank;
