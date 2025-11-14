import { useState, useEffect } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, ArcElement, Tooltip, Legend, PointElement, LineElement } from 'chart.js';
import bmwlogo from '../../Assets/bmw-logo.png'
import bmw from '../../Assets/bmw.png'
import auctionsSvg from '../../Assets/auctions.svg'
import users from '../../Assets/users.svg'
import plates from '../../Assets/plates.svg'
import timesvg from '../../Assets/time.svg'
import dot from '../../Assets/dot.svg'
import arrow from '../../Assets/arrow.svg'
import test from '../../Assets/test.svg'
import { Axios } from '../../Api/Axios';
import Cookie from 'cookie-universal'
import { useNavigate } from 'react-router-dom';
import Loading from '../loading/Loading';
import CountdownTimer from '../../helpers/CountdownTimer';
import SSEComponent from '../../webSocket/WebSocket';
import { BASE_URL } from '../../Api/Api';
import { useSoketAuctionContext } from '../../utils/SoketContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  ArcElement,
  Tooltip,
  Legend,
  PointElement,
  LineElement
);

function ControlePanel() {
  // const [activeUsers, setactiveUsers] = useState()
  const [usersnum, setusers] = useState()
  // const [salesAuctions, setsalesAuctions] = useState()
  const [auctions, setauctions] = useState()
  const [lineData, setLineData] = useState({ labels: [], datasets: [] }); 
  const [BarData, setBarData] = useState({ labels: [], datasets: [] }); 
  const [selectedValue, setSelectedValue] = useState(2);        
  const [durationSeconds,setDurationSeconds]=useState()
  const [loading,setLoading]=useState(false)
  const [interval, setInterval] = useState(''); 
  const [clientFirstName,setClientFisrtName]=useState('')
  const [clientLastName,setClientLasttName]=useState('')
  const [diff,setDiff]=useState('')
  const [isEmpty,setIsEmpty]=useState(true)
  const [winnerName,setWinnerName]=useState('') 
  const [winnerId,setWinnerId]=useState('')
  const [categories, setCategories] = useState([])

  const [imageManefacureSrc, setImageManefacureSrc] = useState(null);
  const [imagePreviewManefacure, setImagePreviewManefacure] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [imagePreview, setImagePreview] = useState(false);
  const [openValue,setOpenValue]=useState()         
  const [currentValue,setCurrentValue]=useState()
  const [biddersCount,setBiddersCount]=useState()
  const [category,setcategory]=useState('')
  const [manufacturer,setmanufacturer]=useState('')
  const [model,setmodel]=useState('')
  const [fuelType,setfuelType]=useState('')
  const [year,setyear]=useState('')
  const [chassis,setchassis]=useState('')
  const [engine,setengine]=useState('')
  const [cylinders,setcylinders]=useState('')
  const [insuranceValue,setinsuranceValue]=useState('')
  const [startDate,setstartDate]=useState('')
  const [endDate,setendDate]=useState('')
  const [status,setstatus]=useState('')
  const [type,setType]=useState()
  const [activeUsers,setActiveUsers]=useState('')
  const [auctionsNum,setAuctionsNum]=useState('')
  const [salesAuctions,setSalesAuctions]=useState('')
  
  const cookie = Cookie();
  const nav = useNavigate();
  const {soketAuctionConData}=useSoketAuctionContext()
  

  console.log(isEmpty)

  useEffect(() => {
    Axios.get(`/api/categories?is_pagination=0&size=6`)
      .then((data) => { 
        const fetchedCategories = data.data.data;
        setCategories(fetchedCategories) 
        if (fetchedCategories.length > 0) {
          setSelectedValue(fetchedCategories[0].id);
          ChartsData(fetchedCategories[0].id);
        }
      })
      .catch((err) => console.log(err))
  }, [])

  useEffect(() => {
    setLoading(true);
    if(Object.keys(soketAuctionConData).length>0){
          setBiddersCount(soketAuctionConData.biddersCount);
          setCurrentValue(soketAuctionConData.currentValue);
          setDurationSeconds(soketAuctionConData.durationSeconds);
          setOpenValue(soketAuctionConData.openValue);
          setClientFisrtName(soketAuctionConData.clientName);
          setDiff(soketAuctionConData.diff);
          setWinnerName(soketAuctionConData.winnerName)
          setWinnerId(soketAuctionConData.winnerId)
          setInterval(soketAuctionConData.interval)
          setType(soketAuctionConData.type)
          const res = Axios.get(`/api/auctions/live/details`)
          .then((data) => {
            if(data.data.data){
              setImageSrc(BASE_URL + data.data.data.medias[0])
              setImageManefacureSrc(BASE_URL + data.data.data.manufacturer?.media)
              setcategory(data.data.data.category?.name)
              setmanufacturer(data.data.data.manufacturer?.name)
              setmodel(data.data.data.model)
              setyear(data.data.data.year)
            }
          })
          setLoading(false);
          if(type === 0){
            setIsEmpty(true)
          }else if(type === 3){
            const res = Axios.get(`/api/auctions/live/details`)
          .then((data) => {
            if(data.data.data){
              setImageSrc(BASE_URL + data.data.data.medias[0])
              setImageManefacureSrc(BASE_URL + data.data.data.manufacturer?.media)
              setcategory(data.data.data.category?.name)
              setmanufacturer(data.data.data.manufacturer?.name)
              setmodel(data.data.data.model)
              setyear(data.data.data.year)
            }
            setIsEmpty(false) /* to check */

          })
          }
          else{
            setIsEmpty(false)
          }
    }else{
      const res = Axios.get(`/api/auctions/live/details`)
        .then((data) => {
          if(data.data.data==null){
            setIsEmpty(true)
          }else{
            setcategory(data.data.data.category?.name)
            setmanufacturer(data.data.data.manufacturer?.name)
            setmodel(data.data.data.model)
            setyear(data.data.data.year)
            setchassis(data.data.data.chassis)
            setengine(data.data.data.engine)
            setfuelType(data.data.data.fuel)
            setinsuranceValue(data.data.data.insuranceValue)
            setOpenValue(data.data.data.openValue)
            setCurrentValue(data.data.data.currentValue)
            setstartDate(data.data.data.openedDate)
            setBiddersCount(data.data.data.biddersCount)
            setImageSrc(BASE_URL + data.data.data.medias[0])
            setImageManefacureSrc(BASE_URL + data.data.data.manufacturer?.media)
            setstatus(data.data.data.status)
            setcylinders(data.data.data.cylinders)
            setDurationSeconds(data.data.data.duration)
            const endDate =data.data.data.closedDate;
            if (endDate) {
              const interval = convertToSeconds(endDate);
              setInterval(interval);
            }
            setLoading(false);
            setIsEmpty(false)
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
        .finally(() =>{
           setLoading(false)
          });
    }
  }, [soketAuctionConData]);


  function convertToSeconds(dateTime) {
       
    const givenDate = new Date(dateTime.replace(' ', 'T')); 
  

    const now = new Date();
    
  
    const timeLeftInSeconds = Math.floor((givenDate - now) / 1000);
    

    return timeLeftInSeconds > 0 ? timeLeftInSeconds : 0;
  }



  useEffect(() => {
    const fetchImage = async () => {
      if (imageSrc) {
        try {
          const response = await Axios.get(imageSrc, {
            responseType: 'blob', //
          });
  
          const imageObjectURL = URL.createObjectURL(response.data);
          setImagePreview(imageObjectURL);
        } catch (error) {
          console.error('Error fetching image:', error);
        }
      }
    };

    fetchImage();
  }, [imageSrc]);

  useEffect(() => {
    const fetchImagee = async () => {
      if (imageManefacureSrc) {
        try {
          const response = await Axios.get(imageManefacureSrc, {
            responseType: 'blob', //
          });
  
          const imageObjectURL = URL.createObjectURL(response.data);
          setImagePreviewManefacure(imageObjectURL);
        } catch (error) {
          console.error('Error fetching image:', error);
        }
      }
    };

    fetchImagee();
  }, [imageManefacureSrc]);



  ChartJS.defaults.font.family = "'Cairo', sans-serif";

  useEffect(() => {
    try {
      const res = Axios.get(`/api/dashboard/cards`)
        .then((data) => {
          setusers(data.data.data.users);
          setActiveUsers(data.data.data.activeUsers);
          setAuctionsNum(data.data.data.auctions);
          setSalesAuctions(data.data.data.salesAuctions);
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
        });
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    try {
      const res = Axios.get(`/api/dashboard/daily_sales`)
        .then((data) => {
          const salesData = data.data.data;
          const labels = salesData.map((item) => item.day);
          const sales = salesData.map((item) => item.value);
          setBarData({
            labels: labels,
            datasets: [
              {
                label: "إجمالي المبيعات",
                data: sales,
                backgroundColor: "#cfcfcf",
                borderColor: "#4A4A4A",
                borderWidth: 1,
              },
            ],
          });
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
        });

    } catch (err) {
      console.log(err);
    }
  }, []);

  function ChartsData(value) {
    try {
      Axios.get(`/api/dashboard/category/${value}/daily_sales`)
        .then((response) => {
          const salesData = response.data.data;
          const labels = salesData.map((item) => item.day);
          const sales = salesData.map((item) => item.value);
          setLineData({
            labels: labels,
            datasets: [
              {
                label: "إجمالي المبيعات",
                data: sales,
                borderColor: "black",
                borderWidth: 2,
                fill: false,
                tension: 0.4,
              },
            ],
          });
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
        });
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    ChartsData(selectedValue);
  }, []);

  const handleSelectChange = (event) => {
    const value = event.target.value;
    setSelectedValue(value);
    ChartsData(value);
  };

  // console.log(interval)
  // console.log(durationSeconds)


  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 p-8">
        {/* Auction Section */}
        <div className="col-span-6 bg-white rounded-lg shadow p-6 h-auto sm:h-auto w-full">
  <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
    <h2 className="text-xl font-bold">المزاد المفتوح</h2>
    {!isEmpty && (
      <div className="flex items-center space-x-2">
        <img src={dot} alt="dot" className="w-4 h-4" />
        <span className="text-red-600 text-sm sm:text-base">مباشر</span>
      </div>
    )}
  </div>

  {isEmpty && (
    <p className="text-lg font-bold text-red-600">لا يوجد مزاد مفتوح حاليا</p>
  )}

  {!isEmpty && (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 ">
   
      
      <div className="w-full sm:w-auto flex flex-col justify-center">
        <img src={imagePreviewManefacure} alt="logo" className="w-16 sm:w-20 object-contain" />
       
      </div>

      {/* Images */}
      <div className="w-full sm:w-1/2 flex justify-center">
        <img src={imagePreview} alt="bmw" className="w-full max-w-[200px] object-contain" />
      </div>
      <div className="w-full sm:w-auto flex justify-center sm:justify-start">
      <div className="flex flex-col items-center w-[7rem] h-[7rem]">
      {durationSeconds && interval && <CountdownTimer apiTimeInSeconds={durationSeconds} finishtime={interval} width='7rem' height='7rem' />}
      </div>
      </div>
    </div>
  )}

{!isEmpty && <div className='flex items-center gap-4 mb-3'>
        <h3 className='text-md text-[#297EFF] font-semibold'>{model}</h3>
        <h3 className='text-md'>{year}</h3>
        </div>}

{!isEmpty && (
  <div className="mb-2 text-lg flex flex-col sm:flex-row flex-wrap lg:flex-nowrap gap-2 justify-between items-center">
    <h3 className="flex items-center">
      عدد المزايدين: <span className=" ml-1">{biddersCount}</span>
    </h3>
    <h3 className="flex items-center">
      فئة: <span className=" ml-1">{category}</span>
    </h3>
    <h3 className="flex items-center">
      طراز: <span className=" ml-1">{model}</span>
    </h3>
    <h3 className="flex items-center">
      الصانع: <span className=" ml-1">{manufacturer}</span>
    </h3>
    {/* <h3 className="flex items-center">
      رقم الشاسيه: <span className=" ml-1">{chassis}</span>
    </h3> */}
    {/* <h3 className="flex items-center">
      المحرك: <span className=" ml-1">{engine}</span>
    </h3> */}
    {/* <h3 className="flex items-center">
      الاسطوانات: <span className=" ml-1">{cylinders}</span>
    </h3> */}
    
  </div>
)}


  {!isEmpty && (
    <div className="grid grid-cols-2 gap-2 rounded-lg">
      <div className="px-5 py-2 bg-[#F3F3F3] rounded text-center">
        <p className="text-black text-sm">القيمة الحالية</p>
        <p className="font-bold text-[#297EFF]">{currentValue} ل.س</p>
      </div>
      <div className="px-5 py-2 bg-[#F3F3F3] rounded text-center">
        <p className="text-black text-sm">القيمة الإفتتاحية</p>
        <p className="font-bold text-[#297EFF]">{openValue} ل.س</p>
      </div>
    </div>
  )}

  <div className="flex items-center gap-1 my-4 justify-between">
    {Object.keys(soketAuctionConData).length > 0 && type === 1 && (
      <div className="flex items-center gap-1">
        <img src={dot} alt="dot" className="w-4 h-4" />
        <p className="mt-2 text-sm text-right text-black">
          أضاف
          <span className="underline cursor-pointer">
            {clientFirstName} {clientLastName}
          </span>
        </p>
        <img src={arrow} alt="arrow" className="w-4 h-4" />
        <p className="mt-2 text-sm text-right text-black">{diff}%</p>
      </div>
    )}
  </div>
</div>


        {/* Sales Summary */}
        <div
          className="col-span-6 bg-white rounded-lg shadow p-4"
          style={{ height: "400px", width: "100%" }}
        >
          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-bold">إجمالي المبيعات</h2>
          </div>
          <div style={{ height: "calc(100% - 60px)", width: "100%" }}>
            <Bar
              data={{
                ...BarData,
                datasets: [
                  {
                    ...BarData.datasets[0],
                    backgroundColor: "#4A4A4A",
                    barThickness: 20,
                    borderSkipped: "bottom",
                    borderRadius: {
                      topLeft: 10,
                      topRight: 10,
                    },
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  x: {
                    grid: {
                      display: false,
                    },
                    ticks: {
                      font: {
                        family: "Cairo",
                      },
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: "#E0E0E0",
                      borderDash: [2, 2],
                      drawBorder: false,
                      drawTicks: false,
                      z: -1,
                    },
                    ticks: {
                      font: {
                        family: "Cairo",
                      },
                    },
                  },
                },
                plugins: {
                  legend: {
                    display: false,
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Private Boards Line Chart */}
        <div
          className="col-span-6 bg-white rounded-lg shadow p-6"
          style={{ height: "400px", width: "100%" }}
        >
          <div className="flex justify-between mb-2 mx-4">
            <div className="flex items-center gap-4">
              <select
                className="text-xl font-semibold border-transparent rounded p-2 bg-transparent"
                value={selectedValue}
                onChange={handleSelectChange}
              >
              {/* <option value="2">سيارات الدفع الرباعي </option> */}
              {categories.map((item, index) => (
                 <option key={index} value={item.id}>
                    {item.nameAr}
                 </option>
              ))}
              </select>
            </div>
            {/* <div className="flex items-center gap-1">
              <img src={test} alt="test" />
            </div> */}
          </div>
          <div style={{ height: "calc(100% - 40px)", width: "100%" }}>
            <Line
              data={lineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                  x: {
                    grid: {
                      display: false,
                    },
                  },
                },
                plugins: {
                  legend: {
                    display: false,
                  },
                },
                elements: {
                  line: {
                    tension: 0.4,
                  },
                },
              }}
            />
          </div>
        </div>

        {/* User, Board, Auction Cards */}
        <div className="col-span-6 grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center justify-center border border-gray-200">
            <img src={users} alt="user" className="w-16 h-16 mb-2" />
            <p className="text-lg font-semibold text-black mt-2">المستخدمين</p>
            <h3 className="text-xl font-bold text-gray-500 mt-1">{usersnum}</h3>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center justify-center border border-gray-200">
            <img src={plates} alt="board" className="w-16 h-16 mb-2" />
            <p className="text-lg font-semibold text-black mt-2">المستخدمين الفاعلين</p>
            <h3 className="text-xl font-bold text-gray-500 mt-1">
              {activeUsers}
            </h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center justify-center border border-gray-200">
            <img src={auctionsSvg} alt="auction" className="w-16 h-16 mb-2" />
            <p className="text-lg font-semibold text-black mt-2">المزادات</p>
            <h3 className="text-xl font-bold text-gray-500 mt-1">{auctionsNum}</h3>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center justify-center border border-gray-200">
            <img src={timesvg} alt="price" className="w-18 h-18 mb-2" />
            <p className="text-lg font-semibold text-black mt-2">المبيعات</p>
            <h3 className="text-xl font-bold text-gray-500 mt-1">{salesAuctions}</h3>
          </div>
        </div>
      </div>

    {loading && <Loading/>}
    <SSEComponent/>
    </>
  );
}

export default ControlePanel;
