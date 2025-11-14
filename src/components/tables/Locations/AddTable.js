import { useContext, useEffect, useState } from 'react'
import { Axios } from '../../../Api/Axios'
import Loading from '../../loading/Loading'
import { LuTrash2 } from 'react-icons/lu'
import close from '../../../Assets/close.svg'
import DeleteTable from './DeleteTable'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Perm } from '../../../utils/PermissionsContext'

function AddTable({ setIsAddTable, setDoneAdd, selectedId }) {
  const [tableNum, setTableNum] = useState('')
  const [loading, setLoading] = useState(false)
  const [locations, setLocations] = useState([])
  const [choosenlocation, setChoosenlocation] = useState('')
  const [addedTables, setAddedTables] = useState([])
  const [added, setAdded] = useState(false)
  const [tableSelectedId, setTableSelectedId] = useState('')
  const [isTableDelete, setIsTableDelete] = useState(false)
  const [doneTableDelete, setDoneTableDelete] = useState(false)
  const [doneTableAdd, setDoneTableAdd] = useState(false)
  const [permissions, setPermissions] = useState([])


  const { permission } = useContext(Perm)

  useEffect(() => {
    setPermissions(permission);
  }, [permissions]);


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
    Axios.get(`/api/locations`)
      .then((data) => setLocations(data.data.data))
      .catch((err) => console.log(err))
  }, [])

  useEffect(() => {
    setLoading(true)
    Axios.get(`/api/announcements/${selectedId}/tables`)
      .then((data) => {
        setAddedTables(data.data.data)
        setLoading(false)
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false))
  }, [doneTableDelete, doneTableAdd])

  async function HandelAddTable(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('name', tableNum)
      formData.append('location', choosenlocation)
      formData.append('announcement', selectedId)

      const res = await Axios.post(`/api/tables`, formData)

      // setAddedTables((prev) => [
      //   ...prev,
      //   { tableNum, locationName: locations.find((loc) => loc.id === choosenlocation)?.nameAr || "N/A" },
      // ]);

      setLoading(false)
      setChoosenlocation('')
      setTableNum('')
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setDoneAdd((prev) => !prev)
      setDoneTableAdd((prev) => !prev)
      setAdded(true)
      }, 1500);  
      //   setIsAddTable(false);
      
    } catch (err) {
      console.log(err)
      setLoading(false)
      CatcherrorNotify()
      setTimeout(() => {
        setAdded(false)

      }, 1500);   
      //   setIsAddTable(false);
    }
  }

  function deleteHandler(id) {
    setTableSelectedId(id)
    setIsTableDelete(true)
  }

  const isFormValid = choosenlocation && tableNum
  const locationsShow = locations.map((item, index) => (
    <option key={index} value={item.id}>
      {item.nameAr}
    </option>
  ))

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50'>
      <div className='mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative'>
        <button
          className='absolute top-4 right-4'
          onClick={() => setIsAddTable(false)}
        >
          <img src={close} alt='Close' className='w-4 h-4 cursor-pointer' />
        </button>
        {/* Header */}
        <h2 className='text-xl font-bold text-right my-3 text-[#297EFF] mr-4'>
          إضافة جدول
        </h2>
        <hr className='mb-6' />

        {/* Form Inputs */}
        <div className=' max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200'>
          <div className=' overflow-autoflex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-6'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                رقم الجدول
              </label>
              <input
                type='text'
                className='w-full p-2.5 rounded-lg bg-[#F8F8F8] border border-gray-300 focus:ring-2 focus:ring-blue-500'
                value={tableNum}
                onChange={(e) => setTableNum(e.target.value)}
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                تحديد الموقع
              </label>
              <select
                value={choosenlocation}
                onChange={(e) => setChoosenlocation(e.target.value)}
                className='w-full p-2.5 rounded-lg bg-[#F8F8F8] border border-gray-300 focus:ring-2 focus:ring-blue-500'
              >
                <option value='' disabled selected>
                  اختر الموقع
                </option>
                {locationsShow}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='flex gap-1 flex-row-reverse mt-6'>
          <div
            onClick={!isFormValid ? null : HandelAddTable}
            className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg ${
              !isFormValid ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {permissions.includes('TABLE_READ') ? <div  className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg`}>
              <button className={`cursor-not-allowed`} type="button">اضافة</button>
            </div>:(permissions.includes('TABLE_READ')&&permissions.includes('TABLE_WRITE'))?<div onClick={!isFormValid ? null :HandelAddTable} className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg   ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <button className={`cursor-pointer`} disabled={!isFormValid} type="button">اضافة</button>
            </div>:''}
          </div>
        </div>
        {/* Styled Small Table */}
        {addedTables.length > 0 && (
          <div className='mt-6 shadow-md rounded-[2rem] overflow-hidden'>
            <div className='overflow-x-auto max-h-80 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200'>
              <table className='min-w-full bg-[#F8F8F8] rounded-[2rem]'>
                <thead>
                  <tr className='bg-transparent border-t-2 border-b-2 border-[#fff] text-gray-600 text-sm leading-normal'>
                    <th className='py-4 px-6 text-center text-black'>
                      رقم الجدول
                    </th>
                    <th className='py-4 px-6 text-center text-black'>الموقع</th>
                    <th className='py-4 px-6 text-center'></th>
                  </tr>
                </thead>
                <tbody className='text-gray-600 text-sm'>
                  {addedTables.map((item, index) => (
                    <tr key={index}>
                      <td className='py-[2rem] px-6 text-center'>
                        {item.name}
                      </td>
                      <td className='py-[2rem] px-6 text-center'>
                        {item.locationName}
                      </td>
                      <td>
                        <div className='flex items-center justify-center gap-4 mx-2'>
                          <button
                            onClick={() => deleteHandler(item.id)}
                            className='bg-[#E50019] shadow-red-400 text-white p-3 rounded-full shadow-md hover:bg-red-600'
                          >
                            <LuTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {isTableDelete && (
        <DeleteTable
          setIsTableDelete={setIsTableDelete}
          setLoading={setLoading}
          tableSelectedId={tableSelectedId}
          setDoneTableDelete={setDoneTableDelete}
        />
      )}
      {loading && <Loading />}
      <ToastContainer />

    </div>
  )
}

export default AddTable
