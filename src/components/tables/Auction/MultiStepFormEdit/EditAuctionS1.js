import { useEffect, useState } from "react";
import Step2 from "./AditAuctionS2";
import Step3 from "./AditAuctionS3";
import eye from "../../../../Assets/eye.svg";
import closeSvg from "../../../../Assets/closecir.svg";
import attash from "../../../../Assets/attash.svg";
import { Axios } from "../../../../Api/Axios";
import Loading from "../../../loading/Loading";
import { AiOutlineClose } from "react-icons/ai";
import { useAuctionContext } from "../../../../utils/AuctionsContext";
import Select from "react-select";
import { BASE_URL } from "../../../../Api/Api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function EditAuctionS1({
  selectedId,
  setIsEditAnnouncement,
  setDoneAdd,
  setDoneEdit,
}) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [modalImage, setModalImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [deletedImages, setDeletedImages] = useState([]);
  const [imageSrc, setImageSrc] = useState([]);

  const notify = (message) =>
    toast.success(`${message} `, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

  const errorNotify = (message) =>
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

  const CatcherrorNotify = () =>
    toast.error(`حدث خطأ ما !`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

  const openModal = (preview) => {
    setModalImage(preview); // Set the image to be shown in the modal
    setIsImageModalOpen(true);
  };

  // Close the modal
  const closeModal = () => {
    setIsImageModalOpen(false);
    setModalImage(null); // Clear the modal image when closed
  };

  const { auctionConData, setAucConData } = useAuctionContext();

  useEffect(() => {
    console.log(auctionConData);
  }, [auctionConData]);

  useEffect(() => {
    Axios.get(`/api/categories?is_pagination=0&size=6`)
      .then((data) => setCategories(data.data.data))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    Axios.get(`/api/manufacturer?is_pagination=0&size=6`)
      .then((data) => setCompanies(data.data.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    setLoading(true);

    Axios.get(`/api/auctions/${selectedId}`)
      .then((data) => {
        console.log(data.data.data);
        const preloadedImages = data.data.data.carImages || [];
        const formattedImages = preloadedImages.map(
          (img) => `${BASE_URL}${img.media}`
        );

        setImageSrc(formattedImages);
        // setImageSrc(formattedImages)
        // setImages(formattedImages);
        setAucConData({
          category: data.data.data.category?.id,
          manufacturer: data.data.data.manufacturer?.id,
          model: data.data.data.model,
          productionYear: data.data.data.year,
          shassehNumber: data.data.data.chassis,
          motorNumber: data.data.data.engine,
          fuelType: data.data.data.fuel,
          Cylinders: data.data.data.cylinders,
          insuranceValue: data.data.data.insuranceValue,
          table: data.data.data.table?.id,
          startDate: data.data.data.startDate?.split(" ")[0],
          images: data.data.data.carImages,
          openValue: data.data.data.openValue,
          secretValue: data.data.data.secretValue,
          intervalSeconds: data.data.data.intervalSeconds / 60,
        });
        setLoading(false);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [selectedId]);

  const handleChange = (event) => {
    const { name, value, type, files } = event.target;

    if (type === "file") {
      const file = files[0];
      setAucConData((prevState) => ({
        ...prevState,
        [name]: file,
        imagePreview: URL.createObjectURL(file),
      }));
    } else {
      setAucConData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  // Navigation Handlers
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleImageChange = (event) => {
    const files = event.target.files;
    const newImages = [...images]; // Get the existing images array

    const newImagePreviews = [...imagePreviews]; // Get existing image previews

    // Loop through the selected files and add them to state
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      newImages.push(file);
      newImagePreviews.push(URL.createObjectURL(file)); // Create a preview URL
    }
    // Update the state
    setImages(newImages);
    setImagePreviews(newImagePreviews);
    setAucConData((prevState) => ({
      ...prevState,
      images: [...prevState.images, ...newImages],
    }));
  };

  const handleDeleteImage = (index) => {
    // Get the ID of the image to delete from the backend data
    const imageToDelete = auctionConData.images[index];
    const imageId = imageToDelete?.id; // Assuming the backend provides an 'id' field

    if (imageId) {
      // Optionally, you can track or send the backend ID to a separate state or API request
      setDeletedImages((prev) => [...prev, imageId]); // Store the ID of the deleted image

      // Now remove the image from the state
      const updatedImages = [...images];
      const updatedPreviews = [...imagePreviews];

      // Remove the image at the specified index
      updatedImages.splice(index, 1);
      updatedPreviews.splice(index, 1);

      // Update the state with the remaining images
      setImagePreviews(updatedPreviews);
      //   setImages(updatedImages);
    }
  };

  useEffect(() => {
    const fetchImage = async () => {
      if (imageSrc.length > 0) {
        try {
          const newImagePreviews = [];
          for (let i = 0; i < imageSrc.length; i++) {
            const response = await Axios.get(imageSrc[i], {
              responseType: "blob", //
            });
            const imageObjectURL = URL.createObjectURL(response.data);
            newImagePreviews.push(imageObjectURL);
          }
          setImagePreviews(newImagePreviews); // Update state once
        } catch (error) {
          console.error("Error fetching images:", error);
        }
      }
    };

    fetchImage();
  }, [imageSrc]);

  function convertToSeconds(hhmmss) {
    const [hours, minutes, seconds] = hhmmss.split(":").map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  }

  async function HandelEditAnnouncement(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("table", auctionConData.table);
      formData.append("category", auctionConData.category);
      formData.append("manufacturer", auctionConData.manufacturer);
      formData.append("model", auctionConData.model);
      formData.append("year", auctionConData.productionYear);
      formData.append("chassis", auctionConData.shassehNumber);
      formData.append("engine", auctionConData.motorNumber);
      formData.append("fuel", auctionConData.fuelType);
      formData.append("cylinders", auctionConData.Cylinders);
      formData.append("insuranceValue", auctionConData.insuranceValue);
      formData.append("startDate", auctionConData.startDate);
      formData.append("openValue", auctionConData.openValue);
      formData.append("secretValue", auctionConData.secretValue);
      formData.append("intervalSeconds", auctionConData.intervalSeconds * 60);
      // const intervalInSeconds = convertToSeconds(auctionConData.intervalSeconds);
      // formData.append('intervalSeconds', intervalInSeconds);
      images.forEach((image) => {
        formData.append("images[0]", image);
      });
      deletedImages.forEach((image) => {
        formData.append("deletedImages[0]", image);
      });
      const res = await Axios.patch(`/api/auctions/${selectedId}`, formData);
      setLoading(false);
      if (res.status === 200) {
        if (res.data.status === 200) {
          notify(res.data.message);
        } else {
          errorNotify(res.data.message);
        }
      }
      setTimeout(() => {
        setIsEditAnnouncement(false);
        setDoneEdit((prev) => !prev);
      }, 1500);
    } catch (err) {
      console.log(err);
      setLoading(false);
      CatcherrorNotify();
      setTimeout(() => {
        setIsEditAnnouncement(false);
      }, 1500);
    }
  }

  const years = Array.from({ length: 50 }, (_, i) => ({
    value: new Date().getFullYear() - i,
    label: new Date().getFullYear() - i,
  }));

  const handleYearChange = (selectedOption) => {
    setAucConData({
      ...auctionConData,
      productionYear: selectedOption.value,
    });
  };

  const isFormValid = true;
  const companiesShow = companies.map((item, index) => (
    <option key={index} value={item.id}>
      {item.name}
    </option>
  ));
  const categoriesShow = categories.map((item, index) => (
    <option key={index} value={item.id}>
      {item.nameAr}
    </option>
  ));

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
      <div>
        <div className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative">
          {/* Header */}
          <div className="flex justify-between items-center ">
            <StepIndicator step={step} totalSteps={3} />
          </div>

          <hr className="mb-6" />

          {step === 1 && (
            <div>
              <div className="pb-6 text-lg font-bold">
                <h2> مواصفات السيارة</h2>
              </div>

              {/* Form Grid */}
              <div className="overflow-y-scroll max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
                <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الفئة
                    </label>
                    <select
                      name="category"
                      value={auctionConData.category}
                      onChange={handleChange}
                      className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled selected>
                        اختر الفئة
                      </option>
                      {categoriesShow}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الشركة المصنعة
                    </label>
                    <select
                      name="manufacturer"
                      value={auctionConData.manufacturer}
                      onChange={handleChange}
                      className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled selected>
                        اختر الشركة المصنعة
                      </option>
                      {companiesShow}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الطراز{" "}
                    </label>
                    <input
                      type="text"
                      className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                      name="model"
                      value={auctionConData.model}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      سنة الصنع{" "}
                    </label>
                    <Select
                      options={years}
                      className="w-full"
                      value={years.find(
                        (year) =>
                          year.value ===
                          parseInt(auctionConData.productionYear, 10)
                      )}
                      onChange={handleYearChange}
                      placeholder="اختر سنة"
                      styles={{
                        control: (base) => ({
                          ...base,
                          backgroundColor: "#E9E9E9",
                          borderRadius: "0.5rem",
                          padding: "2px",
                        }),
                        menu: (base) => ({
                          ...base,
                          zIndex: 5,
                        }),
                      }}
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوقود{" "}
                    </label>
                    <select
                      name="fuelType"
                      value={auctionConData.fuelType}
                      onChange={handleChange}
                      className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled selected>
                        اختر نوع الوقود
                      </option>
                      <option value={"GASOLINE"}>بنزين</option>
                      <option value={"DIESEL"}>مازوت</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      صور السيارة
                    </label>
                    {imagePreviews.length > 0 ? (
                      <div className="bg-[#E9E9E9] p-3 rounded-lg flex items-center justify-between">
                        <div className="flex gap-3 flex-wrap">
                          {imagePreviews.map((preview, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 p-2 bg-[#fff] rounded-lg"
                            >
                              <img
                                src={preview}
                                alt={`Preview ${index}`}
                                className="w-10 h-10 rounded object-cover border cursor-pointer"
                                onClick={() => openModal(preview)} // Open the modal with the clicked image
                              />
                              <button
                                className="text-gray-500 hover:text-red-500"
                                onClick={() => handleDeleteImage(index)}
                                title="حذف"
                              >
                                <img src={closeSvg} alt="Delete" width={20} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div>
                          <label
                            htmlFor="file-upload"
                            className="cursor-pointer"
                          >
                            <img
                              src={attash}
                              alt="Attach"
                              width={20}
                              title="تغيير الصورة"
                            />
                          </label>
                          <input
                            id="file-upload"
                            type="file"
                            multiple
                            className="hidden"
                            onChange={handleImageChange}
                          />
                        </div>
                      </div>
                    ) : (
                      <input
                        type="file"
                        multiple
                        className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
                        onChange={handleImageChange}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <Step2 step={step} nextStep={nextStep} prevStep={prevStep} />
          )}
          {step === 3 && (
            <Step3
              prevStep={prevStep}
              // handleSubmit={HandelAddAnnouncement}
              isLoading={loading}
              selectedId={selectedId}
              setIsAddAnnouncement={setIsEditAnnouncement}
              setDoneAdd={setDoneAdd}
              setLoading={setLoading}
            />
          )}

          {/* Footer */}
          <div className="flex gap-2 mt-6 justify-between">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="px-6 py-2 underline text-gray-800 rounded-lg"
              >
                السابق
              </button>
            )}
            {step < 3 && (
              <div className="flex  flex-row-reverse items-center justify-between w-full">
                <div
                  onClick={!isFormValid ? null : nextStep}
                  className={`px-9 py-2  text-[#297EFF]  rounded-lg  ${
                    !isFormValid ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <button
                    className="underline"
                    type="button"
                    disabled={!isFormValid}
                  >
                    التالي
                  </button>
                </div>
                {step === 1 && (
                  <button
                    className="px-9 py-2 b text-black rounded-lg underline"
                    onClick={() => {
                      setIsEditAnnouncement(false);
                      setAucConData({
                        category: "",
                        manufacturer: "",
                        model: "",
                        productionYear: "",
                        fuelType: "",
                        images: [],
                        shassehNumber: "",
                        motorNumber: "",
                        Cylinders: "",
                        startDate: "",
                        openValue: "",
                        secretValue: "",
                        intervalSeconds: "",
                        table: "",
                        insuranceValue: "",
                      });
                    }}
                  >
                    إلغاء
                  </button>
                )}
              </div>
            )}
            {step === 3 && (
              <button
                onClick={HandelEditAnnouncement}
                className={`px-6 py-2 text-[#297EFF] rounded-lg ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={loading}
              >
                حفظ
              </button>
            )}
          </div>
        </div>
        {loading && <Loading />}
        {isImageModalOpen && modalImage && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="relative">
              <img
                src={modalImage}
                alt="Preview"
                className="max-w-full max-h-screen rounded-lg shadow-lg"
              />
              <button
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-200"
                onClick={closeModal} // Close the modal
              >
                <AiOutlineClose size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const StepIndicator = ({ step, totalSteps }) => (
  <div className="flex items-center justify-between w-full mb-5">
    {Array.from({ length: totalSteps }, (_, index) => (
      <div
        key={index}
        className={`flex items-center ${
          index === totalSteps - 1 ? "w-fit" : "w-full"
        }`}
      >
        {/* Step circle */}
        <div
          className={`h-7 w-7 flex items-center justify-center rounded-full font-bold ${
            step >= index + 1
              ? "bg-blue-500 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          <div className="w-3 h-3 bg-white rounded-[50%]"></div>
        </div>

        {/* Connector line */}
        {index < totalSteps - 1 && (
          <div
            className={`flex-grow h-[2px] mx-2 ${
              step > index + 1 ? "bg-blue-500" : "bg-gray-300"
            }`}
          ></div>
        )}
      </div>
    ))}

    <ToastContainer />
  </div>
);

export default EditAuctionS1;
