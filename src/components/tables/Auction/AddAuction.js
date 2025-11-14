import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import save from "../../../Assets/save.svg";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import InputMask from "react-input-mask";

function AddAuction({ setisAddAuction, setDoneAdd }) {
  const [plateNumId, setplateNumId] = useState("");
  const [plateNums, setplateNums] = useState([]);
  const [openingValue, setopeningValue] = useState("");
  const [startDate, setstartDate] = useState("");
  // const [finishDate, setfinishDate] = useState("");
  const [VehicleType, setVehicleType] = useState([]);
  const [VehicleTypeId, setVehicleTypeId] = useState();
  const [LowestBidValue, setLowestBidValue] = useState("");
  const [startTime, setstartTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [accept, setaccept] = useState(false);
  const [duration, setDuration] = useState("");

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

  useEffect(() => {
    setLoading(true);
    Axios.get("/api/vehicleType")
      .then((data) => setVehicleType(data.data.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const isFormValid =
    plateNumId &&
    startDate &&
    // finishDate &&
    startTime &&
    openingValue &&
    LowestBidValue;

  const convertToSeconds = (timeString) => {
    const [hours, minutes, seconds] = timeString.split(":").map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  };

  const [isAuctionAdded, setIsAuctionAdded] = useState(false);

async function HandelAddAuction(e) {
  e.preventDefault();
  if (isAuctionAdded) return; 
  setIsAuctionAdded(true);
  setaccept(true);
  const formattedStartDate = `${startDate} ${startTime}`;
  const totalSeconds = convertToSeconds(duration);

  try {
    if (
      LowestBidValue > 1 &&
      LowestBidValue !== "" &&
      openingValue !== "" &&
      openingValue > 0 &&
      plateNumId !== ""
    ) {
      setLoading(true);
      const formData = new FormData();
      formData.append("plate", plateNumId);
      formData.append("startDate", formattedStartDate);
      formData.append("openValue", openingValue);
      formData.append("minBiddersCount", LowestBidValue);
      formData.append("intervalSeconds", totalSeconds);

      const res = await Axios.post(`/api/auctions`, formData);
      setLoading(false);
      
      if (res.status === 200) {
        if (res.data.status === 200) {
          notify(res.data.message);
        } else {
          errorNotify(res.data.message);
        }
      }

      setTimeout(() => {
        setisAddAuction(false);
        setDoneAdd((prev) => !prev);
        setIsAuctionAdded(false); 
      }, 1500);
    }
  } catch (err) {
    console.log(err);
    setLoading(false);
    CatcherrorNotify();
    setTimeout(() => {
      setisAddAuction(false);
      setIsAuctionAdded(false); 
    }, 1500);
  }
}


  useEffect(() => {
    if (VehicleTypeId) {
      HandelGetPlateNums();
    }
  }, [VehicleTypeId]);

  const HandelGetPlateNums = () => {
    Axios.get(`/api/plates/auctions?type=${VehicleTypeId}`)
      .then((data) => setplateNums(data.data.data))
      .catch((err) => console.log(err));
  };

  const veiclheShow = VehicleType.map((item, index) => (
    <option key={index} value={item.id}>
      {item.nameEn}
    </option>
  ));
  // const platesNumberShow = plateNums.map((item, index) => <option key={index} value={item.id}>{item.plateNumber}</option>)
  const isDisabled = !VehicleTypeId;

  // Filter options based on the search query
  const filteredOptions = plateNums.filter((option) =>
    option.plateNumber.includes(searchQuery)
  );

  // Toggle dropdown open/close state
  const toggleDropdown = () => {
    if (!isDisabled) {
      setIsOpen(!isOpen);
    }
  };

  // Handle selecting an option
  const handleSelectOption = (option) => {
    setSelectedOption(option.plateNumber);
    setIsOpen(false);
    setplateNumId(option.id);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div
        className="mx-5 p-6 rounded-lg shadow-lg w-[45rem] relative"
        style={{
          background: "linear-gradient(to bottom, #F3F3F3, #E1E1E1)",
        }}
      >
        <div className="px-10">
          <h2 className="text-xl font-bold mb-2 mt-6">اضافة مزاد</h2>
          <div className="border w-full border-gray-300"></div>
        </div>
        <form>
          <div className="flex flex-col sm:flex-row items-center justify-between px-10 h-[25rem] overflow-y-scroll sm:overflow-auto">
            <div className="w-[18rem] sm:w-[15rem] md:w-[18rem]">
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">
                  نوع المركبة{" "}
                </label>
                <select
                  className="w-full h-11 border-2 border-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                  value={VehicleTypeId}
                  onChange={(e) => setVehicleTypeId(e.target.value)}
                  required
                >
                  <option value="" disabled selected>
                    اختر نوع المركبة
                  </option>
                  {veiclheShow}
                </select>
              </div>
              <div className="mb-4 ">
                <label className="block text-[#312F2F] font-bold mb-2">
                  القيمة الافتتاحية
                </label>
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
                <label className="block text-[#312F2F] font-bold mb-2">
                  تاريخ البداية
                </label>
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
                <label className="block text-[#312F2F] font-bold mb-2">
                  رقم اللوحة
                </label>

                <div className="relative ">
                  {/* Select Box */}
                  <div
                    className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 ${
                      isDisabled
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed border-gray-300"
                        : "bg-white border-black focus:ring-black"
                    }`}
                    onClick={toggleDropdown}
                  >
                    <span className="block ">
                      {selectedOption || "اختر رقم اللوحة"}
                    </span>
                  </div>

                  {/* Dropdown */}
                  {isOpen && (
                    <div className="absolute mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-10">
                      {/* Search input */}
                      <input
                        type="number"
                        className="w-full p-2 border-b border-gray-300 focus:outline-none bg-white"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />

                      {/* Options */}
                      <ul className="max-h-40 overflow-y-auto">
                        {filteredOptions.map((option, index) => (
                          <li
                            key={index}
                            value={option.id}
                            className={`p-2 cursor-pointer hover:bg-gray-100 ${
                              selectedOption === option.plateNumber
                                ? "bg-gray-200"
                                : ""
                            }`}
                            onClick={() => handleSelectOption(option)}
                          >
                            {option.plateNumber}
                          </li>
                        ))}

                        {/* If no options match */}
                        {filteredOptions.length === 0 && (
                          <li className="p-2 text-gray-500 bg-white">
                            No options found
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
                {plateNumId === "" && accept && (
                  <p className="text-sm mt-1 text-red-500">
                    رجاء اختيار رقم اللوحة{" "}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">
                  أقل عدد مزايدين
                </label>
                <input
                  value={LowestBidValue}
                  required
                  onChange={(e) => setLowestBidValue(e.target.value)}
                  type="text"
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 
                   border-black focus:ring-black
                  `}
                />
                {LowestBidValue <= 1 && accept && (
                  <p className="text-sm mt-1 text-red-500">
                    {" "}
                    أقل عدد مزايدين يجب أن بكون أكبر من 1
                  </p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-[#312F2F] font-bold mb-2">
                  وقت البداية
                </label>
                <input
                  value={startTime}
                  onChange={(e) => setstartTime(e.target.value)}
                  required
                  type="time"
                  className={`w-full border-2 rounded-md px-4 py-2 focus:outline-none focus:ring-2 border-black focus:ring-black`}
                />
              </div>
              <div className="mb-4 invisible">
                <label className="block text-[#312F2F] font-bold mb-2">
                  تاريخ الانتهاء{" "}
                </label>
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
            <div
              onClick={!isFormValid ? null : HandelAddAuction}
              className={`flex items-center cursor-pointer justify-center gap-1 bg-[#312F2F] w-full shadow-[#707070] md:w-[8rem] shadow-lg text-white py-2 rounded-lg font-bold hover:bg-gray-800 transition delay-200 ${
                !isFormValid ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <img src={save} alt="save" width={10} />
              <button type="button" disabled={!isFormValid}>
                حفظ
              </button>
            </div>
            <div
              onClick={() => setisAddAuction(false)}
              className="flex cursor-pointer items-center justify-center gap-1 shadow-lg shadow-[#707070] w-full md:w-[8rem] bg-[#C0BFBF] text-black py-2 rounded-lg font-bold hover:bg-gray-500 transition delay-200"
            >
              <IoMdClose />
              <button type="button">إلغاء</button>
            </div>
          </div>
        </form>
        <ToastContainer />
      </div>
      {loading && <Loading />}
    </div>
  );
}

export default AddAuction;
