import { useContext, useState } from 'react'
import bgImg from '../Assets/change.png'
import { Axios } from '../Api/Axios'
import { useNavigate } from 'react-router-dom'
import Loading from '../components/loading/Loading'
import { ToastContainer, toast } from 'react-toastify';
import Cookie from 'cookie-universal'
import { Perm } from '../utils/PermissionsContext'
import { Links } from '../helpers/Links'



const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [accept, setaccept] = useState(false)
  const [loading, setLoading] = useState(false)

  const nav = useNavigate()
  const cookie=Cookie();

  const isSuperAdmin=cookie.get('isSuperAdmin')
  const { permission } = useContext(Perm);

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setaccept(true)
    try {
      if (
        oldPassword !== '' &&
        newPassword !== '' &&
        confirmPassword === newPassword &&
        newPassword.length >= 8
      ) {
        setLoading(true)
        const formData = new FormData()
        formData.append('oldPassword', oldPassword)
        formData.append('newPassword', newPassword)
        formData.append('confirmPassword', confirmPassword)
        let res = await Axios.patch(`/api/users/change-password`, formData)
        if(isSuperAdmin){
          if(res.status===200){
            if(res.data.status===200){
              notify(res.data.message)
            }else{
              errorNotify(res.data.message)
            }
          }
          cookie.set('activeLink', 'لوحة التحكم');
          setTimeout(() => {
            nav('/dashboard/actions')
          }, 1500);  
        }else{
          if(res.status===200){
            if(res.data.status===200){
              notify(res.data.message)
            }else{
              errorNotify(res.data.message)
            }
          }
          Links.map((link)=>{
            permission.map((fet)=>{
              link.permission.map((perm)=>{
                setTimeout(() => {
                  fet===perm && nav(link.path)
                 cookie.set('activeLink', link.name);
                },1500)
              })
            })
          })
        }
        setLoading(false)
      }
    } catch (err) {
      console.log(err)
      setLoading(false)
      CatcherrorNotify()
    }
  }

  return (
    <div
      className='min-h-screen flex items-center justify-center bg-cover bg-center px-4 sm:px-6 md:px-8'
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div
        className='bg-white shadow-lg rounded-lg p-8 w-full max-w-md'

      >
          <h1 className="text-xl font-semibold text-center text-blue-600 mb-2">
          تغيير كلمة المرور
        </h1>
   
        <form onSubmit={handleSubmit}>
          <div className='mb-2'>
            <input
              type='password'
              placeholder='كلمة المرور القديمة'
              className='w-full placeholder:text-black border-b-2 border-black  px-4 py-3 mt-2 focus:outline-none'
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
            {oldPassword === '' && accept && (
              <p className='text-sm text-red-500 mt-1'>
                الرجاء إدخال كلمة المرور القديمة
              </p>
            )}
          </div>
          <div className='mb-2'>
            <input
              type='password'
              placeholder='كلمة المرور الجديدة'
              className='w-full border-b-2 placeholder:text-black border-black px-4 py-3 mt-2 focus:outline-none '
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            {newPassword === '' && accept && (
              <p className='text-sm text-red-500 mt-1'>
                الرجاء إدخال كلمة المرور الجديدة
              </p>
            )}
            {newPassword.length < 8 && newPassword !== '' && accept && (
              <p className='text-sm text-red-500 mt-1'>
                كلمة المرور الجديدة يجب أن تكون 8 أحرف أو أكثر
              </p>
            )}
          </div>
          <div className='mb-6'>
            <input
              type='password'
              placeholder='تأكيد كلمة المرور'
              className='w-full border-b-2 placeholder:text-black border-black px-4 py-3 mt-2 focus:outline-none '
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {newPassword !== confirmPassword && accept && (
              <p className='text-sm text-red-500 mt-1'>
                تأكيد كلمة المرور لا يتطابق مع كلمة المرور الجديدة
              </p>
            )}
          </div>
          <button
            type='submit'
            className='w-full bg-[#297EFF] text-white rounded-md px-4 py-3 font-bold hover:bg-[#297EFF] transition-all duration-300'
          >
            حفظ التغييرات
          </button>
        </form>
      </div>
      {loading && <Loading />}
      <ToastContainer/>
    </div>
  )
}

export default ChangePassword
