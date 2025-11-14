import { useEffect, useState } from 'react'
import { Axios } from '../../../Api/Axios'
import Loading from '../../loading/Loading'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookie from 'cookie-universal'
import { useNavigate } from 'react-router-dom'


// Fix for broken default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
})

// Component to handle map clicks and dynamically update the marker
function LocationMarker({ location, setLocation, fetchAddress }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      setLocation({ lat, lng })
      fetchAddress(lat, lng)
    }
  })

  return location ? (
    <Marker position={location}>
      <Popup>
        Latitude: {location.lat.toFixed(4)}, Longitude:{' '}
        {location.lng.toFixed(4)}
      </Popup>
    </Marker>
  ) : null
}

function EditLocation({ selectedId, setIsEditLocation, setDoneEdit,ReadEditLocation }) {
  const [nameAr, setNameAr] = useState('')
  const [nameEn, setNameEn] = useState('')
  const [addAr, setAddAr] = useState('')
  const [addEn, setAddEn] = useState('')
  const [loading, setLoading] = useState(false)
  const [location, setLocation] = useState(null)

  const nav = useNavigate()


  const cookie = Cookie()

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
    setLoading(true)
    Axios.get(`/api/locations/${selectedId}`)
      .then((response) => {
        const data = response.data.data
        setNameAr(data.nameAr)
        setNameEn(data.nameEn)
        setAddAr(data.addressAr)
        setAddEn(data.addressEn)
        if (data.latitude && data.longitude) {
          setLocation({ lat: data.latitude, lng: data.longitude })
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
      .finally(() => setLoading(false))
  }, [selectedId])

  const fetchAddress = async (lat, lng) => {
    try {
      const responseEn = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en`
      )
      const dataEn = await responseEn.json()
      setAddEn(dataEn.display_name || 'Address not found')

      const responseAr = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=ar`
      )
      const dataAr = await responseAr.json()
      setAddAr(dataAr.display_name || 'العنوان غير متوفر')
    } catch (error) {
      console.error('Error fetching address:', error)
    }
  }

  const handleEditLocation = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('nameAr', nameAr)
      formData.append('nameEn', nameEn)
      formData.append('addressEn', addEn)
      formData.append('addressAr', addAr)
      if (location) {
        formData.append('latitude', location.lat)
        formData.append('longitude', location.lng)
      }
      const res=await Axios.post(`/api/locations`, formData)
    setLoading(false)

      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setDoneEdit((prev) => !prev)
      setIsEditLocation(false)
    }, 1500); 
      
    } catch (err) {
      console.error('Error saving location:', err)
      setLoading(false)
      CatcherrorNotify()
      setTimeout(() => {
        setIsEditLocation(false)
      }, 1500); 
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = nameAr && nameEn && addAr

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50'>
      <div className='bg-white p-6 rounded-lg shadow-lg w-[45rem] relative max-h-[90vh] flex flex-col'>
        {/* Header */}
        <div className='sticky top-0 bg-white z-10 pb-3'>
          <h2 className='text-xl font-bold text-right mb-6 text-[#297EFF]'>
            إضافة موقع
          </h2>
          <hr />
        </div>

        {/* Scrollable Content */}
        <div className='overflow-y-auto flex-1 mt-3 mb-3'>
          <div className='flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-6'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                اسم الموقع -عربي
              </label>
              <input
                type='text'
                className='w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500'
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                اسم الموقع -انكليزي
              </label>
              <input
                type='text'
                className='w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500'
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
              />
            </div>

            <div className='col-span-2'>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                اختر موقع المزاد
              </label>
              <div className='border border-gray-300 rounded-lg overflow-hidden'>
                {location && (
                  <MapContainer
                    center={[location.lat.toFixed(4), location.lng.toFixed(4)]}
                    zoom={13}
                    style={{ height: '300px', width: '100%' }}
                  >
                    <TileLayer
                      url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {/* Marker for previous location and dynamic updates */}
                    <LocationMarker
                      location={location}
                      setLocation={setLocation}
                      fetchAddress={fetchAddress}
                    />
                  </MapContainer>
                )}
                {location && (
                  <div
                    style={{
                      marginTop: '10px',
                      padding: '10px',
                      background: '#f9f9f9',
                      borderRadius: '5px'
                    }}
                  >
                    <p>
                      <strong>الموقع المختار :</strong>
                    </p>
                    <p>خط العرض: {location.lat.toFixed(4)}</p>
                    <p>خط الطول: {location.lng.toFixed(4)}</p>
                    <p>العنوان عربي: {addAr}</p>
                    <p>العنوان انجليزي: {addEn}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center px-2 justify-end gap-3">
        <div
                onClick={()=>setIsEditLocation(false)}
                className="px-9 py-2 cursor-pointer border border-black text-black rounded-lg bg-white"
              >
                <button type="button">إلغاء</button>
              </div>
            {ReadEditLocation ? <div  className={`px-9 py-2 border bg-[#bccfed] border-gray-400 text-white cursor-pointer rounded-lg`}>
              <button className={`cursor-not-allowed`} type="button">حفظ</button>
            </div>:<div onClick={!isFormValid ? null :handleEditLocation} className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white cursor-pointer rounded-lg ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <button className={`cursor-pointer`} disabled={!isFormValid} type="button">حفظ</button>
            </div>}
            </div>
      </div>
      {loading && <Loading />}
      <ToastContainer />

    </div>
  )
}

export default EditLocation
