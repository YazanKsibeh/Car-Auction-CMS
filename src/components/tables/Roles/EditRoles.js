import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from '../../../Assets/save.svg'
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function EditRoles({ selectedId,setDoneEdit,setEditRole,ReadEditRole}) {

  const [name,setName]=useState('')
  const [accept, setaccept] = useState(false)

  
  const [loading, setloading] = useState(false)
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
    Axios.get(`/api/roles/${selectedId}`)
    .then((data)=>{
      setName(data.data.data.name)
    })
    .catch((err)=>console.log(err))
    .finally(()=>setloading(false))
 },[])

 async function HandelEditRole(e) {
  e.preventDefault();
  setaccept(true)

  try{
    if(name.length>=2){
      setloading(true)

    const formData=new FormData()
    formData.append('name',name)
    const res=await Axios.patch(`/api/roles/${selectedId}`,formData)
    setloading(false)
    if(res.status===200){
      if(res.data.status===200){
        notify(res.data.message)
      }else{
        errorNotify(res.data.message)
      }
    }
    setTimeout(() => {
      setEditRole(false)
    setDoneEdit((prev)=>!prev)
  }, 1500);   
}
    
  }catch(err){
    console.log(err)
    setloading(false)
    CatcherrorNotify()
      setTimeout(() => {
        setEditRole(false)
      }, 1500);  
  }
}
const isFormValid = name;

  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"
      >
          {/* Header */}
          <h2 className="text-xl font-semibold text-right mb-6 text-[#297EFF]">تعديل الدور </h2>
            <hr className="mb-6" />

          <form>
            <div className="mb-4">
              <label className="block text-[#312F2F] font-bold mb-2">اسم الدور</label>
              <input
                value={name}
                onChange={(e)=>setName(e.target.value)}
                type="text"
                className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                required
              />
              {name.length<2 && accept &&<p className="text-sm mt-1 text-red-500">الاسم الدور يجب أن يكون أكثر من 2 أحرف</p>}

            </div>
            <div className="flex items-center px-2 justify-end gap-3">
            {ReadEditRole ? <div  className={`px-9 py-2 border bg-[#bccfed] border-gray-400 text-white cursor-pointer rounded-lg`}>
              <button className={`cursor-not-allowed`} type="button">حفظ</button>
            </div>:<div onClick={!isFormValid ? null :HandelEditRole} className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white cursor-pointer rounded-lg ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <button className={`cursor-pointer`} disabled={!isFormValid} type="button">حفظ</button>
            </div>}
            <div
                onClick={()=>setEditRole(false)}
                className="px-9 py-2 cursor-pointer border border-black text-black rounded-lg bg-white"
              >
                <button type="button">إلغاء</button>
              </div>
            </div>
          </form>
        
      </div>
      {loading &&<Loading/>}
      <ToastContainer />

    </div>
  );
}

export default EditRoles;
