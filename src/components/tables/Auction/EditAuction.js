import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from '../../../Assets/save.svg'
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import InputMask from "react-input-mask";


function EditAuction({ReadAuction, selectedId ,setEditAuction, setDoneEdit}) {

  const [plateNum,setplateNum]=useState('')
  const [openingValue,setopeningValue]=useState('')
  const [startDate,setstartDate]=useState('')
  const [finishDate,setfinishDate]=useState('')
  const [VehicleType,setVehicleType]=useState('')
  const [LowestBidValue,setLowestBidValue]=useState('')
  const [startTime,setstartTime]=useState('')
  const [finishTime,setfinishTime]=useState('')
  const [loading,setloading]=useState(false)
  const [plateNumId, setplateNumId] = useState('')
  const [VehicleTypeId, setVehicleTypeId] = useState('')
  const [plateNumsData, setplateNumsData] = useState([])
  const [VehicleData, setVehicleData] = useState([])
  const [accept, setaccept] = useState(false);
  const [duration, setDuration] = useState("");
  const [isEditing, setIsEditing] = useState(false);


  const convertToSeconds = (timeString) => {
    const [hours, minutes, seconds] = timeString.split(":").map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  };

  const convertToTimeString = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    // Format each value to be two digits
    const pad = (num) => String(num).padStart(2, '0');
    
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };
  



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
    Axios.get('/api/vehicleType')
      .then((data) => setVehicleData(data.data.data))
      .catch((err) => console.log(err))
  }, [])

  useEffect(() => {
    if(VehicleTypeId){
      Axios.get(`/api/plates/auctions?type=${VehicleTypeId}`)
      .then((data) => setplateNumsData(data.data.data)) 
      .catch((err) => console.log(err));
    }
  }, [VehicleTypeId]);



  useEffect(() => {
    setloading(true);
    Axios.get(`/api/auctions/${selectedId}`)
      .then((data) => {
        const auctionData = data.data.data;
        setplateNum(auctionData.plate?.number);
        setplateNumId(auctionData.plate?.id);
        setVehicleType(auctionData.plate?.vehicleType);
        setopeningValue(auctionData.openValue);
        setLowestBidValue(auctionData.percentBidValue);
        setVehicleTypeId(auctionData.plate?.vehicleTypeId);
        setDuration(auctionData.durationSeconds)
        // Split the startDate and endDate 
        if (auctionData.startDate) {
          const [auctionStartDate, auctionStartTime] = auctionData.startDate.split(' ');
          setstartDate(auctionStartDate);
          setstartTime(auctionStartTime);
        }
        if(auctionData.durationSeconds){
          convertToTimeString(duration)
        }
        // if (auctionData.endDate) {
        //   const [auctionEndDate, auctionEndTime] = auctionData.endDate.split(' ');
        //   setfinishDate(auctionEndDate);
        //   setfinishTime(auctionEndTime);
        // }
      })
      .catch((err) => console.log(err))
      .finally(() => setloading(false));
  }, [selectedId]);

  const isFormValid =
  plateNumId &&
  startDate &&
  // finishDate &&
  startTime &&
  openingValue &&
  LowestBidValue;


  async function HandelEditAuction(e) {
    e.preventDefault();
    if (isEditing) return;
    setIsEditing(true);
    setaccept(true);
  
    const formattedStartDate = `${startDate} ${startTime}`;
    const totalSeconds = convertToSeconds(duration);
  
    try {
      if (LowestBidValue > 1 && LowestBidValue !== '' && openingValue !== '' && openingValue > 0 && plateNum !== '') {
        setloading(true);
        const formData = new FormData();
        formData.append('plate', plateNumId);
        formData.append('startDate', formattedStartDate);
        formData.append('openValue', openingValue);
        formData.append('percentBidValue', LowestBidValue);
        formData.append('intervalSeconds', totalSeconds);
  
        const res = await Axios.patch(`/api/auctions/${selectedId}`, formData);
        setloading(false);
  
        if (res.status === 200) {
          if (res.data.status === 1) {
            notify(res.data.message); 
          } else {
            errorNotify(res.data.message); 
            console.log('done')

          }
        }
  
        setTimeout(() => {
          setEditAuction(false);
          setDoneEdit((prev) => !prev);
          setIsEditing(false);
        }, 2000);
      }
    } catch (err) {
      console.log(err);
      setloading(false);
      CatcherrorNotify();
      setTimeout(() => {
        setEditAuction(false);
        setIsEditing(false);
      }, 1500);
    }
  }

  const veiclheShow = VehicleData.map((item, index) => <option key={index} value={item.id}>{item.nameEn}</option>)
  const platesNumberShow = plateNumsData.map((item, index) => <option key={index} value={item.id}>{item.plateNumber}</option>)

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="mx-5 p-6 rounded-lg shadow-lg w-[45rem] relative" style={{
                background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
      }}>
        <div className="px-10">
          <h2 className="text-xl font-bold mb-4">تعديل معلومات المزاد</h2>
           <div className="border w-full mb-3 border-gray-300"></div>
        </div>

        <form >
          <div className="flex flex-col sm:flex-row items-center justify-between px-10 h-[25rem] overflow-y-scroll sm:overflow-auto">
            <div className="w-[18rem] sm:w-[15rem] md:w-[18rem]">
            <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">نوع المركبة </label>
                <select
                  className="w-full h-11 border-2 border-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  value={VehicleTypeId}
                  onChange={(e) => setVehicleTypeId(e.target.value)}
                  required
                >
                  <option value="" disabled selected> {VehicleType} </option>
                  {veiclheShow}
                </select>
              </div>
              <div className="mb-4 ">
                <label className="block text-[#312F2F] font-bold mb-2">القيمة الافتتاحية </label>
                <input
                  value={openingValue}
                  onChange={(e) => setopeningValue(e.target.value)}
                  type="number"
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  required
                />
                 {(openingValue < 0 || openingValue === "") && accept && (
                  <p className="text-sm mt-1 text-red-500">
                    الرجاء ادخال القيمة الافتتاحية
                  </p>
                )}
              </div>
              
              
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">تاريخ البداية</label>
                <input
                  value={startDate}
                  onChange={(e) => setstartDate(e.target.value)}
                  type="date"
                  min={today}

                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">
                  ساعات:دقائق:ثواني{" "}
                </label>

                <InputMask
                  mask="99:99:99"
                  name="duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  placeholder="--:--:--"
                />
              </div>
            </div>
            <div className="w-[18rem] sm:w-[15rem] md:w-[18rem]">
            
            <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">رقم اللوحة</label>
                <select
                  value={plateNumId}
                  onChange={(e) => setplateNumId(e.target.value)}
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  
                  required
                >
                  <option value=""  selected>{plateNum}</option>
                  {platesNumberShow}
                </select>
                {plateNumId ==='' && accept && (
                  <p className="text-sm mt-1 text-red-500">رجاء اختيار رقم اللوحة </p>
                )}
              </div>
              
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">أقل عدد مزايدين   </label>
                <input
                  value={LowestBidValue}
                  required
                  onChange={(e) => setLowestBidValue(e.target.value)}
                  type="text"
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  
                />
                  {LowestBidValue <= 1 && accept && (
                  <p className="text-sm mt-1 text-red-500"> أقل عدد مزايدين يجب أن بكون أكبر من 1</p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">وقت البداية</label>
                <input
                  value={startTime}
                  onChange={(e) => setstartTime(e.target.value)}
                  required
                  type="time"
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                
                />
              </div>
              <div className="mb-4 invisible">
                <label className="block text-[#312F2F] font-bold mb-2">تاريخ الانتهاء  </label>
                <input
                  // value={finishDate}
                  // onChange={(e) => setfinishDate(e.target.value)}
                  required
                  type="date"
                  min={today}

                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                  
                />
              </div>
            </div>
          </div>
          <div className="flex items-center px-10 justify-end gap-3 pt-4 sm:pt-0">
            {ReadAuction?<div className="flex items-center cursor-not-allowed justify-center gap-1 bg-[#312F2F] w-full shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200">
              <img src={save} alt="save" width={10} />
              <button type="button">حفظ</button>
            </div>:<div onClick={!isFormValid || isEditing ? null : HandelEditAuction} className={`flex items-center cursor-pointer justify-center gap-1 bg-[#312F2F] w-full shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200 ${!isFormValid || isEditing ? "opacity-50 cursor-not-allowed" : ""}`}>
              <img src={save} alt="save" width={10} />
              <button type="button" disabled={!isFormValid || isEditing}>حفظ</button>
            </div>}
            <div
              onClick={() => setEditAuction(false)}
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

export default EditAuction;
