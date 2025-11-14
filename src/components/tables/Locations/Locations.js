import { useContext, useEffect, useState } from 'react'
import Paginate from '../../../pagination/Paginate'
import { Axios } from '../../../Api/Axios'
import Loading from '../../loading/Loading'
import { useNavigate } from 'react-router-dom'
import Cookie from 'cookie-universal'
import { Perm } from '../../../utils/PermissionsContext'
import AddLocation from './AddLocation'
import EditLocation from './EditLocation'
import { FaPencil, FaPlus } from 'react-icons/fa6'
import { LuTrash2 } from 'react-icons/lu'
import DeleteLocation from './DeleteLocation'
import DeleteAnnouncement from './DeleteAnnouncement'
import AddAnnounce from '../Announcements/AddAnnounce'
import AddTable from './AddTable'
import EditAnnounce from '../Announcements/EditAnnounce'

const Locations = () => {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('announcement')
  const [isDelete, setIsDelete] = useState(false)
  const [Data, setData] = useState([])
  const [AnnounceData, setAnnounceData] = useState([])
  const [limit, setlimit] = useState(8)
  const [page, setpage] = useState(0)
  const [total, setTotal] = useState(0)
  const [isAddLocation, setIsAddLocation] = useState(false)
  const [isAddAnnouncement, setIsAddAnnouncement] = useState(false)
  const [isEditAnnouncement, setIsEditAnnouncement] = useState(false)
  const [isEditLocation, setIsEditLocation] = useState(false)
  const [doneAdd, setDoneAdd] = useState(false)
  const [doneEdit, setDoneEdit] = useState(false)
  const [doneDelete, setDoneDelete] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const [permissions, setPermissions] = useState([])
  const [EditRole, setEditRole] = useState(false)
  const [ReadEditLocation, setReadEditLocation] = useState(false)
  const [ReadEditAnnounce, setReadEditAnnounce] = useState(false)
  const [isAddTable, setIsAddTable] = useState(false)

  const nav = useNavigate()
  const { permission } = useContext(Perm)

  useEffect(() => {
    setPermissions(permission);
  }, [permission]);

  const cookie = Cookie()
  const isSuperAdmin = cookie.get('isSuperAdmin')

  // Mock data for locations
  const mockLocations = [
    { id: 1, nameAr: "الشارقة", nameEn: "Sharjah", addressAr: "شارع الجامعة", addressEn: "University Street" },
    { id: 2, nameAr: "دبي", nameEn: "Dubai", addressAr: " Sheikh Zayed Road", addressEn: "Sheikh Zayed Road" },
    { id: 3, nameAr: "أبوظبي", nameEn: "Abu Dhabi", addressAr: "Corniche Road", addressEn: "Corniche Road" },
    { id: 4, nameAr: "عجمان", nameEn: "Ajman", addressAr: "City Center", addressEn: "City Center" },
    { id: 5, nameAr: "رأس الخيمة", nameEn: "Ras Al Khaimah", addressAr: "Al Nakheel Street", addressEn: "Al Nakheel Street" },
    { id: 6, nameAr: "الفجيرة", nameEn: "Fujairah", addressAr: "Al Badiya Street", addressEn: "Al Badiya Street" }
  ];

  // Mock data for announcements
  const mockAnnouncements = [
    { id: 1, nameAr: "إعلان 1", nameEn: "Announcement 1" },
    { id: 2, nameAr: "إعلان 2", nameEn: "Announcement 2" },
    { id: 3, nameAr: "إعلان 3", nameEn: "Announcement 3" },
    { id: 4, nameAr: "إعلان 4", nameEn: "Announcement 4" }
  ];

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for locations
        const startIndex = page * limit;
        const paginatedData = mockLocations.slice(startIndex, startIndex + limit);
        
        setData(paginatedData);
        setTotal(mockLocations.length);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  }, [page, doneAdd, doneEdit, doneDelete]);

  useEffect(() => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        // Use mock data for announcements
        setAnnounceData(mockAnnouncements);
        setTotal(mockAnnouncements.length);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }, 500);
  }, [page, doneAdd, doneEdit, doneDelete]);

  function deleteHandler(id) {
    setSelectedId(id)
    setIsDelete(true)
  }

  return (
    <>
      <div className='w-[20rem] sm:w-[40rem] md:w-full mx-auto'>
        <div className='flex justify-center'>
          {(isSuperAdmin ||
            (permissions && permissions.includes('ANNOUNCEMENT_READ')) ||
            (permissions && permissions.includes('ANNOUNCEMENT_READ') && permissions.includes('ANNOUNCEMENT_WRITE'))) && (
            <button
              onClick={() => setActiveTab('announcement')}
              className={`px-2 w-full py-2 border-b-2 ${
                activeTab === 'announcement'
                  ? 'border-[#297EFF] text-[#297EFF] font-bold'
                  : 'border-transparent text-[#9dc1f7] '
              } focus:outline-none`}
            >
              الاعلانات
            </button>
          )}
          {(isSuperAdmin ||
            (permissions && permissions.includes('LOCATION_READ')) ||
            (permissions && permissions.includes('LOCATION_READ') && permissions.includes('LOCATION_WRITE'))) && (
            <button
              onClick={() => setActiveTab('locations')}
              className={`px-2 py-2 border-b-2 w-full ${
                activeTab === 'locations'
                  ? 'border-[#297EFF] text-[#297EFF] font-bold'
                  : 'border-transparent text-[#9dc1f7]'
              } focus:outline-none`}
            >
              المواقع
            </button>
          )}
        </div>

        {activeTab === 'locations' && (
          <>
            <div className='overflow-x-auto w-full'>
              <table className='min-w-full bg-transparent'>
                <thead>
                  <tr className='bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal'>
                    <th className='py-4 px-6 text-center text-black'>
                      اسم المركز-عربي{' '}
                    </th>
                    <th className='py-4 px-6 text-center text-black'>
                      اسم المركز-انكليزي{' '}
                    </th>
                    <th className='py-4 px-6 text-center text-black'>
                      الموقع-عربي
                    </th>
                    <th className='py-4 px-6 text-center text-black'>
                      الموقع-انجليزي{' '}
                    </th>
                    <th className='py-4 px-6 text-center'></th>
                    <th className='py-4 px-6 text-center'></th>
                  </tr>
                </thead>
                <tbody className='text-gray-600 text-sm'>
                  {Data.map((item, index) =>
                    isSuperAdmin === 1 || (permissions && permissions.includes('LOCATION_WRITE') && permissions.includes('LOCATION_READ')) ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === Data.length - 1
                            ? 'border-transparent'
                            : 'border-b-white'
                        }`}
                      >
                        <td className='py-[2rem] px-6 text-center'>
                          {item.nameAr}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.nameEn}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.addressAr}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.addressEn}
                        </td>

                        <td>
                          <div className='flex items-center justify-center gap-4 mx-2'>
                            <button
                              onClick={() => deleteHandler(item.id)}
                              className='bg-[#E50019]  shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600'
                            >
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setIsEditLocation(true)
                                setSelectedId(item.id)
                              }}
                              className='bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400'
                            >
                              <FaPencil />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : permissions && permissions.includes('LOCATION_READ') ? (
                      <tr
                        key={index}
                        className={`border-b ${
                          index === Data.length - 1
                            ? 'border-transparent'
                            : 'border-b-white'
                        }`}
                      >
                        <td className='py-[2rem] px-6 text-center'>
                          {item.nameAr}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.nameEn}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.addressAr}
                        </td>
                        <td className='py-[2rem] px-6 text-center'>
                          {item.addressEn}
                        </td>
                        <td>
                          <div className='flex items-center justify-center gap-4 mx-2'>
                            <button className='bg-[#555454]  cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md '>
                              <LuTrash2 />
                            </button>
                            <button
                              onClick={() => {
                                setIsEditLocation(true)
                                setSelectedId(item.id)
                                setReadEditLocation(true)
                              }}
                              className='bg-[#5CE19F] cursor-pointer shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400'
                            >
                              <FaPencil />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      ''
                    )
                  )}
                </tbody>
              </table>
            </div>

            {(isSuperAdmin || (permissions && permissions.includes('LOCATION_WRITE') && permissions.includes('LOCATION_READ'))) && (
              <div className='relative'>
                <div
                  className='fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full'
                  style={{
                    boxShadow: '0px 5px 20px 5px rgba(255, 255, 255, 0.9)'
                  }}
                ></div>
                <button
                  onClick={() => setIsAddLocation(true)}
                  className='fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full  hover:bg-[#297EFF] transition duration-300'
                  style={{
                    boxShadow:
                      '0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)'
                  }}
                >
                  <FaPlus className='text-xl' />
                </button>
              </div>
            )}

            {isAddLocation && (
              <AddLocation
                setIsAddLocation={setIsAddLocation}
                setDoneAdd={setDoneAdd}
              />
            )}
            {isEditLocation && (
              <EditLocation
                setDoneEdit={setDoneEdit}
                setIsEditLocation={setIsEditLocation}
                selectedId={selectedId}
                ReadEditLocation={ReadEditLocation}
              />
            )}
            {isDelete && (
              <DeleteLocation
                setIsDelete={setIsDelete}
                selectedId={selectedId}
                setDoneDelete={setDoneDelete}
                setLoading={setLoading}
              />
            )}
          </>
        )}

        {activeTab === 'announcement' && (
          <div className='overflow-x-auto w-full'>
            <table className='min-w-full bg-transparent'>
              <thead>
                <tr className='bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal'>
                  <th className='py-4 px-6 text-center text-black'>
                    اسم الاعلان-عربي{' '}
                  </th>
                  <th className='py-4 px-6 text-center text-black'>
                    اسم الاعلان-انكليزي{' '}
                  </th>
                  <th className='py-4 px-6 text-center'></th>
                  <th className='py-4 px-6 text-center'></th>
                </tr>
              </thead>
              <tbody className='text-gray-600 text-sm'>
                {AnnounceData.map((item, index) =>
                  isSuperAdmin === 1 ||
                  (permissions && permissions.includes('ANNOUNCEMENT_WRITE') &&
                    permissions.includes('ANNOUNCEMENT_READ')) ? (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === AnnounceData.length - 1
                          ? 'border-transparent'
                          : 'border-b-white'
                      }`}
                    >
                      <td className='py-[2rem] px-6 text-center'>
                        {item.nameAr}
                      </td>
                      <td className='py-[2rem] px-6 text-center'>
                        {item.nameEn}
                      </td>

                      <td>
                        <div className='flex items-center justify-center gap-4 mx-2'>
                          <button
                            onClick={() => deleteHandler(item.id)}
                            className='bg-[#E50019]  shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600'
                          >
                            <LuTrash2 />
                          </button>
                          <button
                            onClick={() => {
                              setIsEditAnnouncement(true)
                              setSelectedId(item.id)
                            }}
                            className='bg-[#5CE19F] shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400'
                          >
                            <FaPencil />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : permissions && permissions.includes('ANNOUNCEMENT_READ') ? (
                    <tr
                      key={index}
                      className={`border-b ${
                        index === AnnounceData.length - 1
                          ? 'border-transparent'
                          : 'border-b-white'
                      }`}
                    >
                      <td className='py-[2rem] px-6 text-center'>
                        {item.nameAr}
                      </td>
                      <td className='py-[2rem] px-6 text-center'>
                        {item.nameEn}
                      </td>
                      <td>
                        <div className='flex items-center justify-center gap-4 mx-2'>
                          <button className='bg-[#555454]  cursor-not-allowed shadow-[#555454] text-white p-3 rounded-full shadow-md '>
                            <LuTrash2 />
                          </button>
                          <button
                            onClick={() => {
                              setIsEditAnnouncement(true)
                              setSelectedId(item.id)
                              setReadEditAnnounce(true)
                            }}
                            className='bg-[#5CE19F] cursor-pointer shadow-green-300 text-white p-3 rounded-full shadow-md hover:bg-green-400'
                          >
                            <FaPencil />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    ''
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {(isSuperAdmin ||
          (permissions && permissions.includes('ANNOUNCEMENT_WRITE') &&
            permissions.includes('ANNOUNCEMENT_READ'))) &&
          activeTab === 'announcement' && (
            <div className='relative'>
              <div
                className='fixed bottom-[5.2rem] left-[2rem] z-[11] md:left-[3.5rem] lg:left-[5rem] w-10 rounded-full'
                style={{
                  boxShadow: '0px 5px 20px 5px rgba(255, 255, 255, 0.9)'
                }}
              ></div>
              <button
                onClick={() => setIsAddAnnouncement(true)}
                className='fixed bottom-8 left-[2rem] z-10 md:left-[3.5rem] lg:left-[5rem] bg-[#297EFF] text-white p-4 rounded-full  hover:bg-[#297EFF] transition duration-300'
                style={{
                  boxShadow:
                    '0px 4px 10px rgba(0, 0, 0, 0.8), 0px 0px 15px 5px rgba(255, 255, 255, 0.9)'
                }}
              >
                <FaPlus className='text-xl' />
              </button>
            </div>
          )}

        {isAddAnnouncement && (
          <AddAnnounce
            setIsAddAnnouncement={setIsAddAnnouncement}
            setDoneAdd={setDoneAdd}
          />
        )}
        {isEditAnnouncement && (
          <EditAnnounce
            setDoneEdit={setDoneEdit}
            setIsEditAnnouncement={setIsEditAnnouncement}
            selectedId={selectedId}
            ReadEditAnnounce={ReadEditAnnounce}
          />
        )}
        {isDelete && activeTab === 'announcement' && (
          <DeleteAnnouncement
            setIsDelete={setIsDelete}
            selectedId={selectedId}
            setDoneDelete={setDoneDelete}
            setLoading={setLoading}
          />
        )}

        {loading && <Loading />}

        <div className='fixed bottom-0 w-full pl-8  lg:pl-[18rem]'>
          <Paginate itemsPerPage={limit} setpage={setpage} total={total} />
        </div>
        
        {/* Demo Mode Notice */}
        <div className="text-center text-sm text-gray-500 mt-4">
          <p>الوضع التجريبي مفعل - البيانات المعروضة هي بيانات تجريبية</p>
        </div>
      </div>
    </>
  );
};

export default Locations;