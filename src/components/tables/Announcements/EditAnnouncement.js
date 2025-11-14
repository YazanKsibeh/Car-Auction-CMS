import { useEffect, useState } from "react";

import { Axios } from "../../../Api/Axios";
import Loading from "../../loading/Loading";

function EditAnnouncement({ selectedId, setEditAnnouncement, setDoneEdit }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setstartDate] = useState("");
  const [finishDate, setfinishDate] = useState("");
  const [startTime, setstartTime] = useState("");
  const [finishTime, setfinishTime] = useState("");
  const [loading, setloading] = useState(false);

  useEffect(() => {
    setloading(true);
    Axios.get(`/api/announcements/${selectedId}`)
      .then((data) => {
        console.log(data.data.data);
        const announcementData = data.data.data;
        setName(announcementData.name);
        setDescription(announcementData.description);
        // Split the startDate and endDate from the announcement data
        if (announcementData.startDate) {
          const [announcementStartDate, announcementStartTime] =
            announcementData.startDate.split(" ");
          setstartDate(announcementStartDate);
          setstartTime(announcementStartTime);
        }

        if (announcementData.endDate) {
          const [announcementEndDate, announcementEndTime] =
            announcementData.endDate.split(" ");
          setfinishDate(announcementEndDate);
          setfinishTime(announcementEndTime);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setloading(false));
  }, [selectedId]);

  async function HandelEditAnnouncement(e) {
    e.preventDefault();
    setloading(true);

    const formattedStartDate = `${startDate} ${startTime}`;
    const formattedFinishDate = `${finishDate} ${finishTime}`;
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("startDate", formattedStartDate);
      formData.append("endDate", formattedFinishDate);
      const res = await Axios.patch(`/api/announcements/${selectedId}`, formData);
      setloading(false);
      setEditAnnouncement(false);
      setDoneEdit((prev) => !prev);
    } catch (err) {
      console.log(err);
      setloading(false);
      setEditAnnouncement(false);
    }
  }
  const isFormValid = "";


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
    <div
      className="mx-5 bg-white p-6 rounded-lg shadow-lg w-[45rem] relative"
    
    >
      {/* Header */}
      <h2 className="text-xl font-bold text-right mb-6 text-[#297EFF]">تعديل مزاد</h2>
      <hr className="mb-6" />

      {/* Form Grid */}
      <div className="overflow-y-scroll max-h-[400px] pr-2 custom-scrollbar scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
      <div className="flex flex-col gap-3  sm:grid sm:grid-cols-2 sm:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الفئة
          </label>
          <select className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500">
            <option>سيارات الدفع الرباعي</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الصانع
          </label>
          <select className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500">
            <option>شركة بي ام دبليو</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الوقود{" "}
          </label>
          <select className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500">
              <option>بنزين</option>
            </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            صور السيارات
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الطراز{" "}
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            سنة الصنع{" "}
          </label>
          <input
            type="date"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            رقم الشاسيه
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            رقم المحرك{" "}
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الاسطوانات{" "}
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            التأمينات المؤقتة بمليون ليرة
          </label>
          <input
            type="text"
            placeholder=""
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            الموقع{" "}
          </label>
          <input
            type="text"
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            القيمة الإفتتاحية
          </label>
          <input
            type="text"
            placeholder=""
            className="w-full p-2.5 rounded-lg bg-[#E9E9E9] focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      </div>

      {/* Footer */}
      <div className="flex gap-1 flex-row-reverse mt-6">
        <button
          className="px-9 py-2 border border-black text-black rounded-lg bg-white"
          onClick={() => setEditAnnouncement(false)}
        >
          إلغاء
        </button>
        <div
          onClick={!isFormValid ? null : HandelEditAnnouncement}
          className={`px-9 py-2 border bg-[#297EFF] border-gray-400 text-white rounded-lg  ${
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
  </div>
  );
}

export default EditAnnouncement;
