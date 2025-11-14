import { useEffect, useState } from "react"
import { Axios } from "../../../Api/Axios"
import { IoMdClose } from "react-icons/io";
import save from '../../../Assets/save.svg'
import Loading from "../../loading/Loading";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function AddSystemusers({ setDoneAdd, setAddUser }) {

    const [firstName, setfirstName] = useState('')
    const [LastName, setLastName] = useState('')
    const [role, setRole] = useState([])
    const [roleId, setRoleId] = useState('')
    const [userName, setuserName] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
  const [accept, setaccept] = useState(false)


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
        Axios.get(`/api/roles?is_pagination=0&size=6`)
          .then((data) => setRole(data.data.data))
          .catch((err) => console.log(err))
      }, [])


    async function HandelAddUser(e) {
        e.preventDefault();
    setaccept(true)

    try {
        if(firstName.length>=2 && LastName.length>=2 && userName.length>=3){
                setLoading(true)
                const formData = new FormData()
                formData.append('firstName', firstName)
                formData.append('lastName', LastName)
                formData.append('role', roleId)
                formData.append('username', userName)
                formData.append('password', password)
                const res = await Axios.post(`/api/users`, formData)
                setLoading(false)
                if(res.status===200){
                    if(res.data.status===200){
                      notify(res.data.message)
                    }else{
                      errorNotify(res.data.message)
                    }
                  }
                  setTimeout(() => {
                    setAddUser(false)
                    setDoneAdd((prev) => !prev)
                  }, 1500);   
            }
        } catch (err) {
            console.log(err)
            setLoading(false)
            CatcherrorNotify()
            setTimeout(() => {
                setAddUser(false)
            }, 1500);   
        }
    }

    const rolesShow=role.map((item,index)=><option key={index} value={item.id}>{item.name}</option>)

    const isFormValid = firstName && LastName && roleId && userName && password;


    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
            <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"

            >
               {/* Header */}
                <h2 className="text-xl font-semibold text-right mb-6 text-[#297EFF]"> اضافة مستخدم</h2>
                <hr className="mb-6" />

                <form>
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                            <div className="w-full">
                                <label className="block text-[#312F2F] font-bold mb-2">الاسم</label>
                                <input
                                    value={firstName}
                                    onChange={(e) => setfirstName(e.target.value)}
                                    type="text"
                                    className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                                />
                                {firstName.length<2 && accept &&<p className="text-sm mt-1 text-red-500">الاسم الأول يجب أن يكون أكثر من 2 أحرف</p>}

                            </div>
                            <div className="w-full">
                                <label className="block text-[#312F2F] font-bold mb-2">الكنية</label>
                                <input
                                    value={LastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    type="text"
                                    className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                                />
                                {LastName.length<2 && accept &&<p className="text-sm mt-1 text-red-500">الاسم الأخير يجب أن يكون أكثر من 2 أحرف</p>}

                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                            <div className="w-full">
                                <label className="block text-[#312F2F] font-bold mb-2">اسم المستخدم</label>
                                <input
                                    value={userName}
                                    onChange={(e) => setuserName(e.target.value)}
                                    type="text"
                                    className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                                />
                                {userName.length<3  && accept &&<p className="text-sm mt-1 text-red-500">اسم المستخدم يجب أن يكون أكثر من 3 أحرف</p>}

                            </div>
                            <div className="w-full">
                                <label className="block text-[#312F2F] font-bold mb-2">كلمة السر</label>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div className="w-full">
                            <label className="block text-[#312F2F] font-bold mb-2">الدور</label>
                            <select
                                className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                                value={roleId}
                                onChange={(e) => setRoleId(e.target.value)}
                                required
                            >
                                <option value="" disabled selected>اختر الدور</option>
                                {rolesShow}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center px-2 justify-end gap-3 mt-4">
                        <div onClick={!isFormValid ? null :HandelAddUser}
                         className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white cursor-pointer rounded-lg  ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    
                            <button type="button" disabled={!isFormValid}>حفظ</button>
                        </div>
                        <div
                            onClick={() => setAddUser(false)}
                            className="px-9 py-2 cursor-pointer border border-black text-black rounded-lg bg-white"
                        >

                            <button type="button">إلغاء</button>
                        </div>
                    </div>
                </form>
                {loading && <Loading />}
                <ToastContainer />

            </div>
        </div>
    )
}

export default AddSystemusers;
