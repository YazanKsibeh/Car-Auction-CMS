import { useState } from "react";
import { Axios } from "../../../Api/Axios";
import {  AiOutlineClose } from "react-icons/ai";
import Loading from "../../loading/Loading";
import eye from '../../../Assets/eye.svg'
import closeSvg from '../../../Assets/closecir.svg'
import attash from '../../../Assets/attash.svg'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function AddCompany({ setDoneAdd, setIsAddCompany }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false); 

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

  async function handleAddCompany(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("mediaDoc", image);
      const res=await Axios.post(`/api/manufacturer`, formData);
      setLoading(false);
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setIsAddCompany(false);
        setDoneAdd((prev) => !prev);
      }, 1500);   
   
    } catch (err) {
      console.log(err);
      setLoading(false);
      CatcherrorNotify()
      setTimeout(() => {
        setIsAddCompany(false);
      }, 1500);   
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImageName(file.name); // Save the file name
      setImagePreview(URL.createObjectURL(file)); // Generate preview URL
    }
  };

  const handleDeleteImage = () => {
    setImage(null);
    setImageName("");
    setImagePreview(null);
  };

  const isFormValid = name && image;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative">
        {/* Header */}
        <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">إضافة شركة مصنعة</h2>
        <hr className="mb-6" />

        {/* Form */}
        <div className="flex flex-col gap-3">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              اسم الشركة
            </label>
            <input
              type="text"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Image Input */}
          <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    الصورة
  </label>
  {imagePreview ? (
    <div className="bg-[#E9E9E9] p-3 rounded-lg flex justify-between items-center">
      <div className="flex items-center gap-3 p-2 bg-[#fff] w-fit rounded-lg">
        <img
          src={imagePreview}
          alt="Preview"
          className="w-10 h-10 rounded object-cover border"
        />
        <span className="text-gray-700">{imageName}</span>
        <button
          className="text-gray-500 hover:text-gray-700"
          onClick={() => setIsImageModalOpen(true)} // Open the modal
          title="عرض"
        >
          <img src={eye} alt="View" width={20} />
        </button>
        <button
          className="text-gray-500 hover:text-red-500"
          onClick={handleDeleteImage}
          title="حذف"
        >
          <img src={closeSvg} alt="Delete" width={20} />
        </button>
      </div>
      {/* Attachment Icon */}
      <div>
        <label htmlFor="file-upload" className="cursor-pointer">
          <img src={attash} alt="Attach" width={20} title="تغيير الصورة" />
        </label>
        <input
          id="file-upload"
          type="file"
          className="hidden"
          onChange={handleImageChange}
        />
      </div>
    </div>
  ) : (
    <input
      type="file"
      className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
      onChange={handleImageChange}
    />
  )}
</div>

        </div>

        {/* Footer */}
        <div className="flex gap-1 flex-row-reverse mt-6">
          <button
            className="px-9 py-2 border border-black text-black rounded-lg bg-white"
            onClick={() => setIsAddCompany(false)}
          >
            إلغاء
          </button>
          <div
            onClick={!isFormValid ? null : handleAddCompany}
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

      {/* Image Modal */}
      {isImageModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="max-w-full max-h-screen rounded-lg shadow-lg"
            />
            <button
              className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-200"
              onClick={() => setIsImageModalOpen(false)}
            >
              <AiOutlineClose size={24} />
            </button>
          </div>
        </div>
      )}
      <ToastContainer />

    </div>
  );
}

export default AddCompany;
