import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from '../../../Assets/save.svg';
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Addpainting({ setDoneAdd,setAddPanting }) {
  const [plateNum, setplateNum] = useState('');
  const [price, setPrice] = useState('');
  const [loading,setLoading]=useState(false)
  const [accept, setaccept] = useState(false)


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


  async function HandelAddpainting(e) {
    e.preventDefault();
    setaccept(true)
    try{
      if(plateNum.length===7 && price>0){
        setLoading(true)
      const formData=new FormData()
      formData.append('plateNumber',plateNum)
      formData.append('price',price)
      const res=await Axios.post(`/api/plates`,formData)
      setLoading(false)
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setAddPanting(false)
        setDoneAdd((prev)=>!prev)
      }, 1500); 
      }
    }catch(err){
      console.log(err)
      setLoading(false)
      CatcherrorNotify()
      setTimeout(() => {
        setAddPanting(false)
      }, 1500);   
   
    }
  }

  const isFormValid = plateNum && price>0;


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="mx-5 p-2 rounded-lg shadow-lg w-[35rem] relative"
        style={{
          background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
        }}
      >
        <div className="px-10">
          <h2 className="text-xl font-bold mb-2 mt-6">اضافة لوحة</h2>
          <div className="border w-full border-gray-300"></div>
        </div>
        <form>
          <div className="flex flex-col sm:flex-row items-center justify-between px-10 h-[15rem] overflow-y-scroll sm:overflow-auto">
            <div className="w-[18rem] sm:w-[25rem] md:w-[30rem]">
              <div className="mb-4 mt-6 sm:mt-3 ">
                <label className="block text-[#312F2F] font-bold mb-2">رقم اللوحة</label>
                <input
                  value={plateNum}
                  onChange={(e) => setplateNum(e.target.value)}
                  type="number"
                  minLength={8}
                  className="w-full border-2 border-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
                {(plateNum.length<7 || plateNum.length >7)  && accept &&<p className="text-sm mt-1 text-red-500">رقم اللوحة يجب أن يكون 7 ارقام</p>}
              </div>
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2"> السعر </label>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  type="number"
                  required
                  className="w-full border-2 border-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                />
                {price<=0 && accept &&<p className="text-sm mt-1 text-red-500">يرجى ادخال السعر </p>}
              </div>
            </div>
          </div>
          <div className="flex items-center px-10 justify-end gap-3 mb-5">
          {isFormValid ?<div onClick={HandelAddpainting}
           className={`flex items-center cursor-pointer justify-center gap-1 bg-[#312F2F] w-full shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <img src={save} alt="save" width={10} />
              <button type="button" disabled={!isFormValid}>حفظ</button>
            </div>:<div 
           className={`flex items-center cursor-pointer justify-center gap-1 bg-[#312F2F] w-full shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <img src={save} alt="save" width={10} />
              <button type="button" disabled={!isFormValid}>حفظ</button>
            </div>}
            <div
              onClick={()=>setAddPanting(false)}
              className="flex cursor-pointer items-center justify-center gap-1 shadow-lg shadow-[#707070] w-full md:w-[8rem] bg-[#C0BFBF] text-black py-2 rounded-lg font-bold hover:bg-gray-500 transition delay-200"
            >
              <IoMdClose />
              <button type="button">إلغاء</button>
            </div>
            
          </div>
        </form>
      </div>
      <ToastContainer />
      {loading && <Loading/>}

    </div>
  );
}

export default Addpainting;
