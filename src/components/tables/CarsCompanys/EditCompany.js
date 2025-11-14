import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";
import { AiOutlineClose, AiOutlineEye } from "react-icons/ai";
import eye from '../../../Assets/eye.svg'
import closeSvg from '../../../Assets/closecir.svg'
import attash from '../../../Assets/attash.svg'
import {BASE_URL} from '../../../Api/Api'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookie from "cookie-universal";
import { useNavigate } from "react-router-dom";



function EditCompany({ selectedId, setDoneEdit, setIsEditCompany, ReadEditCompany }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isImagePopupOpen, setIsImagePopupOpen] = useState(false); // New state for image popup
  const [imageSrc, setImageSrc] = useState(null);

  const cookie = Cookie();
  const nav = useNavigate();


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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImage({
        name: file.name,
        path: `/static/manufacturer/${file.name}`,
      });
    }
  };

  useEffect(() => {
    setLoading(true);
    Axios.get(`/api/manufacturer/${selectedId}`)
      .then((data) => {
        setName(data.data.data.name);
        setImage(data.data.data.media);
        setImageSrc(BASE_URL + data.data.data.media);
        // setImageSrc(BASE_URL + data.data.data.media);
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
      .finally(() => setLoading(false));
  }, [selectedId]);

  useEffect(() => {
    const fetchImage = async () => {
      if (imageSrc) {
        try {
          const response = await Axios.get(imageSrc, {
            responseType: 'blob', //
          });
  
          const imageObjectURL = URL.createObjectURL(response.data);
          setImagePreview(imageObjectURL);
        } catch (error) {
          console.error('Error fetching image:', error);
        }
      }
    };

    fetchImage();
  }, [imageSrc]);

  async function handleEditCompany(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (image) {
        // formData.append("media", newImage.path);
        formData.append("mediaDoc", image);
      }
      const res = await Axios.patch(`/api/manufacturer/${selectedId}`, formData);
      setLoading(false);
      if(res.status===200){
        if(res.data.status===200){
          notify(res.data.message)
        }else{
          errorNotify(res.data.message)
        }
      }
      setTimeout(() => {
        setIsEditCompany(false);
        setDoneEdit((prev) => !prev);
    }, 1500);  
 
    } catch (err) {
      console.log(err);
      setLoading(false);
      CatcherrorNotify()
      setTimeout(() => {
        setIsEditCompany(false);

      }, 1500);  
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImageName(file.name);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDeleteImage = () => {
    setImage(null);
    setImageName("");
    setImagePreview(null);
  };

  const isFormValid = name;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative">
        {/* Header */}
        <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">تعديل شركة مصنعة</h2>
        <hr className="mb-6" />

        {/* Form */}
        <div>
          <div className="flex flex-col gap-3">
            {/* Company Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">اسم الشركة</label>
              <input
                type="text"
                className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Image Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">الصورة</label>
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
                    onClick={() => setIsImagePopupOpen(true)} 
                    title="عرض"
                  >
                    <img src={eye} alt="eyesv" width={20}/>

                  </button>
                  <button
                    className="text-gray-500 hover:text-red-500"
                    onClick={handleDeleteImage}
                    title="حذف"
                  >
                <img src={closeSvg} alt="close" width={20}/>
                </button>
                </div>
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
        </div>

        {/* Footer */}
        <div className="flex gap-1 flex-row-reverse mt-6">
          <button
            className="px-9 py-2 border border-black text-black rounded-lg bg-white"
            onClick={() => setIsEditCompany(false)}
          >
            إلغاء
          </button>
          {ReadEditCompany ? (
            <div className="px-9 py-2 border bg-[#bccfed] border-gray-400 text-white rounded-lg">
              <button className="cursor-not-allowed" type="button">
                حفظ
              </button>
            </div>
          ) : (
            <div
              onClick={!isFormValid ? null : handleEditCompany}
              className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg ${
                !isFormValid ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <button className="cursor-pointer" disabled={!isFormValid} type="button">
                حفظ
              </button>
            </div>
          )}
        </div>
      </div>
      {loading && <Loading />}

      {/* Image Popup */}
      {isImagePopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
          <div className="relative bg-white p-4 rounded-lg shadow-lg">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              onClick={() => setIsImagePopupOpen(false)}
            >
              <IoMdClose size={24} />
            </button>
            <img src={imagePreview} alt="Popup Preview" className="max-w-full max-h-[90vh]" />
          </div>
        </div>
      )}
      <ToastContainer />

    </div>
  );
}

export default EditCompany;
