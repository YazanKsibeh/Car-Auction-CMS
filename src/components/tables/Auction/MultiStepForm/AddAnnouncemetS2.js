import Step3 from "./AddAnnouncementS3"; // Import Step 3 component

import eye from "../../../../Assets/eye.svg";
import closeSvg from "../../../../Assets/closecir.svg";
import attash from "../../../../Assets/attash.svg";
import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { useAuctionContext } from "../../../../utils/AuctionsContext";

function AddAnnouncemetS2({ step, nextStep, prevStep }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [finishTime, setFinishTime] = useState("");
  const [loading, setLoading] = useState(false);
  // const [step, setStep] = useState(1);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageName, setImageName] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

const [modalImage, setModalImage] = useState(null); 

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

// Handle image delete
const handleDeleteImage = (index) => {
  const updatedImages = [...images];
  const updatedPreviews = [...imagePreviews];

  // Remove the image at the specified index
  updatedImages.splice(index, 1);
  updatedPreviews.splice(index, 1);

  setImages(updatedImages);
  setImagePreviews(updatedPreviews);
  setAucConData((prevState) => ({
    ...prevState,
    images: updatedImages,
  }));
};

const {auctionConData,setAucConData}=useAuctionContext()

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

  const openModal = (preview) => {
    setModalImage(preview); // Set the image to be shown in the modal
    setIsImageModalOpen(true);
  };
  
  // Close the modal
  const closeModal = () => {
    setIsImageModalOpen(false);
    setModalImage(null); // Clear the modal image when closed
  };

  return (
    <div>
      <div className="pb-6 text-lg font-bold">
        <h2> المحرك </h2>
      </div>

      {/* Form Grid */}
      <div className="overflow-y-scroll max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
        <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رقم الشاسيه
            </label>
            <input
              type="text"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              name="shassehNumber"
              value={auctionConData.shassehNumber}
            onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رقم المحرك
            </label>
            <input
              type="text"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              name="motorNumber"
          value={auctionConData.motorNumber}
          onChange={handleChange}
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسطوانات
            </label>
            <input
              type="number"
              className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
              name="Cylinders"
          value={auctionConData.Cylinders}
          onChange={handleChange}
            />
          </div>

         
          <div >
    {/* <label className="block text-sm font-medium text-gray-700 mb-2">
      الصورة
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
          <label htmlFor="file-upload" className="cursor-pointer">
            <img src={attash} alt="Attach" width={20} title="تغيير الصورة" />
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
    )} */}
  </div>
        </div>
      </div>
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
  );
}

export default AddAnnouncemetS2;
