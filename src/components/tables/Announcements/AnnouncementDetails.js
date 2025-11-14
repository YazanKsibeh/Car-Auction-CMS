import { IoMdClose } from "react-icons/io";
import { GoDotFill } from "react-icons/go";
import { useEffect, useRef, useState } from "react";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import SSEComponent from "../../../webSocket/WebSocket";
import { useAuctionContext } from "../../../utils/AuctionsContext";

const AnnouncemetDetails = ({
  openDetails,
  setopenDetails,
  detailId,
}) => {
  const [Detail, setDetail] = useState(null);
  const detailRef = useRef(null);
  const [plateNumId, setplateNumId] = useState("");
  const [openingValue, setopeningValue] = useState("");
  const [startDate, setstartDate] = useState("");
  const [finishDate, setfinishDate] = useState("");
  const [LowestBidValue, setLowestBidValue] = useState("");
  const [currentValue, setCurrentValue] = useState("");
  const [biddersNum, setBiddersNum] = useState("");
  const [loading, setLoading] = useState(false);
  const [biddersData, setBiddersData] = useState([]);
  const [isEmpty,setIsEmpty]=useState(false)

  const {auctionConData}=useAuctionContext()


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
    if(Object.keys(auctionConData).length>0){
          setplateNumId(auctionConData.plateNumber);
          setCurrentValue(auctionConData.currentValue);
          setBiddersNum(auctionConData.biddersCount);
          setopeningValue(auctionConData.openValue);
          setLowestBidValue(auctionConData.percentBidValue);
          setBiddersData(auctionConData.clientFirstName +' '+ auctionConData.clientLastName);
          setIsEmpty(true)
          setLoading(false);
    }
    else{
      Axios.get(`/api/auctions/${detailId}`)
        .then((data) => {
          setplateNumId(data.data.data.plate?.number);
          setstartDate(data.data.data.startDate);
          setfinishDate(data.data.data.endDate);
          setCurrentValue(data.data.data.currentValue);
          setBiddersNum(data.data.data.biddersCount);
          setopeningValue(data.data.data.openValue);
          setLowestBidValue(data.data.data.percentBidValue);
          setBiddersData(data.data.data.bidders);
          setIsEmpty(false)

        })
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }
  }, [auctionConData]);

  if (!openDetails) return null;

  return (
    <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="p-6 rounded-lg shadow-xl w-[20rem] sm:w-[40rem] md:w-[45rem]  relative"
        style={{
          background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
          boxShadow: "1px 1px 10px 0px white",
        }}
      >
        <div
          className="absolute top-5 cursor-pointer right-5 text-black"
          onClick={() => setopenDetails(false)}
        >
          <IoMdClose />
        </div>
        <div className="text-center mb-4"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between m-5 p-5">
          <div className="flex mb-3 sm:mb-0 flex-col items-start justify-center gap-2">
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">رقم اللوحة:</span>
              <p>{plateNumId}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">تاريخ البداية:</span>
              <p>{startDate}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">تاريخ الانتهاء:</span>
              <p>{finishDate}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">القيمة الحالية:</span>
              <p>{currentValue}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium"> عدد المزايدين:</span>
              <p>{biddersNum}</p>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center gap-2">
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">القيمة الافتتاحية:</span>
              <p>{openingValue}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">وقت البداية:</span>
              <p>{startDate}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium">وقت الانتهاء:</span>
              <p>{finishDate}</p>
            </div>
            <div className="flex items-center justify-center gap-1">
              <GoDotFill />
              <span className="font-medium"> أقل عدد مزايدين :</span>
              <p>{LowestBidValue}</p>
            </div>
          </div>
        </div>

        <div className="border-[3px] m-10 p-5  border-black rounded-md grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center ">
        {biddersData.length<1 ?<p className="text-red-400"> لا يوجد مزايدين</p>:
          isEmpty?
          <p 
          className="text-sm text-gray-700 cursor-pointer relative underline"
          >{biddersData}</p>:
          biddersData.map((item, index) => (
            <div
              key={index}
              ref={detailRef}
              onClick={() => setDetail(index)}
              className="text-sm text-gray-700 cursor-pointer relative underline"
            >
              {item.firstName+' '+item.lastName}

              {Detail === index && (
                <div
                  className="absolute -left-10 top-5 mt-2 w-56 rounded-md shadow-xl z-10"
                  style={{
                    background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
                  }}
                >
                  <div className="absolute top-[-8px] right-[50%] transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-[#fbf7f7]"></div>
                  <div className="py-3 px-6 flex items-start justify-center flex-col">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <GoDotFill />
                      <span className="font-medium"> اسم المستخدم:</span>
                      <p>                             {item.firstName +' '+item.lastName}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <GoDotFill />
                      <span className="font-medium"> الرقم الوطني:</span>
                      <p> {item.nationalId}</p>
                    </div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <GoDotFill />
                      <span className="font-medium"> رقم الهاتف:</span>
                      <p> {item.gsm}</p>
                    </div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <GoDotFill />
                      <span className="font-medium"> رمز المركبة:</span>
                      <p> {item.vehicleNumber}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {loading && <Loading />}
      <SSEComponent/>
    </div>
  );
};

export default AnnouncemetDetails;
