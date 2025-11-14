import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from '../../../Assets/save.svg'
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookie from "cookie-universal";
import { useNavigate } from "react-router-dom";


function EditCategory({ selectedId,setDoneEdit,setIsEditCategory,ReadEditCategory}) {

  const [nameEn,setNameEn]=useState('')
  const [nameAr,setNameAr]=useState('')
  const [loading, setloading] = useState(false)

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

  useEffect(()=>{
    setloading(true)
    Axios.get(`/api/categories/${selectedId}`)
    .then((data)=>{
      setNameAr(data.data.data.nameAr)
      setNameEn(data.data.data.nameEn)
    })
    .catch((err)=>{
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
    .finally(()=>setloading(false))
 },[])

 async function HandelEditCategory(e) {
  e.preventDefault();
  setloading(true)
  try{
    const formData=new FormData()
    formData.append('nameEn',nameEn)
    formData.append('nameAr',nameAr)
    const res=await Axios.patch(`/api/categories/${selectedId}`,formData)
    setloading(false)
    if(res.status===200){
      if(res.data.status===200){
        notify(res.data.message)
      }else{
        errorNotify(res.data.message)
      }
    }
    setTimeout(() => {
      setIsEditCategory(false)
    setDoneEdit((prev)=>!prev)
  }, 1500);   
    
  }catch(err){
    console.log(err)
    setloading(false)
    CatcherrorNotify()
    setTimeout(() => {
      setIsEditCategory(false)
    }, 1500);  
  }
}
const isFormValid = nameAr&&nameEn;



  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
    <div
      className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"
    
    >
      {/* Header */}
      <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">تعديل فئة</h2>
      <hr className="mb-6" />

      {/* Form Grid */}
      <div className="">
      <div className="flex flex-col gap-3">
      <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
اسم الفئة -عربي          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg   bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={nameAr}
            onChange={(e)=>setNameAr(e.target.value)}

          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
اسم الفئة -انكليزي          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg   bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={nameEn}
            onChange={(e)=>setNameEn(e.target.value)}
          />
        </div>

       
      </div>
      </div>

      {/* Footer */}
      <div className="flex gap-1 flex-row-reverse mt-6">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setIsEditCategory(false)}
        >
          إلغاء
        </button>
        {ReadEditCategory ? <div  className={`px-9 py-2 border bg-[#bccfed] border-gray-400 text-white rounded-lg`}>
              <button className={`cursor-not-allowed`} type="button">حفظ</button>
            </div>:<div onClick={!isFormValid ? null :HandelEditCategory} className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg   ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <button className={`cursor-pointer`} disabled={!isFormValid} type="button">حفظ</button>
            </div>}
      </div>
    </div>
    {loading && <Loading />}
    <ToastContainer />

  </div>
  );
}

export default EditCategory;
