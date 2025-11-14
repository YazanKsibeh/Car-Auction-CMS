import logbg from '../Assets/logBg.png'
import user from '../Assets/user.svg'
import pass from '../Assets/pass.svg'
import { useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../Api/Api'
import Cookie from 'cookie-universal'
import Loading from '../components/loading/Loading'
import { usePermissions } from '../utils/PermissionsContext'
import { useNavigate } from 'react-router-dom'
import {Links} from '../helpers/Links'
import { ToastContainer, toast } from 'react-toastify';

const Login = () => {
  const [userName, setuserName] = useState('')
  const [password, setpassword] = useState('')
  const [accept, setaccept] = useState(false)
  const [loading, setLoading] = useState(false)

  const cookie = Cookie()
  const nav=useNavigate()  
  const { setPermission } = usePermissions();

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

  const SuccessDemoNotify=()=>toast.success(`تم تسجيل الدخول بنجاح في الوضع التجريبي`, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    });

  async function HandelSubmit(e) {
    e.preventDefault()
    setaccept(true)
    try {
      if (userName !== '' && password !== '' && password.length >= 8) {
        setLoading(true)
        const formData = new FormData()
        formData.append('username', userName)
        formData.append('password', password)
        
        // Check if we're in demo mode (backend offline)
        const isDemoMode = true; // Set to true when backend is offline
        
        if (isDemoMode) {
          // Demo mode - set mock data directly
          setTimeout(() => {
            setLoading(false);
            SuccessDemoNotify();
            
            // Set mock token and permissions
            const mockToken = "mock-token-12345";
            const mockPermissions = [
              "DASHBOARD_READ",
              "AUCTION_READ", "AUCTION_WRITE",
              "CATEGORY_READ", "CATEGORY_WRITE",
              "MANUFACTURER_READ", "MANUFACTURER_WRITE",
              "BANK_READ", "BANK_WRITE",
              "LOCATION_READ", "LOCATION_WRITE",
              "ANNOUNCEMENT_READ", "ANNOUNCEMENT_WRITE",
              "CUSTOMER_READ", "CUSTOMER_WRITE",
              "SETTING_READ", "SETTING_WRITE",
              "ROLE_READ", "ROLE_WRITE",
              "USER_READ", "USER_WRITE"
            ];
            
            cookie.set('token', mockToken);
            cookie.set('username', userName);
            cookie.set('isSuperAdmin', 1);
            cookie.set('activeLink', 'لوحة التحكم');
            cookie.set('permissions', JSON.stringify(mockPermissions));
            setPermission(mockPermissions);
            
            // Redirect to dashboard
            setTimeout(() => {
              window.location.pathname = '/dashboard/actions';
            }, 1500);
          }, 1000);
        } else {
          // Normal mode - try actual API call
          let res = await axios.post(`${BASE_URL}/api/users/login`, formData)
          const token = res.data.data.token;
          const fetchedPermissions = res.data.data.permissions;
          const isSuperAdmin = res.data.data.superAdmin;
          cookie.set('token', token)
          cookie.set('username', userName)
          if(isSuperAdmin){
            setLoading(false)
            if(res.status===200){
              if(res.data.status===200){
                notify(res.data.message)
              }else{
                errorNotify(res.data.message)
              }
            }
            cookie.set('isSuperAdmin', isSuperAdmin);
            cookie.set('activeLink', 'لوحة التحكم');
            setTimeout(() => {
            window.location.pathname = '/dashboard/actions'
          }, 1500);  
          }else{
            setLoading(false)
            if(res.status===200){
              if(res.data.status===200){
                notify(res.data.message)
              }else{
                errorNotify(res.data.message)
              }
            }
            setTimeout(() => {
            cookie.set('permissions', JSON.stringify(fetchedPermissions)); 
            setPermission(fetchedPermissions)
           
            Links.some((link) => {
              return fetchedPermissions.some((fet) => {
                return link.permission.some((perm) => {
                  
                  const [linkBase, linkType] = perm.split('_');
                  const [fetBase, fetType] = fet.split('_');
            
                 
                  if (linkBase === fetBase && fetType === 'READ') {
                    window.location.pathname = link.path;
                    cookie.set('activeLink', link.name);
                    return true; 
                  }
                  return false;
                });
              });
            });
            
            
          },1500)
          }
        }
      }
    } catch (err) {
      console.log(err)
      setLoading(false)
      CatcherrorNotify()
    }
  }

  return (
    <div
  className='h-screen bg-cover bg-center flex items-center justify-center sm:justify-end px-4 sm:px-4 md:px-6'
  style={{ backgroundImage: `url(${logbg})` }}
>
  <div
    className='bg-white h-[450px] flex flex-col items-center justify-center shadow-md rounded-lg p-8 w-full max-w-sm sm:max-w-md md:max-w-lg'
  >
    <h1 className="text-2xl font-semibold text-center text-blue-600 mb-4">أهلاً وسهلاً</h1>
    <p className="text-center text-gray-600 mb-6">
      يرجى إدخال اسم المستخدم وكلمة المرور لتسجيل الدخول لحسابك
    </p>
    <form className='space-y-6 w-full'>
      {/* Username */}
      <div>
        <div className='relative'>
          <span className='absolute inset-y-0 right-0 pr-3 flex items-center'>
            <img src={user} alt='user' className='w-[18px]' />
          </span>
          <input
            id='username'
            name='User Name'
            type='text'
            value={userName}
            onChange={(e) => setuserName(e.target.value)}
            className='w-full placeholder:text-black py-3 pr-10 pl-4 border-b-2 border-black  focus:outline-none '
            placeholder='اسم المستخدم'
          />
        </div>
        {userName === '' && accept && (
          <p className='text-sm text-red-500 mt-1'>
            الرجاء ادخال اسم المستخدم
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className='relative'>
          <span className='absolute inset-y-0 right-0 pr-3 flex items-center'>
            <img src={pass} alt='password' className='w-[18px]' />
          </span>
          <input
            id='password'
            name='password'
            type='password'
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className='w-full py-3 pr-10 pl-4 placeholder:text-black border-b-2 border-black focus:outline-none '
            placeholder='كلمة المرور'
          />
        </div>
        {password === '' && accept && (
          <p className='text-sm text-red-500 mt-1'>
            الرجاء إدخال كلمة المرور
          </p>
        )}
        {password.length < 8 && password !== '' && accept && (
          <p className='text-sm text-red-500 mt-1'>
            كلمة المرور يجب أن تكون 8 أحرف أو أكثر
          </p>
        )}
      </div>

      {/* Login Button */}
      <div>
        <button
          type='submit'
          onClick={HandelSubmit}
          className='w-full bg-[#297EFF] text-white py-3 rounded-md transition'
        >
          تسجيل الدخول
        </button>
      </div>
      
      {/* Demo Mode Notice */}
      <div className="text-center text-sm text-gray-500 mt-2">
        <p>الوضع التجريبي مفعل - لا حاجة لبيانات تسجيل دخول حقيقية</p>
        <p className="text-xs mt-1">يمكنك استخدام أي اسم مستخدم وكلمة مرور (8 أحرف على الأقل)</p>
      </div>
    </form>
  </div>
  {loading && <Loading />}
  <ToastContainer />
</div>

  )
}

export default Login