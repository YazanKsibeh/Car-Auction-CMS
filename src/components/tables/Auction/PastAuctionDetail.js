import { IoMdClose } from "react-icons/io";
import { GoDotFill } from "react-icons/go";
import { useEffect, useRef, useState } from "react";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";

const PastAuctionDetails = ({
  openPastDetails,
  setopenPastDetails,
  detailsId,
}) => {
  const [Detail, setDetail] = useState(null);
  const detailRef = useRef(null);
  const [category, setCategory] = useState("");
  const [manufacturer, setmanufacturer] = useState("");
  const [startDate, setStartDate] = useState("");
  const [currentValue, setCurrentValue] = useState("");
  const [endDate, setEndDate] = useState("");
  const [model, setmodel] = useState("");
  const [year, setyear] = useState("");
  const [chassis, setchassis] = useState("");
  const [engine, setengine] = useState("");
  const [fuel, setfuel] = useState("");
  const [cylinders, setcylinders] = useState("");
  const [insuranceValue, setinsuranceValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [biddersData,setBiddersData]=useState([])
  const [table, settable] = useState("");
  const [winner, setWinner] = useState(null);
  // const [status, setstatus] = useState("");


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailRef.current && !detailRef.current.contains(event.target)) {
        setDetail(null);
      }
    };

    // Add event listener when DetailWinner is active
    if (Detail !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      // Clean up event listener
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [Detail]);

  useEffect(() => {
    setLoading(true);
    Axios.get(`/api/auctions/prev/${detailsId}`)
      .then((data) => {
        setCategory(data.data.data.category?.name)
        setmanufacturer(data.data.data.manufacturer?.name)
        setmodel(data.data.data.model)
        setyear(data.data.data.year)
        setchassis(data.data.data.chassis)
        setengine(data.data.data.engine)
        setfuel(data.data.data.fuel)
        setcylinders(data.data.data.cylinders)
        setinsuranceValue(data.data.data.insuranceValue)
        // setstatus(data.data.data.status)
        setStartDate(data.data.data.startDate)
        setEndDate(data.data.data.closedDate)
        setCurrentValue(data.data.data.currentValue)
        settable(data.data.data.location)
        setWinner(data.data.data.winner.name)
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);



  if (!openPastDetails) return null;

  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="p-6 rounded-lg bg-[#f6f6f6] shadow-xl w-[20rem] sm:w-[40rem] md:w-[45rem]  relative"
     
      >
            <div className="flex items-center justify-between mx-8">
            <h2 className="text-xl font-semibold text-right my-4  text-[#297EFF]"> تفاصيل </h2>
            {winner &&<h2 className="text-xl font-semibold text-right my-4  text-[#297EFF]"> الرابح: <span className="text-black">{winner}</span> </h2>}
            </div>
            <hr className="mb-6" />
        <div
          className="absolute top-5 cursor-pointer right-5 text-black"
          onClick={() => setopenPastDetails(false)}
        >
          <IoMdClose />
        </div>
        <div className="text-center mb-4"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between m-5 p-5">
          <div className="flex mb-3 sm:mb-0 flex-col items-start justify-center gap-2">
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">الفئة :</span>
              <p>{category}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">نوع الوقود :</span>
              <p>{fuel}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">طراز السيارة :</span>
              <p>{model}</p>
            </div>
            
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]"> الاسطوانات :</span>
              <p>{cylinders}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]"> الموقع:</span>
              <p>{table}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">  تاريخ البداية   :</span>
              <p>{startDate.split(' ')[0]}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">  القيمة النهائية   :</span>
              <p>{currentValue}</p>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center gap-2">
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">الشركة المصنعة :</span>
              <p>{manufacturer}</p>
            </div>
            
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">سنة الصنع :</span>
              <p>{year}</p>
            </div>
            
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">  التأمينات المؤقتة :</span>
              <p>{insuranceValue} مليون ل.س</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">  رقم الشاسيه  :</span>
              <p>{chassis}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]"> المحرك :</span>
              <p>{engine}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">   تاريخ الانتهاء   :</span>
              <p>{endDate.split(' ')[0]}</p>
            </div>
            {/* {winner && <div className="flex items-center justify-center gap-1">
              <GoDotFill color="#297EFF" />
              <span className="font-medium text-[#297EFF]">   الرابح النهائي   :</span>
              <p>{winner}</p>
            </div>} */}
          </div>
        </div>

      </div>
      {loading && <Loading/>}
    </div>
  );
};

export default PastAuctionDetails;
