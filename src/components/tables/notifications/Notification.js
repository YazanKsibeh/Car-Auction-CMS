import { FaPlus } from "react-icons/fa6";
import { useState } from "react";
import Popup from "../Roles/AddRoles";
import Paginate from "../../../pagination/Paginate";
import { Link } from "react-router-dom";

const Notification = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-gray-600 mx-auto text-sm  leading-normal">
              <th className="py-4 px-6 ">User Name</th>
              <th className="py-4 px-6 ">Note</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
   
            {Array(6).fill().map((_, index) => (
              <tr key={index} className={`border-b py-2 text-center ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                <td className="py-[2rem] px-6 ">Name</td>
                <td className="py-[2rem] px-6 flex space-x-2 items-center justify-center">
                  <Link to={'/dashboard/role/team-permition'} className=" text-gray-500 px-3 py-1 ">
                    Lorem abhih  igiyg uhygus ugydrhg ijifuh uhfueareri  uhr;gyweg; 
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div >
          <button onClick={()=>setIsPopupOpen(true)} className="fixed bottom-8 left-[5rem] bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-gray-700 transition duration-300">
            <FaPlus className="text-xl" />
          </button>
        </div>

        <Paginate  />
        {isPopupOpen && <Popup togglePopup={togglePopup} title={'Notification'} inputLabel={'Name:'} placeholder={'Enter name'} secInputLabel={'Note:'} secPlaceholder={'Enter the note'}/>}

      </div>
    );
  };
  
  export default Notification;
  