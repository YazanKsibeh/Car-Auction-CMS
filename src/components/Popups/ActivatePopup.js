import { IoMdClose } from 'react-icons/io'
import tic from '../../Assets/tic.svg'
import { toast, ToastContainer } from "react-toastify";
import { Axios } from "../../Api/Axios";



function ActivatePopup({setIsActivated,toggle,selectedId,setLoading,setDoneActivate}) {
  const notify = (message) =>
    toast.success(`${message} `, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

    const errorNotify = (message) =>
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
  
    const CatcherrorNotify = () =>
      toast.error(`حدث خطأ ما !`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

      const confirmActivate = async (selectedId) => {
        setLoading(true);
        try {
          const formData = new FormData();
          formData.append("status", "OPENED");
          const res = await Axios.patch(
            `/api/auctions/${selectedId}/status`,
            formData
          );
          setLoading(false);
          
          if (res.status === 200) {
            if (res.data.status === 200) {
              notify(res.data.message);
            } else {
              errorNotify(res.data.message);
            }
          }

          setTimeout(() => {
            setDoneActivate((prev) => !prev);
            setIsActivated(false);
          }, 1500); 
        } catch (err) {
          if(err.status===500){
            CatcherrorNotify();
          }
          setLoading(false);
          setTimeout(() => {
            setIsActivated(false);
            CatcherrorNotify();
          }, 1500);          
        }
      };
    
  return ( 
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="p-6 rounded-lg shadow-lg w-full max-w-lg md:w-2/3 lg:w-1/3 relative"
        style={{
          background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
        }}
      >
          <form>
            <div className="m-4">
              <h3 className='text-[#312F2F] py-4 font-bold'>هل أنت متأكد من رغبتك  في تفعيل المزاد . في حال القبول يرجى الضغط على 
              زر "تأكيد"  ؟ </h3>              
            </div>
            <div className="flex items-center px-2 justify-end gap-3">
            <div onClick={()=>{
              confirmActivate(selectedId)
              }} className="flex items-center cursor-pointer justify-center gap-1 bg-[#312F2F] w-full  shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200">
              <img src={tic} alt="save" width={10}/>
              <button type="button" >تأكيد</button>
              </div>
            <div
                onClick={()=>setIsActivated(false)}
                className="flex cursor-pointer items-center justify-center gap-1 shadow-lg shadow-[#707070] w-full md:w-[8rem] bg-[#C0BFBF] text-[#312F2F] font-bold py-2 rounded-lg hover:bg-gray-500 transition delay-200"
              >
                <IoMdClose />
                <button type="button">إلغاء</button>
              </div>
              
            </div>
          </form>
      </div>
      <ToastContainer />
    </div>
  )
}

export default ActivatePopup