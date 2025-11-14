import React, { useContext, useEffect, useState } from 'react';
import { Axios } from '../../Api/Axios';
import { useParams } from 'react-router-dom';
import Loading from '../loading/Loading';
import Cookie from 'cookie-universal'
import { Perm } from '../../utils/PermissionsContext';


const Permissions = () => {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [toggleStates, setToggleStates] = useState({});
  const [loading,setLoading]=useState(false)
  const [doneToggle,setDoneToggle]=useState(false)

  const permissions=useContext(Perm)
  const setPermission=permissions.setPermission;

  const cookie=Cookie()
  const admin=cookie.get('isSuperAdmin')



  useEffect(() => {
    Axios.get(`/api/roles/${id}/permissions`)
    .then((response) => {
        const permissionsData = response.data.data;
        setData(permissionsData);
        const filteredPermissions = permissionsData.filter((permission) => permission.status === 1);
        const permissionNames = filteredPermissions.map(
          (permission) => permission.name
        );
        {!admin&& setPermission(permissionNames)}
        const initialToggleStates = {};
        permissionsData.forEach((permission) => {
          initialToggleStates[permission.name] = permission.status;
        });
        setToggleStates(initialToggleStates);
      })
      
      .catch((err) => console.log(err))
  }, [id,doneToggle]);

  const handleToggleRead = (permission) => {
    const newStatus = permission.status === 1 ? 0 : 1;

    const formData = new FormData();
    formData.append('name', permission.name);
    formData.append('status', newStatus);
    setLoading(true)
    Axios.post(`api/roles/${id}/permissions`, formData)
      .then((response) => {
        setToggleStates((prevState) => ({
          ...prevState,
          [permission.name]: newStatus,
        }));
        setLoading(false)

        setData((prevData) =>
          prevData.map((item) =>
            item.name === permission.name ? { ...item, status: newStatus } : item
          )
        );

        setDoneToggle(true)
      })
      .catch((err) => console.log(err))
      .finally(()=>setLoading(false))
      
  };

  const handleToggleWrite = (permission) => {
    const newStatus = permission.status === 1 ? 0 : 1;

    const formData = new FormData();
    formData.append('name', permission.name);
    formData.append('status', newStatus);
    setLoading(true)
    Axios.post(`api/roles/${id}/permissions`, formData)
      .then((response) => {
        setToggleStates((prevState) => ({
          ...prevState,
          [permission.name]: newStatus,
        }));
        setLoading(false)

        setData((prevData) =>
          prevData.map((item) =>
            item.name === permission.name ? { ...item, status: newStatus } : item
          )
        );

        
        setDoneToggle(true)
      })
      .catch((err) => console.log(err))
      .finally(()=>setLoading(false))

  };

  const groupedData = {};
  data.forEach((item) => {
    const baseName = item.name.replace('_READ', '').replace('_WRITE', '');
    if (!groupedData[baseName]) {
      groupedData[baseName] = {};
    }
    if (item.name.endsWith('_READ')) {
      groupedData[baseName].read = item;
    } else if (item.name.endsWith('_WRITE')) {
      groupedData[baseName].write = item;
    }
  });

  const arabicNames = {
    ROLE: 'الأدوار',
    ANNOUNCEMENT: ' الاعلانات',
    TABLE: ' الجداول',
    BANK: ' البنوك',
    CATEGORY: 'الفئات ',
    LOCATION: 'المواقع ',
    MANUFACTURER: 'الشركات المصنعة ',
    CUSTOMER: 'العملاء',
    AUCTION: 'المزادات',
    FEEDBACK: 'التقييم',
    NOTIFICATION: 'الإشعارات',
    USER: 'مستخدموا النظام',
    SETTING: 'الإعدادات',
    FAQ: 'الأسئلة الشائعة',
    DASHBOARD:'لوحة التحكم',
    VERSION:'النسخة '
  };

  const hiddenCategories = ['VEHICLETYPE', 'CITY', 'BIDDER', 'AUCTIONREQUEST', 'AUCTIONLOG', 'VEHICLE'];

  return (
    <div className="container mx-auto p-8">
      <div>
        {Object.keys(groupedData)
          .filter((category) => !hiddenCategories.includes(category)) 
          .map((category) => {
            const readPermission = groupedData[category].read;
            const writePermission = groupedData[category].write;

            return (
              <div
                key={category}
                className="p-4 mb-4 bg-[#F3F3F3] flex flex-row-reverse items-center justify-between border-4 shadow-lg border-white rounded-lg"
              >
                <div className="flex items-center gap-6">
                  {writePermission && (
                    <div className="flex items-center gap-2">
                      <label className="text-gray-600 font-medium">كتابة</label>
                      <div
                        onClick={() => handleToggleWrite(writePermission)}
                        className={`shadow-lg w-12 h-6 flex items-center rounded-full p-1 cursor-pointer border-2 transition-colors duration-300 ${
                          toggleStates[writePermission.name]
                            ? 'bg-white border-black'
                            : 'bg-[#f2f2f2] border-[#919090]'
                        }`}
                      >
                        <div
                          className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                            toggleStates[writePermission.name]
                              ? 'translate-x-0 bg-black'
                              : '-translate-x-5 bg-gray-400'
                          }`}
                        ></div>
                      </div>
                    </div>
                  )}

                  {readPermission && (
                    <div className="flex items-center gap-2">
                      <label className="text-gray-600 font-medium">قراءة</label>
                      <div
                        onClick={() => handleToggleRead(readPermission)}
                        className={`shadow-lg w-12 h-6 flex items-center rounded-full p-1 cursor-pointer border-2 transition-colors duration-300 ${
                          toggleStates[readPermission.name]
                            ? 'bg-white border-black'
                            : 'bg-[#f2f2f2] border-[#919090]'
                        }`}
                      >
                        <div
                          className={`h-4 w-4 rounded-full transition-transform duration-300 transform ${
                            toggleStates[readPermission.name]
                              ? 'translate-x-0 bg-black'
                              : '-translate-x-5 bg-gray-400'
                          }`}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-lg text-[#297EFF]">
                  {arabicNames[category] || category}
                </h3>
              </div>
            );
          })}
      </div>
      {loading&&<Loading/>}
    </div>
  );
};

export default Permissions;
