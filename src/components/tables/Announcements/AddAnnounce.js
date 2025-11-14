import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from "../../../Assets/save.svg";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function AddAnnounce({ setIsAddAnnouncement, setDoneAdd }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setstartDate] = useState("");
  const [finishDate, setfinishDate] = useState("");
  const [startTime, setstartTime] = useState("00:00");
  const [finishTime, setfinishTime] = useState("00:00");
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState([]);
  const [choosenCity, setChoosenCity] = useState('');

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
    Axios.get(`/api/cities`)
      .then((data) => setCity(data.data.data))
      .catch((err) => console.log(err))
  }, [])

  async function HandelAddAnnouncement(e) {
    e.preventDefault();
    setLoading(true);

    const formattedStartDate = `${startDate} ${startTime}`;
    const formattedFinishDate = `${finishDate} ${finishTime}`;
    try {
      const formData = new FormData();
      formData.append("name", name);
      // formData.append("description", description);
      formData.append("startDate", startDate);
      formData.append("endDate", finishDate);
      formData.append("city", choosenCity);
      const res = await Axios.post(`/api/announcements`, formData);
      setLoading(false);
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setIsAddAnnouncement(false);
      setDoneAdd((prev) => !prev);
      }, 1500);  
      
    } catch (err) {
      console.log(err);
      setLoading(false);
      CatcherrorNotify()
      setTimeout(() => {
        setIsAddAnnouncement(false);

      }, 1500);  
    }
  }
  const isFormValid = name&&startDate&&finishDate&&choosenCity;
  const citiesShow=city.map((item,index)=><option key={index} value={item.id}>{item.name}</option>)
  const today = new Date().toISOString().split("T")[0];


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
    <div
      className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"
    
    >
      {/* Header */}
      <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">إضافة اعلان</h2>
      <hr className="mb-6" />

      {/* Form Grid */}
      <div className=" max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
      <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            عنوان الاعلان
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
        </div>
        {/* <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            توصيف الاعلان 
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div> */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            تاريخ البداية
          </label>
          <input
            type="date"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={startDate}
            onChange={(e)=>setstartDate(e.target.value)}
            min={today}

          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            تاريخ النهاية
          </label>
          <input
            type="date"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
            value={finishDate}
            onChange={(e)=>setfinishDate(e.target.value)}
            min={today}

          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            المدينة{" "}
          </label>
          <select
            value={choosenCity}
            onChange={(e) => setChoosenCity(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled selected>اختر المدينة</option>
            {citiesShow}
          </select>
        </div>

      </div>
      </div>

      {/* Footer */}
      <div className="flex gap-1 flex-row-reverse mt-6">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setIsAddAnnouncement(false)}
        >
          إلغاء
        </button>
        <div
          onClick={!isFormValid ? null : HandelAddAnnouncement}
          className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg  ${
            !isFormValid ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <button type="button" disabled={!isFormValid}>
            حفظ
          </button>
        </div>
      </div>
    </div>
    {loading && <Loading />}
    <ToastContainer />

  </div>
  
  );
}

export default AddAnnounce;
