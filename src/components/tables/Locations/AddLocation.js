import { useEffect, useState } from "react";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Fix for broken default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function AddLocation({ setIsAddLocation, setDoneAdd }) {
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [addAr, setAddAr] = useState("");
  const [addEn, setAddEn] = useState("test");
  const [address, setAddress] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState([33.5138, 36.2765]); /* Syria */
  const [location, setLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);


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

  function LocationMarker({ setLocation, fetchAddress }) {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setLocation({ lat, lng });
        fetchAddress(lat, lng); // Fetch address based on coordinates
      },
    });
  
    
    return selectedLocation ? (
      <Marker position={selectedLocation}>
        <Popup>
          Latitude: {selectedLocation[0].toFixed(4)}, Longitude: {selectedLocation[1].toFixed(4)}
          <br />
          Address: {address || "Fetching..."}
        </Popup>
      </Marker>
    ) : null;
  }


 

  const fetchAddress = async (lat, lng) => {
    try {
      // Fetch English address
      const responseEn = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en`
      );
      const dataEn = await responseEn.json();
      setAddEn(dataEn.display_name || "Address not found");
  
      // Fetch Arabic address
      const responseAr = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=ar`
      );
      const dataAr = await responseAr.json();
      setAddAr(dataAr.display_name || "العنوان غير متوفر");
      // Optionally set the full address for display
      setAddEn(dataEn.display_name || "Address not found");
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };
  


  async function HandelAddLocation(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("nameAr", nameAr);
      formData.append("nameEn", nameEn);
      formData.append("addressEn", addEn);
      formData.append("addressAr", addAr);
      if (location) {
        formData.append("latitude", location.lat);
        formData.append("longitude", location.lng);
      }
      const res = await Axios.post(`/api/locations`, formData);
      setLoading(false);
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setIsAddLocation(false);
        setDoneAdd((prev) => !prev);
      }, 1500);  

    } catch (err) {
      console.log(err);
      setLoading(false);
    
      CatcherrorNotify()
      setTimeout(() => {
        setIsAddLocation(false);
      }, 1500);   
    }
  }
  

  const announcementShow = announcements.map((item, index) => (
    <option key={index} value={item.id}>
      {item.name}
    </option>
  ));
  const isFormValid = nameAr&&nameEn&&addAr;





  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-[45rem] relative max-h-[90vh] flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 pb-3">
        <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">إضافة موقع</h2>
        <hr />
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto flex-1 mt-3 mb-3">
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم الموقع -عربي</label>
            <input
              type="text"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم الموقع -انكليزي</label>
            <input
              type="text"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
            />
          </div>
      

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">اختر موقع المزاد</label>
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              {/* <MapInput onLocationSelect={handleLocationSelect} /> */}
              <div>
      <MapContainer
       center={userLocation} // Initial center of the map
       zoom={13}
       style={{ height: "300px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <LocationMarker setLocation={setLocation} fetchAddress={fetchAddress} />
        {location && (
          <Marker position={location}>
            <Popup>
              Latitude: {location.lat.toFixed(4)}, Longitude: {location.lng.toFixed(4)}
            </Popup>
          </Marker>
        )}
      </MapContainer>
      {location && (
        <div style={{ marginTop: "10px", padding: "10px", background: "#f9f9f9", borderRadius: "5px" }}>
          <p><strong>الموقع المختار :</strong></p>
          <p>خط العرض: {location.lat.toFixed(4)}</p>
          <p>خط الطول: {location.lng.toFixed(4)}</p>
          {(addAr && addEn) ? (
            <div>
              <p>العنوان عربي: {addAr}</p>
              <p>العنوان انجليزي: {addEn}</p>
            </div>
          ) : (
            <p> يتم تحديد العنوان...</p>
          )}
        </div>
      )}
    </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 bg-white z-10 flex gap-1 flex-row-reverse mt-6 pt-3">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setIsAddLocation(false)}
        >
          إلغاء
        </button>
        <div
          onClick={!isFormValid ? null : HandelAddLocation}
          className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg ${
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

export default AddLocation;
