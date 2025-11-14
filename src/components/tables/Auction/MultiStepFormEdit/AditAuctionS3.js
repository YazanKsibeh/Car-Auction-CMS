import { useEffect, useState } from "react";
import { Axios } from "../../../../Api/Axios";
import { useAuctionContext } from "../../../../utils/AuctionsContext";
import InputMask from "react-input-mask";



function AditAuctionS3() {
  const {auctionConData,setAucConData}=useAuctionContext()
  const [tables,setTables]=useState([])

  const handleChange = (event) => {
    const { name, value, type, files } = event.target;
  
    if (type === "file") {
      const file = files[0];
      setAucConData((prevState) => ({
        ...prevState,
        [name]: file,
        imagePreview: URL.createObjectURL(file), 
      }));
    } 
    // else if (name === "intervalSeconds" && type === "time") {
    //   // Convert time (HH:mm) to seconds
    //   const [hours, minutes, seconds] = value.split(":").map((v) => Number(v || 0));
    //   const totalSeconds = hours * 3600 + minutes * 60 + seconds;
     
      
  
    //   setAucConData((prevState) => ({
    //     ...prevState,
    //     [name]: totalSeconds,
    //   }));
    // } 
    else {
      setAucConData((prevState) => ({
        ...prevState,
        [name]: value, 
      }));
    }
  };

  useEffect(() => {
    Axios.get(`/api/announcements/tables`)
      .then((data) => {
        setTables(data.data.data);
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
  }, []);

  const tablesShow=tables.map((item,index)=><option key={index} value={item.id}>{item.locationName}</option>)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowISO = tomorrow.toISOString().split("T")[0];

  // const secondsToHHMMSS = (seconds) => {
  //   const hours = Math.floor(seconds / 3600);
  //   const minutes = Math.floor((seconds % 3600) / 60);
  //   const remainingSeconds = seconds % 60;
  //   return [
  //     hours.toString().padStart(2, "0"),
  //     minutes.toString().padStart(2, "0"),
  //     remainingSeconds.toString().padStart(2, "0"),
  //   ].join(":");
  // };

  return (
    <div>
    <div className="pb-6 text-lg font-bold">
      <h2> تفاصيل المزاد </h2>
    </div>

    {/* Form Grid */}
    <div className="overflow-y-scroll max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
    <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">
    

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
         تاريخ البداية 
        </label>
        <input
          type="date"
          className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          name="startDate"
              value={auctionConData.startDate}
            onChange={handleChange}
            min={tomorrowISO}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          المدة بعد اخر زيادة (عدد الدقائق)
        </label>
        <input
          type="number"
          className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          name="intervalSeconds"
          value={auctionConData.intervalSeconds}
          onChange={handleChange}
        />
        {/* <InputMask
                  mask="99:99:99"
                  name="intervalSeconds"
                  value={auctionConData.intervalSeconds % 60 || 0}
                  onChange={handleChange}
                  className={`w-full p-2.5 text-black rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500`}
                  placeholder="--:--:--"
                /> */}
      </div>

  

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
        قيمة التأمين بلميون ل.س 
        </label>
        <input
          type="number"
          className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          name="insuranceValue"
          value={auctionConData.insuranceValue}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
         القيمة الافتتاحية 
        </label>
        <input
          type="number"
          className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          name="openValue"
          value={auctionConData.openValue}
          onChange={handleChange}
        />
      </div>


      <div >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          المواقع 
        </label>
        <select
        
        name="table"
          value={auctionConData.table}
          onChange={handleChange}
        className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500">
          <option value="" disabled selected>اختر الموقع </option>
          {tablesShow}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
         القيمة السرية 
        </label>
        <input
          type="number"
          className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          name="secretValue"
          value={auctionConData.secretValue}
          onChange={handleChange}
        />
      </div>

      


    </div>


    </div>
    
    </div>
  )
}

export default AditAuctionS3