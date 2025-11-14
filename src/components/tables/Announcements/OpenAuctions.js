import price from "../../../Assets/price.svg";
import timer from "../../../Assets/timer.svg";
import auctionsSvg from "../../../Assets/auctions.svg";
import users from "../../../Assets/users.svg";
import plates from "../../../Assets/plates.svg";
import timesvg from "../../../Assets/time.svg";
import logocar from "../../../Assets/carlogo.svg";
import test from "../../../Assets/test.svg";
import car1 from "../../../Assets/car.png";
import CountdownTimer from "../../../helpers/CountdownTimer";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { GoDotFill } from "react-icons/go";
import { IoMdClose } from "react-icons/io";
import OpenInformationAuction from "./OpenInformationAuction";
import { Axios } from "../../../Api/Axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../../Api/Api";
import Loading from "../../loading/Loading";
import { useSoketAuctionContext } from "../../../utils/SoketContext";
import Cookie from "cookie-universal";
import { useNavigate } from "react-router-dom";
import SSEComponent from "../../../webSocket/WebSocket";
import { CountdownCircleTimer } from "react-countdown-circle-timer";

const OpenAuctions = () => {
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [startDate, setstartDate] = useState("");
  const [startTime, setstartTime] = useState("");
  const [endDate, setendDate] = useState("");
  const [openValue, setOpenValue] = useState();
  const [currentValue, setCurrentValue] = useState();
  const [year, setyear] = useState("");
  const [manufacturer, setmanufacturer] = useState("");
  const [imageManefacureSrc, setImageManefacureSrc] = useState(null);
  const [imagePreviewManefacure, setImagePreviewManefacure] = useState(false);
  const [imageSrc, setImageSrc] = useState([]);
  const [imagePreview, setImagePreview] = useState([]);
  const [chassis, setchassis] = useState("");
  const [engine, setengine] = useState("");
  const [cylinders, setcylinders] = useState("");
  const [category, setcategory] = useState("");
  const [model, setmodel] = useState("");
  const [fuelType, setfuelType] = useState("");
  const [durationSeconds, setDurationSeconds] = useState();
  const [interval, setInterval] = useState("");
  const [bidders, setBidders] = useState([]);
  const [type, setType] = useState();

  const cookie = Cookie();
  const nav = useNavigate();

  const images = [
    {
      original: imagePreview,
      thumbnail: car1,
    },
    {
      original: imagePreview,
      thumbnail: car1,
    },
  ];

  const renderThumbInner = (item) => (
    <div>
      <img src={item.thumbnail} alt="" className="w-16 h-16" />
    </div>
  );

  const convertTo12HourTime = (time24) => {
    const [hours, minutes, seconds] = time24.split(":").map(Number);
    const hour12 = hours % 12 || 12;
    const amPm = hours >= 12 ? "PM" : "AM";
    return `${hour12}:${String(minutes).padStart(2, "0")} ${amPm}`;
  };

  function convertToSeconds(dateTime) {
    if (!dateTime) {
      console.error("Invalid dateTime:", dateTime);
      return 0;
    }
    const givenDate = new Date(dateTime.replace(" ", "T"));
    if (isNaN(givenDate.getTime())) {
      console.error("Invalid date conversion:", dateTime);
      return 0;
    }
    const now = new Date();
    const timeLeftInSeconds = Math.floor((givenDate - now) / 1000);
    return timeLeftInSeconds > 0 ? timeLeftInSeconds : 0;
  }

  const formatTime1 = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const { soketAuctionConData, setIsData, isData } = useSoketAuctionContext();

  useEffect(() => {
    const fetchDetails = async () => {
      await Axios.get(`/api/auctions/live/details`)
        .then((data) => {
          if (data.data.data == null) {
            setIsData(true);
          } else {
            setIsData(false); /* to check */
            setData(data.data.data);
            setOpenValue(data.data.data.openValue);
            setCurrentValue(data.data.data.currentValue);
            setstartDate(data.data.data.openedDate?.split(" ")[0]);
            setmanufacturer(data.data.data.manufacturer?.name);
            setyear(data.data.data.year);
            setImageManefacureSrc(
              BASE_URL + data.data.data.manufacturer?.media
            );
            setImageSrc(data.data.data.medias);
            setcylinders(data.data.data.cylinders);
            setfuelType(data.data.data.fuel);
            setengine(data.data.data.engine);
            setchassis(data.data.data.chassis);
            setcategory(data.data.data.category?.name);
            setmodel(data.data.data.model);
            setDurationSeconds(data.data.data.duration);
            const endDate = data.data.data.closedDate;
            if (endDate) {
              const interval = convertToSeconds(endDate);
              setInterval(interval);
            }
            const time24 = data.data.data.openedDate?.split(" ")[1];
            if (time24) {
              const time12 = convertTo12HourTime(time24);
              setstartTime(time12);
            }
          }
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
    };
    const fetchBidders = async () => {
      await Axios.get(`/api/auctions/live/bidders`).then((data) => {
        setBidders(data.data.data);
      });
    };
    setLoading(true);
    if (Object.keys(soketAuctionConData).length > 0) {
      setCurrentValue(soketAuctionConData.currentValue);
      setDurationSeconds(soketAuctionConData.durationSeconds);
      setOpenValue(soketAuctionConData.openValue);
      setInterval(soketAuctionConData.interval);
      setType(soketAuctionConData.type);
      // const res = Axios.get(`/api/auctions/live/details`)
      // .then((data) => {
      //   if(data.data.data){
      //     setImageSrc(data.data.data.medias)
      //     setImageManefacureSrc(BASE_URL + data.data.data.manufacturer?.media)
      //     setcategory(data.data.data.category?.name)
      //     setmanufacturer(data.data.data.manufacturer?.name)
      //     setmodel(data.data.data.model)
      //     setyear(data.data.data.year)
      //   }
      // })
      // Axios.get(`/api/auctions/live/bidders`)
      // .then((data) => {
      //   setBidders(data.data.data)
      // })
      setLoading(false);
      if (soketAuctionConData.type === 0) {
        console.log('type')
        setIsData(true);
      } else if (soketAuctionConData.type === 3) {
        fetchDetails();
        fetchBidders();
        //   const res = Axios.get(`/api/auctions/live/details`)
        // .then((data) => {
        //   if(data.data.data){
        //     setImageSrc(data.data.data.medias)
        //     setImageManefacureSrc(BASE_URL + data.data.data.manufacturer?.media)
        //     setcategory(data.data.data.category?.name)
        //     setmanufacturer(data.data.data.manufacturer?.name)
        //     setmodel(data.data.data.model)
        //     setyear(data.data.data.year)
        //     Axios.get(`/api/auctions/live/bidders`)
        //       .then((data) => {
        //         setBidders(data.data.data)
        //       })
        //   }
        //   setIsData(false)
        // })
      } else if (soketAuctionConData.type === 1) {
        fetchBidders();
        if (isData) {
          fetchDetails();
        }
      } else {
        // fetchDetails()
        // setIsEmpty(true)
      }
    } else {
      fetchDetails();
      fetchBidders();
    }
  }, [soketAuctionConData]);

  useEffect(() => {
    if (soketAuctionConData?.durationSeconds) {
      setDurationSeconds(soketAuctionConData.durationSeconds);
    }
  }, [soketAuctionConData?.durationSeconds]);

  useEffect(() => {
    // if (soketAuctionConData?.durationSeconds) {
    //   setDurationSeconds(soketAuctionConData.durationSeconds);
    // }
  }, [isData]);

  useEffect(() => {
    const fetchImage = async () => {
      if (imageManefacureSrc) {
        try {
          const response = await Axios.get(imageManefacureSrc, {
            responseType: "blob", //
          });

          const imageObjectURL = URL.createObjectURL(response.data);
          setImagePreviewManefacure(imageObjectURL);
        } catch (error) {
          console.error("Error fetching image:", error);
        }
      }
    };

    fetchImage();
  }, [imageManefacureSrc]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        if (imageSrc) {
          let sources = [];
          if (typeof imageSrc === "string") {
            sources = [imageSrc];
          } else if (Array.isArray(imageSrc)) {
            sources = imageSrc;
          }
          const imagePromises = sources.map(async (src) => {
            const response = await Axios.get(BASE_URL + src, {
              responseType: "blob",
            });
            const imageUrl = URL.createObjectURL(response.data);
            return { original: imageUrl, thumbnail: imageUrl };
          });

          const fetchedImages = await Promise.all(imagePromises);
          setImagePreview(fetchedImages);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };

    fetchImages();
  }, [imageSrc]);

  // console.log('int---', interval)
  // console.log('secc---', durationSeconds)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 p-8">
        {/* Auction Section */}
        <div className="col-span-6 bg-white flex items-center rounded-[3rem] shadow p-6 w-full">
          <div className="flex flex-col items-center gap-4 border-l-2 border-gray-800 flex-grow">
            <div className="flex flex-col items-center">
              <img src={price} alt="price" />
              <h3>سعر المزاد الحالي</h3>
            </div>
            <div className="flex flex-col items-center  w-[7rem] h-[7rem]">
              <h1 className="text-[#297EFF] font-semibold text-[2rem]">
                {currentValue}
              </h1>
              <h3> ل.س</h3>
            </div>
            <div className="flex flex-col items-center">
              <h1>السعر الافتتاحي:</h1>
              <h3>{openValue} ل.س</h3>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 flex-grow">
            <div className="flex flex-col items-center">
              <img src={timer} alt="timer" />
              <h3>الوقت المتبقي</h3>
            </div>
            <div className="flex flex-col items-center justify-center w-[7rem] h-[7rem]">
              {/* {durationSeconds && interval && <CountdownTimer apiTimeInSeconds={durationSeconds} finishtime={interval} width='7rem' height='7rem' />} */}
              {durationSeconds && durationSeconds !== 0 && (
                <CountdownCircleTimer
                  isPlaying
                  key={durationSeconds}
                  duration={durationSeconds} // Total duration in seconds
                  colors="#297EFF" // Blue circle color
                  strokeWidth={6} // Thickness of the circle
                  size={80} // Diameter of the circle
                  trailColor="#d5d5d5" // Background circle color297EFF
                >
                  {({ remainingTime }) => (
                    <div
                      style={{
                        fontSize: "14px", // Adjust font size here
                        fontWeight: "bold", // Optional: make text bold
                        color: "#383636", // Optional: change text color
                      }}
                    >
                      {formatTime1(remainingTime)}
                    </div>
                  )}
                </CountdownCircleTimer>
              )}
              {/* <CountdownTimer apiTimeInSeconds={2222} finishtime={55555} width='7rem' height='7rem' /> */}
            </div>
            <div className="flex flex-col items-center">
              <div className="lflex items-center gap-2">
                <h1>تاريخ بدء المزاد :</h1>
                <h3>
                  {" "}
                  {startDate} {startTime}{" "}
                </h3>
              </div>
              {/* <div className="lflex items-center gap-2">
              <h1>وقت بدء المزاد :</h1>
              <h3> {startTime} </h3>
              </div> */}
            </div>
          </div>
        </div>

        {/* Sales Summary */}
        <div
          className="col-span-6 bg-white rounded-[3rem] shadow p-4"
          style={{ height: "400px", width: "100%" }}
        >
          <div>
            <div className="flex items-center gap-5">
              <img
                src={imagePreviewManefacure}
                alt="logo"
                className="w-[4rem]"
              />
              <div className="flex flex-col items-start gap-1 pt-1">
                <h3 className="text-[#297EFF]">{manufacturer} </h3>
                <p>{year}</p>
              </div>
            </div>
            <div className="mt-8">
              <ImageGallery
                items={imagePreview}
                renderItem={(item) => (
                  <div className="relative w-[30rem] h-[15rem] overflow-hidden">
                    <img
                      src={item.original}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                renderThumbInner={renderThumbInner}
                showThumbnails={false}
                showFullscreenButton={false}
                showPlayButton={false}
              />
              {/* <img src={imagePreview}  className="w-[30rem]"/> */}
            </div>
          </div>
        </div>

        <div
          className="col-span-6 bg-[#fff] rounded-[3rem] shadow "
          style={{ height: "400px", width: "100%" }}
        >
          {/* <table className="w-full h-full bg-transparent rounded-[2rem]">
              <thead>
                <tr className="bg-transparent border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  
                  <th className="py-4 px-6 text-center text-black">اسم المزايد  </th>
                  <th className="py-4 px-6 text-center text-black">نسبة الزيادة</th>
                  <th className="py-4 px-6 text-center text-black">وقت الزيادة</th>
             
        
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm ">
                {bidders && bidders.map((item, index) =>
                   (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === bidders.length - 1
                          ? "border-transparent"
                          : "border-b-white"
                      } `}
                      
                    >
                      <td className="py-2 px-6 text-center">
                     {item.name}
                      </td>
                      <td className="py-2 px-6 text-center">
                      {item.bidValue}

                      </td>
                
                      <td className="py-2 px-6 text-center">
                       
                         {item.bidDate}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table> */}
          <div className="w-full h-full bg-transparent rounded-[2rem]">
            <table className="w-full bg-transparent rounded-[2rem] table-fixed">
              <thead>
                <tr className="bg-transparent border-b-2 border-[#fff] text-gray-600 text-sm leading-normal">
                  <th className="py-4 px-6 text-center text-black">
                    اسم المزايد
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    قيمة الزيادة
                  </th>
                  <th className="py-4 px-6 text-center text-black">
                    وقت الزيادة
                  </th>
                </tr>
              </thead>
            </table>
            <div className="overflow-y-auto max-h-[315px]">
              <table className="w-full bg-transparent table-fixed">
                <tbody className="text-gray-600 text-sm">
                  {bidders &&
                    bidders.map((item, index) => (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === bidders.length - 1
                            ? "border-transparent"
                            : "border-b-white"
                        }`}
                      >
                        <td className="py-2 px-6 text-center">{item.name}</td>
                        <td className="py-2 px-6 text-center">
                          {item.bidValue}
                        </td>
                        <td className="py-2 px-6 text-center">
                          {item.bidDate}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-span-6 bg-white flex items-center rounded-[3rem] shadow  w-full">
          <OpenInformationAuction
            chassis={chassis}
            engine={engine}
            cylinders={cylinders}
            category={category}
            model={model}
            fuelType={fuelType}
            year={year}
            manufacturer={manufacturer}
          />
        </div>
      </div>

      {loading && <Loading />}
      <SSEComponent />
    </>
  );
};

export default OpenAuctions;
