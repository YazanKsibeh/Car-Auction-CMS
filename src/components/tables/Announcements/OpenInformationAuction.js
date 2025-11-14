import { useState } from "react";
import { GoDotFill } from "react-icons/go";

const OpenInformationAuction = ({year,chassis,manufacturer,engine,cylinders,category,model,fuelType}) => {
  const [activeTab, setActiveTab] = useState("general"); 

  return (
    <div className=" flex flex-col h-full py-6  w-full">
      {/* Tabs Navigation */}
      <div className="flex justify-center">
      
          <button
            onClick={() => setActiveTab("general")}
            className={`px-2 w-full py-2 border-b-2 ${
              activeTab === "general"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            معلومات عامة
          </button>
          <button
            onClick={() => setActiveTab("mechanical")}
            className={`px-2 py-2 border-b-2 w-full ${
              activeTab === "mechanical"
                ? "border-[#297EFF] text-[#297EFF] font-bold"
                : "border-transparent text-[#9dc1f7]"
            } focus:outline-none`}
          >
            تفاصيل ميكانيكية
          </button>
        </div>

      {/* Tab Content */}
      {activeTab === "general" && (
         <div className="flex flex-col sm:flex-row items-center justify-between m-5 p-2">
         <div className="flex mb-3 sm:mb-0 flex-col items-start justify-center gap-2">
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">الفئة :</span>
             <p>{category}</p>
           </div>
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">الصانع :</span>
             <p>{manufacturer}</p>
           </div>
           
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">طراز السيارة :</span>
             <p>{model}</p>
           </div>
           
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]"> السنة :</span>
             <p>{year}</p>
           </div>
           
           
    
           
         </div>
         {/* <div className="flex flex-col items-start justify-center gap-2">
          
           
         </div> */}
       </div>
      )}

      {activeTab === "mechanical" && (
          <div className="flex flex-col sm:flex-row items-center justify-between m-5 p-2">
          <div className="flex mb-3 sm:mb-0 flex-col items-start justify-center gap-2">
            <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">رقم المحرك :</span>
             <p>{engine}</p>
           </div>

           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">نوع الوقود :</span>
             <p>{fuelType}</p>
           </div>
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">الشاسيه  :</span>
             <p>{chassis}</p>
           </div>
           <div className="flex items-center justify-center gap-1">
             <GoDotFill color="#297EFF" />
             <span className="font-medium text-[#297EFF]">الاسطوانات  :</span>
             <p>{cylinders}</p>
           </div>
           
           
            
            
          </div>
          {/* <div className="flex flex-col items-start justify-center gap-2">
            
            
          </div> */}
        </div>
      )}
    </div>
  );
};

export default OpenInformationAuction;
